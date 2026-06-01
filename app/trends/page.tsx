import { TrendsDashboard } from "./TrendsDashboard";
import { categories, platforms, trends } from "@/data/trends";

export default function TrendsPage() {
  const sortedTrends = [...trends].sort((a, b) => b.viralScore - a.viralScore);

  return (
    <main className="mx-auto max-w-7xl px-5 py-12">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-radar-mint">Trend radar dashboard</p>
        <h1 className="mt-3 text-4xl font-black text-white md:text-6xl">Find your next content angle</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-white/62">
          Mix live search momentum, discussion signals and demo fallback data in one radar.
        </p>
      </div>

      <TrendsDashboard trends={sortedTrends} categories={categories} platforms={platforms} />
    </main>
  );
}
