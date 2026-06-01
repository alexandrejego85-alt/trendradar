import { NextResponse } from "next/server";
import { fetchTikTokTrendsFromApify, getMockTikTokTrends } from "@/sources/tiktok";

export async function GET() {
  const hasProviderToken = Boolean(process.env.APIFY_TOKEN);
  const trends = hasProviderToken ? await fetchTikTokTrendsFromApify() : getMockTikTokTrends();

  return NextResponse.json({
    source: hasProviderToken ? "apify" : "mock",
    connected: hasProviderToken,
    trends
  });
}
