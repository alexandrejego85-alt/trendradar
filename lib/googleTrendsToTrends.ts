import type { Category, Trend, TrendSourceStatus } from "@/types/trend";

export type GoogleTrendSignal = {
  title: string;
  category: Category;
  searchVolume: number;
  trafficLabel: string;
  growth: number;
  publishedAt: string;
  relatedQueries: string[];
  sourceStatus: TrendSourceStatus;
};

const fallbackGoogleSignals: GoogleTrendSignal[] = [
  {
    title: "AI video agents",
    category: "AI / Tech",
    searchVolume: 185000,
    trafficLabel: "185K+",
    growth: 240,
    publishedAt: new Date().toISOString(),
    relatedQueries: ["ai video workflow", "agentic video tools", "ai creator tools"],
    sourceStatus: "demo"
  },
  {
    title: "Streaming bundle prices",
    category: "Entertainment",
    searchVolume: 156000,
    trafficLabel: "156K+",
    growth: 164,
    publishedAt: new Date().toISOString(),
    relatedQueries: ["best streaming bundle", "subscription fatigue", "streaming deals"],
    sourceStatus: "demo"
  }
];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function getTagValue(item: string, tagName: string) {
  const escapedTag = tagName.replace(":", "\\:");
  const match = item.match(new RegExp(`<${escapedTag}[^>]*>([\\s\\S]*?)<\\/${escapedTag}>`, "i"));
  return match ? decodeXml(match[1].trim()) : "";
}

function parseTrafficLabel(label: string) {
  const cleaned = label.toUpperCase().replace(/[,+]/g, "").trim();
  const value = Number.parseFloat(cleaned);

  if (!Number.isFinite(value)) {
    return 1000;
  }

  if (cleaned.includes("M")) {
    return Math.round(value * 1_000_000);
  }

  if (cleaned.includes("K")) {
    return Math.round(value * 1_000);
  }

  return Math.round(value);
}

function categoryFromQuery(query: string): Category {
  const normalized = query.toLowerCase();

  if (/(ai|openai|anthropic|robot|software|tech|google|apple|microsoft|nvidia)/.test(normalized)) {
    return "AI / Tech";
  }

  if (/(tiktok|instagram|youtube|creator|influencer|social)/.test(normalized)) {
    return "Social Media";
  }

  if (/(stock|market|startup|business|price|jobs|economy)/.test(normalized)) {
    return "Business";
  }

  if (/(nba|nfl|soccer|tennis|ufc|f1|game|cowboys|sabalenka|austria|tunisia|fortnite)/.test(normalized)) {
    return "Sport";
  }

  if (/(fashion|sneaker|style|outfit|luxury)/.test(normalized)) {
    return "Fashion";
  }

  if (/(movie|music|netflix|streaming|celebrity|show)/.test(normalized)) {
    return "Entertainment";
  }

  if (/(weather|election|war|court|news)/.test(normalized)) {
    return "News";
  }

  return "Lifestyle";
}

function hoursSince(dateIso: string) {
  const createdMs = new Date(dateIso).getTime();
  return Math.max((Date.now() - createdMs) / (1000 * 60 * 60), 0.25);
}

export function parseGoogleTrendsRss(xml: string, sourceStatus: TrendSourceStatus = "live"): GoogleTrendSignal[] {
  const itemMatches = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi));

  return itemMatches.slice(0, 20).map((match, index) => {
    const item = match[1];
    const title = getTagValue(item, "title") || `Google trend ${index + 1}`;
    const trafficLabel = getTagValue(item, "ht:approx_traffic") || "1000+";
    const publishedAt = new Date(getTagValue(item, "pubDate") || Date.now()).toISOString();
    const searchVolume = parseTrafficLabel(trafficLabel);
    const ageHours = hoursSince(publishedAt);
    const growth = Math.round(clamp(45 + searchVolume / 1250 + Math.max(0, 24 - ageHours) * 4, 55, 320));

    return {
      title,
      category: categoryFromQuery(title),
      searchVolume,
      trafficLabel,
      growth,
      publishedAt,
      relatedQueries: [title, `${title} news`, `${title} trend`],
      sourceStatus
    };
  });
}

export function calculateGoogleTrendsViralScore(signal: GoogleTrendSignal) {
  // Search volume shows broad demand. Log scaling keeps very large searches from flattening the feed.
  const volumePoints = clamp(Math.log10(signal.searchVolume + 1) * 9, 0, 42);

  // Growth is estimated from volume and recency for RSS data, so it is directional rather than exact.
  const growthPoints = clamp((signal.growth / 320) * 34, 0, 34);

  // Recent search spikes get a bonus. It fades over roughly 48 hours.
  const recencyPoints = clamp(24 - hoursSince(signal.publishedAt) * 0.5, 0, 24);

  return Math.round(clamp(volumePoints + growthPoints + recencyPoints, 0, 100));
}

export function generateGoogleTrendContentIdeas(signal: GoogleTrendSignal) {
  return [
    `Create a quick explainer on why "${signal.title}" is spiking in search`,
    `Compare ${signal.relatedQueries[0]} with ${signal.relatedQueries[1]}`,
    `Turn the trend into a creator-focused checklist for ${signal.category}`
  ];
}

function buildChart(score: number) {
  const start = Math.max(14, score - 38);
  const step = (score - start) / 7;

  return Array.from({ length: 8 }, (_, index) => Math.round(start + step * index));
}

export function googleTrendSignalsToTrends(signals: GoogleTrendSignal[]): Trend[] {
  return signals.map((signal) => {
    const viralScore = calculateGoogleTrendsViralScore(signal);
    const sourceUrl = `https://trends.google.com/trends/explore?q=${encodeURIComponent(signal.title)}`;
    const shortInsight = `This search trend is gaining attention because ${signal.category} demand is rising with search volume and recent Google Trends momentum.`;

    return {
      id: `google-${slugify(signal.title)}`,
      name: signal.title,
      platform: "Google Trends",
      category: signal.category,
      signalType: "post",
      sourceStatus: signal.sourceStatus,
      sourceType: signal.sourceStatus,
      sourceName:
        signal.sourceStatus === "live"
          ? "Google Trends RSS"
          : signal.sourceStatus === "cached"
            ? "Google Trends RSS cache"
            : "Google Trends demo fallback",
      sourceUrl,
      createdAt: signal.publishedAt,
      region: "US search",
      estimatedViews: `${signal.trafficLabel} searches`,
      growth: signal.growth,
      growthPercentage: `+${signal.growth}%`,
      viralScore,
      insight: shortInsight,
      shortInsight,
      analysis: `${shortInsight} Related searches include ${signal.relatedQueries.join(", ")}, which gives creators several angles to test.`,
      contentIdeas: generateGoogleTrendContentIdeas(signal),
      opportunities: [
        "Use the topic for SEO-driven explainers",
        "Create a search-friendly short video title",
        "Compare related queries to find a sharper niche angle"
      ],
      risk: viralScore > 84 ? "Medium" : "Low",
      saturation:
        viralScore > 84
          ? "Search demand is high, so use a precise angle quickly."
          : "The trend is still useful for evergreen explainers and comparison content.",
      chart: buildChart(viralScore)
    };
  });
}

export function getDemoGoogleTrends() {
  return googleTrendSignalsToTrends(fallbackGoogleSignals).sort((a, b) => b.viralScore - a.viralScore);
}
