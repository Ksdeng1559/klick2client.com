# Review deployment

Run npm install, npm test, npm run build. Static output is dist/. Configure a new isolated static-assets hosting project with dist/ as output. Do not bind a production domain until publication is approved. The preview is noindex, not access-controlled; use an authenticated preview for confidential review. No credentials or internal workflows belong in this repository.

The inquiry form validates required fields and prepares a user-sent email draft including selected channels and optional UTM attribution. No server-side lead ingestion is implemented. No social profiles or advertising accounts are connected. Before launch, implement a separately controlled backend with server-side validation, bot protection, consent/privacy notice, campaign attribution and idempotent CRM ingestion. Verify submission success and error handling against a test environment. Keep credentials and proprietary integration details outside this public repository.

Pricing is indicative and requires commercial approval. Keep the existing corporate website unchanged. Remove the indexing block only after content, privacy, pricing and production domain review.
