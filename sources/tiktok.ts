import type { Category, Trend, TrendSignalType } from "@/types/trend";

type TikTokRawTrend = {
  slug: string;
  title: string;
  category: Category;
  signalType: TrendSignalType;
  region: string;
  estimatedViews: string;
  popularityNow: number;
  popularityPrevious: number;
  engagementScore: number;
  freshnessScore: number;
  creatorFitScore: number;
  insight: string;
  analysis: string;
  contentIdeas: string[];
  opportunities: string[];
  risk: "Low" | "Medium" | "High";
  saturation: string;
  chart: number[];
};

type ApifyTikTokTrendItem = {
  name?: string;
  title?: string;
  hashtagName?: string;
  trendName?: string;
  type?: TrendSignalType | string;
  country?: string;
  region?: string;
  views?: number | string;
  viewCount?: number | string;
  posts?: number | string;
  growth?: number | string;
  rank?: number;
};

type CreativeCenterTrendItem = {
  hashtag_name?: string;
  hashtagName?: string;
  name?: string;
  title?: string;
  country_code?: string;
  countryCode?: string;
  rank?: number;
  rank_diff?: number;
  rankDiff?: number;
  popularity?: number;
  popularity_score?: number;
  popularityScore?: number;
  view_count?: number | string;
  viewCount?: number | string;
  video_count?: number | string;
  videoCount?: number | string;
  trend?: number[];
};

type TikTokCreativeCenterResponse = {
  code?: number;
  msg?: string;
  data?: {
    list?: CreativeCenterTrendItem[];
    hashtags?: CreativeCenterTrendItem[];
    materials?: CreativeCenterTrendItem[];
  };
};

export type TikTokTrendsResult = {
  source: "creative-center" | "apify" | "demo-fallback";
  mode: "live" | "fallback" | "error";
  fetchedAt: string;
  warning?: string;
  errors: string[];
  trends: Trend[];
};

const CREATIVE_CENTER_HASHTAG_URL =
  "https://ads.tiktok.com/creative_radar_api/v1/popular_trend/hashtag/list?period=7&limit=20&page=1&country_code=US";

const TIKTOK_CREATIVE_CENTER_SOURCE_URL =
  "https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/mobile/en";

