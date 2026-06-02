# TikTok Integration Report

## Options Compared

| Option | Feasibility | Cost | Stability | Technical Difficulty | Data Available |
| --- | --- | --- | --- | --- | --- |
| TikTok Creative Center | Medium | Free | Low to medium | Medium | Trending hashtags, songs, creators and videos in the web UI. Direct server calls may return `40101 no permission`. |
| TikTok Trend Discovery | Medium | Free in web UI | Low to medium | Medium | Similar trend discovery data through TikTok business surfaces, but not a stable public JSON API. |
| TikTok Research API | Low for this product | Free after approval | Medium | High | Video metadata, descriptions, views, likes, comments, shares and hashtags. It is designed for approved research, not real-time SaaS trend discovery. |
| Third-party APIs | High if configured | Usually paid or metered | Medium to high | Low to medium | Hashtags, videos, creators, view counts, likes, comments, shares and regional trend feeds depending on provider. |
| Direct scraping | Low | Infrastructure cost | Low | High | Public page data when not blocked. It is fragile, can break often and may create legal or terms-of-service risk. |

## V4.1 Provider Choice

The best MVP production choice is **Apify TikTok Trends Scraper**.

Why:

- It runs server-side and is compatible with Vercel API routes.
- It avoids browser-side scraping in TrendRadar.
- It can return structured TikTok trends such as hashtags, trend type, rankings, country, period and engagement fields depending on the Actor.
- Setup is simple: create an Apify account, copy an API token, add it to Vercel.
- Cost is usage-based. Apify Store actors vary by provider; one current TikTok Trends listing advertises pay-per-event pricing around `$0.50 / 1,000 results`, while other actors may use Apify compute units or different pricing.

## V4 Strategy

TrendRadar uses a provider chain:

1. Try TikTok Creative Center from the server.
2. Try Apify TikTok Trends provider if `APIFY_TOKEN` is available.
3. Fall back to TikTok demo trends so the dashboard never breaks.

This keeps the app stable and Vercel-compatible while making TikTok a first-class source in the dashboard.

## Current Limitation

In local testing, the Creative Center JSON endpoint returned:

```json
{
  "code": 40101,
  "msg": "no permission"
}
```

So TikTok should not be labeled `LIVE` unless Creative Center or a configured provider actually returns usable trend items.

## Apify Setup

1. Create an account on Apify.
2. Open `Settings` then `Integrations`.
3. Copy your API token.
4. In Vercel, open the TrendRadar project.
5. Go to `Settings` then `Environment Variables`.
6. Add `APIFY_TOKEN`.
7. Optionally add:
   - `TIKTOK_TRENDS_COUNTRY`, defaults to `US`
   - `TIKTOK_TRENDS_LIMIT`, defaults to `20`
   - `TIKTOK_TRENDS_PERIOD`, defaults to `7`
   - `TIKTOK_TRENDS_TYPE`, defaults to `hashtag`
   - `APIFY_TIKTOK_ACTOR_ID`, defaults to `automation-lab~tiktok-trends-scraper`
8. Redeploy the Vercel project.

## Test

Open:

```text
https://trendradar-tau.vercel.app/api/trends/tiktok
```

TikTok is live if the response contains:

```json
{
  "source": "apify",
  "mode": "live",
  "connected": true
}
```

If `APIFY_TOKEN` is missing, the response contains:

```json
{
  "source": "demo-fallback",
  "mode": "fallback",
  "connected": false
}
```

If `APIFY_TOKEN` is configured but the provider fails, the response contains:

```json
{
  "source": "demo-fallback",
  "mode": "error",
  "connected": false
}
```
