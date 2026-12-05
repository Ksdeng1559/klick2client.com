# Release gates
1. Review ICM/OKF conventions and pin specifications. Establish private tenant storage and identity provider.
2. Test local router with synthetic tenant fixtures; production tenant must be resolved by trusted authorization middleware, not CLI user input.
3. Review and pin Agency Agents revision; inspect Hermes plugin code and installer, back up config, dry-run selective roster. No automatic install.
4. Connect read-only CRM and Billr/accounting sources; reconcile actuals; define cash, MRR, margin and pipeline. Missing data remains unknown.
5. Implement provider adapters using scoped credentials; verify tenant isolation and human approval at API boundary. Never rely on prompt-only security.
6. Build website and validated intake; implement idempotent service API and authenticated MCP/CLI.
7. Validate security, consent, accessibility, delivery costs and paid pilot outcomes before public release. Keep production secrets outside Git.
Notion governance documents remain in private workspace. No production integration or deployment in this foundation.
