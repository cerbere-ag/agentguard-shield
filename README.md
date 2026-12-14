README.md (nettoyé, sans secrets)

# AgentGuard Shield

Landing page and marketing site for Cerbere AG, an open-core runtime security and observability platform for AI agents.

Cerbere AG evaluates actions routed through configured integrations, applies runtime policies and records decisions. Coverage depends on the integration path; it does not automatically control activity that bypasses those integrations.

- Site: https://www.cerbereag.site
- Dashboard: https://app.cerbereag.site/login
- Docs: `/docs` route of this site
- Product repo: https://github.com/christopherdikesa/cerbere-AG
- License model: SDK, MCP server/gateway, Collector and Dashboard are Apache 2.0. Enterprise Edition features in `ee/` are source-available and require a Team or Enterprise subscription for production use.

## Quickstart (product, not this site)

Python SDK:

```sh
pip install cerbere-ag
export AGENTGUARD_API_KEY=ag_live_...   # your key, from the dashboard
cerbere

MCP (Claude Code, Cursor and other MCP clients):

claude mcp add cerbereag --transport sse https://app.cerbereag.site/mcp/sse

Never commit real API keys. Treat every key exposed in a git history as compromised and rotate it.

Stack
Vite
React
TanStack Router (file based routes)
Tailwind CSS

Project structure

src/
  routes/        file based routes (index, docs, blog)
  components/    shared components (Terminal, Faq, Integrations, ...)
  components/sections/  landing page sections (Topbar, Hero, Pricing, ...)
  lib/           constants and helpers

Development

npm i
npm run dev

Build with Lovable

This project was built with Lovable. Changes made in the Lovable editor are committed to this repository, and pushes to main sync back into Lovable.