// This mimics the shape we would normalize from TikTok Creative Center or Apify.
// Replace this array with fetched provider data when credentials are available.
const mockCreativeCenterTrends: TikTokRawTrend[] = [
  {
    slug: "ai-agent-side-hustles",
    title: "#AIAvatarReplies",
    category: "AI",
    signalType: "format",
    region: "US",
    estimatedViews: "84M",
    popularityNow: 94,
    popularityPrevious: 29,
    engagementScore: 88,
    freshnessScore: 91,
    creatorFitScore: 95,
    insight: "Creators are answering comments through AI avatar skits, making tech demos feel personal and funny.",
    analysis:
      "The format rises because it combines comment-driven content, AI curiosity and a repeatable visual hook. It works best when the avatar has a strong opinion or reacts to a very specific audience pain.",
    contentIdeas: [
      "Turn your top comment into an AI avatar reply",
      "Make a founder vs. AI avatar debate about your niche",
      "Create a 5-part series where the avatar roasts bad advice"
    ],
    opportunities: [
      "Great for AI tools, creator educators and SaaS brands",
      "Easy to repeat daily using comments as prompts",
      "Can become a recognizable character format"
    ],
    risk: "Medium",
    saturation: "Moving fast, but still open for niche-specific characters and strong scripts.",
    chart: [16, 22, 31, 44, 59, 73, 86, 94]
  },
  {
    slug: "silent-walking-reset",
    title: "#SilentWalkingReset",
    category: "lifestyle",
    signalType: "hashtag",
    region: "US",
    estimatedViews: "126M",
    popularityNow: 89,
    popularityPrevious: 34,
    engagementScore: 82,
    freshnessScore: 78,
    creatorFitScore: 88,
    insight: "Wellness creators are reframing phone-free walks as a mental reset instead of a fitness task.",
    analysis:
      "The trend is simple, visual and easy to join. It also invites personal storytelling, which helps short videos feel more intimate than generic productivity advice.",
    contentIdeas: [
      "Film a 7-day silent walking reset diary",
      "Share three thoughts you only noticed without headphones",
      "Make a before-and-after mood check template"
    ],
    opportunities: [
      "Strong fit for wellness, journaling and productivity accounts",
      "Low production cost and easy daily challenge angle",
      "Can connect naturally to habit trackers and newsletters"
    ],
    risk: "Low",
    saturation: "Not saturated if paired with specific routines, cities or life transitions.",
    chart: [24, 31, 38, 49, 61, 74, 82, 89]
  },
  {
    slug: "office-siren-accessories",
    title: "Office siren accessories",
    category: "fashion",
    signalType: "hashtag",
    region: "US",
    estimatedViews: "212M",
    popularityNow: 88,
    popularityPrevious: 27,
    engagementScore: 86,
    freshnessScore: 72,
    creatorFitScore: 90,
    insight: "The office siren aesthetic is shifting from full outfits into affordable accessories and desk-to-dinner details.",
    analysis:
      "Accessory-focused videos lower the barrier to participation. Viewers can copy glasses, bags, belts and hair details without rebuilding their whole wardrobe.",
    contentIdeas: [
      "Create a $50 office siren accessory haul",
      "Style one outfit with three accessory moods",
      "Make a desk-to-dinner transition video"
    ],
    opportunities: [
      "Strong affiliate potential for fashion creators",
      "Works well as quick before-and-after transformations",
      "Easy to cross-post to Pinterest and Instagram"
    ],
    risk: "High",
    saturation: "Aesthetic is hot and may cool quickly; move fast with specific product angles.",
    chart: [14, 19, 28, 39, 53, 69, 80, 88]
  },
  {
    slug: "hybrid-athlete-routine",
    title: "#HybridAthleteRoutine",
    category: "fitness",
    signalType: "hashtag",
    region: "US",
    estimatedViews: "178M",
    popularityNow: 87,
    popularityPrevious: 31,
    engagementScore: 84,
    freshnessScore: 75,
    creatorFitScore: 91,
    insight: "Fitness TikTok is blending running, lifting and mobility into identity-driven weekly routines.",
    analysis:
      "The phrase feels aspirational but still achievable. Short videos showing weekly splits, meals and progress stats make the concept highly copyable.",
    contentIdeas: [
      "Share a 5-day hybrid athlete schedule",
      "Film a before-and-after endurance test",
      "Make a beginner mistakes checklist"
    ],
    opportunities: [
      "Great for coaching offers and downloadable plans",
      "Works well as a 30-day transformation narrative",
      "Pairs naturally with wearable data and meal prep content"
    ],
    risk: "Medium",
    saturation: "Popular already, but niche sub-angles by age, goal or schedule are still open.",
    chart: [22, 28, 36, 44, 55, 68, 77, 87]
  },
  {
    slug: "npc-office-parody",
    title: "NPC office parodies",
    category: "meme",
    signalType: "format",
    region: "US",
    estimatedViews: "301M",
    popularityNow: 97,
    popularityPrevious: 46,
    engagementScore: 96,
    freshnessScore: 69,
    creatorFitScore: 82,
    insight: "NPC-style performances are returning as niche workplace and brand-safe sketch formats.",
    analysis:
      "The format is understood instantly. New versions win when they map the NPC mechanic onto a precise community like agency clients, HR, founders or dating apps.",
    contentIdeas: [
      "Make an NPC sketch about agency clients",
      "Turn comments into recurring character prompts",
      "Remix the format for a product demo"
    ],
    opportunities: [
      "Fast to produce and test daily",
      "Easy to localize by industry or community",
      "Can create recognizable recurring characters"
    ],
    risk: "High",
    saturation: "Highly saturated. Needs a sharper niche or a strong performance hook.",
    chart: [12, 18, 29, 45, 63, 76, 91, 97]
  },
  {
    slug: "faceless-micro-saas",
    title: "Faceless micro-SaaS builds",
    category: "business",
    signalType: "format",
    region: "US",
    estimatedViews: "58M",
    popularityNow: 84,
    popularityPrevious: 23,
    engagementScore: 79,
    freshnessScore: 86,
    creatorFitScore: 89,
    insight: "Builders are posting product progress with screen recordings, captions and no on-camera presence.",
    analysis:
      "The trend works because it makes startup building feel accessible to introverts and technical creators. Metrics, failures and tiny product decisions create repeatable episodes.",
    contentIdeas: [
      "Document 30 days from idea to first user",
      "Publish a weekly metrics dashboard breakdown",
      "Explain one painful product decision with screen recordings"
    ],
    opportunities: [
      "Builds trust before launch",
      "Can attract early users from TikTok search",
      "Turns product research into content"
    ],
    risk: "Medium",
    saturation: "Moderate. Honest numbers and narrow markets still stand out.",
    chart: [20, 25, 33, 41, 52, 66, 75, 84]
  },
  {
    slug: "girl-math-pricing",
    title: "Girl math pricing explainers",
    category: "business",
    signalType: "format",
    region: "US",
    estimatedViews: "92M",
    popularityNow: 82,
    popularityPrevious: 30,
    engagementScore: 81,
    freshnessScore: 70,
    creatorFitScore: 83,
    insight: "Brands and creators are using playful math logic to explain pricing, savings and buying decisions.",
    analysis:
      "The format is familiar and highly remixable. It can make dry business concepts more memorable, especially when paired with captions and quick examples.",
    contentIdeas: [
      "Explain your offer using girl math logic",
      "Compare cheap vs. expensive tools with cost-per-use",
      "Make a pricing objections skit"
    ],
    opportunities: [
      "Useful for service providers and ecommerce brands",
      "Turns objections into entertaining education",
      "Easy to adapt across finance, fashion and software"
    ],
    risk: "Medium",
    saturation: "Needs a fresh niche angle because the base meme is already familiar.",
    chart: [26, 31, 39, 47, 56, 65, 74, 82]
  },
  {
    slug: "zone-two-desk-workers",
    title: "Zone 2 for desk workers",
    category: "fitness",
    signalType: "video",
    region: "US",
    estimatedViews: "41M",
    popularityNow: 76,
    popularityPrevious: 25,
    engagementScore: 72,
    freshnessScore: 77,
    creatorFitScore: 80,
    insight: "Low-intensity cardio is being reframed as an energy and longevity habit for people with desk jobs.",
    analysis:
      "The trend benefits from being simple and measurable. Creators win when they translate sports science into lunch-break routines and smartwatch examples.",
    contentIdeas: [
      "Explain Zone 2 with a smartwatch demo",
      "Create a lunch-break cardio plan",
      "Compare walking, cycling and incline treadmill"
    ],
    opportunities: [
      "Good fit for professionals with limited time",
      "Can connect to wearable reviews",
      "Evergreen education with recurring progress updates"
    ],
    risk: "Low",
    saturation: "Early enough for practical explainers to rank in TikTok search.",
    chart: [18, 22, 27, 35, 43, 54, 65, 76]
  },
  {
    slug: "pickleburn-recovery",
    title: "#PickleballRecovery",
    category: "sport",
    signalType: "hashtag",
    region: "US",
    estimatedViews: "39M",
    popularityNow: 72,
    popularityPrevious: 28,
    engagementScore: 68,
    freshnessScore: 79,
    creatorFitScore: 74,
    insight: "Pickleball content is shifting from how to play toward how to recover and avoid injury.",
    analysis:
      "The audience includes older players and new competitive hobbyists. Product demos and expert-backed routines can capture stronger intent than generic gameplay clips.",
    contentIdeas: [
      "Film a 10-minute post-match recovery routine",
      "Review braces, shoes and massage tools",
      "Interview a physio about common injuries"
    ],
    opportunities: [
      "Clear affiliate potential",
      "Underserved niche compared with general pickleball tips",
      "Local clubs can become distribution partners"
    ],
    risk: "Low",
    saturation: "Low saturation in recovery-specific TikTok content.",
    chart: [21, 24, 30, 38, 45, 55, 64, 72]
  },
  {
    slug: "anti-haul-beauty",
    title: "Anti-haul beauty",
    category: "lifestyle",
    signalType: "format",
    region: "US",
    estimatedViews: "167M",
    popularityNow: 83,
    popularityPrevious: 35,
    engagementScore: 85,
    freshnessScore: 66,
    creatorFitScore: 81,
    insight: "Beauty TikTok is rewarding creators who explain what not to buy and why.",
    analysis:
      "The format feels trustworthy in a crowded affiliate market. It creates debate while still allowing creators to recommend better alternatives.",
    contentIdeas: [
      "Share 10 products you would skip this month",
      "Compare viral products with cheaper staples",
      "Make a minimalist routine from existing items"
    ],
    opportunities: [
      "Builds audience trust quickly",
      "Works in beauty, fashion, tech and home niches",
      "Can be repeated monthly"
    ],
    risk: "Medium",
    saturation: "Moderate. Strong opinions and proof are needed.",
    chart: [25, 30, 39, 48, 57, 68, 76, 83]
  },
  {
    slug: "study-with-ai-voice",
    title: "Study with AI voice",
    category: "AI",
    signalType: "sound",
    region: "US",
    estimatedViews: "73M",
    popularityNow: 90,
    popularityPrevious: 26,
    engagementScore: 84,
    freshnessScore: 89,
    creatorFitScore: 87,
    insight: "Students are using AI voiceovers to make study routines feel like personal tutoring sessions.",
    analysis:
      "The trend is driven by exam pressure and the promise of personalized help. Safe, ethical study workflows outperform vague productivity claims.",
    contentIdeas: [
      "Build a study buddy prompt pack",
      "Show how to quiz yourself from lecture notes",
      "Compare AI tutoring apps for one subject"
    ],
    opportunities: [
      "High demand around exams and back-to-school periods",
      "Useful for templates, apps and course creators",
      "Can segment by subject and education level"
    ],
    risk: "Medium",
    saturation: "Fast-growing, with room for responsible and subject-specific guidance.",
    chart: [17, 23, 31, 43, 56, 71, 82, 90]
  },
  {
    slug: "deinfluencing-workwear",
    title: "Deinfluencing workwear",
    category: "fashion",
    signalType: "video",
    region: "US",
    estimatedViews: "64M",
    popularityNow: 79,
    popularityPrevious: 33,
    engagementScore: 76,
    freshnessScore: 74,
    creatorFitScore: 82,
    insight: "Fashion creators are pushing back on expensive office aesthetics with practical capsule wardrobes.",
    analysis:
      "The trend connects quiet luxury, budget pressure and trust-building anti-hauls. It works when creators name specific swaps and show real outfits.",
    contentIdeas: [
      "Build a workwear capsule under $300",
      "Share five office pieces not worth buying",
      "Style one affordable blazer five ways"
    ],
    opportunities: [
      "Affiliate content has a natural path to revenue",
      "Strong TikTok search opportunity around outfit formulas",
      "Good fit for short-form repurposing"
    ],
    risk: "Low",
    saturation: "Not saturated in practical, budget-specific formats.",
    chart: [30, 33, 39, 46, 54, 62, 71, 79]
  }
];

