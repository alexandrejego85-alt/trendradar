"use client";

import { useEffect, useMemo, useState } from "react";
import { TrendCard } from "@/components/TrendCard";
import { TrendFilters, type SourceFilter } from "@/components/TrendFilters";
import type { Category, Platform, Trend } from "@/types/trend";

type SourceKey = "reddit" | "google" | "hackerNews" | "tiktok" | "demo";
type SourceStatus = "IDLE" | "LIVE" | "CACHED" | "FALLBACK" | "ERROR" | "DEMO";

type TrendsDashboardProps = {
  trends: Trend[];
  categories: Category[];
  platforms: Platform[];
};

type RedditPayload = {
  source?: "reddit" | "hacker-news-backup" | "demo-fallback";
  fetchedAt?: string;
  error?: string;
  warning?: string;
  trends: Trend[];
};

type GooglePayload = {
  source?: "google-trends";
  mode?: "live" | "cached" | "demo";
  fetchedAt?: string;
  warning?: string;
  trends: Trend[];
};

type TikTokPayload = {
  source?: "creative-center" | "apify" | "demo-fallback";
  mode?: "live" | "fallback" | "error";
  fetchedAt?: string;
  warning?: string;
  errors?: string[];
  trends: Trend[];
};

export function TrendsDashboard({ trends, categories, platforms }: TrendsDashboardProps) {
  const [visibleTrends, setVisibleTrends] = useState(trends);
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | Category>("all");
  const [selectedPlatform, setSelectedPlatform] = useState<"all" | SourceFilter>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [sourceStatuses, setSourceStatuses] = useState<Record<SourceKey, SourceStatus>>({
    reddit: "IDLE",
    google: "IDLE",
    hackerNews: "IDLE",
    tiktok: "IDLE",
    demo: "DEMO"
  });

  async function fetchRedditTrends(forceFailure = false) {
    const response = await fetch(forceFailure ? "/api/reddit-trends?fail=1" : "/api/reddit-trends");

    if (!response.ok) {
      throw new Error("Reddit failed");
    }

    return (await response.json()) as RedditPayload;
  }

  async function fetchGoogleTrends(forceFailure = false) {
    const response = await fetch(forceFailure ? "/api/google-trends?fail=1" : "/api/google-trends");

    if (!response.ok) {
      throw new Error("Google Trends failed");
    }

    return (await response.json()) as GooglePayload;
  }

  async function fetchTikTokTrends(forceFailure = false) {
    const response = await fetch(forceFailure ? "/api/trends/tiktok?fail=1" : "/api/trends/tiktok");

    if (!response.ok) {
      throw new Error("TikTok failed");
    }

    return (await response.json()) as TikTokPayload;
  }

  async function refreshRedditOnly(forceFailure = false) {
    setIsRefreshing(true);
    setError(null);

    try {
      const reddit = await fetchRedditTrends(forceFailure);
      const redditIsDemo = reddit.source === "demo-fallback";
      setVisibleTrends(reddit.trends);
      setSourceStatuses({
        reddit: reddit.source === "reddit" ? "LIVE" : "FALLBACK",
        google: "IDLE",
        hackerNews: reddit.source === "hacker-news-backup" ? "LIVE" : "IDLE",
        tiktok: "IDLE",
        demo: redditIsDemo ? "DEMO" : "IDLE"
      });
      setError(reddit.warning ?? reddit.error ?? (redditIsDemo ? "Reddit failed, showing demo fallback trends." : null));
      setLastUpdated(reddit.fetchedAt ?? new Date().toISOString());
    } catch {
      setVisibleTrends(trends);
      setSourceStatuses({ reddit: "FALLBACK", google: "IDLE", hackerNews: "IDLE", tiktok: "IDLE", demo: "DEMO" });
      setError("Live Reddit refresh failed, so TrendRadar is showing demo fallback trends.");
      setLastUpdated(new Date().toISOString());
    } finally {
      setQuery("");
      setSelectedCategory("all");
      setSelectedPlatform("all");
      setIsRefreshing(false);
    }
  }

  async function refreshAllSources(forceFailure = false) {
    setIsRefreshing(true);
    setError(null);

    const [redditResult, googleResult, tikTokResult] = await Promise.allSettled([
      fetchRedditTrends(forceFailure),
      fetchGoogleTrends(forceFailure),
      fetchTikTokTrends(forceFailure)
    ]);

    const nextTrends: Trend[] = [];
    const nextStatuses: Record<SourceKey, SourceStatus> = {
      reddit: "FALLBACK",
      google: "FALLBACK",
      hackerNews: "IDLE",
      tiktok: "FALLBACK",
      demo: "DEMO"
    };
    const messages: string[] = [];

    if (redditResult.status === "fulfilled") {
      if (redditResult.value.source === "demo-fallback") {
        nextStatuses.reddit = "FALLBACK";
        nextStatuses.hackerNews = "FALLBACK";
        messages.push(redditResult.value.error ?? "Reddit failed, demo fallback is included.");
      } else if (redditResult.value.source === "hacker-news-backup") {
        nextStatuses.reddit = "FALLBACK";
        nextStatuses.hackerNews = "LIVE";
        nextTrends.push(...redditResult.value.trends);
        messages.push(
          redditResult.value.warning ?? "Reddit failed, so Hacker News live discussion trends are included instead."
        );
      } else {
        nextStatuses.reddit = "LIVE";
        nextTrends.push(...redditResult.value.trends);
      }
    } else {
      messages.push("Reddit failed.");
    }

    if (googleResult.status === "fulfilled") {
      nextStatuses.google =
        googleResult.value.mode === "cached" ? "CACHED" : googleResult.value.mode === "demo" ? "FALLBACK" : "LIVE";
      nextTrends.push(...googleResult.value.trends);

      if (googleResult.value.warning) {
        messages.push(googleResult.value.warning);
      }
    } else {
      messages.push("Google Trends failed.");
    }

    if (tikTokResult.status === "fulfilled") {
      nextStatuses.tiktok =
        tikTokResult.value.mode === "live" ? "LIVE" : tikTokResult.value.mode === "error" ? "ERROR" : "FALLBACK";

      if (tikTokResult.value.mode === "live") {
        nextTrends.push(...tikTokResult.value.trends);
      }

      if (tikTokResult.value.warning) {
        messages.push(tikTokResult.value.warning);
      }
    } else {
      messages.push("TikTok failed.");
    }

    // Always keep demo trends available in V3 so the dashboard never goes empty.
    nextTrends.push(...trends);

    setVisibleTrends(nextTrends.sort((a, b) => b.viralScore - a.viralScore));
    setSourceStatuses(nextStatuses);
    setError(messages.length > 0 ? messages.join(" ") : null);
    setLastUpdated(new Date().toISOString());
    setQuery("");
    setSelectedCategory("all");
    setSelectedPlatform("all");
    setIsRefreshing(false);
  }

  useEffect(() => {
    void refreshAllSources();
    // Run once on page load so at least one real source can show LIVE without a manual click.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredTrends = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return visibleTrends.filter((trend) => {
      const matchesCategory = selectedCategory === "all" || trend.category === selectedCategory;
      const matchesPlatform =
        selectedPlatform === "all" ||
        trend.platform === selectedPlatform ||
        (selectedPlatform === "Cached" && trend.sourceStatus === "cached") ||
        (selectedPlatform === "Demo" && trend.sourceStatus === "demo");
      const searchableText = [trend.name, trend.insight, trend.shortInsight, trend.category, trend.platform, ...trend.contentIdeas]
        .join(" ")
        .toLowerCase();
      const matchesQuery = normalizedQuery.length === 0 || searchableText.includes(normalizedQuery);

      return matchesCategory && matchesPlatform && matchesQuery;
    });
  }, [visibleTrends, query, selectedCategory, selectedPlatform]);

  const activeCategories = useMemo(
    () => Array.from(new Set([...categories, ...visibleTrends.map((trend) => trend.category)])),
    [categories, visibleTrends]
  );

  const activePlatforms = useMemo<SourceFilter[]>(
    () =>
      Array.from(
        new Set<SourceFilter>([
          ...platforms,
          ...visibleTrends.map((trend) => trend.platform),
          ...(visibleTrends.some((trend) => trend.sourceStatus === "cached") ? (["Cached"] as const) : []),
          "Demo"
        ])
      ),
    [platforms, visibleTrends]
  );

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Multi-source radar</p>
            <p className="mt-1 text-sm text-white/50">
              Pulls Google Trends, TikTok, Reddit beta, Hacker News backup and demo fallback trends into one feed.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-3 md:min-w-[520px]">
            <button
              type="button"
              onClick={() => refreshAllSources()}
              disabled={isRefreshing}
              className="min-h-12 rounded-full bg-radar-mint px-4 py-3 text-sm font-bold leading-tight text-radar-ink transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isRefreshing ? "Refreshing..." : "Refresh all sources"}
            </button>
            <button
              type="button"
              onClick={() => refreshRedditOnly()}
              disabled={isRefreshing}
              className="min-h-12 rounded-full border border-white/12 px-4 py-3 text-sm font-semibold leading-tight text-white/75 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              Refresh Reddit only
            </button>
            <button
              type="button"
              onClick={() => refreshAllSources(true)}
              disabled={isRefreshing}
              className="min-h-12 rounded-full border border-white/12 px-4 py-3 text-sm font-semibold leading-tight text-white/75 transition hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              Test fallback
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-6">
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">Reddit</p>
            <p className="mt-1 font-semibold text-white">{sourceStatuses.reddit}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">Google Trends</p>
            <p className="mt-1 font-semibold text-white">{sourceStatuses.google}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">Hacker News</p>
            <p className="mt-1 font-semibold text-white">{sourceStatuses.hackerNews}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">TikTok</p>
            <p className="mt-1 font-semibold text-white">{sourceStatuses.tiktok}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">Demo</p>
            <p className="mt-1 font-semibold text-white">{sourceStatuses.demo}</p>
          </div>
          <div className="rounded-xl border border-white/8 bg-black/20 p-3">
            <p className="text-white/38">Last updated</p>
            <p className="mt-1 font-semibold text-white">{lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : "Not yet"}</p>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-2xl border border-radar-amber/25 bg-radar-amber/10 px-4 py-3 text-sm text-radar-amber">
          {error}
        </div>
      )}

      <TrendFilters
        categories={activeCategories}
        platforms={activePlatforms}
        selectedCategory={selectedCategory}
        selectedPlatform={selectedPlatform}
        query={query}
        onCategoryChange={setSelectedCategory}
        onPlatformChange={setSelectedPlatform}
        onQueryChange={setQuery}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-white/55">
          Showing <span className="font-semibold text-white">{filteredTrends.length}</span> trend
          {filteredTrends.length === 1 ? "" : "s"}
        </p>
        <p className="text-sm text-white/35">Sorted by viral score</p>
      </div>

      {filteredTrends.length > 0 ? (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredTrends.map((trend) => (
            <TrendCard key={trend.id} trend={trend} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-10 text-center">
          <p className="text-lg font-semibold text-white">No trend found</p>
          <p className="mt-2 text-sm text-white/55">Try another search, category or source.</p>
        </div>
      )}
    </div>
  );
}
