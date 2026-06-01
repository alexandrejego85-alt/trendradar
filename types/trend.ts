export type Platform = "TikTok" | "YouTube" | "Reddit" | "Google Trends" | "Hacker News";

export type Category =
  | "fitness"
  | "AI"
  | "lifestyle"
  | "business"
  | "meme"
  | "sport"
  | "fashion"
  | "AI / Tech"
  | "Social Media"
  | "Business"
  | "Fitness"
  | "Sport"
  | "Fashion"
  | "Entertainment"
  | "News"
  | "Lifestyle";

export type TrendSignalType = "hashtag" | "sound" | "format" | "creator" | "video" | "post";

export type TrendSourceStatus = "live" | "cached" | "demo";

export type Trend = {
  id: string;
  name: string;
  platform: Platform;
  category: Category;
  signalType: TrendSignalType;
  sourceStatus: TrendSourceStatus;
  sourceType: TrendSourceStatus;
  sourceName: string;
  sourceUrl: string;
  createdAt: string;
  region: string;
  estimatedViews: string;
  growth: number;
  growthPercentage: string;
  viralScore: number;
  insight: string;
  shortInsight: string;
  analysis: string;
  contentIdeas: string[];
  opportunities: string[];
  risk: "Low" | "Medium" | "High";
  saturation: string;
  chart: number[];
};
