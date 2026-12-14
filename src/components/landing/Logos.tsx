const NATIVE_AGENTS = [
  { name: "Claude Code", logo: "/logos/claude-code.svg", scope: "Native hooks · Experimental" },
  { name: "Cursor", logo: "/logos/cursor.svg", scope: "Native hooks · Experimental" },
  { name: "OpenAI Codex", logo: "/logos/codex.svg", scope: "Native hooks · Experimental" },
];

const MCP_CLIENTS = [
  "Gemini CLI",
  "GitHub Copilot",
  "OpenCode",
  "Cline",
  "Continue",
  "Goose",
  "OpenHands",
];

function NativeAgentSet({ hidden }: { hidden?: boolean }) {
  return (
    <div className="lp-agent-set" aria-hidden={hidden || undefined}>
      {NATIVE_AGENTS.map((agent) => (
        <div className="lp-agent" key={agent.name}>
          <img src={agent.logo} alt="" width={34} height={34} loading="lazy" />
          <span className="lp-agent-copy">
            <strong>{agent.name}</strong>
            <small>{agent.scope}</small>
          </span>
        </div>
      ))}
    </div>
  );
}

export function Logos() {
  return (
    <section id="agents" className="lp-logos" aria-label="AI coding agents supported by Cerbere">
      <p className="lp-agent-heading">Protect the coding agents your team already works with</p>
      <div className="lp-agent-row">
        <NativeAgentSet />
      </div>
      <div className="lp-agent-foot">
        <strong>MCP-compatible clients:</strong> {MCP_CLIENTS.join(" · ")}
        <span>These clients are supported when their tool traffic is routed through the Cerbere MCP gateway.</span>
      </div>
    </section>
  );
}
