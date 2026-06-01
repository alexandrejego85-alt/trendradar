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
- `/api/reddit-trends` returns Reddit JSON when Reddit is reachable. If Reddit blocks the request, it should return live Hacker News backup trends before falling back to demo data.
- Trend cards show one of three data states: `Live`, `Cached`, or `Demo`.

## Notes

- Google Trends uses the public Google Trends RSS feed. No API key is required.
- Hacker News Algolia is used as a live discussion backup when Reddit public JSON is blocked.
- Reddit uses public JSON endpoints and may be blocked in some hosting or local environments. A future production version should add Reddit OAuth credentials.
- No payment, login, database, or OpenAI API is required for this deployment.
