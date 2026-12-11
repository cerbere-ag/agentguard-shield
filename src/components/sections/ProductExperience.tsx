import { Activity, AlertTriangle, Bell, CheckCircle2, Fingerprint, Gauge, LockKeyhole, ShieldCheck, Workflow, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import overview from "@/assets/cerbere-demo-overview.png";
import alerts from "@/assets/cerbere-demo-alerts.png";
import compliance from "@/assets/cerbere-demo-compliance.png";
import performance from "@/assets/cerbere-demo-performance.png";

const agentTools = [
  { name: "Claude Code", logo: "/logos/claude-code.svg", status: "Supported host hooks" },
  { name: "OpenAI Codex", logo: "/logos/codex.svg", status: "Supported host hooks" },
  { name: "Cursor", logo: "/logos/cursor.svg", status: "Supported host hooks" },
  { name: "Lovable", logo: "/logos/lovable.svg", status: "Coding workflow" },
];

function ProductShot({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <div className="group overflow-hidden rounded-xl border border-line-black bg-coal shadow-[0_35px_100px_rgb(0_0_0/0.42)] transition duration-500 hover:-translate-y-1 hover:border-amber/50 hover:shadow-[0_40px_110px_rgb(0_0_0/0.55)]">
      <div className="flex items-center gap-2 border-b border-line-black px-4 py-3">
        <span className="size-2 rounded-full bg-paper/20" /><span className="size-2 rounded-full bg-paper/20" /><span className="size-2 rounded-full bg-paper/20" />
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[.16em] text-paper/40">{label}</span>
      </div>
      <img src={src} alt={alt} className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.012]" loading="lazy" decoding="async" />
    </div>
  );
}

function SectionIntro({ index, eyebrow, title, body }: { index: string; eyebrow: string; title: string; body: string }) {
  return <Reveal className="max-w-[570px]"><div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[.2em] text-amber"><span>{index}</span><span className="h-px w-8 bg-amber/50" /><span className="text-paper/40">{eyebrow}</span></div><h2 className="mt-5 text-[clamp(30px,4vw,48px)] leading-[1.08] tracking-tight">{title}</h2><p className="mt-5 text-[15px] leading-7 text-paper/60">{body}</p></Reveal>;
}

