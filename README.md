# TrendRadar

TrendRadar is a Next.js MVP for discovering rising internet trends. It uses TypeScript, Tailwind CSS, live Google Trends RSS, TikTok Creative Center when available, live Hacker News signals, Reddit when available and demo fallback data.

## Run locally

```bash
corepack enable
pnpm install
pnpm dev
```

Then open `http://localhost:3000`.

You can also run the production check with:

```bash
pnpm build
```

## Add or edit trends

The demo fallback feed comes from `sources/tiktok.ts`. Reddit trends are fetched by `/api/reddit-trends` and transformed in `lib/redditToTrends.ts`.

TikTok trends are fetched by `/api/trends/tiktok`. The route attempts TikTok Creative Center first, then an optional configured provider, then TikTok demo fallback data.

## Reddit live trends

Open `/trends` and click `Refresh Reddit only`. The dashboard will call `/api/reddit-trends`, convert hot Reddit posts into trend cards and keep Hacker News plus the demo feed as fallback if Reddit is unavailable.

For production Reddit OAuth setup, see `ENVIRONMENT.md`.

Use `/api/reddit-trends?fail=1` or the `Test fallback` button to force the fallback path.

## Connect more real data later

- Add a scheduled ingestion job for saved historical snapshots.
- Add OpenAI later to enrich trend summaries, opportunities and saturation risk.
- Store trend snapshots in a database so growth can be calculated over time.
- Add user accounts and saved trends after the trend data is reliable.
