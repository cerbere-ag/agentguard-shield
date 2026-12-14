const INTEGRATIONS = [
  "Python SDK",
  "MCP Server",
  "MCP Gateway",
  "HTTPS API",
  "LangChain",
  "CrewAI",
  "OpenAI",
  "DeepSeek",
  "Anthropic",
];

function Set({ hidden }: { hidden?: boolean }) {
  return (
    <div className="lp-marq-set" aria-hidden={hidden || undefined}>
      {INTEGRATIONS.map((name) => <span className="lp-logo" key={name}>{name}</span>)}
    </div>
  );
}

export function Logos() {
  return (
    <section id="agents" className="lp-logos" aria-label="Documented integration examples">
      <p>Documented integration paths and examples</p>
      <div className="lp-marq">
        <div className="lp-marq-track">
          <Set />
          <Set hidden />
        </div>
      </div>
    </section>
  );
}
