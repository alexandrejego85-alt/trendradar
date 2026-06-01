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

async function fetchSubredditPosts(subreddit: string) {
  const response = await fetch(`https://www.reddit.com/r/${subreddit}/hot.json?limit=10`, {
    headers: {
      "User-Agent": "TrendRadarMVP/0.2 (trend detection prototype; contact: local-dev)"
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 * 5 }
  });

  if (!response.ok) {
    throw new Error(`Reddit returned ${response.status} for r/${subreddit}`);
  }

  const listing = (await response.json()) as RedditListingResponse;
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

  const results = await Promise.allSettled(SUBREDDITS.map(fetchSubredditPosts));
  const posts = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));

  if (posts.length === 0) {
    try {
      const backupTrends = await fetchHackerNewsBackupTrends();

      if (backupTrends.length > 0) {
        return NextResponse.json({
          source: "hacker-news-backup",
          fetchedAt: new Date().toISOString(),
          warning: "Reddit public JSON is unavailable right now. Using Hacker News Algolia as a live discussion backup.",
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
        trends: demoTrends
      });
    }

    return NextResponse.json({
      source: "demo-fallback",
      fetchedAt: new Date().toISOString(),
      error: "Unable to fetch Reddit trends right now. Returning demo fallback trends.",
      trends: demoTrends
    });
  }

  const trends = redditPostsToTrends(posts)
    .sort((a, b) => b.viralScore - a.viralScore)
    .slice(0, 24);

  return NextResponse.json({
    source: "reddit",
    fetchedAt: new Date().toISOString(),
    trends
  });
}
