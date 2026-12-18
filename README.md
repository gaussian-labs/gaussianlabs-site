# Gaussian Labs Website

Static marketing, documentation hub, and native empirical security research site for **[Gaussian Labs](https://www.gaussianlabs.dev)**.

## Site Architecture

- `/` (`index.html`) — Calm, plain-English overview of Gaussian Labs, **Piton**, **rls-check**, and empirical research.
- `/piton` (`piton.html`) — Dedicated product page for **Piton** (`v0.5.6`, MIT), the offline agentic CI workflow linter, repo-open RCE scanner, and split-hash MCP lockfile.
- `/rls-check` (`rls-check.html`) — Dedicated product page for **rls-check** (`v0.2.0`, MIT), the sub-second PGlite WASM checker for Postgres and Supabase Row-Level Security.
- `/research/750-coding-agent-workflows` — Empirical scan of 750 public coding-agent GitHub Actions workflows.
- `/research/supabase-rls-leaks` — Empirical scan of 22 public `supabase/migrations` repositories in PGlite WASM.
- `/research/state-of-mcp-2026` — Empirical scan of 492 Official MCP Registry servers and 250 top-starred repos.
- `/about` (`about.html`) — Founder proof hub and direct 48-hour security audit details.

## Deployment & Domain Routing

Deployed as a pure static site on Vercel (`https://www.gaussianlabs.dev`) with strict CSP (no `'unsafe-inline'`), HSTS, and security headers configured in [`vercel.json`](./vercel.json). `pitonsec.tech` permanently redirects (`308`) to `https://www.gaussianlabs.dev/piton`.

## Links

- **Website:** [https://www.gaussianlabs.dev](https://www.gaussianlabs.dev)
- **GitHub Organization:** [https://github.com/gaussian-labs](https://github.com/gaussian-labs)
- **Piton:** [https://github.com/gaussian-labs/piton](https://github.com/gaussian-labs/piton)
- **rls-check:** [https://github.com/gaussian-labs/rls-check](https://github.com/gaussian-labs/rls-check)
- **piton-gateway:** [https://github.com/gaussian-labs/piton-gateway](https://github.com/gaussian-labs/piton-gateway)
- **Contact:** [bright@gaussianlabs.dev](mailto:bright@gaussianlabs.dev)