function clampScore(score: number) {
  return Math.max(0, Math.min(100, Math.round(score)));
}

function calculateGrowth(current: number, previous: number) {
  return Math.round(((current - previous) / Math.max(previous, 1)) * 100);
}

function calculateViralScore(trend: TikTokRawTrend) {
  const growthScore = Math.min(calculateGrowth(trend.popularityNow, trend.popularityPrevious) / 3, 100);

  return clampScore(
    growthScore * 0.35 +
      trend.engagementScore * 0.25 +
      trend.freshnessScore * 0.2 +
      trend.creatorFitScore * 0.2
  );
}

export function normalizeTikTokTrend(trend: TikTokRawTrend): Trend {
  return {
    id: trend.slug,
    name: trend.title,
    platform: "TikTok",
    category: trend.category,
    signalType: trend.signalType,
    region: trend.region,
    sourceName: "TikTok Creative Center mock",
    sourceUrl: TIKTOK_CREATIVE_CENTER_SOURCE_URL,
    sourceStatus: "demo",
    sourceType: "demo",
    createdAt: new Date().toISOString(),
    estimatedViews: trend.estimatedViews,
    growth: calculateGrowth(trend.popularityNow, trend.popularityPrevious),
    growthPercentage: `+${calculateGrowth(trend.popularityNow, trend.popularityPrevious)}%`,
    viralScore: calculateViralScore(trend),
    insight: trend.insight,
    shortInsight: trend.insight,
    analysis: trend.analysis,
    contentIdeas: trend.contentIdeas,
    opportunities: trend.opportunities,
    risk: trend.risk,
    saturation: trend.saturation,
    chart: trend.chart
  };
}

