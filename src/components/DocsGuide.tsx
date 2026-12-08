import { useMemo, useState } from "react";
import { Search } from "lucide-react";

type GuideSection = {
  id: string;
  title: string;
  summary: string;
  content: string;
  steps?: string[];
};

const sections: GuideSection[] = [
  {
    id: "start",
    title: "Start here",
    summary: "Understand what Cerbere AG protects before connecting an agent.",
    content: `Cerbere AG is a security and policy layer for AI-agent activity. It evaluates the events that are sent through an integration, records decisions, and can deny or require approval for supported actions.

Cerbere is not an operating-system sandbox and it does not automatically see every action on a machine. Protection applies to traffic that is routed through the MCP Gateway, emitted by an installed SDK, or captured by a configured native hook. Direct shell, filesystem, browser, or network activity outside those paths is not automatically intercepted.

A useful mental model:
- Your agent or application performs the work.
- An integration sends supported events to Cerbere.
- The policy and decision layer evaluates the event.
- The integration enforces a deny where enforcement is supported, or records the result in observe mode.
- The dashboard helps you inspect activity and decisions.

Use least-privilege credentials and host-level permissions alongside Cerbere.`,
  },
  {
    id: "choose",
    title: "Choose an integration",
    summary: "Pick the connection that matches your agent architecture.",
    content: `Python SDK — best when you own the Python application and can wrap LLM or tool functions directly.

MCP Gateway — use when MCP tool traffic should pass through Cerbere before it is forwarded to the upstream MCP server. Only traffic routed through the gateway is in scope.

MCP server — an advisory stdio server that exposes explicit security and audit tools to MCP clients. The agent must call these tools; this is not automatic interception.

Native hooks — Claude Code, Cursor, and Codex integrations are documented as experimental. They can enforce only the hook events that the host emits and that you configure.

Other MCP-compatible clients can use the gateway for MCP-routed traffic. Dedicated native adapters for additional agent frameworks may be planned; do not assume they are available unless listed in the current release documentation.`,
  },
  {
    id: "install",
    title: "Install the Python SDK",
    summary: "Install the SDK in the same environment as your Python agent.",
    content: `Requirements: Python 3.11+ and pip.

Install the SDK:
pip install cerbere-ag

Optional extras:
pip install "cerbere-ag[signing]"   # signed decision verification
pip install "cerbere-ag[pii]"       # additional PII detection
pip install "cerbere-ag[redis]"     # Redis-backed capabilities
pip install "cerbere-ag[ml]"        # local ML classifier dependencies

Keep your collector URL and API key in environment variables or a secrets manager. Do not commit credentials to source control.`,
  },
  {
    id: "quickstart",
    title: "Connect a Python agent",
    summary: "Wrap the functions that call models or execute tools.",
    content: `from agentguard import AgentGuard

guard = AgentGuard(
    collector_url="http://localhost:8080",
    api_key="ag-your-key",
    agent_id="my-agent",
)

@guard.guard_llm_call
def call_model(messages):
    return client.chat.completions.create(
        model="your-model",
        messages=messages,
    )

@guard.guard_tool_call
def send_email(to, subject, body):
    return email_service.send(to, subject, body)

Replace the example client and tool implementation with your application's real functions. Start with a non-production test agent and verify that events appear in the collector before enabling enforcement.

The exact behavior depends on the SDK version and configuration you deploy. Test both an allowed action and a policy-denied action before relying on the integration in production.`,
  },
  {
    id: "mcp",
    title: "MCP setup",
    summary: "Understand the difference between the advisory MCP server and the gateway.",
    content: `Install the advisory MCP server:
pip install cerbere-ag-mcp

The server uses stdio. Configure it in your MCP client's server configuration with the command cerbere-ag-mcp and the environment variables below.

{
  "mcpServers": {
    "cerbereag": {
      "command": "cerbere-ag-mcp",
      "env": {
        "AGENTGUARD_MCP_COLLECTOR_URL": "https://YOUR_AGENTGUARD_HOST",
        "AGENTGUARD_API_KEY": "ag-your-key",
        "AGENTGUARD_AGENT_ID": "my-agent"
      }
    }
  }
}

Important: the advisory server exposes tools such as prompt security checks, tool-call authorization, PII redaction, audit-trail retrieval, and token-cost calculation. These checks happen only when the agent explicitly invokes the tools.

If you need automatic mediation of MCP tool calls, configure the MCP Gateway and route the client through it. The gateway and advisory stdio server are different integration modes; installing the stdio server alone does not intercept all MCP traffic.

Useful environment variables:
- AGENTGUARD_MCP_COLLECTOR_URL — collector URL; defaults to http://localhost:8080.
- AGENTGUARD_API_KEY — collector authentication key.
- AGENTGUARD_AGENT_ID — agent identity; defaults to cerbereag_mcp_client.
- AGENTGUARD_MAX_BUDGET — budget setting; defaults to 10.0.`,
  },
  {
    id: "hooks",
    title: "Native agent hooks",
    summary: "Configure host hooks carefully; these integrations are experimental.",
    content: `Native hook adapters are available for Claude Code, Cursor, and Codex as experimental integrations. Install the Cerbere SDK and the relevant hook package/entry point as described in the repository's coding-agent integration guide.

Common environment:
- AGENTGUARD_COLLECTOR_URL — collector endpoint.
- AGENTGUARD_API_KEY — agent-scoped API key.
- AGENTGUARD_AGENT_ID — stable agent identifier.
- AGENTGUARD_PUBLIC_KEY — public key when verifying signed decisions.

Enforcement depends on the host hook and event:
- Claude Code PreToolUse can enforce before a tool runs; post-tool and lifecycle events are telemetry.
- Cursor preToolUse, beforeShellExecution, and beforeMCPExecution can enforce; supported result/lifecycle events vary.
- Codex PreToolUse and PermissionRequest can enforce; post-tool/session/subagent events are telemetry.

Hooks authorize or deny; the host application still executes an allowed action. Observe mode records would-deny decisions but allows the host action. Enforce mode can fail closed when configured, meaning missing credentials or collector errors can deny the action. Test this behavior deliberately before rollout.

A user or agent able to edit the host hook configuration may be able to remove the hook. Combine hooks with host permissions and sandboxing.`,
  },
  {
    id: "policies",
    title: "Policies and decisions",
    summary: "Roll out policies in stages and verify the actual enforcement path.",
    content: `A policy decision is meaningful only when the relevant event reaches Cerbere and the integration applies the result.

Recommended rollout:
1. Start in observe mode to learn which events are emitted and what would be denied.
2. Review the event history and tune rules to reduce noisy matches.
3. Test explicit allow and deny cases with a non-production agent.
4. Enable enforcement for a narrow, high-value set of actions.
5. Expand coverage only after validating the host integration and failure behavior.

Use approval workflows only for actions and integrations that support them. A recorded approval request is not proof that every execution path is paused; verify the behavior end to end in the client you deploy.

Do not treat an LLM judge as the final authority. Deterministic policy and decision logic must remain responsible for the final decision. Configure optional model-based evaluation only when needed, and account for its latency, cost, and data-handling implications.`,
  },
  {
    id: "dashboard",
    title: "Use the dashboard",
    summary: "Inspect activity, health, decisions, and pending work.",
    content: `Open the dashboard URL for your hosted workspace or your self-hosted collector.

Start with these checks:
- Confirm the collector is healthy and reachable.
- Confirm your agent appears with the expected agent ID.
- Trigger a harmless test action and verify that its event is visible.
- Inspect the associated decision and confirm the policy result matches your test.
- If you use approvals, verify that the request appears and that the host action behaves as expected while approval is pending.

If no events appear, first check the integration's collector URL, API key, agent ID, network access, and logs. A dashboard cannot show an event that the integration never sent.`,
  },
  {
    id: "production",
    title: "Production deployment",
    summary: "Secure the collector and prepare for upgrades and recovery.",
    content: `Before production:
- Put the collector behind HTTPS.
- Set AGENTGUARD_COOKIE_SECURE=true when serving the dashboard over HTTPS.
- Keep .env and signing keys private; restrict file permissions.
- Disable public signup when it is not required.
- Do not expose PostgreSQL or Redis ports publicly.
- Use strong, unique API keys scoped to agents where possible.
- Back up PostgreSQL and test restoring a backup.
- Monitor collector health, logs, and storage.
- Pin and review image/package versions before upgrading.
- Keep host permissions and OS/container/network controls in place.

Database migrations are applied at startup in order. There is no automatic downgrade. Before upgrading, take a database backup and follow the project's upgrade guide. For rollback, restore the pre-upgrade backup using the documented recovery procedure.

If you use an external LLM judge, review what data is sent to that provider, where it is processed, and whether the provider meets your organization's requirements. Disable the judge if you do not want that external processing.`,
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    summary: "Resolve common setup and connectivity problems.",
    content: `Collector does not respond:
- Check the service/container is running.
- Inspect logs: docker compose logs -f collector
- Confirm the configured URL, port, DNS, TLS certificate, and firewall rules.

Authentication errors:
- Confirm AGENTGUARD_API_KEY matches the key configured by the collector.
- Check for whitespace or quotes accidentally included in the value.
- Confirm the key belongs to the expected agent/workspace.

No events in the dashboard:
- Confirm the SDK, gateway, or hook is actually configured.
- Confirm the integration points to the correct collector.
- Trigger a known test event.
- Inspect the agent and collector logs.
- Remember that the advisory MCP server sends checks only when the agent calls its tools.

Docker reports that POSTGRES_PASSWORD is missing:
- Run the repository's self-host initialization script: ./scripts/selfhost-init.sh
- Confirm the generated .env file exists and contains the required values.

Dashboard session repeatedly expires over HTTP:
- Do not enable secure cookies on a plain HTTP deployment. Use HTTPS for production and configure the secure-cookie setting accordingly.

429 responses behind a reverse proxy:
- Configure AGENTGUARD_TRUSTED_PROXIES to match the actual proxy topology. Do not trust arbitrary forwarded headers from untrusted clients.

Migration error:
- Read the collector logs and identify the failed migration.
- Do not manually delete migration records or downgrade the schema.
- Restore the pre-upgrade database backup if rollback is required.`,
  },
  {
    id: "limits",
    title: "Coverage and limitations",
    summary: "Know exactly what Cerbere can and cannot observe.",
    content: `Cerbere evaluates events received through configured integrations. It does not automatically intercept every action taken by an agent or process.

- The MCP Gateway can mediate MCP tool calls routed through it.
- The advisory MCP server provides explicit tools; it does not automatically intercept calls.
- SDK wrappers cover the functions you instrument.
- Native hooks cover only the host events they receive and are configured to handle.
- Direct shell, filesystem, browser, or network activity outside an instrumented path may not be visible.
- Native hook integrations are experimental.
- Dedicated adapters for some agent frameworks may be planned rather than shipped.
- Full cross-agent authority propagation, hierarchical revocation, and complete cross-agent lineage should not be assumed unless explicitly documented as shipped in your release.

Use Cerbere as one layer in a defense-in-depth design, not as a replacement for OS permissions, container isolation, network policy, code review, or secret management.`,
  },
  {
    id: "help",
    title: "Get help and source code",
    summary: "Find the implementation guides and report a reproducible issue.",
    content: `For implementation details, release notes, and issue reporting, use the Cerbere AG source repository:
https://github.com/chrismsmr-celcom/cerbere-AG

For MCP client configuration, consult README_MCP.md in that repository.
For native agent hooks, consult docs/coding-agent-integrations.md.
For self-hosting, consult docs/SELF_HOSTING.md.
For safe upgrades, consult docs/UPGRADING.md when present.

When reporting a problem, include the Cerbere version, deployment mode, integration type, operating system, relevant sanitized logs, and the smallest reproducible configuration. Never include API keys, tokens, passwords, or customer data.`,
  },
];

