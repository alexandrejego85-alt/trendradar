# TrendRadar Environment Variables

TrendRadar keeps Reddit secrets on the server. Do not prefix these variables with `NEXT_PUBLIC_`, because `NEXT_PUBLIC_` variables are exposed to browser code in Next.js.

## Reddit Variables

Add these variables in Vercel:

- `REDDIT_CLIENT_ID`
  - The client ID from your Reddit app.
  - Used by `/api/reddit-trends` to request an OAuth access token.

- `REDDIT_CLIENT_SECRET`
  - The client secret from your Reddit app.
  - Stored only on the server and used with `REDDIT_CLIENT_ID`.

- `REDDIT_USER_AGENT`
  - A clear identifier for your app.
  - Example: `TrendRadar/0.38 by u_yourusername`
  - Reddit expects a descriptive User-Agent for API requests.

- `REDDIT_USERNAME`
  - Optional for some OAuth setups.
  - Recommended if you create a Reddit app of type `script`.

- `REDDIT_PASSWORD`
  - Optional for some OAuth setups.
  - Recommended with `REDDIT_USERNAME` for a Reddit `script` app.

## Where To Add Them In Vercel

1. Open your Vercel dashboard.
2. Select the TrendRadar project.
3. Go to `Settings`.
4. Open `Environment Variables`.
5. Add each Reddit variable.
6. Select the environments you want, usually `Production`, `Preview`, and `Development`.
7. Save the variables.
8. Redeploy the project so the server can read the new values.

## How Reddit Fetching Works

`/api/reddit-trends` tries these sources in order:

1. Reddit OAuth, if `REDDIT_CLIENT_ID` and `REDDIT_CLIENT_SECRET` are configured.
2. Reddit public JSON, if OAuth is missing or fails.
3. Hacker News Algolia as a live discussion fallback.
4. Demo trends if every live source fails.

## How To Test Reddit

After redeploying, open:

```text
https://trendradar-tau.vercel.app/api/reddit-trends
```

Reddit is working if the JSON response contains:

```json
{
  "source": "reddit",
  "redditMode": "oauth"
}
```

If the response contains:

```json
{
  "source": "hacker-news-backup"
}
```

then Reddit is still unavailable and TrendRadar is using Hacker News as a live fallback.

The response may also include `redditErrors`, which explains whether OAuth credentials are missing, rejected, or whether public JSON returned `403`.

## Optional TikTok Provider Variables

TikTok is now the main TrendRadar source. TikTok Creative Center is attempted without secrets first, but in many server environments it returns `40101 no permission`. For production TikTok LIVE, use the Apify provider.

## TikTok Apify Variables

- `APIFY_TOKEN`
  - Required for production TikTok LIVE through Apify.
  - Keep it server-side only.

- `APIFY_TIKTOK_ACTOR_ID`
  - Optional provider actor ID.
  - Defaults to `automation-lab~tiktok-trends-scraper`.

- `TIKTOK_TRENDS_COUNTRY`
  - Optional country code.
  - Defaults to `US`.

- `TIKTOK_TRENDS_LIMIT`
  - Optional result limit.
  - Defaults to `20`.

- `TIKTOK_TRENDS_PERIOD`
  - Optional time window in days.
  - Defaults to `7`.

- `TIKTOK_TRENDS_TYPE`
  - Optional trend type.
  - Defaults to `hashtag`.

## How To Create An Apify Token

1. Create an account on Apify.
2. Open Apify Console.
3. Go to `Settings`.
4. Open `Integrations`.
5. Copy your API token.
6. Add it to Vercel as `APIFY_TOKEN`.
7. Redeploy TrendRadar.

TikTok is working as a live provider if:

```json
{
  "source": "creative-center",
  "mode": "live"
}
```

or:

```json
{
  "source": "apify",
  "mode": "live"
}
```

If the response contains `"source": "demo-fallback"`, TikTok live data is unavailable and TrendRadar is showing fallback TikTok demo trends.

If the response contains `"mode": "error"`, `APIFY_TOKEN` is configured but the provider failed. Check the `errors` array in the JSON response.
