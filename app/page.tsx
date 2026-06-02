import Link from "next/link";
import { TrendCard } from "@/components/TrendCard";
import { trends } from "@/data/trends";

export default function HomePage() {
  const featuredTrends = trends.slice(0, 6);

  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="radar-grid absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid min-h-[calc(100vh-74px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-radar-mint/25 bg-radar-mint/10 px-4 py-2 text-sm font-semibold text-radar-mint">
              Internet momentum intelligence
            </div>
            <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white md:text-7xl">
              Spot internet trends before they explode
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68">
              TrendRadar tracks live web signals from Google Trends, TikTok, Hacker News and Reddit when available, then turns them into clear creator opportunities.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/trends"
                className="rounded-full bg-radar-mint px-6 py-3 text-center text-sm font-bold text-radar-ink shadow-glow transition hover:brightness-110"
              >
                Explore trends
              </Link>
              <a
                href="#featured"
                className="rounded-full border border-white/12 px-6 py-3 text-center text-sm font-bold text-white transition hover:border-white/25"
              >
                View samples
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-glow backdrop-blur">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-white">Radar pulse</p>
                <p className="text-xs text-white/45">Top signals this week</p>
              </div>
              <span className="rounded-full border border-radar-amber/30 bg-radar-amber/10 px-3 py-1 text-xs font-semibold text-radar-amber">
                {trends.length} tracked
              </span>
            </div>
            <div className="space-y-3">
              {trends.slice(0, 4).map((trend) => (
                <Link
                  href={`/trends/${trend.id}`}
                  key={trend.id}
                  className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/20 p-4 transition hover:border-radar-mint/35"
                >
                  <div>
                    <p className="font-semibold text-white">{trend.name}</p>
                    <p className="text-sm text-white/45">{trend.signalType} · {trend.category} · {trend.estimatedViews}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-radar-mint">+{trend.growth}%</p>
                    <p className="text-xs text-white/45">{trend.viralScore}/100</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="featured" className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-radar-mint">Trend feed</p>
            <h2 className="mt-3 text-3xl font-bold text-white md:text-4xl">Six signals worth watching now</h2>
          </div>
          <Link className="text-sm font-semibold text-radar-mint hover:text-white" href="/trends">
            Open full dashboard
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featuredTrends.map((trend) => (
            <TrendCard key={trend.id} trend={trend} compact />
          ))}
        </div>
      </section>
    </main>
  );
}
