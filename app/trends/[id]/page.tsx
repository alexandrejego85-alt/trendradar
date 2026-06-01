import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveTrendButton } from "@/components/SaveTrendButton";
import { TrendChart } from "@/components/TrendChart";
import { ViralScoreBadge } from "@/components/ViralScoreBadge";
import { getTrendById, trends } from "@/data/trends";
import { categoryBadgeClass, platformBadgeClass } from "@/lib/styles";

type TrendDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return trends.map((trend) => ({ id: trend.id }));
}

export default async function TrendDetailPage({ params }: TrendDetailPageProps) {
  const { id } = await params;
  const trend = getTrendById(id);

  if (!trend) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-7xl px-5 py-12">
      <Link href="/trends" className="text-sm font-semibold text-radar-mint hover:text-white">
        Back to dashboard
      </Link>

      <section className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${platformBadgeClass(trend.platform)}`}>
              {trend.platform}
            </span>
            <span className="rounded-full border border-radar-mint/25 bg-radar-mint/10 px-3 py-1 text-xs font-medium text-radar-mint">
              {trend.signalType}
            </span>
            <span className={`rounded-full border px-3 py-1 text-xs font-medium ${categoryBadgeClass(trend.category)}`}>
              {trend.category}
            </span>
          </div>
          <h1 className="text-4xl font-black leading-tight text-white md:text-6xl">{trend.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/65">{trend.insight}</p>
        </div>

        <aside className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 shadow-glow backdrop-blur">
          <ViralScoreBadge score={trend.viralScore} size="lg" />
          <div className="mt-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/8 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Growth</p>
              <p className="mt-2 text-2xl font-black text-radar-mint">+{trend.growth}%</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Risk</p>
              <p className="mt-2 text-2xl font-black text-white">{trend.risk}</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Views</p>
              <p className="mt-2 text-2xl font-black text-white">{trend.estimatedViews}</p>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/20 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Region</p>
              <p className="mt-2 text-2xl font-black text-white">{trend.region}</p>
            </div>
          </div>
          <SaveTrendButton />
        </aside>
      </section>

      <section className="mt-10 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
        <TrendChart values={trend.chart} />

        <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-radar-mint">TikTok AI analysis</p>
          <p className="mt-4 leading-7 text-white/68">{trend.analysis}</p>
          <div className="mt-5 rounded-xl border border-white/8 bg-black/20 p-4 text-sm text-white/58">
            Source adapter: {trend.sourceName}. Ready to connect to a Creative Center or Apify ingestion job.
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.045] p-6">
          <h2 className="text-2xl font-bold text-white">Creator opportunities</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {trend.opportunities.map((opportunity) => (
              <div key={opportunity} className="rounded-xl border border-white/8 bg-black/20 p-4 text-sm leading-6 text-white/70">
                {opportunity}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6">
          <h2 className="text-2xl font-bold text-white">Saturation risk</h2>
          <p className="mt-4 leading-7 text-white/68">{trend.saturation}</p>
        </div>
      </section>

      <section className="mt-8 rounded-2xl border border-white/10 bg-white/[0.045] p-6">
        <h2 className="text-2xl font-bold text-white">Content ideas</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {trend.contentIdeas.map((idea) => (
            <div key={idea} className="rounded-xl border border-white/8 bg-black/20 p-4 text-sm leading-6 text-white/72">
              {idea}
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
