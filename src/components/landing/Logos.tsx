const AGENTS = [
  { name: "Claude Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/claudecode-color.png", url: "https://github.com/anthropics/claude-code" },
  { name: "Codex CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/codex-color.png", url: "https://github.com/openai/codex" },
  { name: "Gemini CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/geminicli-color.png", url: "https://github.com/google-gemini/gemini-cli" },
  { name: "Cursor", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/cursor.png" },
  { name: "GitHub Copilot", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/githubcopilot.png" },
  { name: "OpenCode", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/opencode.png" },
  { name: "Pi Agent", image: "https://camo.githubusercontent.com/f00eff562f37d237e7e0882c2117526671c27f1d70f8a59c02db6bd3159fa7d6/68747470733a2f2f643230357874697a737531796a682e636c6f756466726f6e742e6e65742f69636f6e732f636f64696e672d6167656e74732f70692d6167656e742e737667" },
  { name: "Kiro", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/kiro-color.png" },
  { name: "Kimi Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/kimi-color.png" },
  { name: "Trae", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/trae-color.png" },
  { name: "Google Antigravity", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/antigravity-color.png" },
  { name: "Grok Build", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/grok.png" },
  { name: "OpenHands", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/openhands-color.png", url: "https://github.com/OpenHands/OpenHands" },
  { name: "Qwen Code", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/qwen-color.png", url: "https://github.com/QwenLM/qwen-code" },
  { name: "Goose", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/goose.png", url: "https://github.com/aaif-goose/goose" },
  { name: "Hermes", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/hermesagent.png", url: "https://github.com/NousResearch/hermes-agent" },
  { name: "OpenClaw", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/openclaw-color.png", url: "https://github.com/openclaw/openclaw" },
  { name: "Devin CLI", image: "https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/devin-color.png" },
];

function AgentLogo({ agent }: { agent: (typeof AGENTS)[number] }) {
  const logo = <img src={agent.image} alt="" width={34} height={34} loading="lazy" />;
  return (
    <div className="lp-agent" title={agent.name}>
      {agent.url ? <a href={agent.url} target="_blank" rel="noopener noreferrer" aria-label={agent.name}>{logo}</a> : logo}
      <strong>{agent.name}</strong>
    </div>
  );
}

export function Logos() {
  return (
    <section id="agents" className="lp-logos" aria-label="AI agents">
      <p className="lp-agent-heading">Work with the agents your team already uses</p>
      <div className="lp-agent-grid">
        {AGENTS.map((agent) => <AgentLogo key={agent.name} agent={agent} />)}
        <div className="lp-agent lp-agent-more"><span aria-hidden="true">+</span><strong>And more</strong></div>
      </div>
      <div className="lp-agent-foot">
        <strong>One security layer. Multiple ways to connect.</strong>
        <span>MCP · HTTP API · Python SDK</span>
      </div>
    </section>
  );
}
