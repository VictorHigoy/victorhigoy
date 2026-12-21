# Portfolio insights

This Next.js App Router route serves a standalone HTML dashboard without including the public site's layout, chatbot or tracking scripts. It requires a server runtime. The separate preview uses fictional data.

1. The standalone handler lives in app/admin/analytics/route.js. Keep it outside public.
2. Enable Web Analytics for the portfolio in Vercel. The root layout already includes @vercel/analytics/next. Follow https://vercel.com/docs/analytics/quickstart. Only collected data can appear.
3. Set the variables below in .env.local and in the Vercel project's server environment. Do not commit secrets, use NEXT_PUBLIC_ prefixes or paste the token in chat. Obtain a Vercel access token scoped to the relevant team with the least available access. See https://vercel.com/docs/analytics/web-analytics-api.

    INSIGHTS_PROJECT_ID=prj_replace
    INSIGHTS_TEAM_ID=team_replace
    INSIGHTS_TOKEN=replace_with_vercel_access_token
    INSIGHTS_PASSWORD=replace_with_a_unique_random_password

Use a password manager to generate at least 32 random ASCII letters and digits. The handler fails closed for missing values or passwords under 20 characters. Restart the dev server. Visit /admin/analytics on localhost. Sign in with username victor and the configured password. Use HTTPS on deployment. Browser Basic authentication can persist until the browser session closes. Use a private window on a shared machine. Apply a host rate limit to the route before publishing or replace Basic authentication with your existing admin sign-in.

4. Run your normal production build, deploy and verify unauthenticated requests return 401. Test with the right password and compare with the same UTC range in Vercel. The route makes seven aggregate requests per refresh. Check plan limits if reports are unavailable. A 503 indicates missing configuration. Traffic starts when collection is enabled. Days with no rows show zero. The chart uses daily visitors and total views, avoiding double counting daily visitors as unique across the whole period.
5. Event tracking is optional. The dashboard reads events already collected. If your plan supports it, instrument existing onClick handlers in client components with import { track } from '@vercel/analytics' and e.g. track('Resume clicked'). Use fixed event names for project, contact and social clicks. For Botpress, only track a confirmed widget open using an event supported by the installed embed. Do not send chat text or personal data. Hash links like /#work are sections of the same page, so use events for them.

Run node Portfolio-Insights/check.mjs from the project root to test the installed route with mocked reports. Add --preview to write a fictional HTML preview under Portfolio-Insights.
