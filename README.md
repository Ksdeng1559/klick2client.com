# Klick2Client — Technical Implementation Hub

Managed AI client acquisition and agent-native distribution, powered by KlickSmartAI.

## Repository mandate
This is the central technical framework for building the Klick2Client public website and implementing the managed service platform. It is the engineering system of record for product requirements, design, architecture, code, interfaces, agent configuration, integration contracts, tests and deployment runbooks. The website is the initial commercial delivery priority; executive agents are one subsystem, not the product itself.

## Implementation sequence
1. Website MVP: responsive branded Astro/Tailwind site, four acquisition channels (managed outbound, AI search, Postiz content distribution, CLI/MCP agent-native distribution), managed concierge, roofing proof of work, service pricing and readiness assessment. No unsupported claims. Verify forms, attribution, SEO, redirects, accessibility and mobile performance before deployment.
2. Intake API and CRM: validated, idempotent inquiry submission, scoped Supabase access, Atomic CRM/Mission Control. Production tenant authorization is required before real client data.
3. Executive office: Chief of Staff, CMO, CRO/CFO, Hermes and reviewed Agency Agents profiles. Mandatory ICM and OKF context architecture; private tenant knowledge with provenance and minimal task context.
4. Commercial adapters: Sellbird/Mystrika, Postiz, Vapi, Chatwoot, Billr/Stripe and n8n. Start read-only/draft, test approvals and isolation.
5. Agent-native factory: shared business service API, CLI, remote MCP and agent skills; roofing pilot first.
6. Scale: reusable client onboarding, portfolio metrics, operational monitoring and approved deployments.

## Current files
- [PRD](docs/PRD.md), [architecture](docs/ARCHITECTURE.md), [implementation gates](docs/IMPLEMENTATION.md)
- [Agent instructions](AGENTS.md), agents/ (executive profiles and specialist roster)
- knowledge/ (synthetic fixtures only), revos/ (local context assembly prototype), tests/, integrations/

## Planned modules (not implemented)
- apps/website/ — public Astro site
- apps/mission-control/ — authenticated CRM interface
- services/intake-api/ — shared validated intake
- packages/service-contracts/ — versioned API schemas
- packages/cli/ and services/mcp/ — agent-native distribution
- infrastructure/ — reviewed migrations, RLS and deployment configuration
- docs/design/ — wireframes, design tokens and copy
- docs/runbooks/ — acceptance, operations and rollback

## Development workflow
Read AGENTS.md and the relevant PRD/architecture before work. Use feature branches, review diffs, execute tests, document assumptions and deployment gates. Keep main protected from unreviewed changes. No live deployment or external writes without approval.

## Local prototype
Python 3.11+; no external dependencies.
```sh
python -m unittest discover -s tests -v
python -m revos.router --tenant demo-roofing --role cmo --task marketing-plan
```
The context router is a demonstrator, not a production security boundary. The OKF envelope is provisional pending formal spec alignment.

## Public repository policy
Never commit real Client Brains, credentials, financial records, contact lists or private Notion exports. Keep those in authorized private systems. Agency Agents and other external dependencies must be reviewed and version-pinned; do not duplicate entire projects without a reason.

## Status
Foundation scaffold only. Website, runtime integrations, production database, deployment and test execution remain pending.