export function getMockTikTokTrends() {
  return mockCreativeCenterTrends.map(normalizeTikTokTrend);
}

function formatCompactCount(value: number | string | undefined) {
  if (typeof value === "string") {
    return value;
  }

  if (!value) {
    return "n/a";
  }

  if (value >= 1_000_000_000) {
    return `${Math.round(value / 100_000_000) / 10}B`;
  }

  if (value >= 1_000_000) {
    return `${Math.round(value / 100_000) / 10}M`;
  }

  if (value >= 1_000) {
    return `${Math.round(value / 100) / 10}K`;
  }

  return String(value);
}

function toSignalType(value: string | undefined): TrendSignalType {
  if (value === "sound" || value === "format" || value === "creator" || value === "video") {
    return value;
  }

  return "hashtag";
}

function normalizeApifyItem(item: ApifyTikTokTrendItem, index: number): Trend {
  const name = item.name ?? item.title ?? item.hashtagName ?? item.trendName ?? `TikTok trend ${index + 1}`;
  const numericGrowth = Number(item.growth);
  const growth = Number.isFinite(numericGrowth) ? Math.round(numericGrowth) : Math.max(18, 220 - index * 11);
  const viralScore = clampScore(96 - index * 3);

  return {
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    name: name.startsWith("#") || item.type !== "hashtag" ? name : `#${name}`,
    platform: "TikTok",
    category: "lifestyle",
    signalType: toSignalType(item.type),
    region: item.country ?? item.region ?? "US",
    sourceName: "Apify TikTok Trends",
    sourceUrl: "https://apify.com/eunit/tiktok-trends-scraper",
    sourceStatus: "live",
    sourceType: "live",
    createdAt: new Date().toISOString(),
    estimatedViews: formatCompactCount(item.views ?? item.viewCount ?? item.posts),
    growth,
    growthPercentage: `+${growth}%`,
    viralScore,
    insight: "Live TikTok provider data detected. Add AI enrichment to explain why this signal is moving.",
    shortInsight: "Live TikTok provider data detected. Add AI enrichment to explain why this signal is moving.",
    analysis:
      "This trend came from a provider ingestion route. The next production step is to enrich it with category classification, creator-fit scoring and AI-generated content ideas.",
    contentIdeas: [
      `Create a fast explainer around ${name}`,
      `Remix ${name} for your niche`,
      `Compare this trend with a related TikTok format`
    ],
    opportunities: [
      "Fresh source-backed signal",
      "Good candidate for daily trend monitoring",
      "Ready for AI enrichment and snapshot storage"
    ],
    risk: index < 3 ? "Medium" : "Low",
    saturation: "Provider data needs snapshot history before saturation can be judged confidently.",
    chart: [18, 24, 32, 41, 53, 66, 78, viralScore]
  };
}

