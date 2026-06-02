# TrendRadar Deployment

## Deploy on Vercel

1. Push this project to a GitHub repository.
2. Go to [Vercel](https://vercel.com) and sign in.
3. Click `Add New...` then `Project`.
4. Import the GitHub repository.
5. Keep the default framework preset as `Next.js`.
6. Use these commands:

```bash
pnpm install
pnpm build
```

7. Click `Deploy`.

## Connect GitHub

1. In Vercel, open the project settings.
2. Check that the Git repository is connected under `Git`.
3. Keep automatic deployments enabled for the main branch.
4. Every push to GitHub will trigger a new Vercel deployment.

## Verify After Deployment

Open the production URL and check:

- `/` loads the homepage.
- `/trends` loads the dashboard.
- `Refresh all sources` updates the source status panel.
- `/api/google-trends` returns JSON from Google Trends RSS with `mode: "live"` when the feed is reachable.
- `/api/reddit-trends` returns Reddit JSON when Reddit OAuth or public JSON is reachable. If Reddit blocks the request, it should return live Hacker News backup trends before falling back to demo data.
- `/api/trends/tiktok` attempts TikTok Creative Center first, then an optional configured provider, then TikTok demo fallback trends.
- Trend cards show one of three data states: `LIVE`, `CACHED`, or `DEMO`.

## Notes

- Google Trends uses the public Google Trends RSS feed. No API key is required.
- TikTok Creative Center may reject direct server access with `40101 no permission`; TrendRadar keeps TikTok demo fallback data visible when this happens.
- Hacker News Algolia is used as a live discussion backup when Reddit public JSON is blocked.
- Reddit first uses OAuth when server-side environment variables are configured. See `ENVIRONMENT.md`.
- Reddit public JSON may be blocked in some hosting or local environments.
- No payment, login, database, or OpenAI API is required for this deployment.
