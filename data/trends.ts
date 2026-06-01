import { getMockTikTokTrends } from "@/sources/tiktok";
import type { Category, Platform, Trend } from "@/types/trend";

// Demo fallback data. The /trends page can replace this with live Reddit trends.
export const trends: Trend[] = getMockTikTokTrends();

export const platforms: Platform[] = ["Reddit", "Google Trends", "Hacker News", "TikTok"];
export const categories: Category[] = [
  "AI / Tech",
  "Social Media",
  "Business",
  "Fitness",
  "Sport",
  "Fashion",
  "Entertainment",
  "News",
  "Lifestyle",
  "fitness",
  "AI",
  "lifestyle",
  "business",
  "meme",
  "sport",
  "fashion"
];

export function getTrendById(id: string) {
  return trends.find((trend) => trend.id === id);
}