function CopySection({ section }: { section: GuideSection }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const text = `# ${section.title}\n\n${section.summary}\n\n${section.content}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button type="button" onClick={copy} className="shrink-0 border border-line-black px-2.5 py-1 font-mono text-xs text-paper/70 transition-colors hover:border-amber hover:text-amber" aria-live="polite">
      {copied ? "Copied" : "Copy section"}
    </button>
  );
}

export function DocsGuide() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sections;
    return sections.filter((s) => `${s.title} ${s.summary} ${s.content}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="bg-ink text-paper">
      <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="hidden lg:block">
          <nav className="sticky top-8 flex max-h-[calc(100vh-4rem)] flex-col gap-2 overflow-y-auto font-mono text-sm">
            <span className="mb-2 text-xs uppercase tracking-widest text-paper/40">Guide</span>
            {filtered.map((s) => <a key={s.id} href={`#${s.id}`} className="text-paper/60 transition-colors hover:text-amber">{s.title}</a>)}
          </nav>
        </aside>
        <main className="min-w-0 max-w-4xl">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Documentation</span>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,44px)] leading-tight">Set up and operate Cerbere AG</h1>
          <p className="mt-4 max-w-2xl text-paper/70">A practical guide to choosing an integration, connecting an agent, validating decisions, operating the dashboard, and deploying safely. Start with the integration that matches your architecture.</p>
          <label className="mt-8 flex items-center gap-3 border border-line-black bg-[#111315] px-4 py-3">
            <Search size={17} className="shrink-0 text-paper/45" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search documentation..." aria-label="Search documentation" className="w-full bg-transparent font-mono text-sm text-paper outline-none placeholder:text-paper/40" />
            {query && <button type="button" onClick={() => setQuery("")} className="font-mono text-xs text-paper/50 hover:text-amber">Clear</button>}
          </label>
          <p className="mt-3 font-mono text-xs text-paper/40">{filtered.length} of {sections.length} sections</p>
          {filtered.length === 0 ? (
            <p className="mt-10 border border-line-black p-6 text-paper/65">No matching section. Try a product name, integration, environment variable, or error message.</p>
          ) : filtered.map((s) => (
            <section key={s.id} id={s.id} className="mt-14 scroll-mt-8">
              <div className="flex items-start justify-between gap-4 border-b border-line-black pb-3">
                <div><h2 className="text-2xl">{s.title}</h2><p className="mt-1 text-sm text-paper/50">{s.summary}</p></div>
                <CopySection section={s} />
              </div>
              <div className="mt-5 whitespace-pre-wrap break-words text-sm leading-7 text-paper/75">{s.content}</div>
            </section>
          ))}
          <footer className="mt-16 border-t border-line-black pt-6 text-sm text-paper/55">
            Source code and detailed developer references: <a href="https://github.com/chrismsmr-celcom/cerbere-AG" target="_blank" rel="noopener noreferrer" className="text-amber underline-offset-4 hover:underline">Cerbere AG on GitHub</a>.
          </footer>
        </main>
      </div>
    </div>
  );
}
