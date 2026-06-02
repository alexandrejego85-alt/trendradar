import { NextResponse } from "next/server";
import { trends as demoTrends } from "@/data/trends";
import { hackerNewsHitsToTrends, type HackerNewsHit } from "@/lib/hackerNewsToTrends";
import { redditPostsToTrends, type RedditPost } from "@/lib/redditToTrends";

const SUBREDDITS = [
  "artificial",
  "technology",
  "TikTok",
  "Entrepreneur",
  "SideProject",
  "Fitness",
  "marketing",
  "socialmedia"
];

const HACKER_NEWS_BACKUP_URL =
  "https://hn.algolia.com/api/v1/search_by_date?tags=story&numericFilters=points%3E100&hitsPerPage=24";

let cachedRedditToken: {
  accessToken: string;
  expiresAt: number;
} | null = null;

type RedditListingChild = {
  data: RedditPost & {
    stickied?: boolean;
    over_18?: boolean;
  };
};

type RedditListingResponse = {
  data?: {
    children?: RedditListingChild[];
  };
};

type HackerNewsSearchResponse = {
  hits?: HackerNewsHit[];
};

type RedditTokenResponse = {
  access_token?: string;
  expires_in?: number;
  error?: string;
  message?: string;
};

function getRedditUserAgent() {
  return process.env.REDDIT_USER_AGENT || "TrendRadar/0.38 by local-dev";
}

function hasRedditOAuthConfig() {
  return Boolean(process.env.REDDIT_CLIENT_ID && process.env.REDDIT_CLIENT_SECRET);
}

function normalizeRedditPosts(listing: RedditListingResponse) {
  const children = listing.data?.children ?? [];

  return children
    .map((child) => child.data)
    .filter((post) => post.title && !post.stickied && !post.over_18)
    .map((post) => ({
      title: post.title,
      subreddit: post.subreddit,
      score: post.score,
      num_comments: post.num_comments,
      permalink: post.permalink,
      created_utc: post.created_utc,
      url: post.url
    }));
}

async function getRedditAccessToken() {
  if (cachedRedditToken && cachedRedditToken.expiresAt > Date.now() + 30_000) {
    return cachedRedditToken.accessToken;
  }

  const clientId = process.env.REDDIT_CLIENT_ID;
  const clientSecret = process.env.REDDIT_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    throw new Error("Reddit OAuth credentials are missing.");
  }

  const body = new URLSearchParams();

  if (process.env.REDDIT_USERNAME && process.env.REDDIT_PASSWORD) {
    // Script apps can use the password grant for server-side read access.
    body.set("grant_type", "password");
    body.set("username", process.env.REDDIT_USERNAME);
    body.set("password", process.env.REDDIT_PASSWORD);
  } else {
    // App-only OAuth is enough for public subreddit reads when Reddit accepts it.
    body.set("grant_type", "client_credentials");
  }

  const response = await fetch("https://www.reddit.com/api/v1/access_token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": getRedditUserAgent()
    },
    body,
    signal: AbortSignal.timeout(8000)
  });

  if (!response.ok) {
    throw new Error(`Reddit OAuth token request returned ${response.status}.`);
  }

  const token = (await response.json()) as RedditTokenResponse;

  if (!token.access_token) {
    throw new Error(token.error || token.message || "Reddit OAuth did not return an access token.");
  }

  cachedRedditToken = {
    accessToken: token.access_token,
    expiresAt: Date.now() + (token.expires_in ?? 3600) * 1000
  };

  return cachedRedditToken.accessToken;
}

async function fetchSubredditPostsWithOAuth(subreddit: string, accessToken: string) {
  const response = await fetch(`https://oauth.reddit.com/r/${subreddit}/hot?limit=10`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "User-Agent": getRedditUserAgent()
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 * 5 }
  });

  if (!response.ok) {
    throw new Error(`Reddit OAuth returned ${response.status} for r/${subreddit}`);
  }

  return normalizeRedditPosts((await response.json()) as RedditListingResponse);
}

