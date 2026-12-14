import { useEffect, useState } from "react";

const AGENTS = [
  { name: "Claude Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/claudecode-color.png" },
  { name: "Codex CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/codex-color.png" },
  { name: "Gemini CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/geminicli-color.png" },
  { name: "Cursor", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/cursor.png" },
  { name: "GitHub Copilot", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/githubcopilot.png" },
  { name: "OpenCode", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/opencode.png" },
  { name: "Pi Agent", image: "https://camo.githubusercontent.com/f00eff562f37d237e7e0882c2117526671c27f1d70f8a59c02db6bd3159fa7d6/68747470733a2f2f643230357874697a737531796a682e636c6f756466726f6e742e6e65742f69636f6e732f636f64696e672d6167656e74732f70692d6167656e742e737667" },
  { name: "Kiro", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/kiro-color.png" },
  { name: "Kimi Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/kimi-color.png" },
  { name: "Trae", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/trae-color.png" },
  { name: "Google Antigravity", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/antigravity-color.png" },
  { name: "Grok Build", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/grok.png" },
  { name: "OpenHands", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/openhands-color.png" },
  { name: "Qwen Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/qwen-color.png" },
  { name: "Goose", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/goose.png" },
  { name: "Hermes", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/hermesagent.png" },
  { name: "OpenClaw", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/openclaw-color.png" },
  { name: "Devin CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/devin-color.png" },
];

const METHODS = [
  { name: "MCP Gateway", tag: "MCP", description: "Route supported agent tool calls through Cerbere's MCP gateway." },
  { name: "HTTP API", tag: "HTTP", description: "Send agent events and tool-call context to the Cerbere collector." },
  { name: "Python SDK", tag: "SDK", description: "Instrument Python tool and LLM calls with the AgentGuard SDK." },
];

function AgentButton({ agent, onOpen, decorative = false }: { agent: (typeof AGENTS)[number]; onOpen: (name: string) => void; decorative?: boolean }) {
  return (
    <button
      type="button"
      className="lp-agent-tile"
      onMouseEnter={() => onOpen(agent.name)}
      onFocus={() => onOpen(agent.name)}
      onClick={() => onOpen(agent.name)}
      aria-label={`View Cerbere integration methods for ${agent.name}`}
    >
      <img src={agent.image} alt="" width={34} height={34} loading="lazy" />
      <span>{agent.name}</span>
    </button>
  );
}

export function Logos() {
  const [activeAgent, setActiveAgent] = useState<string | null>(null);

  useEffect(() => {
    if (!activeAgent) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveAgent(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeAgent]);

  const agentItems = (copy = false) => (
    <div className="lp-agent-marquee-set" aria-hidden={copy || undefined}>
      {AGENTS.map((agent) => (
        <AgentButton key={`${copy ? "copy-" : ""}${agent.name}`} agent={agent} onOpen={setActiveAgent} decorative={copy} />
      ))}
      <span className="lp-agent-more"><b>+</b>And more</span>
    </div>
  );

  return (
    <section id="agents" className="lp-logos lp-agent-ecosystem" aria-label="AI agent integrations">
      <p className="lp-agent-heading">Work with the agents your team already uses.</p>
      <div className="lp-agent-marquee">
        <div className="lp-agent-marquee-track">
          {agentItems()}
          {agentItems(true)}
        </div>
      </div>
      <div className="lp-agent-foot"><span>MCP · HTTP API · Python SDK</span></div>

      {activeAgent && (
        <div className="lp-agent-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setActiveAgent(null);
        }}>
          <section className="lp-agent-modal" role="dialog" aria-modal="true" aria-labelledby="lp-agent-modal-title">
            <button type="button" className="lp-agent-modal-close" onClick={() => setActiveAgent(null)} aria-label="Close integration details">×</button>
            <span className="lp-agent-modal-kicker">CERBERE INTEGRATION</span>
            <h2 id="lp-agent-modal-title">{activeAgent}</h2>
            <p className="lp-agent-modal-intro">Connect this agent to Cerbere through the interface that fits your setup.</p>
            <div className="lp-agent-methods">
              {METHODS.map((method) => (
                <article className="lp-agent-method" key={method.name}>
                  <span className="lp-agent-method-tag">{method.tag}</span>
                  <div><h3>{method.name}</h3><p>{method.description}</p></div>
                </article>
              ))}
            </div>
            <a className="lp-agent-modal-link" href="/docs#integrations">View integration documentation <span aria-hidden="true">↗</span></a>
          </section>
        </div>
      )}

      <style>{`
        .lp-agent-ecosystem { position: relative; }
        .lp-agent-marquee { overflow: hidden; padding: 8px 0 14px; -webkit-mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent); mask-image: linear-gradient(to right, transparent, #000 7%, #000 93%, transparent); }
        .lp-agent-marquee-track { display: flex; width: max-content; animation: lp-agent-scroll 48s linear infinite; }
        .lp-agent-ecosystem:hover .lp-agent-marquee-track { animation-play-state: paused; }
        .lp-agent-marquee-set { display: flex; align-items: center; gap: 14px; padding-right: 14px; }
        .lp-agent-tile, .lp-agent-more { display: inline-flex; flex: none; align-items: center; gap: 10px; min-height: 66px; min-width: 164px; padding: 12px 16px; border: 1px solid var(--line); border-radius: 13px; background: #fff; text-align: left; transition: border-color .2s ease, box-shadow .2s ease, transform .2s ease; }
        .lp-agent-tile:hover, .lp-agent-tile:focus-visible { border-color: var(--brand); box-shadow: 0 8px 22px rgb(15 15 17 / 8%); transform: translateY(-2px); }
        .lp-agent-tile img { width: 32px; height: 32px; object-fit: contain; flex: none; }
        .lp-agent-tile span { color: var(--ink); font-size: 13px; font-weight: 600; white-space: nowrap; }
        .lp-agent-more { justify-content: center; border-style: dashed; background: transparent; color: var(--muted); font-size: 13px; font-weight: 600; white-space: nowrap; }
        .lp-agent-more b { font-size: 23px; font-weight: 400; }
        .lp-agent-foot { margin-top: 18px; }
        @keyframes lp-agent-scroll { to { transform: translateX(-50%); } }
        .lp-agent-modal-backdrop { position: fixed; inset: 0; z-index: 120; display: grid; place-items: center; padding: 20px; background: rgb(12 12 14 / 48%); backdrop-filter: blur(5px); animation: lp-agent-fade .16s ease both; }
        .lp-agent-modal { position: relative; width: min(100%, 520px); padding: clamp(24px, 5vw, 36px); border: 1px solid var(--line-2); border-radius: 22px; background: #fff; text-align: left; box-shadow: 0 30px 90px rgb(0 0 0 / 24%); animation: lp-agent-rise .22s cubic-bezier(.2,.7,.2,1) both; }
        .lp-agent-modal-close { position: absolute; top: 14px; right: 16px; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 9px; background: #f2f2f3 !important; color: var(--ink); font-size: 24px !important; line-height: 1; }
        .lp-agent-modal-kicker { color: var(--brand-ink); font-family: var(--mono); font-size: 10px; font-weight: 700; letter-spacing: .12em; }
        .lp-agent-modal h2 { margin: 10px 38px 0 0; color: var(--ink); font-size: clamp(25px, 5vw, 32px); line-height: 1.1; }
        .lp-agent-modal-intro { margin-top: 10px !important; margin-bottom: 0 !important; color: var(--muted); font-size: 14px; }
        .lp-agent-methods { display: grid; gap: 9px; margin-top: 22px; }
        .lp-agent-method { display: flex; align-items: flex-start; gap: 13px; padding: 13px; border: 1px solid var(--line); border-radius: 12px; background: #fcfcfb; }
        .lp-agent-method-tag { display: grid; place-items: center; flex: none; min-width: 48px; height: 34px; border-radius: 8px; background: var(--brand-soft); color: var(--brand-ink); font-family: var(--mono); font-size: 11px; font-weight: 700; }
        .lp-agent-method h3 { color: var(--ink); font-size: 14px; font-weight: 650; letter-spacing: -.01em; }
        .lp-agent-method p { margin-top: 3px !important; margin-bottom: 0 !important; color: var(--muted); font-size: 12.5px; line-height: 1.45; }
        .lp-agent-modal-link { display: inline-flex; align-items: center; gap: 7px; margin-top: 20px; color: var(--brand-ink) !important; font-size: 13px; font-weight: 650; text-decoration: underline !important; text-underline-offset: 3px; }
        @keyframes lp-agent-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes lp-agent-rise { from { opacity: 0; transform: translateY(8px) scale(.985); } to { opacity: 1; transform: none; } }
        @media (max-width: 640px) { .lp-agent-marquee-set { gap: 8px; padding-right: 8px; } .lp-agent-tile, .lp-agent-more { min-width: 148px; min-height: 60px; padding: 10px 12px; } }
        @media (prefers-reduced-motion: reduce) { .lp-agent-marquee-track { animation: none; } }
      `}</style>
    </section>
  );
}
