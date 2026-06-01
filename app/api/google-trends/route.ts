import { NextResponse } from "next/server";
import {
  getDemoGoogleTrends,
  googleTrendSignalsToTrends,
  parseGoogleTrendsRss
} from "@/lib/googleTrendsToTrends";
import type { Trend } from "@/types/trend";

const GOOGLE_TRENDS_RSS_URL = "https://trends.google.com/trending/rss?geo=US";

let cachedGoogleTrends: {
  fetchedAt: string;
  trends: Trend[];
} | null = null;

function markAsCached(trends: Trend[]) {
  return trends.map((trend) => ({
    ...trend,
    sourceStatus: "cached" as const,
    sourceType: "cached" as const,
    sourceName: `${trend.sourceName} cache`
  }));
}

export async function GET(request: Request) {
  const url = new URL(request.url);

  // Handy manual fallback test: /api/google-trends?fail=1
  if (url.searchParams.get("fail") === "1") {
    return NextResponse.json({ error: "Forced Google Trends failure for fallback testing." }, { status: 503 });
  }

  try {
    const response = await fetch(GOOGLE_TRENDS_RSS_URL, {
      headers: {
        "User-Agent": "TrendRadar/0.35 (trend detection MVP; local-dev)"
      },
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 60 * 10 }
    });

    if (!response.ok) {
      throw new Error(`Google Trends RSS returned ${response.status}`);
    }

    const xml = await response.text();
    const signals = parseGoogleTrendsRss(xml, "live");
    const trends = googleTrendSignalsToTrends(signals)
      .sort((a, b) => b.viralScore - a.viralScore)
      .slice(0, 20);

    if (trends.length === 0) {
      throw new Error("Google Trends RSS returned no trend items.");
    }

    cachedGoogleTrends = {
      fetchedAt: new Date().toISOString(),
      trends
    };

    return NextResponse.json({
      source: "google-trends",
      mode: "live",
      fetchedAt: cachedGoogleTrends.fetchedAt,
      trends
    });
  } catch (error) {
    if (cachedGoogleTrends) {
      return NextResponse.json({
        source: "google-trends",
        mode: "cached",
        fetchedAt: cachedGoogleTrends.fetchedAt,
        warning: error instanceof Error ? error.message : "Google Trends live fetch failed.",
        trends: markAsCached(cachedGoogleTrends.trends)
      });
    }

    return NextResponse.json({
      source: "google-trends",
      mode: "demo",
      fetchedAt: new Date().toISOString(),
      warning: error instanceof Error ? error.message : "Google Trends live fetch failed.",
      trends: getDemoGoogleTrends()
    });
  }
}