function categoryFromTikTokName(name: string): Category {
  const normalized = name.toLowerCase();

  if (/(ai|chatgpt|robot|tech|coding|software)/.test(normalized)) {
    return "AI / Tech";
  }

  if (/(fit|gym|run|workout|health)/.test(normalized)) {
    return "Fitness";
  }

  if (/(style|fashion|outfit|beauty|makeup|hair)/.test(normalized)) {
    return "Fashion";
  }

  if (/(nba|football|soccer|tennis|sport|f1|ufc)/.test(normalized)) {
    return "Sport";
  }

  if (/(startup|business|money|sidehustle|marketing)/.test(normalized)) {
    return "Business";
  }

  if (/(movie|music|song|celebrity|show|meme)/.test(normalized)) {
    return "Entertainment";
  }

  return "Social Media";
}

function normalizeCreativeCenterItem(item: CreativeCenterTrendItem, index: number): Trend {
  const rawName = item.hashtag_name ?? item.hashtagName ?? item.name ?? item.title ?? `TikTok trend ${index + 1}`;
  const name = rawName.startsWith("#") ? rawName : `#${rawName}`;
  const rank = item.rank ?? index + 1;
  const rankDiff = item.rank_diff ?? item.rankDiff ?? 0;
  const popularity = item.popularity_score ?? item.popularityScore ?? item.popularity ?? Math.max(45, 98 - index * 3);
  const growth = Math.round(clampScore(80 + Math.max(rankDiff, 0) * 8 + Math.max(20 - rank, 0) * 3));
  const viralScore = clampScore(popularity);
  const chart = item.trend?.length ? item.trend.slice(-8).map(clampScore) : [18, 25, 34, 45, 57, 69, 82, viralScore];

  return {
    id: `tiktok-${rawName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`,
    name,
    platform: "TikTok",
    category: categoryFromTikTokName(rawName),
    signalType: "hashtag",
    region: item.country_code ?? item.countryCode ?? "US",
    sourceName: "TikTok Creative Center",
    sourceUrl: TIKTOK_CREATIVE_CENTER_SOURCE_URL,
    sourceStatus: "live",
    sourceType: "live",
    createdAt: new Date().toISOString(),
    estimatedViews: formatCompactCount(item.view_count ?? item.viewCount ?? item.video_count ?? item.videoCount),
    growth,
    growthPercentage: `+${growth}%`,
    viralScore,
    insight: `${name} is appearing in TikTok Creative Center trend data, making it a useful short-form signal to watch.`,
    shortInsight: `${name} is appearing in TikTok Creative Center trend data, making it a useful short-form signal to watch.`,
    analysis:
      "This trend comes from TikTok Creative Center data. TrendRadar can enrich it further once historical snapshots are stored.",
    contentIdeas: [
      `Create a short explainer around ${name}`,
      `Remix ${name} for a niche audience`,
      `Compare ${name} with a related TikTok format`
    ],
    opportunities: [
      "Useful for creator prompts and short-form ideation",
      "Good candidate for daily monitoring",
      "Can be combined with Google Trends for cross-platform validation"
    ],
    risk: rank <= 5 ? "Medium" : "Low",
    saturation: rank <= 5 ? "Already prominent on TikTok; use a specific angle." : "Still worth testing with niche hooks.",
    chart
  };
}

