import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-radar-ink/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-radar-mint text-sm font-black text-radar-ink">
            TR
          </span>
          <span className="text-base font-semibold text-white">TrendRadar</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm text-white/65">
          <Link className="transition hover:text-white" href="/trends">
            Trends
          </Link>
          <Link className="rounded-full border border-white/12 px-4 py-2 font-semibold text-white transition hover:border-radar-mint/50 hover:text-radar-mint" href="/trends">
            Explore
          </Link>
        </nav>
      </div>
    </header>
  );
}
