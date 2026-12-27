# Review deployment

Run npm install, npm test, npm run build. Static output is dist/. Configure a new isolated static-assets hosting project with dist/ as output. Do not bind a production domain until publication is approved. The preview is noindex, not access-controlled; use an authenticated preview for confidential review. No credentials or internal workflows belong in this repository.

The inquiry form validates required fields and prepares a user-sent email draft including selected channels and optional UTM attribution. No server-side lead ingestion is implemented. No social profiles or advertising accounts are connected. Before launch, implement a separately controlled backend with server-side validation, bot protection, consent/privacy notice, campaign attribution and idempotent CRM ingestion. Verify submission success and error handling against a test environment. Keep credentials and proprietary integration details outside this public repository.

Pricing is indicative and requires commercial approval. Keep the existing corporate website unchanged. Remove the indexing block only after content, privacy, pricing and production domain review.

## Assessment page (`/automation-assessment/`)

The form posts to `functions/api/assessment.js`, which validates the request, runs a bot check and emails it to sales. Until it is configured the endpoint returns 503 and the page offers a pre-filled email instead, so the preview works without any keys.

Deploy from the repository root (`npx wrangler pages deploy dist`) so the `functions/` folder is included. Uploading `dist/` through the dashboard leaves the endpoint out.

To turn on submissions:

1. In Resend, verify a sending domain and create a sending-only API key.
2. In Cloudflare Turnstile, create a widget limited to the page's hostnames.
3. In the hosting project under Settings > Variables and Secrets, add `RESEND_API_KEY` and `TURNSTILE_SECRET_KEY` as secrets and `ASSESSMENT_FROM` as text. `ASSESSMENT_TO` is optional and defaults to sales@klicksmartai.com.
4. Build with `PUBLIC_TURNSTILE_SITE_KEY` set to the widget's public site key, then redeploy.
5. Send one test request and confirm it arrives. Outcomes are logged without personal details; view them with `npx wrangler pages deployment tail`.

Before publishing: approve the privacy notice wording, then remove the `noindex` tag from the page and the block in `public/robots.txt`. CRM entry and online payment are not included. The price is set once, as `PRICE` in `src/lib/assessment.mjs`.