async function fetchSubredditPostsPublic(subreddit: string) {
  const response = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=10`, {
    headers: {
      "User-Agent": getRedditUserAgent()
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 * 5 }
  });

  if (!response.ok) {
    throw new Error(`Reddit public JSON returned ${response.status} for r/${subreddit}`);
  }

  return normalizeRedditPosts((await response.json()) as RedditListingResponse);
}

async function fetchRedditPosts() {
  const errors: string[] = [];

  if (hasRedditOAuthConfig()) {
    try {
      const accessToken = await getRedditAccessToken();
      const results = await Promise.allSettled(
        SUBREDDITS.map((subreddit) => fetchSubredditPostsWithOAuth(subreddit, accessToken))
      );
      const posts = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));

      errors.push(
        ...results
          .filter((result): result is PromiseRejectedResult => result.status === "rejected")
          .map((result) => result.reason instanceof Error ? result.reason.message : "A Reddit OAuth subreddit fetch failed.")
      );

      if (posts.length > 0) {
        return { mode: "oauth", posts, errors };
      }
    } catch (error) {
      errors.push(error instanceof Error ? error.message : "Reddit OAuth failed.");
    }
  } else {
    errors.push("Reddit OAuth variables are not configured.");
  }

  const publicResults = await Promise.allSettled(SUBREDDITS.map(fetchSubredditPostsPublic));
  const publicPosts = publicResults.flatMap((result) => (result.status === "fulfilled" ? result.value : []));

  errors.push(
    ...publicResults
      .filter((result): result is PromiseRejectedResult => result.status === "rejected")
      .map((result) => result.reason instanceof Error ? result.reason.message : "A Reddit public JSON fetch failed.")
  );

  return { mode: "public-json", posts: publicPosts, errors };
}

async function fetchHackerNewsBackupTrends() {
  const response = await fetch(HACKER_NEWS_BACKUP_URL, {
    headers: {
      "User-Agent": "TrendRadar/0.35 (trend detection MVP; local-dev)"
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 * 5 }
  });

  if (!response.ok) {
    throw new Error(`Hacker News Algolia returned ${response.status}`);
  }

  const data = (await response.json()) as HackerNewsSearchResponse;

  return hackerNewsHitsToTrends(data.hits ?? [])
    .sort((a, b) => b.viralScore - a.viralScore)
    .slice(0, 18);
}

export async function GET(request: Request) {
  const url = new URL(request.url);

  // Handy manual fallback test: /api/reddit-trends?fail=1
  if (url.searchParams.get("fail") === "1") {
    return NextResponse.json({ error: "Forced Reddit failure for fallback testing." }, { status: 503 });
  }

  const reddit = await fetchRedditPosts();
  const posts = reddit.posts;

  if (posts.length === 0) {
    try {
      const backupTrends = await fetchHackerNewsBackupTrends();

      if (backupTrends.length > 0) {
        return NextResponse.json({
          source: "hacker-news-backup",
          fetchedAt: new Date().toISOString(),
          warning: `Reddit is unavailable right now. Using Hacker News Algolia as a live discussion backup. ${reddit.errors[0] ?? ""}`.trim(),
          redditMode: reddit.mode,
          redditErrors: reddit.errors.slice(0, 6),
          trends: backupTrends
        });
      }
    } catch (error) {
      return NextResponse.json({
        source: "demo-fallback",
        fetchedAt: new Date().toISOString(),
        error:
          error instanceof Error
            ? `Reddit and Hacker News backup failed. ${error.message}`
            : "Reddit and Hacker News backup failed.",
        redditMode: reddit.mode,
        redditErrors: reddit.errors.slice(0, 6),
        trends: demoTrends
      });
    }

    return NextResponse.json({
      source: "demo-fallback",
      fetchedAt: new Date().toISOString(),
      error: "Unable to fetch Reddit trends right now. Returning demo fallback trends.",
      redditMode: reddit.mode,
      redditErrors: reddit.errors.slice(0, 6),
      trends: demoTrends
    });
  }

  const trends = redditPostsToTrends(posts)
    .sort((a, b) => b.viralScore - a.viralScore)
    .slice(0, 24);

  return NextResponse.json({
    source: "reddit",
    redditMode: reddit.mode,
    redditErrors: reddit.errors.slice(0, 6),
    fetchedAt: new Date().toISOString(),
    trends
  });
}
