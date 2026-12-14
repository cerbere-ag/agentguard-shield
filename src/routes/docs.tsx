import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/cerbere-logo.jpeg";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Cerbere AG Documentation | Install SDK, MCP Gateway & Self-Host" },
      {
        name: "description",
        content:
          "Learn how to secure AI agents with Cerbere AG: install the Python SDK, configure MCP Gateway, enforce policies, track sensitive data, and self-host the runtime security collector.",
      },
      { property: "og:title", content: "Cerbere AG Documentation | AI Agent Runtime Security" },
      {
        property: "og:description",
        content:
          "Developer guides for the Cerbere AG Python SDK, MCP integrations, policy enforcement, agent hooks, and self-hosted deployment.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "keywords", content: "AI agent security documentation, AI agent runtime security, Python agent security SDK, MCP gateway security, prompt injection defense, AI tool call authorization, self-hosted AI security, Cerbere AG" },
      { name: "robots", content: "index,follow,max-image-preview:large" },
    ],
  }),
  component: Docs,
});

const PRODUCT_REPO = "https://github.com/christopherdikesa/cerbere-AG";
const APP = "https://app.cerbereag.site";
const PUBLIC_MCP = "https://cerbere-ag-mcp.onrender.com/mcp";

function Code({ children }: { children: string }) {
  return (
    <pre className="my-3 overflow-x-auto rounded-sm border border-white/20 bg-[#111315] p-4 font-mono text-[13px] leading-relaxed text-[#F5F5F2] shadow-inner [&>code]:text-inherit">
      <code>{children}</code>
    </pre>
  );
}

function Inline({ children }: { children: ReactNode }) {
  return (
    <code className="border border-line-black bg-coal px-1.5 py-0.5 font-mono text-[0.9em] text-amber">
      {children}
    </code>
  );
}

function Sub({ children }: { children: ReactNode }) {
  return <h3 className="mt-7 text-base text-paper">{children}</h3>;
}

function CopyForLlm({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const done = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } finally {
      document.body.removeChild(ta);
    }
  };

  const copy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={`shrink-0 border px-2.5 py-1 font-mono text-xs transition-colors ${
        copied
          ? "border-amber text-amber"
          : "border-line-black text-paper/70 hover:border-amber hover:text-amber"
      }`}
      aria-live="polite"
    >
      {copied ? "Copied" : "Copy for LLM"}
    </button>
  );
}

type Section = { id: string; title: string; md: string; body: ReactNode };

