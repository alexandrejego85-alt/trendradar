# TrendRadar

TrendRadar is a Next.js MVP for discovering rising internet trends. It uses TypeScript, Tailwind CSS, demo fallback data and a first live Reddit trend scanner.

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

The demo fallback feed comes from `sources/tiktok.ts`. Live Reddit trends are fetched by `/api/reddit-trends` and transformed in `lib/redditToTrends.ts`.

## Reddit live trends

Open `/trends` and click `Refresh live trends`. The dashboard will call `/api/reddit-trends`, convert hot Reddit posts into trend cards and keep the demo feed as fallback if Reddit is unavailable.

Use `/api/reddit-trends?fail=1` or the `Test fallback` button to force the fallback path.

## Connect more real data later

- Add Google Trends through a scheduled ingestion job.
- Add OpenAI later to enrich trend summaries, opportunities and saturation risk.
- Store trend snapshots in a database so growth can be calculated over time.
- Add user accounts and saved trends after the trend data is reliable.
