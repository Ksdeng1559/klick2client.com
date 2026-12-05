# Klick2Client
Managed AI client acquisition and agent-native distribution, powered by KlickSmartAI.
This branch establishes the multi-client executive operating system foundation. It is not a deployed CRM or autonomous agent runtime.

## Quick start
Python 3.11+; no external dependencies for the context-router prototype.
```sh
python -m unittest discover -s tests -v
python -m revos.router --tenant demo-roofing --role cmo --task marketing-plan
```
The bundled tenant is synthetic. Never put real client knowledge, credentials, financial data, or prospect lists in this public repository.
See [architecture](docs/ARCHITECTURE.md), [PRD](docs/PRD.md), [agent rules](AGENTS.md), and [deployment gates](docs/IMPLEMENTATION.md).
