import { NextResponse } from "next/server";
import { fetchTikTokTrends } from "@/sources/tiktok";

export async function GET(request: Request) {
  const url = new URL(request.url);

  // Handy manual fallback test: /api/trends/tiktok?fail=1
  if (url.searchParams.get("fail") === "1") {
    return NextResponse.json({ error: "Forced TikTok failure for fallback testing." }, { status: 503 });
  }

  const result = await fetchTikTokTrends();

  return NextResponse.json({
    source: result.source,
    mode: result.mode,
    fetchedAt: result.fetchedAt,
    warning: result.warning,
    errors: result.errors,
    connected: result.mode === "live",
    trends: result.trends
  });
}
