import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bot, Cloud, Database, FileText, Folder, Rocket, Share2, Terminal, type LucideIcon } from "lucide-react";
import { Rise, usePrefersReducedMotion, useVisible } from "./hooks";
import { MARK_WHITE } from "./brand";

type Verdict = "allow" | "guard" | "block";
type Action = { id: string; label: string; icon: LucideIcon; target: number; verdict: Verdict; log: string; why: string };

const ACTIONS: Action[] = [
  { id: "shell", label: "Shell / bash", icon: Terminal, target: 0, verdict: "guard", log: "bash  git push --force origin main", why: "Destructive command · approval required" },
  { id: "files", label: "File writes", icon: FileText, target: 1, verdict: "allow", log: "write  src/utils/format.ts", why: "Inside allowed paths" },
  { id: "api", label: "API & network", icon: Share2, target: 2, verdict: "block", log: "POST  paste.example/upload  (API key in body)", why: "Secret in outbound request" },
  { id: "deploy", label: "Prod deploys", icon: Rocket, target: 3, verdict: "guard", log: "deploy  production · release-42", why: "Production change · approval required" },
];

const TARGETS: { label: string; icon: LucideIcon }[] = [
  { label: "Terminal / CLI", icon: Terminal },
  { label: "Filesystem & Git", icon: Folder },
  { label: "APIs & Databases", icon: Database },
  { label: "Cloud & Prod", icon: Cloud },
];

const COLORS: Record<Verdict, string> = { allow: "#1f9d55", guard: "#d98a06", block: "#dc3d2f" };
const TY = [70, 140, 210, 280]; // target card centres (SVG units)
const pathTo = (y: number) => `M486 175 C 556 175, 572 ${y}, 650 ${y}`;

function VerdictPill({ v }: { v: Verdict | null }) {
  return (
    <span className="lp-verd" aria-label="Possible decisions: allow, guard, block">
      {(["allow", "guard", "block"] as const).map((k) => (
        <span key={k} className={`${k} ${v === k ? "on" : ""}`}>{k.charAt(0).toUpperCase() + k.slice(1)}</span>
      ))}
    </span>
  );
}

