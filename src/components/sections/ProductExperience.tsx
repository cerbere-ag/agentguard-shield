import { useState, type PointerEvent } from "react";
import { Activity, Bell, Check, CircleDashed, Eye, GitBranch, LockKeyhole, ShieldCheck } from "lucide-react";
import overview from "@/assets/cerbere-demo-overview.png";
import alerts from "@/assets/cerbere-demo-alerts.png";
import compliance from "@/assets/cerbere-demo-compliance.png";
import performance from "@/assets/cerbere-demo-performance.png";
import { Reveal } from "@/components/Reveal";

const views = [
  { id: "overview", label: "Overview", image: overview, description: "A demo workspace view of agent activity, policy outcomes and system health." },
  { id: "alerts", label: "Alert routing", image: alerts, description: "Configure alert rules, delivery destinations and the severity levels that should reach your team." },
  { id: "compliance", label: "Compliance", image: compliance, description: "Review security-event evidence, configured controls and audit integrity." },
  { id: "performance", label: "Performance", image: performance, description: "Inspect application response times, model-level latency and cost reporting." },
] as const;

const agents = ["Claude Code", "Cursor", "MCP clients"];

export function ProductExperience() {
  const [activeView, setActiveView] = useState<(typeof views)[number]["id"]>("overview");
  const [activeAgent, setActiveAgent] = useState(agents[0]);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const selectedView = views.find((view) => view.id === activeView) ?? views[0];

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: x * 7, y: y * -5 });
  }

  return (
    <>
      <section className="relative overflow-hidden border-y border-line-black bg-ink py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: "radial-gradient(ellipse at 50% 20%, color-mix(in oklab, var(--amber) 13%, transparent), transparent 58%)" }} />
        <div className="wrap relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="eyebrow">one runtime control layer</span>
            <h2 className="mt-4 text-[clamp(30px,4.5vw,54px)] leading-[1.08] tracking-tight">A consistent security boundary for the agents your team runs.</h2>
            <p className="mx-auto mt-5 max-w-[62ch] text-base leading-7 text-paper/65">Connect supported agent entry points to one policy and evidence layer. Inspect actions, apply runtime controls and keep a record of the decisions that matter.</p>
          </Reveal>

          <Reveal className="mx-auto mt-14 max-w-[1040px]">
            <div className="control-plane-perspective" onPointerMove={handlePointerMove} onPointerLeave={() => setTilt({ x: 0, y: 0 })}>
              <div className="control-plane-scene" style={{ transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)` }}>
                <div className="control-plane-grid" />
                <div className="control-plane-topline"><span>RUNTIME CONTROL PLANE</span><span className="flex items-center gap-2"><i className="size-1.5 rounded-full bg-allow" /> POLICY ENGINE ACTIVE</span></div>
                <div className="control-plane-content">
                  <div className="control-plane-agents">
                    <div className="control-plane-caption">CONNECTED ENTRY POINTS</div>
                    {agents.map((agent) => (
                      <button key={agent} onClick={() => setActiveAgent(agent)} aria-pressed={activeAgent === agent} className={`control-agent-node ${activeAgent === agent ? "is-active" : ""}`}>
                        <span className="flex size-8 items-center justify-center rounded-md border border-current/20"><Activity size={15} /></span>
                        <span className="min-w-0 text-left"><strong>{agent}</strong><small>Configured integration</small></span>
                        <span className="ml-auto size-1.5 rounded-full bg-allow" />
                      </button>
                    ))}
                  </div>
                  <div className="control-plane-connector"><span /><span /><span /></div>
                  <div className="control-core">
                    <div className="control-core-orbit orbit-one" /><div className="control-core-orbit orbit-two" />
                    <div className="control-core-icon"><ShieldCheck size={30} strokeWidth={1.5} /></div>
                    <strong>CERBERE AG</strong>
                    <small>POLICY · RISK · EVIDENCE</small>
                    <div className="control-core-status"><span className="size-1.5 rounded-full bg-allow" /> Evaluating actions</div>
                  </div>
                  <div className="control-plane-connector"><span /><span /><span /></div>
                  <div className="control-plane-decisions">
                    <div className="control-plane-caption">POLICY OUTCOMES</div>
                    <div className="control-outcome outcome-allow"><Check size={15} /><span><strong>Allow</strong><small>Permitted action</small></span></div>
                    <div className="control-outcome outcome-block"><LockKeyhole size={15} /><span><strong>Block</strong><small>Policy violation</small></span></div>
                    <div className="control-outcome outcome-mask"><Eye size={15} /><span><strong>Mask / review</strong><small>Sensitive or uncertain</small></span></div>
                  </div>
                </div>
                <div className="control-plane-bottom"><span>ACTIVE CONTEXT: <b>{activeAgent}</b></span><span>DECISIONS ARE RECORDED</span></div>
              </div>
            </div>
            <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-paper/35">Move across the diagram · Select an entry point</p>
          </Reveal>

          <div className="mt-20 grid gap-8 border-t border-line-black pt-12 md:grid-cols-3">
            <Reveal className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center border border-line-black text-amber"><Eye size={18} /></div>
              <div><h3 className="text-lg">Inspect the action</h3><p className="mt-2 text-sm leading-6 text-paper/55">Evaluate configured tool calls with their arguments and execution context, not just the final chat response.</p></div>
            </Reveal>
            <Reveal className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center border border-line-black text-amber"><ShieldCheck size={18} /></div>
              <div><h3 className="text-lg">Apply a decision</h3><p className="mt-2 text-sm leading-6 text-paper/55">Use policy and risk signals to allow, block or route supported actions for review.</p></div>
            </Reveal>
            <Reveal className="flex gap-4">
              <div className="flex size-10 shrink-0 items-center justify-center border border-line-black text-amber"><Activity size={18} /></div>
              <div><h3 className="text-lg">Keep the evidence</h3><p className="mt-2 text-sm leading-6 text-paper/55">Retain traces, outcomes and audit context so teams can investigate what happened.</p></div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="product" className="bg-cream py-20 text-coal md:py-28">
        <div className="wrap">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl"><span className="eyebrow">inside the product</span><h2 className="mt-3 text-[clamp(28px,4vw,44px)] leading-tight">Security controls you can actually inspect.</h2><p className="mt-4 max-w-[58ch] text-base leading-7 text-coal/65">Explore the Cerbere AG demo workspace: agent activity, alert destinations, compliance evidence and performance reporting.</p></div>
            <a href="/get-started" className="inline-flex items-center gap-2 border border-line-cream px-5 py-3 font-mono text-sm transition hover:border-amber-deep hover:text-amber-deep">Explore the product <span>→</span></a>
          </Reveal>
          <Reveal className="mt-10">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Product screenshots">
              {views.map((view) => <button key={view.id} role="tab" aria-selected={activeView === view.id} onClick={() => setActiveView(view.id)} className={`border px-4 py-2.5 font-mono text-xs transition ${activeView === view.id ? "border-coal bg-coal text-cream" : "border-line-cream text-coal/60 hover:border-coal/50 hover:text-coal"}`}>{view.label}</button>)}
            </div>
            <div className="mt-5 overflow-hidden border border-line-cream bg-white shadow-[0_30px_80px_rgb(0_0_0/0.12)]">
              <div className="flex items-center justify-between border-b border-black/10 px-4 py-3"><div className="flex items-center gap-2"><span className="size-2 rounded-full bg-red-400/70" /><span className="size-2 rounded-full bg-yellow-400/70" /><span className="size-2 rounded-full bg-green-500/70" /><span className="ml-3 font-mono text-[10px] text-black/45">app.cerbereag.site / {selectedView.id}</span></div><span className="font-mono text-[10px] uppercase tracking-wider text-black/40">Product interface</span></div>
              <img key={selectedView.id} src={selectedView.image} alt={`Cerbere AG ${selectedView.label} product interface`} className="block h-auto w-full" loading="lazy" decoding="async" />
            </div>
            <div className="mt-4 flex flex-wrap items-start justify-between gap-3"><p className="max-w-xl text-sm leading-6 text-coal/65">{selectedView.description}</p><span className="font-mono text-[10px] uppercase tracking-wider text-coal/40">Screen {views.findIndex((view) => view.id === activeView) + 1} / {views.length}</span></div>
            <p className="mt-4 border-t border-line-cream pt-3 text-[11px] leading-5 text-coal/45">Demo workspace · Agent names, event counts and telemetry are illustrative sample data, not customer production activity. The performance screen reports application/model response times; it is not a measurement of isolated Cerbere policy-engine overhead.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line-black bg-ink py-20 md:py-28">
        <div className="wrap">
          <Reveal className="mx-auto max-w-3xl text-center"><span className="eyebrow">from decision to response</span><h2 className="mt-3 text-[clamp(28px,4vw,46px)] leading-tight">A security workflow that closes the loop.</h2><p className="mt-4 text-base leading-7 text-paper/60">Send the right evidence to the right place, bring in a human when needed, and use what you learn to improve policy deliberately.</p></Reveal>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            <Reveal className="border border-line-black bg-black/15 p-7">
              <div className="flex size-10 items-center justify-center border border-line-black text-amber"><Activity size={18} /></div><div className="mt-6 font-mono text-[10px] uppercase tracking-wider text-paper/40">01 / Observe</div><h3 className="mt-2 text-xl">Stream every decision</h3><p className="mt-3 min-h-16 text-sm leading-6 text-paper/55">Keep traces, policy outcomes and audit events available to the people responsible for your agents.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["Dashboard", "Audit trail", "Performance"].map((label) => <span key={label} className="border border-line-black px-2.5 py-1.5 font-mono text-[10px] text-paper/65">{label}</span>)}</div>
            </Reveal>
            <Reveal className="border border-line-black bg-black/15 p-7">
              <div className="flex size-10 items-center justify-center border border-line-black text-amber"><Bell size={18} /></div><div className="mt-6 font-mono text-[10px] uppercase tracking-wider text-paper/40">02 / Respond</div><h3 className="mt-2 text-xl">Route alerts where work happens</h3><p className="mt-3 min-h-16 text-sm leading-6 text-paper/55">Configure an alert destination for security events and make operational signals visible to the right team.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["Alert destinations", "Email", "Webhooks"].map((label) => <span key={label} className="border border-line-black px-2.5 py-1.5 font-mono text-[10px] text-paper/65">{label}</span>)}</div>
            </Reveal>
            <Reveal className="border border-line-black bg-black/15 p-7">
              <div className="flex size-10 items-center justify-center border border-line-black text-amber"><GitBranch size={18} /></div><div className="mt-6 font-mono text-[10px] uppercase tracking-wider text-paper/40">03 / Improve</div><h3 className="mt-2 text-xl">Refine policy with evidence</h3><p className="mt-3 min-h-16 text-sm leading-6 text-paper/55">Review recurring patterns and incident outcomes, then make policy changes with an explicit human decision.</p>
              <div className="mt-6 flex flex-wrap gap-2">{["Policy review", "Audit context", "LLM provider settings"].map((label) => <span key={label} className="border border-line-black px-2.5 py-1.5 font-mono text-[10px] text-paper/65">{label}</span>)}</div>
            </Reveal>
          </div>
          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 border border-line-black px-6 py-5">
            <div className="flex items-center gap-3"><CircleDashed className="text-amber" size={20} /><div><p className="text-sm font-medium">Model choice stays configurable</p><p className="mt-1 text-xs text-paper/45">Connect the LLM provider supported by your deployment for optional model-assisted analysis.</p></div></div>
            <a href="/docs" className="inline-flex items-center gap-2 font-mono text-xs text-amber hover:underline">Read integration docs <span>→</span></a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
