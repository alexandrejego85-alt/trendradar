import type { Trend } from "@/types/trend";

export type HackerNewsHit = {
  objectID: string;
  title?: string;
  url?: string;
  points?: number;
  num_comments?: number;
  created_at_i?: number;
  created_at?: string;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function hoursSince(createdAtUnix?: number) {
  if (!createdAtUnix) {
    return 24;
  }

  return Math.max((Date.now() - createdAtUnix * 1000) / (1000 * 60 * 60), 0.25);
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}

function calculateHackerNewsScore(hit: HackerNewsHit) {
  const points = hit.points ?? 0;
  const comments = hit.num_comments ?? 0;
  const ageHours = hoursSince(hit.created_at_i);

  const pointsScore = Math.min(Math.log10(points + 1) * 24, 42);
  const commentScore = Math.min(Math.log10(comments + 1) * 24, 34);
  const recencyScore = clamp(24 - ageHours * 0.4, 0, 24);

  return Math.round(clamp(pointsScore + commentScore + recencyScore, 0, 100));
}

function estimateGrowth(hit: HackerNewsHit) {
  const points = hit.points ?? 0;
  const comments = hit.num_comments ?? 0;
  const velocity = (points + comments * 2) / hoursSince(hit.created_at_i);

  return Math.round(clamp(45 + velocity * 2.2, 55, 320));
}

function buildChart(score: number) {
  const start = Math.max(12, score - 42);
  const step = (score - start) / 7;

  return Array.from({ length: 8 }, (_, index) => Math.round(start + step * index));
}

export function hackerNewsHitsToTrends(hits: HackerNewsHit[]): Trend[] {
  return hits
    .filter((hit) => hit.title)
    .map((hit) => {
      const title = hit.title ?? "Hacker News trend";
      const viralScore = calculateHackerNewsScore(hit);
      const growth = estimateGrowth(hit);
      const sourceUrl = hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`;
      const shortInsight = "This discussion trend is gaining attention because it combines strong Hacker News engagement with recent comment velocity.";

      return {
        id: `hn-${slugify(title)}`,
        name: title,
        platform: "Hacker News",
        category: "AI / Tech",
        signalType: "post",
        sourceStatus: "live",
        sourceType: "live",
        sourceName: "Hacker News Algolia",
        sourceUrl,
        createdAt: hit.created_at ?? new Date((hit.created_at_i ?? Date.now() / 1000) * 1000).toISOString(),
        region: "HN",
        estimatedViews: `${(hit.points ?? 0).toLocaleString("en-US")} points`,
        growth,
        growthPercentage: `+${growth}%`,
        viralScore,
        insight: shortInsight,
        shortInsight,
        analysis: `${shortInsight} The story has ${(hit.points ?? 0).toLocaleString("en-US")} points and ${(hit.num_comments ?? 0).toLocaleString("en-US")} comments.`,
        contentIdeas: [
          "Create a short explainer about why builders care about this",
          "Turn the discussion into a pros and cons breakdown",
          "Make a creator-focused summary of the strongest comments"
        ],
        opportunities: [
          "Useful for AI, startup and developer audiences",
          "Good source for sharp opinions and objections",
          "Can become a newsletter or carousel angle"
        ],
        risk: viralScore > 84 ? "Medium" : "Low",
        saturation:
          viralScore > 84
            ? "The story is already hot in tech circles; use a specific creator angle."
            : "Still useful for early explainers and audience research.",
        chart: buildChart(viralScore)
      };
    });
}
