import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  ArrowRight, ArrowUpRight, Brain, ChevronDown, CircleAlert, EyeOff, LayoutDashboard, Menu, Network,
  Package, Radar, ScrollText, Server, ShieldCheck, UserCheck, X, Bug,
} from "lucide-react";
import { DOCS, GITHUB } from "@/lib/constants";
import { GithubIcon } from "./brand";
import { MARK } from "./brand";

type Item = { icon: ComponentType; title: string; desc: string; href: string; external?: boolean };
type MenuDef = { id: string; label: string; items: Item[]; footer?: { text: string; cta: string; href: string }; narrow?: boolean };

const MENUS: MenuDef[] = [
  {
    id: "features",
    label: "Features",
    items: [
      { icon: ShieldCheck, title: "Runtime policy", desc: "Allow, guard or block every tool call.", href: "#flow" },
      { icon: Radar, title: "Sensitive data tracking", desc: "Follow secrets across agents and tools.", href: "/blog/ai-agent-data-lineage-taint-tracking" },
      { icon: LayoutDashboard, title: "Observability", desc: "Decisions, traces, cost and alerts.", href: "#product" },
      { icon: UserCheck, title: "Human approval", desc: "Route risky actions to a person.", href: "/blog/ai-agent-governance-runtime-controls" },
      { icon: EyeOff, title: "Secret masking", desc: "Redact values before they spread.", href: "/blog/secret-masking-for-ai-agents" },
      { icon: ScrollText, title: "Audit evidence", desc: "Reconstruct every decision.", href: "/blog/ai-agent-audit-trail-evidence" },
    ],
    footer: { text: "Self-hosted and open source.", cta: "See pricing", href: "#pricing" },
  },
  {
    id: "security",
    label: "Security",
    items: [
      { icon: Bug, title: "Prompt injection detection", desc: "Regex, ML and LLM layers, benchmarked.", href: "#benchmark" },
      { icon: Network, title: "MCP gateway security", desc: "Tool poisoning and trust boundaries.", href: "/blog/mcp-server-security-tool-poisoning" },
      { icon: Server, title: "Self-hosted by design", desc: "Why guardrails belong in your infra.", href: "/blog/why-a-cloud-guardrail-is-a-contradiction" },
      { icon: Brain, title: "Memory & RAG poisoning", desc: "Protect what agents remember.", href: "/blog/agent-memory-poisoning-rag-security" },
    ],
    footer: { text: "Security research and deep dives.", cta: "Read the blog", href: "/blog" },
  },
  {
    id: "github",
    label: "GitHub",
    narrow: true,
    items: [
      { icon: GithubLike, title: "Source code", desc: "Apache 2.0 core on GitHub.", href: GITHUB, external: true },
      { icon: Package, title: "Python package", desc: "pip install cerbere-ag", href: "https://pypi.org/project/cerbere-ag/", external: true },
      { icon: CircleAlert, title: "Report an issue", desc: "Bugs and feature requests.", href: `${GITHUB}/issues`, external: true },
    ],
  },
];

function GithubLike() {
  return <GithubIcon />;
}

const PLAIN = [
  { label: "Agents", href: "#agents" },
  { label: "Docs", href: DOCS },
];

function ItemLink({ item, onNavigate }: { item: Item; onNavigate?: () => void }) {
  const Icon = item.icon;
  return (
    <a
      href={item.href}
      className="lp-pop-item"
      onClick={onNavigate}
      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span className="lp-pop-ico"><Icon /></span>
      <span>
        <span className="lp-pop-t">{item.title}{item.external && <ArrowUpRight size={13} aria-hidden="true" />}</span>
        <span className="lp-pop-d" style={{ display: "block" }}>{item.desc}</span>
      </span>
    </a>
  );
}

export function Nav() {
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const [sheetOpen, setSheetOpen] = useState<string | null>("features");
  const [scrolled, setScrolled] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const viaHover = useRef(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(null); setSheet(false); }
    };
    const outside = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = sheet ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [sheet]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => mq.matches && setSheet(false);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const enter = (id: string) => (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    viaHover.current = true;
    window.clearTimeout(timer.current);
    setOpen(id);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 160);
  };
  const click = (id: string) => () => {
    setOpen((cur) => (cur === id && !viaHover.current ? null : id));
    viaHover.current = false;
  };

  return (
    <header ref={root} className={`lp-nav ${scrolled || sheet ? "scrolled" : ""}`}>
      <div className="lp-nav-in">
        <a href="/" className="lp-brand" aria-label="Cerbere-AG home">
          <img src={MARK} width={40} height={23} alt="" />
          <span>Cerbere-AG</span>
        </a>

        <nav className="lp-pill" aria-label="Main">
          {MENUS.map((m) => (
            <div
              key={m.id}
              className={`lp-nav-li ${open === m.id ? "open" : ""}`}
              onPointerEnter={enter(m.id)}
              onPointerLeave={leave}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen((c) => (c === m.id ? null : c)); }}
            >
              <button type="button" className="lp-nav-i" aria-expanded={open === m.id} aria-haspopup="true" aria-controls={`pop-${m.id}`} onClick={click(m.id)}>
                {m.label}<ChevronDown aria-hidden="true" />
              </button>
              <div id={`pop-${m.id}`} className={`lp-pop ${m.narrow ? "sm" : ""}`} role="group" aria-label={m.label}>
                {m.items.map((it) => <ItemLink key={it.title} item={it} onNavigate={() => setOpen(null)} />)}
                {m.footer && (
                  <div className="lp-pop-foot">
                    <span>{m.footer.text}</span>
                    <a href={m.footer.href} onClick={() => setOpen(null)}>{m.footer.cta}<ArrowRight size={14} aria-hidden="true" /></a>
                  </div>
                )}
              </div>
            </div>
          ))}
          {PLAIN.map((l) => <a key={l.label} href={l.href} className="lp-nav-i">{l.label}</a>)}
        </nav>

        <div className="lp-nav-right">
          <a href={DOCS} className="lp-nav-doc">Documentation</a>
          <a href="/get-started" className="lp-btn soft sm lp-nav-cta">Get Started</a>
          <button type="button" className="lp-burger" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} aria-controls="lp-sheet" onClick={() => setSheet((s) => !s)}>
            {sheet ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="lp-sheet" className={`lp-sheet ${sheet ? "open" : ""}`} aria-hidden={!sheet}>
        {MENUS.map((m) => (
          <div key={m.id}>
            <button type="button" className="lp-sheet-row" aria-expanded={sheetOpen === m.id} onClick={() => setSheetOpen((c) => (c === m.id ? null : m.id))} tabIndex={sheet ? 0 : -1}>
              {m.label}<ChevronDown aria-hidden="true" />
            </button>
            <div className={`lp-sheet-sub ${sheetOpen === m.id ? "open" : ""}`}>
              <div>{m.items.map((it) => <ItemLink key={it.title} item={it} onNavigate={() => setSheet(false)} />)}</div>
            </div>
          </div>
        ))}
        {PLAIN.map((l) => (
          <a key={l.label} href={l.href} className="lp-sheet-row" onClick={() => setSheet(false)} tabIndex={sheet ? 0 : -1}>{l.label}<ArrowRight aria-hidden="true" /></a>
        ))}
        <div className="lp-sheet-cta">
          <a href="/get-started" className="lp-btn dark" onClick={() => setSheet(false)}>Get Started <ArrowRight size={16} className="arr" /></a>
          <a href={DOCS} className="lp-btn line" onClick={() => setSheet(false)}>Documentation</a>
        </div>
      </div>
    </header>
  );
}