const sections: Section[] = [
  {
    id: "install",
    title: "Installation",
    md: `## Installation

Requirements: Python 3.10+ and pip.

Install the SDK:
pip install cerbere-ag

Optional extras:
pip install "cerbere-ag[signing]"   # verify Ed25519-signed server decisions
pip install "cerbere-ag[pii]"       # advanced PII detection with Presidio
pip install "cerbere-ag[redis]"     # Redis-backed features
pip install "cerbere-ag[ml]"        # local ML classifier (PyTorch + Transformers)

The Python wheel contains the SDK. The self-hosted collector and dashboard are deployed separately with Docker Compose. See the self-hosting section below.`,
    body: (
      <>
        <p className="text-paper/70">
          The published Python package is <Inline>cerbere-ag</Inline>. It supports Python 3.10 and newer.
          Install the SDK in the same environment as your agent:
        </p>
        <Code>python -m pip install cerbere-ag</Code>
        <p className="text-paper/70">Optional extras:</p>
        <Code>{`python -m pip install "cerbere-ag[signing]"   # Ed25519 verification
python -m pip install "cerbere-ag[pii]"       # Presidio PII detection
python -m pip install "cerbere-ag[redis]"     # Redis-backed features
python -m pip install "cerbere-ag[ml]"        # local ML classifier`}</Code>
        <p className="text-paper/60 text-sm leading-6">
          The SDK package does not install the collector or dashboard. For a complete local deployment,
          follow <a className="text-amber underline" href="#self-hosting">Self-hosting</a>.
        </p>
        <p className="mt-3 text-sm text-paper/60">
          Package and release details:{" "}
          <a className="text-amber underline" href="https://pypi.org/project/cerbere-ag/" target="_blank" rel="noreferrer">PyPI — cerbere-ag</a>.
        </p>
      </>
    ),
  },
  {
    id: "quickstart",
    title: "Quick start",
    md: `## Quick start

Install the SDK:
pip install cerbere-ag

Connect it to your collector and wrap the functions that call tools or an LLM:

from agentguard import AgentGuard

guard = AgentGuard(
    collector_url="http://localhost:8080",
    api_key="ag-your-key",
    agent_id="my-agent",
)

@guard.guard_tool_call("send_email")
def send_email(to, subject, body):
    return email_service.send(to, subject, body)

@guard.guard_llm_call
def call_model(messages):
    return client.chat.completions.create(model="gpt-4o", messages=messages)

Use a unique agent_id for each agent. Replace the URL and key with values from your collector/dashboard.`,
    body: (
      <>
        <p className="text-paper/70">
          Install the SDK, then point it at your collector. The example assumes your collector is
          reachable at <Inline>http://localhost:8080</Inline> and that you have created an API key.
        </p>
        <Code>python -m pip install cerbere-ag</Code>
        <Code>{`from agentguard import AgentGuard

guard = AgentGuard(
    collector_url="http://localhost:8080",
    api_key="ag-your-key",
    agent_id="my-agent",
)

@guard.guard_tool_call("send_email")
def send_email(to, subject, body):
    return email_service.send(to, subject, body)

@guard.guard_llm_call
def call_model(messages):
    return client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
    )`}</Code>
        <p className="text-paper/70">
          Use a distinct <Inline>agent_id</Inline> for each agent so policy, budget and runtime
          status can be scoped to that agent. Replace the sample API key and collector URL with
          credentials and an address from your own deployment.
        </p>
        <Sub>Track data entering outside guarded tools</Sub>
        <p className="text-paper/70">
          If sensitive data enters through a database driver, environment variable or another
          uninstrumented source, register it with <Inline>track_input</Inline> so taint tracking
          can follow it:
        </p>
        <Code>{`row = guard.track_input(
    db.fetch_one(query),
    source="customer_db",
    level="CONFIDENTIAL",
)`}</Code>
        <Sub>Runtime behavior</Sub>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-paper/70 marker:text-amber">
          <li>Tool and LLM calls are evaluated before the wrapped function executes.</li>
          <li>Depending on policy and risk, an action can be allowed, blocked or held for approval.</li>
          <li>The SDK defaults to fail-closed behavior when enforcement cannot be completed. Only enable fail-open mode if you explicitly accept that risk.</li>
          <li>See the product repository's Quickstart and API source for the version-specific behavior.</li>
        </ul>
      </>
    ),
  },
  {
    id: "self-hosting",
    title: "Self-hosting",
    md: `## Self-hosting

Requirements: Docker 24+ with the Docker Compose plugin. The default stack runs the collector, dashboard, PostgreSQL and Redis.

macOS / Linux:
git clone https://github.com/chrismsmr-celcom/cerbere-AG.git
cd cerbere-AG
./scripts/selfhost-init.sh
docker compose up -d --build
docker compose exec collector python -m collector.cli create-admin --email you@company.com

Windows PowerShell:
git clone https://github.com/chrismsmr-celcom/cerbere-AG.git
Set-Location cerbere-AG
.\scripts\selfhost-init.ps1
docker compose up -d --build
docker compose exec collector python -m collector.cli create-admin --email you@company.com

Then open http://localhost:8080/login. Health check: http://localhost:8080/healthz.

For production, configure HTTPS, public URL, CORS, secure cookies and trusted proxies. Read docs/SELF_HOSTING.md before exposing the instance publicly.`,
    body: (
      <>
        <p className="text-paper/70">
          The supported self-hosted deployment uses Docker Compose. It starts the collector,
          dashboard, PostgreSQL and Redis. Allow at least 2 vCPU and 2 GB RAM for the default
          rules-based deployment; local ML needs additional memory.
        </p>
        <Sub>macOS and Linux</Sub>
        <Code>{`git clone ${PRODUCT_REPO}.git
cd cerbere-AG
./scripts/selfhost-init.sh
docker compose up -d --build
docker compose exec collector python -m collector.cli create-admin --email you@company.com`}</Code>
        <Sub>Windows — PowerShell</Sub>
        <p className="text-paper/70">
          Install Git for Windows and Docker Desktop with the WSL 2 backend. Open PowerShell:
        </p>
        <Code>{`git clone ${PRODUCT_REPO}.git
Set-Location cerbere-AG
.\\scripts\\selfhost-init.ps1
docker compose up -d --build
docker compose exec collector python -m collector.cli create-admin --email you@company.com`}</Code>
        <p className="text-paper/60 text-sm leading-6">
          If PowerShell blocks the script, run <Inline>Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass</Inline>
          in that terminal, then execute the script again. The initialization script creates a
          private <Inline>.env</Inline> file and refuses to overwrite an existing one.
        </p>
        <Sub>Open the dashboard</Sub>
        <Code>{`# Health check
curl http://localhost:8080/healthz

# Dashboard login
http://localhost:8080/login`}</Code>
        <p className="text-paper/70">
          Create the first administrator with the command above, choose a password when prompted,
          then sign in and create an API key for your agents.
        </p>
        <Sub>Production deployment</Sub>
        <p className="text-paper/70">
          Do not expose the default HTTP setup directly to the internet. Put a reverse proxy with
          HTTPS in front of it, configure <Inline>AGENTGUARD_PUBLIC_URL</Inline>,
          <Inline> AGENTGUARD_CORS_ORIGINS</Inline>, <Inline>AGENTGUARD_COOKIE_SECURE=true</Inline>
          and <Inline>AGENTGUARD_TRUSTED_PROXIES</Inline>, and keep public signup disabled.
          Review the complete configuration, backup, TLS, SSO and upgrade guidance in{" "}
          <a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/SELF_HOSTING.md`} target="_blank" rel="noreferrer">docs/SELF_HOSTING.md</a>.
        </p>
      </>
    ),
  },
  {
    id: "config",
    title: "Configuration",
    md: `## Configuration

SDK constructor:
AgentGuard(
    collector_url="http://localhost:8080",
    api_key="ag-your-key",
    agent_id="my-agent",
    max_budget=10.0,
    block_on_high=True,
    fail_open=False,
)

Useful SDK environment variables:
AGENTGUARD_COLLECTOR_URL
AGENTGUARD_API_KEY
AGENTGUARD_AGENT_ID
AGENTGUARD_FAIL_OPEN
AGENTGUARD_STATUS_MAX_AGE
AGENTGUARD_WAIT_FOR_APPROVAL
AGENTGUARD_APPROVAL_TIMEOUT

Collector settings are configured in the deployment .env file. Do not copy environment variable names from older examples; consult docs/SELF_HOSTING.md and .env.selfhost.example in the product repository for the complete current list.`,
    body: (
      <>
        <p className="text-paper/70">
          The SDK accepts explicit constructor arguments and selected environment variables.
          For secrets, use environment variables or a secret manager rather than hard-coding them.
        </p>
        <div className="mt-4 overflow-x-auto border border-line-black">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead>
              <tr className="border-b border-line-black text-paper/50">
                <th className="px-4 py-2.5 font-mono text-xs font-medium">Setting</th>
                <th className="px-4 py-2.5 font-mono text-xs font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody className="text-paper/75">
              {[
                ["AGENTGUARD_COLLECTOR_URL", "Default collector URL when collector_url is not passed."],
                ["AGENTGUARD_API_KEY", "Authenticates the SDK with the collector."],
                ["AGENTGUARD_AGENT_ID", "Default agent identity; use a unique value per agent."],
                ["AGENTGUARD_FAIL_OPEN", "Overrides fail-closed behavior when explicitly enabled."],
                ["AGENTGUARD_STATUS_MAX_AGE", "Maximum age of collector status before the SDK treats it as stale; default 300 seconds, 0 disables the check."],
                ["AGENTGUARD_WAIT_FOR_APPROVAL", "Controls whether the SDK waits for a human approval."],
                ["AGENTGUARD_APPROVAL_TIMEOUT", "Approval wait timeout in seconds."],
              ].map(([name, desc]) => (
                <tr key={name} className="border-b border-line-black last:border-0">
                  <td className="px-4 py-2.5 align-top font-mono text-[12px] text-amber">{name}</td>
                  <td className="px-4 py-2.5 align-top">{desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-6 text-paper/60">
          Collector configuration is separate from SDK configuration. The authoritative list of
          deployment variables is <a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/.env.selfhost.example`} target="_blank" rel="noreferrer">.env.selfhost.example</a>;
          operational guidance is in <a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/SELF_HOSTING.md`} target="_blank" rel="noreferrer">docs/SELF_HOSTING.md</a>.
        </p>
      </>
    ),
  },
  {
    id: "mcp",
    title: "MCP server",
    md: `## MCP server

Public hosted MCP endpoint (Streamable HTTP):
${PUBLIC_MCP}

The public endpoint requires no authentication and exposes only non-tenant-scoped utility tools:
- check_prompt_security
- redact_pii
- calculate_token_cost

Do not use the legacy /mcp/sse endpoint.

For a local MCP client connected to your own collector:
pip install cerbere-ag-mcp

Configure the client to run the cerbere-ag-mcp command over stdio and provide:
AGENTGUARD_MCP_COLLECTOR_URL
AGENTGUARD_API_KEY
AGENTGUARD_AGENT_ID

See README_MCP.md in the product repository for client configuration examples and the complete tool list.`,
    body: (
      <>
        <p className="text-paper/70">
          The hosted public MCP service uses Streamable HTTP. It exposes a limited set of
          non-tenant-scoped utilities and does not expose tenant audit data or privileged
          tool execution.
        </p>
        <Sub>Hosted public endpoint</Sub>
        <Code>{PUBLIC_MCP}</Code>
        <p className="text-paper/70">
          Add the URL as a custom MCP connector using no authentication. Available public tools:
          <Inline>check_prompt_security</Inline>, <Inline>redact_pii</Inline> and{" "}
          <Inline>calculate_token_cost</Inline>. The legacy <Inline>/mcp/sse</Inline> route should
          not be used.
        </p>
        <Sub>Local MCP server (stdio)</Sub>
        <Code>python -m pip install cerbere-ag-mcp</Code>
        <p className="text-paper/70">
          For a local MCP client connected to your own collector, use this configuration shape:
        </p>
        <Code>{`{
  "mcpServers": {
    "cerbereag": {
      "command": "cerbere-ag-mcp",
      "env": {
        "AGENTGUARD_MCP_COLLECTOR_URL": "http://localhost:8080",
        "AGENTGUARD_API_KEY": "ag-your-key",
        "AGENTGUARD_AGENT_ID": "my-agent"
      }
    }
  }
}`}</Code>
        <p className="text-paper/70">
          The local stdio server has additional tenant-scoped tools. Keep its API key private.
          Find complete Claude Desktop and Cursor examples in{" "}
          <a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/README_MCP.md`} target="_blank" rel="noreferrer">README_MCP.md</a>.
        </p>
      </>
    ),
  },
  {
    id: "dashboard",
    title: "Dashboard and troubleshooting",
    md: `## Dashboard and troubleshooting

Self-hosted dashboard: open the collector URL, normally http://localhost:8080/login.
Hosted dashboard: ${APP}

Useful self-hosted commands:
docker compose ps
docker compose logs -f collector
docker compose exec collector python -m collector.cli create-admin --email you@company.com

Health endpoint:
http://localhost:8080/healthz

For deployment, database backups, migrations, SSO, licensing and troubleshooting, see docs/SELF_HOSTING.md and docs/QUICKSTART.md in the product repository.`,
    body: (
      <>
        <p className="text-paper/70">
          The dashboard shows agent activity, traces, policy decisions and approval workflows.
          For your hosted workspace, open{" "}
          <a className="text-amber underline" href={APP} target="_blank" rel="noreferrer">{APP}</a>.
          For a self-hosted deployment, use the URL of your collector (default{" "}
          <Inline>http://localhost:8080/login</Inline>).
        </p>
        <Sub>Useful diagnostics</Sub>
        <Code>{`docker compose ps
docker compose logs -f collector
docker compose logs --tail 100 postgres
docker compose logs --tail 100 redis
curl http://localhost:8080/healthz`}</Code>
        <p className="text-paper/70">
          Do not run <Inline>docker compose down -v</Inline> as a troubleshooting shortcut:
          it removes persistent volumes and can delete your database.
        </p>
        <Sub>Detailed product documentation</Sub>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-paper/70 marker:text-amber">
          <li><a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/QUICKSTART.md`} target="_blank" rel="noreferrer">Quickstart and troubleshooting</a></li>
          <li><a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/SELF_HOSTING.md`} target="_blank" rel="noreferrer">Self-hosting, HTTPS, backups and upgrades</a></li>
          <li><a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/POSTGRESQL.md`} target="_blank" rel="noreferrer">PostgreSQL configuration and backups</a></li>
          <li><a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/docs/BENCHMARK.md`} target="_blank" rel="noreferrer">Benchmark methodology and results</a></li>
          <li><a className="text-amber underline" href={`${PRODUCT_REPO}/blob/main/README_MCP.md`} target="_blank" rel="noreferrer">MCP server tools and client setup</a></li>
        </ul>
      </>
    ),
  },
  {
    id: "source",
    title: "Source and support",
    md: `## Source and support

Product source (SDK, collector, MCP and documentation):
${PRODUCT_REPO}

Website source:
https://github.com/cerbere-ag/agentguard-shield

Open an issue in the product repository for SDK, collector or MCP bugs. Include the Cerbere version, deployment method and a redacted error/log excerpt. Never publish API keys, .env files or customer data.`,
    body: (
      <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-paper/70 marker:text-amber">
        <li>
          Product source — SDK, collector, MCP server and operational docs:{" "}
          <a className="text-amber underline" href={PRODUCT_REPO} target="_blank" rel="noreferrer">cerbere-AG</a>.
        </li>
        <li>
          Website source:{" "}
          <a className="text-amber underline" href="https://github.com/cerbere-ag/agentguard-shield" target="_blank" rel="noreferrer">agentguard-shield</a>.
        </li>
        <li>Report product bugs in the product repository. Redact API keys, secrets, customer data and private traces before sharing logs.</li>
      </ul>
    ),
  },

  {
    id: "integrations",
    title: "Integration coverage",
    md: `## Integration coverage

| Integration | Status | Coverage |
|---|---|---|
| Python SDK | Available | Instrumented LLM and tool calls |
| MCP Gateway | Available | MCP tool calls routed through the gateway |
| MCP advisory server | Available | Security checks explicitly requested by the agent |
| Claude Code hooks | Experimental | PreToolUse enforcement; other supported events are telemetry |
| Cursor hooks | Experimental | Configured pre-tool, shell and MCP execution hooks |
| OpenAI Codex hooks | Experimental | PreToolUse and PermissionRequest enforcement; post-tool/lifecycle telemetry |
| Other MCP clients | Protocol-compatible | MCP-routed calls only |
| LangChain, CrewAI, OpenAI Agents SDK, Google ADK, Pydantic AI | Planned | Dedicated adapters are not shipped |

Only intercepted traffic is governed. MCP compatibility does not mean a native adapter exists.`,
    body: (
      <>
        <p className="text-paper/70">Choose the integration based on where your agent executes actions. Cerbere does not replace your model, framework or orchestrator.</p>
        <div className="my-6 grid gap-3 md:grid-cols-3">
          <div className="border border-line-black bg-coal/50 p-4"><p className="font-mono text-xs text-amber">AVAILABLE</p><h3 className="mt-2 text-paper">Python SDK</h3><p className="mt-2 text-sm text-paper/65">Wrap the LLM and tool functions you own.</p></div>
          <div className="border border-line-black bg-coal/50 p-4"><p className="font-mono text-xs text-amber">AVAILABLE</p><h3 className="mt-2 text-paper">MCP Gateway</h3><p className="mt-2 text-sm text-paper/65">Route MCP calls through Cerbere before forwarding upstream.</p></div>
          <div className="border border-line-black bg-coal/50 p-4"><p className="font-mono text-xs text-amber">EXPERIMENTAL</p><h3 className="mt-2 text-paper">Native hooks</h3><p className="mt-2 text-sm text-paper/65">Use supported pre-execution hooks and validate host versions.</p></div>
        </div>
        <p className="text-sm text-paper/60">See the <a className="text-amber underline" href="https://github.com/chrismsmr-celcom/cerbere-AG/blob/main/AGENT_INTEGRATIONS.md" target="_blank" rel="noreferrer">complete integration matrix</a> for per-agent event coverage and setup guides.</p>
      </>
    ),
  },
  {
    id: "security-boundaries",
    title: "Security model and boundaries",
    md: `## Security model and boundaries

Agent action → configured SDK wrapper, MCP gateway route or native hook → collector and policy evaluation → ALLOW, BLOCK or REQUIRE APPROVAL → evidence and telemetry.

Only intercepted traffic is governed. A gateway cannot inspect direct connections that bypass it. MCP advisory tools run only when explicitly called. Native hooks cover only events emitted by the host and matched by the configured hook. MCP alone does not automatically intercept direct shell, filesystem, browser or network activity. Cerbere is not an OS sandbox. Fail-closed behavior depends on integration and configuration. Use least privilege, credential isolation, network controls and OS/container sandboxing.`,
    body: (
      <>
        <p className="text-paper/70">This is the decision path for an instrumented action. Calls that bypass the configured integration are outside this path.</p>
        <div className="my-6 border border-line-black bg-[#111315] p-4 md:p-6">
          <div className="grid gap-2 text-center">
            <div className="border border-white/20 p-3 text-sm text-paper">Agent proposes a tool or model action</div>
            <div className="text-amber">↓</div>
            <div className="grid gap-2 md:grid-cols-3"><div className="border border-amber/40 p-3 text-sm text-paper">Python SDK wrapper</div><div className="border border-amber/40 p-3 text-sm text-paper">MCP Gateway route</div><div className="border border-amber/40 p-3 text-sm text-paper">Supported native hook</div></div>
            <div className="text-amber">↓</div>
            <div className="border border-white/20 p-3 text-sm text-paper">Collector + policy engine + data/risk context</div>
            <div className="text-amber">↓</div>
            <div className="grid gap-2 md:grid-cols-3"><div className="border border-emerald-700/60 p-3 text-emerald-400">ALLOW</div><div className="border border-amber/50 p-3 text-amber">REQUIRE APPROVAL</div><div className="border border-red-900/70 p-3 text-red-400">BLOCK</div></div>
          </div>
        </div>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-paper/70 marker:text-amber">
          <li>A gateway cannot inspect direct connections that bypass it.</li>
          <li>MCP advisory tools are explicit checks, not automatic interception.</li>
          <li>Post-execution telemetry cannot undo an action that already ran.</li>
          <li>Cerbere is not an OS sandbox and does not replace host permissions or network isolation.</li>
          <li>Test collector outages, timeouts, missing credentials and malformed events before production.</li>
        </ul>
        <p className="mt-4 text-sm text-paper/60">Read the <a className="text-amber underline" href="https://github.com/chrismsmr-celcom/cerbere-AG/blob/main/AGENT_INTEGRATIONS.md#important-coverage-boundaries" target="_blank" rel="noreferrer">documented coverage boundaries</a>.</p>
      </>
    ),
  },
];

