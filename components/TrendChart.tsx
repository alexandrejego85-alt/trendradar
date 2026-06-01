type TrendChartProps = {
  values: number[];
};

export function TrendChart({ values }: TrendChartProps) {
  const max = Math.max(...values);
  const points = values
    .map((value, index) => {
      const x = (index / (values.length - 1)) * 100;
      const y = 100 - (value / max) * 86 - 7;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-white">Momentum curve</p>
          <p className="text-xs text-white/45">Mocked 8-week evolution</p>
        </div>
        <span className="rounded-full border border-radar-mint/30 bg-radar-mint/10 px-3 py-1 text-xs font-semibold text-radar-mint">
          Live preview
        </span>
      </div>
      <svg viewBox="0 0 100 100" className="h-64 w-full overflow-visible" preserveAspectRatio="none">
        {[20, 40, 60, 80].map((line) => (
          <line key={line} x1="0" x2="100" y1={line} y2={line} stroke="rgba(255,255,255,0.08)" strokeWidth="0.6" />
        ))}
        <polyline points={points} fill="none" stroke="#4DE1B6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        {values.map((value, index) => {
          const x = (index / (values.length - 1)) * 100;
          const y = 100 - (value / max) * 86 - 7;
          return <circle key={`${value}-${index}`} cx={x} cy={y} r="2.2" fill="#F6C177" />;
        })}
      </svg>
    </div>
  );
}
