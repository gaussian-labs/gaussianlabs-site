# Gaussian Labs Website

Static marketing, documentation hub, and empirical security research site for **[Gaussian Labs](https://www.gaussianlabs.dev)**.

## Site Architecture

- `/` (`index.html`) — Overview of Gaussian Labs, **rls-check**, **Piton**, fixed-scope audits, and empirical research.
- `/rls-check` (`rls-check.html`) — Dedicated product page for **rls-check** (`v0.5.2`, MIT), the PGlite WASM Postgres/Supabase RLS verifier, `gl-proof/v1` receipts, and opt-in app AuthZ checks.
- `/piton` (`piton.html`) — Dedicated product page for **Piton** (`v0.5.8`, MIT), the offline agentic CI workflow linter, repo-open RCE scanner, and split-hash MCP lockfile.
- `/sample-audit` (`sample-audit.html`) — Redacted 48-hour security audit sample report (4 verified findings).
- `/research/supabase-rls-3213` — 58,171 live PGlite probes across 3,213 public Supabase repos (60.5% clean-replay repos shipped ≥1 critical RLS flaw).
- `/research/750-coding-agent-workflows` — Empirical scan of 750 public coding-agent GitHub Actions workflows.
- `/research/state-of-mcp-2026` — Empirical scan of 492 Official MCP Registry servers and 250 top-starred repos.
- `/about`, `/security`, `/privacy`, `/terms`, `/contact` — Founder profile, security/disclosure policy, privacy, terms, and contact pages.

## Deployment & Domain Routing

Deployed as a pure static site on Vercel (`https://www.gaussianlabs.dev`) with strict CSP (no `'unsafe-inline'`), HSTS, and security headers configured in [`vercel.json`](./vercel.json). `pitonsec.tech` and `www.pitonsec.tech` permanently redirect (`308`) to `https://www.gaussianlabs.dev/piton`.

## Links

- **Website:** [https://www.gaussianlabs.dev](https://www.gaussianlabs.dev)
- **GitHub Organization:** [https://github.com/gaussian-labs](https://github.com/gaussian-labs)
- **rls-check:** [https://github.com/gaussian-labs/rls-check](https://github.com/gaussian-labs/rls-check)
- **Piton:** [https://github.com/gaussian-labs/piton](https://github.com/gaussian-labs/piton)
- **piton-gateway:** [https://github.com/gaussian-labs/piton-gateway](https://github.com/gaussian-labs/piton-gateway)
- **Contact:** [bright@gaussianlabs.dev](mailto:bright@gaussianlabs.dev)