function Docs() {
  const [search, setSearch] = useState("");
  const visibleSections = sections.filter((section) => (section.title + " " + section.md).toLowerCase().includes(search.trim().toLowerCase()));
  const fullGuide = ["# Cerbere AG — Developer documentation", ...sections.map((section) => section.md)].join("\n\n");
  return (
    <div className="bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
            <img src={logo} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
            <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
          </a>
          <Link to="/" className="font-mono text-sm text-paper/70 transition-colors hover:text-amber">← Back to site</Link>
        </div>
      </header>

      <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-28 flex flex-col gap-2.5 font-mono text-sm">
            {visibleSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="text-paper/60 transition-colors hover:text-amber">{s.title}</a>
            ))}
          </nav>
        </aside>

        <main className="min-w-0 max-w-3xl">
          <Reveal>
            <span className="eyebrow">docs</span>
            <h1 className="mt-3 text-[clamp(30px,4.4vw,44px)] leading-[1.1]">Set up Cerbere AG</h1>
            <p className="mt-4 max-w-xl text-paper/70">
              Install the Python SDK, connect an MCP client, or run the collector and dashboard
              inside your own infrastructure. These instructions follow the current product
              repository and its published package configuration.
            </p>
            <p className="mt-3 text-xs text-paper/45">
              Product documentation source:{" "}
              <a className="text-amber underline" href={PRODUCT_REPO} target="_blank" rel="noreferrer">cerbere-AG on GitHub</a>.
            </p>
          </Reveal>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#quickstart" className="border border-amber bg-amber px-4 py-2 font-mono text-sm text-ink hover:bg-transparent hover:text-amber">Start the quickstart →</a>
            <CopyForLlm text={fullGuide} />
          </div>
          <div className="mt-10 border border-line-black bg-coal/40 p-4 md:p-5">
            <label htmlFor="docs-search" className="block font-mono text-xs uppercase tracking-wider text-paper/55">Search the documentation</label>
            <input id="docs-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Try: install, MCP, API key, hooks, Docker, policy…" className="mt-3 w-full border border-line-black bg-ink px-4 py-3 text-sm text-paper outline-none placeholder:text-paper/35 focus:border-amber" />
            <p className="mt-2 text-xs text-paper/45" aria-live="polite">{visibleSections.length} of {sections.length} sections match your search.</p>
          </div>
          <div className="mt-8 border border-line-black bg-[#111315] p-4 md:p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-amber">How an instrumented action is evaluated</p>
            <div className="mt-4 grid gap-2 text-center">
              <div className="border border-white/20 p-3 text-sm text-paper">Agent proposes a tool or model action</div><div className="text-amber">↓</div>
              <div className="grid gap-2 md:grid-cols-3"><div className="border border-amber/40 p-3 text-sm text-paper">Python SDK wrapper</div><div className="border border-amber/40 p-3 text-sm text-paper">MCP Gateway route</div><div className="border border-amber/40 p-3 text-sm text-paper">Supported native hook</div></div>
              <div className="text-amber">↓</div><div className="border border-white/20 p-3 text-sm text-paper">Collector + policy evaluation + data/risk context</div><div className="text-amber">↓</div>
              <div className="grid gap-2 md:grid-cols-3"><div className="border border-emerald-700/60 p-3 text-sm text-emerald-400">ALLOW</div><div className="border border-amber/50 p-3 text-sm text-amber">REQUIRE APPROVAL</div><div className="border border-red-900/70 p-3 text-sm text-red-400">BLOCK</div></div>
            </div>
            <p className="mt-3 text-xs leading-5 text-paper/45">This applies only to events that pass through a configured integration. Cerbere is not an operating-system sandbox.</p>
          </div>
          <nav className="mt-8 flex gap-4 overflow-x-auto font-mono text-sm lg:hidden">
            {visibleSections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="shrink-0 text-paper/60 transition-colors hover:text-amber">{s.title}</a>
            ))}
          </nav>

          {visibleSections.length === 0 && <p className="mt-10 border border-line-black p-6 text-sm text-paper/65">No section matches this search. Try agent, MCP or install.</p>}

          {visibleSections.map((s) => (
            <section key={s.id} id={s.id} className="mt-16 scroll-mt-28">
              <div className="flex items-baseline justify-between gap-4 border-b border-line-black pb-3">
                <h2 className="text-2xl">{s.title}</h2>
                <CopyForLlm text={s.md} />
              </div>
              <div className="mt-5">{s.body}</div>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