async function fetchTikTokTrendsFromCreativeCenter() {
  const response = await fetch(CREATIVE_CENTER_HASHTAG_URL, {
    headers: {
      Accept: "application/json",
      Referer: TIKTOK_CREATIVE_CENTER_SOURCE_URL,
      "User-Agent": "Mozilla/5.0 TrendRadar/0.4 TikTok trends probe"
    },
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 * 30 }
  });

  if (!response.ok) {
    throw new Error(`TikTok Creative Center returned HTTP ${response.status}.`);
  }

  const payload = (await response.json()) as TikTokCreativeCenterResponse;

  if (payload.code && payload.code !== 0) {
    throw new Error(`TikTok Creative Center returned ${payload.code}: ${payload.msg ?? "no message"}.`);
  }

  const items = payload.data?.list ?? payload.data?.hashtags ?? payload.data?.materials ?? [];
  const trends = items.slice(0, 20).map(normalizeCreativeCenterItem);

  if (trends.length === 0) {
    throw new Error("TikTok Creative Center returned no trend items.");
  }

  return trends;
}

async function fetchTikTokTrendsFromApify() {
  const token = process.env.APIFY_TOKEN;
  const actorId = process.env.APIFY_TIKTOK_ACTOR_ID ?? "automation-lab~tiktok-trends-scraper";

  if (!token) {
    throw new Error("APIFY_TOKEN is not configured.");
  }

  const response = await fetch(`https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items?token=${token}`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      countryCode: process.env.TIKTOK_TRENDS_COUNTRY ?? "US",
      maxResults: Number(process.env.TIKTOK_TRENDS_LIMIT ?? 20),
      period: Number(process.env.TIKTOK_TRENDS_PERIOD ?? 7),
      trendType: process.env.TIKTOK_TRENDS_TYPE ?? "hashtag"
    }),
    next: { revalidate: 60 * 60 }
  });

  if (!response.ok) {
    throw new Error(`Apify TikTok provider returned HTTP ${response.status}.`);
  }

  const items = (await response.json()) as ApifyTikTokTrendItem[];
  const trends = items.slice(0, 20).map(normalizeApifyItem);

  if (trends.length === 0) {
    throw new Error("Apify TikTok provider returned no items.");
  }

  return trends;
}

export async function fetchTikTokTrends() {
  const errors: string[] = [];
  const hasConfiguredProvider = Boolean(process.env.APIFY_TOKEN);

  try {
    const trends = await fetchTikTokTrendsFromCreativeCenter();

    return {
      source: "creative-center",
      mode: "live",
      fetchedAt: new Date().toISOString(),
      errors,
      trends
    } satisfies TikTokTrendsResult;
  } catch (error) {
    errors.push(error instanceof Error ? error.message : "TikTok Creative Center failed.");
  }

  try {
    const trends = await fetchTikTokTrendsFromApify();

    return {
      source: "apify",
      mode: "live",
      fetchedAt: new Date().toISOString(),
      warning: "TikTok Creative Center was unavailable, so TrendRadar used the configured TikTok provider.",
      errors,
      trends
    } satisfies TikTokTrendsResult;
  } catch (error) {
    errors.push(error instanceof Error ? error.message : "Configured TikTok provider failed.");
  }

  return {
    source: "demo-fallback",
    mode: hasConfiguredProvider ? "error" : "fallback",
    fetchedAt: new Date().toISOString(),
    warning: hasConfiguredProvider
      ? "TikTok live provider is configured but failed. Showing TikTok demo fallback trends."
      : "TikTok live provider is not configured yet.",
    errors,
    trends: getMockTikTokTrends()
  } satisfies TikTokTrendsResult;
}