export function ProductExperience() {
  return (
    <div id="product" className="relative isolate overflow-hidden bg-ink text-paper">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-70" style={{ background: "radial-gradient(ellipse at 8% 8%, color-mix(in oklab,var(--amber) 12%,transparent),transparent 32%), radial-gradient(ellipse at 92% 48%, color-mix(in oklab,var(--paper) 5%,transparent),transparent 34%), linear-gradient(180deg,transparent 0%,color-mix(in oklab,var(--ink) 65%,#000) 100%)" }} />
      <section id="connection" className="border-b border-line-black py-20 md:py-28">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
            <div><SectionIntro index="01" eyebrow="Connection" title="Connect at the execution boundary." body="Cerbere integrates where your agent sends model requests and invokes tools. Choose the connection method that matches your stack: Python SDK instrumentation, an MCP server, HTTPS API calls or supported host hooks. Only activity routed through a configured integration is evaluated." />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[["Python SDK","Wrap LLM and side-effect functions in your application."],["MCP","Route supported MCP tool calls through Cerbere."],["HTTPS API","Send events and decisions over an authenticated HTTPS interface."],["Agent hooks","Use supported host hooks where available; coverage depends on the host."]].map(([name,desc])=><div key={name} className="border border-line-black bg-black/15 p-4 transition hover:border-amber/50 hover:bg-amber/5"><h3 className="text-sm font-semibold">{name}</h3><p className="mt-2 text-xs leading-5 text-paper/50">{desc}</p></div>)}
              </div>
            </div>
            <Reveal><ProductShot src={overview} label="Connected workspace" alt="Cerbere AG dashboard overview showing agent activity and security decisions" /></Reveal>
          </div>
          <Reveal className="mt-14">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4"><div><p className="font-mono text-[10px] uppercase tracking-[.18em] text-amber">Compatible agent workflows</p><h3 className="mt-2 text-xl">Bring the tools your developers already use.</h3></div><p className="max-w-md text-xs leading-5 text-paper/45">Compatibility depends on the documented integration path and supported hooks. Logos identify third-party products; they do not imply endorsement.</p></div>
            <div className="relative overflow-hidden border-y border-line-black py-4"><div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-ink to-transparent" /><div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-ink to-transparent" /><div className="agent-logo-track flex w-max gap-3">{[...agentTools,...agentTools,...agentTools].map((tool,i)=><div key={tool.name+i} title={tool.status} className="flex min-w-[205px] items-center gap-3 border border-line-black bg-black/20 px-5 py-4 transition hover:border-amber/50 hover:bg-amber/5"><img src={tool.logo} alt="" className="size-7 object-contain" /><div><p className="text-sm font-medium">{tool.name}</p><p className="mt-1 font-mono text-[9px] text-paper/40">{tool.status}</p></div></div>)}</div></div>
            <p className="mt-3 text-[11px] text-paper/35">Claude Code, Codex and Cursor logos are shown for supported host-hook workflows. Lovable is shown as a coding workflow that can generate the integration prompt; it is not represented as a native runtime adapter.</p>
          </Reveal>
        </div>
      </section>

      <section id="security" className="border-b border-line-black bg-black/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div><SectionIntro index="02" eyebrow="Security" title="Inspect the action before it executes." body="A model response is not the only risk. The consequential moment is when an agent calls a tool, sends data or changes a system. Cerbere evaluates configured calls against policy and risk signals, then returns an allow, block or human-review decision." />
            <div className="mt-8 space-y-4">{([{icon:ShieldCheck,title:"Policy decisions",desc:"Allow, block or request approval for supported actions."},{icon:LockKeyhole,title:"Sensitive data controls",desc:"Identify and handle risky or sensitive content before it crosses a configured boundary."},{icon:Fingerprint,title:"Evidence by decision",desc:"Keep the event, decision and reason together for later investigation."}] satisfies {icon:LucideIcon;title:string;desc:string}[]).map(({icon:Icon,title,desc})=><div key={title} className="flex gap-4 border-b border-line-black pb-4"><div className="mt-1 text-amber"><Icon size={19}/></div><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-paper/50">{desc}</p></div></div>)}</div>
          </div>
          <Reveal><ProductShot src={overview} label="Policy activity" alt="Cerbere AG dashboard overview showing runtime decisions and security events" /></Reveal>
        </div>
      </section>

      <section id="observability" className="border-b border-line-black py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal><ProductShot src={performance} label="Performance and usage" alt="Cerbere AG performance dashboard showing application response times and usage metrics" /></Reveal>
          <div><SectionIntro index="03" eyebrow="Observability" title="See when an agent stops behaving normally." body="Follow latency, token consumption, costs and activity over time. A sudden increase in token use can be a signal worth investigating: an agent may be stuck in a loop, repeatedly retrying a task, processing unexpectedly large context or reacting to hostile input. It is an indicator, not proof of compromise." />
            <div className="mt-8 grid gap-3 sm:grid-cols-2">{([{icon:Gauge,label:"Latency and performance"},{icon:Activity,label:"Runs and tool activity"},{icon:Workflow,label:"Token and cost trends"},{icon:AlertTriangle,label:"Unexpected usage spikes"}] satisfies {icon:LucideIcon;label:string}[]).map(({icon:Icon,label})=><div key={label} className="flex items-center gap-3 border border-line-black bg-black/15 p-4 transition hover:border-amber/50"><Icon size={17} className="text-amber"/><span className="text-sm text-paper/75">{label}</span></div>)}</div>
          </div>
        </div>
      </section>

      <section id="control" className="border-b border-line-black bg-black/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div><SectionIntro index="04" eyebrow="Control" title="Keep a human in the decision loop." body="Set limits and define what should happen when a policy is triggered. A sensitive or high-impact action can be held for approval instead of being executed automatically. Budget and token thresholds help teams investigate abnormal usage and decide when an agent should stop." />
            <ul className="mt-8 space-y-3 text-sm text-paper/65">{["Approval gates for configured high-risk actions","Block decisions with a reason returned to the agent","Token and budget thresholds for operational guardrails","A traceable record of the decision and its outcome"].map(item=><li key={item} className="flex gap-3"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-amber"/>{item}</li>)}</ul>
          </div>
          <Reveal><ProductShot src={alerts} label="Alert and approval controls" alt="Cerbere AG alert dashboard showing alert rules and destinations" /></Reveal>
        </div>
      </section>

      <section id="compliance" className="border-b border-line-black py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal><ProductShot src={compliance} label="Audit and compliance evidence" alt="Cerbere AG compliance dashboard showing audit evidence and security controls" /></Reveal>
          <div><SectionIntro index="05" eyebrow="Compliance" title="Make agent activity auditable." body="Governance requires more than a policy document. Teams need evidence of which agent acted, which configured control was evaluated, what decision was made and what happened next. Cerbere's event history and audit trail can support internal reviews and the documentation work around the EU AI Act." />
            <div className="mt-7 border-l-2 border-amber/60 pl-5"><h3 className="text-base font-semibold">EU AI Act: support, not certification</h3><p className="mt-2 text-sm leading-6 text-paper/55">Depending on the system's role and risk classification, the Act can require risk management, logging, human oversight and technical documentation. Cerbere can provide runtime records and evidence relevant to those processes. It does not by itself make an AI system compliant, determine its legal classification or replace a conformity assessment.</p><a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noreferrer" className="mt-4 inline-flex text-xs text-amber transition hover:text-paper">Read the EU AI Act <span className="ml-2">↗</span></a></div>
          </div>
        </div>
      </section>

      <section id="alerts" className="bg-black/15 py-20 md:py-28">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div><SectionIntro index="06" eyebrow="Alerts" title="Know when an agent needs attention." body="Route notifications to the people responsible for the system. Alerts can surface a blocked action, an approval request or a configured token and budget threshold. Your team gets a signal with context, rather than discovering the event after the workflow has moved on." />
            <div className="mt-8 grid gap-3">{([{icon:Bell,title:"Approval requested",desc:"A configured action is waiting for a human decision."},{icon:ShieldCheck,title:"Action blocked",desc:"A policy denied the attempted action and recorded the reason."},{icon:Activity,title:"Usage threshold reached",desc:"Token, cost or activity crossed a limit you configured."}] satisfies {icon:LucideIcon;title:string;desc:string}[]).map(({icon:Icon,title,desc})=><div key={title} className="flex gap-4 border border-line-black bg-black/20 p-4 transition hover:border-amber/50"><Icon className="mt-0.5 text-amber" size={18}/><div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-xs leading-5 text-paper/50">{desc}</p></div></div>)}</div>
          </div>
          <Reveal><ProductShot src={alerts} label="Notification destinations" alt="Cerbere AG alert settings showing configured notification routing" /></Reveal>
        </div>
      </section>
      <style>{`.agent-logo-track{animation:agent-logo-scroll 32s linear infinite}.agent-logo-track:hover{animation-play-state:paused}@keyframes agent-logo-scroll{from{transform:translateX(0)}to{transform:translateX(calc(-33.333% - 8px))}}@media(prefers-reduced-motion:reduce){.agent-logo-track{animation:none;overflow-x:auto}}`}</style>
    </div>
  );
}
