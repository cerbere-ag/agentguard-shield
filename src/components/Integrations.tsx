import { Reveal } from "./Reveal";

type Integration = { name: string; logo?: string; fallback: string; status: string };

const integrations: Integration[] = [
  { name: "Python SDK", logo: "/logos/python.svg", fallback: "PY", status: "Available · instrumented functions" },
  { name: "MCP Gateway", logo: "/logos/model-context-protocol.svg", fallback: "MCP", status: "Available · routed MCP calls" },
  { name: "HTTP API", fallback: "HTTP", status: "API / collector interface" },
  { name: "Claude Code", logo: "/logos/claude-code.svg", fallback: "CC", status: "Experimental · supported hooks only" },
  { name: "Cursor", fallback: "CU", status: "Experimental · supported hooks only" },
  { name: "OpenAI Codex", logo: "/logos/openai.svg", fallback: "OC", status: "Experimental · supported hooks only" },
];

function IntegrationItem({ item }: { item: Integration }) {
  return <div className="group flex shrink-0 items-center gap-3 border border-line-black bg-ink px-5 py-3" title={item.status}>
    <span className="flex h-7 w-7 items-center justify-center">{item.logo ? <img src={item.logo} alt="" width={24} height={24} className="h-6 w-6 object-contain brightness-0 invert opacity-70 transition-opacity duration-200 group-hover:opacity-100" loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; const fallback = event.currentTarget.nextElementSibling; if (fallback instanceof HTMLElement) fallback.style.display = "inline"; }} /> : null}<span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber" style={{ display: item.logo ? "none" : "inline" }}>{item.fallback}</span></span>
    <span className="whitespace-nowrap text-sm font-medium text-paper/75 transition-colors duration-200 group-hover:text-paper">{item.name}<span className="ml-2 text-[10px] text-paper/35">{item.status}</span></span>
  </div>;
}

function IntegrationRow() {
  const duplicated = [...integrations, ...integrations];
  return <div className="relative mt-8 overflow-hidden border-y border-line-black py-3"><div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent" /><div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent" /><div className="integration-marquee flex w-max gap-3">{duplicated.map((item, index) => <IntegrationItem key={`${item.name}-${index}`} item={item} />)}</div></div>;
}

export function Integrations() {
  return <section id="integrations" className="border-t border-line-black bg-ink py-16 md:py-20"><div className="wrap">
    <Reveal className="max-w-2xl"><span className="eyebrow">integration coverage</span><h2 className="mt-3 text-[clamp(26px,3.4vw,36px)]">Connect Cerbere at the boundaries your agents actually use.</h2><p className="mt-3.5 max-w-[52ch] text-base text-paper/65">Available, experimental and planned integrations are not interchangeable. Cerbere evaluates only actions that pass through a configured SDK, gateway or supported host hook. See the <a href="/docs#integrations" className="text-amber underline">integration matrix</a> for exact coverage.</p></Reveal>
    <Reveal><IntegrationRow /></Reveal>
    <p className="mt-4 text-xs leading-5 text-paper/40">LangChain, CrewAI, Composio and dedicated provider/framework adapters are not presented as shipped first-party integrations unless documented in the integration matrix.</p>
  </div><style>{`.integration-marquee{animation:integration-scroll 28s linear infinite}.integration-marquee:hover{animation-play-state:paused}@keyframes integration-scroll{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 6px))}}@media(prefers-reduced-motion:reduce){.integration-marquee{animation:none}}`}</style></section>;
}
