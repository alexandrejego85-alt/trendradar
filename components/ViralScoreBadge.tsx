type ViralScoreBadgeProps = {
  score: number;
  size?: "sm" | "lg";
};

export function ViralScoreBadge({ score, size = "sm" }: ViralScoreBadgeProps) {
  const radius = 21;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const scoreColor = score >= 90 ? "#4DE1B6" : score >= 80 ? "#F6C177" : "#8BD3FF";

  return (
    <div className="flex items-center gap-3">
      <div className={size === "lg" ? "relative h-20 w-20" : "relative h-14 w-14"}>
        <svg className="h-full w-full -rotate-90" viewBox="0 0 52 52" aria-hidden="true">
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="5"
          />
          <circle
            cx="26"
            cy="26"
            r={radius}
            fill="none"
            stroke={scoreColor}
            strokeLinecap="round"
            strokeWidth="5"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className={size === "lg" ? "text-lg font-bold text-white" : "text-sm font-bold text-white"}>
            {score}
          </span>
        </div>
      </div>
      <div className="leading-tight">
        <p className="text-xs uppercase tracking-[0.18em] text-white/40">Viral score</p>
        <p className="text-sm font-medium text-white/80">/100</p>
      </div>
    </div>
  );
}
