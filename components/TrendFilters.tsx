"use client";

import type { Category, Platform } from "@/types/trend";

export type SourceFilter = Platform | "Cached" | "Demo";

type TrendFiltersProps = {
  categories: Category[];
  platforms: SourceFilter[];
  selectedCategory: "all" | Category;
  selectedPlatform: "all" | SourceFilter;
  query: string;
  onCategoryChange: (category: "all" | Category) => void;
  onPlatformChange: (platform: "all" | SourceFilter) => void;
  onQueryChange: (query: string) => void;
};

export function TrendFilters({
  categories,
  platforms,
  selectedCategory,
  selectedPlatform,
  query,
  onCategoryChange,
  onPlatformChange,
  onQueryChange
}: TrendFiltersProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur">
      <div className="grid gap-3 md:grid-cols-[1fr_220px_220px]">
        <label className="block">
          <span className="sr-only">Search trends</span>
          <input
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            placeholder="Search trends, insights or ideas..."
            className="h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-radar-mint/60"
          />
        </label>

        <label className="block">
          <span className="sr-only">Filter by category</span>
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value as "all" | Category)}
            className="h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none transition focus:border-radar-mint/60"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Filter by platform</span>
          <select
            value={selectedPlatform}
            onChange={(event) => onPlatformChange(event.target.value as "all" | SourceFilter)}
            className="h-12 w-full rounded-xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none transition focus:border-radar-mint/60"
          >
            <option value="all">All platforms</option>
            {platforms.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mt-3 text-xs text-white/40">Search filters currently loaded trends.</p>
    </section>
  );
}
