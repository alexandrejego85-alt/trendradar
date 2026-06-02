import Link from "next/link";
import type { Trend } from "@/types/trend";
import { categoryBadgeClass, platformBadgeClass } from "@/lib/styles";
import { ViralScoreBadge } from "./ViralScoreBadge";

type TrendCardProps = {
  trend: Trend;
  compact?: boolean;
};

export function TrendCard({ trend, compact = false }: TrendCardProps) {
  const href = trend.sourceStatus === "demo" ? `/trends/${trend.id}` : trend.sourceUrl;
  const isExternal = trend.sourceStatus !== "demo";

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.045] p-5 shadow-glow backdrop-blur transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.065]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-3 flex flex-wrap gap-2">
            <span
              className={
                trend.sourceStatus === "live"
                  ? "rounded-full border border-emerald-300/35 bg-emerald-300/12 px-3 py-1 text-xs font-semibold text-emerald-200"
                  : trend.sourceStatus === "cached"
                    ? "rounded-full border border-amber-300/35 bg-amber-300/12 px-3 py-1 text-xs font-semibold text-amber-200"
                    : "rounded-full border border-white/14 bg-white/8 px-3 py-1 text-xs font-semibold text-white/60"
              }
            >
              {trend.sourceStatus === "live"
                ? "LIVE"
                : trend.sourceStatus === "cached"
                  ? "CACHED"
                  : "DEMO"}
            </span>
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
          <h3 className="text-xl font-semibold text-white">{trend.name}</h3>
        </div>
        <div className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-sm font-bold text-emerald-200">
          +{trend.growth}%
        </div>
      </div>

      <div className="mt-5">
        <ViralScoreBadge score={trend.viralScore} />
      </div>

      <p className="mt-5 text-sm leading-6 text-white/68">{trend.insight}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl border border-white/8 bg-black/18 px-3 py-2">
          <p className="text-xs uppercase tracking-[0.16em] text-white/35">
            {trend.platform === "Reddit" ? "Signal" : "Views"}
          </p>
          <p className="mt-1 font-semibold text-white">{trend.estimatedViews}</p>
        </div>
        <div className="rounded-xl border border-white/8 bg-black/18 px-3 py-2">
          <p className="text-xs uppercase tracking-[0.16em] text-white/35">
            {trend.platform === "Reddit" ? "Source" : "Region"}
          </p>
          <p className="mt-1 font-semibold text-white">{trend.region}</p>
        </div>
      </div>

      {!compact && (
        <div className="mt-5 space-y-2">
          {trend.contentIdeas.map((idea) => (
            <div key={idea} className="rounded-xl border border-white/8 bg-black/18 px-3 py-2 text-sm text-white/72">
              {idea}
            </div>
          ))}
        </div>
      )}

      <Link
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        className="mt-6 inline-flex w-fit items-center rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white transition group-hover:border-radar-mint/50 group-hover:text-radar-mint"
      >
        {isExternal ? "Open source" : "View trend"}
      </Link>
    </article>
  );
}
