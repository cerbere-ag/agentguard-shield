import { Reveal } from "@/components/Reveal";

const threats = [
  "prompt injection",
  "exfiltration",
  "destructive commands",
  "tool poisoning",
  "excessive agency",
  "budget overruns",
];

export function Research() {
  return (
    <section id="research" className="border-t border-line-black bg-ink py-20 text-paper md:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">research</span>
          <h2 className="mt-3 text-[clamp(26px,3.4vw,36px)]">
            Built on a moving field, not a fixed list.
          </h2>
          <p className="mt-3.5 max-w-[56ch] text-base text-paper/65">
            Agent security research moves fast. Everything that targets your agents today, and
            where our own benchmark fits into it.
          </p>
        </Reveal>

        <Reveal className="mt-10 flex flex-wrap gap-2.5">
          {threats.map((t) => (
            <span
              key={t}
              className="rounded-full border border-deny/40 px-3.5 py-1.5 font-mono text-[12.5px] text-deny"
            >
              {t}
            </span>
          ))}
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <Reveal className="border-l border-line-black pl-6">
            <span className="mb-2.5 block font-mono text-sm text-amber">
              OWASP GenAI Security Project
            </span>
            <h3 className="mb-3 text-xl">Top 10 for LLM Applications, 2026 edition</h3>
            <p className="max-w-[46ch] text-[15.5px] text-paper/65">
              Prompt injection holds the No. 1 spot again, and excessive agency jumped from 6th
              to 3rd. Our policy chain targets that shift directly: excessive agency is a
              permissions problem, not just a detection problem.
            </p>
          </Reveal>

          <Reveal className="border-l border-line-black pl-6">
            <span className="mb-2.5 block font-mono text-sm text-amber">
              Academic benchmarks (InjecAgent, StruQ)
            </span>
            <h3 className="mb-3 text-xl">Standalone prompting defenses stay brittle</h3>
            <p className="max-w-[46ch] text-[15.5px] text-paper/65">
              Tool-integrated agents remain exploitable even under strong system prompts. It's
              why every call is checked by a layer the agent cannot talk its way around.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div><span className="font-mono text-[10px] uppercase tracking-[.18em] text-amber">from the field notes</span><h3 className="mt-2 text-2xl">Research and engineering notes.</h3></div>
            <a href="/blog" className="font-mono text-xs text-amber transition-colors hover:text-paper">All articles →</a>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {[
              { tag: "Detection", title: "Detecting prompt injection in production", href: "/blog/detecting-prompt-injection-in-production", text: "Benchmark methodology, measured results and limitations." },
              { tag: "Governance", title: "Runtime controls for AI agent governance", href: "/blog/ai-agent-governance-runtime-controls", text: "Why permissions and execution boundaries matter for agent safety." },
              { tag: "Audit", title: "Audit trails and evidence for AI agents", href: "/blog/ai-agent-audit-trail-evidence", text: "What to retain when you need to reconstruct an agent decision." },
            ].map((article) => <a key={article.href} href={article.href} className="group border border-line-black bg-black/15 p-6 transition duration-300 hover:-translate-y-1 hover:border-amber/55 hover:bg-amber/5"><span className="font-mono text-[10px] uppercase tracking-wider text-amber">{article.tag}</span><h4 className="mt-4 text-lg leading-snug transition-colors group-hover:text-amber">{article.title}</h4><p className="mt-3 text-sm leading-6 text-paper/50">{article.text}</p><span className="mt-6 inline-block font-mono text-xs text-paper/50 group-hover:text-paper">Read article ↗</span></a>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
