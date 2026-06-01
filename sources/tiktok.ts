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
    sourceUrl: "https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/mobile/en",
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
    sourceStatus: "demo",
    sourceType: "demo",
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

export async function fetchTikTokTrendsFromApify() {
  const token = process.env.APIFY_TOKEN;
  const actorId = process.env.APIFY_TIKTOK_ACTOR_ID ?? "eunit~tiktok-trends-scraper";

  if (!token) {
    return getMockTikTokTrends();
  }

  const response = await fetch(`https://api.apify.com/v2/acts/${actorId}/run-sync-get-dataset-items?token=${token}`, {
    method: "POST",
    headers: {
      "content-type": "application/json"
    },
    body: JSON.stringify({
      country: process.env.TIKTOK_TRENDS_COUNTRY ?? "US",
      type: process.env.TIKTOK_TRENDS_TYPE ?? "hashtag",
      limit: Number(process.env.TIKTOK_TRENDS_LIMIT ?? 20)
    }),
    next: { revalidate: 60 * 60 }
  });

  if (!response.ok) {
    return getMockTikTokTrends();
  }

  const items = (await response.json()) as ApifyTikTokTrendItem[];
  return items.slice(0, 20).map(normalizeApifyItem);
}
