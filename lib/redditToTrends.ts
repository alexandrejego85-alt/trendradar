import type { Category, Trend } from "@/types/trend";

export type RedditPost = {
  title: string;
  subreddit: string;
  score: number;
  num_comments: number;
  permalink: string;
  created_utc: number;
  url: string;
};

const REDDIT_BASE_URL = "https://www.reddit.com";

function categoryFromSubreddit(subreddit: string): Category {
  const normalized = subreddit.toLowerCase();

  if (normalized === "artificial" || normalized === "technology") {
    return "AI / Tech";
  }

  if (normalized === "tiktok" || normalized === "socialmedia" || normalized === "marketing") {
    return "Social Media";
  }

  if (normalized === "entrepreneur" || normalized === "sideproject") {
    return "Business";
  }

  return "Fitness";
}

function hoursSince(createdUtc: number) {
  const createdMs = createdUtc * 1000;
  return Math.max((Date.now() - createdMs) / (1000 * 60 * 60), 0.25);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

export function calculateRedditViralScore(post: RedditPost) {
  const ageHours = hoursSince(post.created_utc);

  // Upvotes show broad interest. Log scaling keeps one huge post from dominating.
  const upvotePoints = Math.min(Math.log10(post.score + 1) * 22, 42);

  // Comments show conversation intensity, so they get a strong but smaller weight.
  const commentPoints = Math.min(Math.log10(post.num_comments + 1) * 24, 34);

  // Recent posts get a freshness bonus. The bonus fades over roughly two days.
  const recencyPoints = clamp(24 - ageHours * 0.5, 0, 24);

  return Math.round(clamp(upvotePoints + commentPoints + recencyPoints, 0, 100));
}

export function estimateRedditGrowthPercentage(post: RedditPost) {
  const ageHours = hoursSince(post.created_utc);
  const engagementPerHour = (post.score + post.num_comments * 2) / ageHours;
  const estimatedGrowth = 35 + engagementPerHour * 2.4;

  // This is an estimate, not historical growth, so keep the number credible.
  return Math.round(clamp(estimatedGrowth, 45, 320));
}

function buildChart(score: number) {
  const start = Math.max(12, score - 45);
  const step = (score - start) / 7;

  return Array.from({ length: 8 }, (_, index) => Math.round(start + step * index));
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

export function redditPostsToTrends(posts: RedditPost[]): Trend[] {
  return posts.map((post) => {
    const category = categoryFromSubreddit(post.subreddit);
    const viralScore = calculateRedditViralScore(post);
    const growth = estimateRedditGrowthPercentage(post);
    const sourceUrl = `${REDDIT_BASE_URL}${post.permalink}`;
    const shortInsight = `This trend is gaining attention because it combines strong engagement with a recent discussion spike in the ${category} space.`;

    return {
      id: `reddit-${post.subreddit.toLowerCase()}-${slugify(post.title)}`,
      name: post.title,
      platform: "Reddit",
      category,
      signalType: "post",
      sourceStatus: "live",
      sourceType: "live",
      sourceName: `r/${post.subreddit}`,
      sourceUrl,
      createdAt: new Date(post.created_utc * 1000).toISOString(),
      region: `r/${post.subreddit}`,
      estimatedViews: `${post.score.toLocaleString("en-US")} upvotes`,
      growth,
      growthPercentage: `+${growth}%`,
      viralScore,
      insight: shortInsight,
      shortInsight,
      analysis: `${shortInsight} The post has ${post.score.toLocaleString("en-US")} upvotes and ${post.num_comments.toLocaleString("en-US")} comments, which makes it useful for spotting what people are actively debating right now.`,
      contentIdeas: [
        "Create a short explainer about why this topic is trending",
        "Turn this trend into a before/after comparison",
        "Make a creator-focused breakdown of this trend"
      ],
      opportunities: [
        "Use the Reddit discussion as audience research",
        "Pull out objections, questions and hot takes for short-form content",
        "Turn the thread into a newsletter or carousel outline"
      ],
      risk: viralScore > 82 ? "Medium" : "Low",
      saturation:
        viralScore > 82
          ? "High engagement means the topic may move quickly; publish with a specific angle."
          : "Still early enough to test a focused creator angle.",
      chart: buildChart(viralScore)
    };
  });
}
