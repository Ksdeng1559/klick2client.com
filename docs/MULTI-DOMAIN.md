# Multi-domain ecosystem
Status: proposed roles, no production changes. User confirmed connecting klicksmartai.com and klicksmartai.ca to klick2client.com technical hub.
## Proposed domain roles
- klicksmartai.com: corporate brand, AI consulting, systems architecture, enterprise solutions, portfolio and proof of work.
- klicksmartai.ca: Canadian SMB acquisition, local and regional service content, Canadian commercial context. Distinct content; if no distinct purpose, prefer redirect to canonical .com pages after audit.
- klick2client.com: product storefront, managed acquisition packages, assessments and client onboarding.
## Shared platform
The klick2client.com repository is the technical implementation hub. Keep existing website repositories/deployments until audited. Shared design tokens, approved service catalogue and versioned intake contract; independent website deployments where useful. All sites route authorized leads to common intake API and Atomic CRM with source_domain, landing_page, campaign and consent evidence. ICM/OKF tenant context is resolved by trusted backend identity, never a browser-supplied domain alone. Hermes and Agency Agents, Sellbird, Billr, Postiz, Vapi and Chatwoot use scoped integrations. No public exposure of private client records.
## SEO and brand
Use distinct search intent per domain; consistent brand and operator identity, reciprocal relevant links, self-canonical on unique pages, redirects or appropriate canonical for duplicates. Audit existing URLs, indexed pages and backlink equity before changes. Do not automatically use hreflang solely because of .ca/.com; use only for equivalent regional variants. Maintain separate sitemaps and Search Console properties. Avoid unsupported claims and duplicated service/location pages.
## Implementation gates
1. Inventory existing repositories, hosting, DNS, content, forms, analytics, redirects and canonical configuration.
2. Confirm domain roles and site ownership; design shared navigation, service catalogue and contracts.
3. Build Klick2Client website MVP; add cross-domain links and source attribution. Test submissions in staging.
4. Connect other websites through approved links and intake adapters; implement privacy/consent and tenant isolation. Verify cross-domain analytics with consent.
5. Validate SEO, accessibility, security, data routing, error handling and rollback; human approves DNS and deployment.
No domain, DNS, live website, analytics or production integration changes performed by this document.