export function Flow() {
  const [idx, setIdx] = useState(0);
  const [tick, setTick] = useState(0);
  const [manual, setManual] = useState(false);
  const [wrap, visible] = useVisible<HTMLDivElement>(0.4);
  const reduced = usePrefersReducedMotion();
  const timer = useRef<number | undefined>(undefined);
  const a = ACTIONS[idx]!;

  useEffect(() => {
    if (!visible || manual || reduced) return;
    timer.current = window.setTimeout(() => { setIdx((i) => (i + 1) % ACTIONS.length); setTick((t) => t + 1); }, 4200);
    return () => window.clearTimeout(timer.current);
  }, [idx, tick, visible, manual, reduced]);

  const pick = (n: number) => { setManual(true); setIdx(n); setTick((t) => t + 1); };
  const color = COLORS[a.verdict];

  return (
    <section id="flow" className="lp-sec lp-pad" aria-labelledby="flow-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z">
        <Rise className="lp-head">
          <h2 id="flow-title">Configured actions,<br />checked first.</h2>
          <p>Evaluate tool calls routed through the Python SDK, MCP gateway and configured integrations before execution.</p>
        </Rise>

        <Rise delay={100} className="lp-chips">
          <span>Example actions:</span>
          {ACTIONS.map((x, n) => {
            const Icon = x.icon;
            return (
              <button key={x.id} type="button" className="lp-chip" aria-pressed={idx === n} onClick={() => pick(n)}>
                <Icon aria-hidden="true" />{x.label}
              </button>
            );
          })}
        </Rise>

        <Rise delay={160}>
          <div className="lp-stage" ref={wrap}>
            {/* tablet + desktop: animated diagram */}
            <svg className="lp-flow-svg" viewBox="0 0 880 350" role="img" aria-label={`Diagram: an AI agent proposes an action, Cerbere-AG decides ${a.verdict}, then it reaches ${TARGETS[a.target]!.label}.`}>
              {/* agent */}
              <rect x="20" y="125" width="250" height="100" rx="16" fill="#fff" stroke="#d8d8dc" strokeDasharray="5 5" />
              <rect x="42" y="152" width="34" height="34" rx="9" fill="#eef3ff" />
              <Bot x={48} y={158} width={22} height={22} stroke="#2b4cc4" strokeWidth={1.8} />
              <text x="90" y="175" fontSize="21" fontWeight="600" fill="#0f0f11">AI Agent</text>
              <text x="42" y="207" fontSize="14" fill="#65656e">Proposing tool call / CLI action</text>

              {/* agent -> core */}
              <path d="M270 175 H394" stroke="#c3c3c9" strokeWidth="2" strokeDasharray="6 6" fill="none" className="dash" />
              {/* core -> targets */}
              {TY.map((y, n) => (
                <g key={n}>
                  <path d={pathTo(y)} stroke={a.target === n ? color : "#c3c3c9"} strokeWidth={a.target === n ? 2.4 : 2} strokeDasharray="6 6" fill="none" className="dash" style={{ transition: "stroke .3s ease" }} />
                  <circle cx="650" cy={y} r="4.5" fill={a.target === n ? color : "#b4b4ba"} style={{ transition: "fill .3s ease" }} />
                </g>
              ))}
              <circle cx="394" cy="175" r="4.5" fill="#ff6624" />
              <circle cx="486" cy="175" r="4.5" fill="#ff6624" />

              {/* core */}
              <circle className="ring" cx="440" cy="175" r="46" fill="none" stroke="#ff6624" strokeWidth="2" />
              <rect x="388" y="123" width="104" height="104" rx="26" fill="#ffe7db" />
              <rect x="394" y="129" width="92" height="92" rx="23" fill="url(#lpg)" />
              <image href={MARK_WHITE} x="406" y="154" width="68" height="40" />
              <defs><linearGradient id="lpg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7d41" /><stop offset="1" stopColor="#ff5a1f" /></linearGradient></defs>
              <text x="440" y="262" fontSize="20" fontWeight="600" textAnchor="middle" fill="#0f0f11">Cerbere-AG</text>
              {(["allow", "guard", "block"] as const).map((k, n) => {
                const x = 351 + n * 64;
                const on = a.verdict === k;
                return (
                  <g key={k} style={{ transition: "all .3s ease" }}>
                    <rect x={x - 4} y="276" width="58" height="24" rx="12" fill={on ? COLORS[k] : "#fff"} fillOpacity={on ? 0.14 : 1} stroke={on ? COLORS[k] : "#e1e1e4"} />
                    <circle cx={x + 8} cy="288" r="3.5" fill={COLORS[k]} />
                    <text x={x + 15} y="292" fontSize="11.5" fontWeight={on ? 700 : 500} fill={on ? COLORS[k] : "#65656e"}>{k.charAt(0).toUpperCase() + k.slice(1)}</text>
                  </g>
                );
              })}

              {/* targets */}
              <text x="650" y="26" fontSize="15" fontWeight="500" fill="#3a3a41">Real World &amp; Tools</text>
              {TARGETS.map((t, n) => {
                const Icon = t.icon;
                const on = a.target === n;
                return (
                  <g key={t.label} className="tgt">
                    <rect x="664" y={TY[n]! - 26} width="206" height="52" rx="12" fill="#fff" stroke={on ? color : "#d8d8dc"} strokeWidth={on ? 2 : 1} />
                    <Icon x={680} y={TY[n]! - 11} width={22} height={22} stroke="#0f0f11" strokeWidth={1.7} />
                    <text x="712" y={TY[n]! + 5.5} fontSize="16" fontWeight="500" fill="#0f0f11">{t.label}</text>
                  </g>
                );
              })}

              {/* packets (re-mounted on every replay) */}
              {!reduced && (
                <g key={tick}>
                  <circle r="6" fill="#ff6624" opacity="0">
                    <animateMotion dur="0.9s" begin="0s" fill="freeze" path="M270 175 H394" />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="0.9s" begin="0s" fill="freeze" />
                  </circle>
                  <circle r="6" fill={color} opacity="0">
                    <animateMotion dur="1s" begin="0.9s" fill="freeze" path={pathTo(TY[a.target]!)} />
                    <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="1s" begin="0.9s" fill="freeze" />
                  </circle>
                </g>
              )}
            </svg>

            {/* mobile: vertical layout */}
            <div className="lp-stack">
              <div className="lp-node"><Bot aria-hidden="true" /><span>AI Agent<small>Proposing tool call / CLI action</small></span></div>
              <div className="lp-vline" aria-hidden="true" />
              <div className="lp-core">
                <div className="lp-core-tile"><img src={MARK_WHITE} alt="" width={54} height={32} /></div>
                <b>Cerbere-AG</b>
                <VerdictPill v={a.verdict} />
              </div>
              <div className="lp-vline" aria-hidden="true" />
              <div className="lp-targets">
                {TARGETS.map((t, n) => {
                  const Icon = t.icon;
                  return <div key={t.label} className={`lp-node ${a.target === n ? `on ${a.verdict}` : ""}`}><Icon aria-hidden="true" />{t.label}</div>;
                })}
              </div>
            </div>

            <div className="lp-log" aria-live="polite">
              <span key={`t${idx}${tick}`} className={`tag ${a.verdict}`}>{a.verdict}</span>
              <code key={`c${idx}${tick}`}>{a.log}</code>
              <em key={`e${idx}${tick}`}>{a.why}</em>
            </div>
          </div>
          <p className="lp-fine">Illustrative example. Cerbere-AG evaluates actions routed through configured SDK, MCP and host integrations.</p>
        </Rise>

        <Rise className="lp-statement">
          <div>
            <h3>Set rules once.<br />Guard every run.</h3>
            <p>A safer way to run autonomous AI agents.</p>
          </div>
          <div className="lp-statement-cta">
            <a href="/get-started" className="lp-btn dark">Get started <ArrowRight size={16} className="arr" /></a>
            <a href="/docs" className="lp-btn soft">Learn more</a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
