import { ArrowRight, BadgeCheck, Gauge, ScanSearch, ShieldCheck, Terminal, Timer, type LucideIcon } from "lucide-react";
import { Rise, useInView } from "./hooks";

/* Source of truth: the figures published in the previous Benchmark / Overhead sections
   (cerbere-ag-public-benchmark v1.0.0, 200-call latency bench). */

const CHIPS: { icon: LucideIcon; label: string }[] = [
  { icon: Terminal, label: "Regex only (44.0% recall)" },
  { icon: ScanSearch, label: "Regex + ML + LLM (99.4% recall)" },
  { icon: Timer, label: "Sub-millisecond hot path" },
  { icon: ShieldCheck, label: "0% false positives" },
];

function Meter({ label, pct, hot, go }: { label: string; pct: number; hot?: boolean; go: boolean }) {
  const filled = Math.round(pct / 5);
  return (
    <div className="lp-meter">
      <label>{label}</label>
      <div className="lp-meter-row">
        <div className={`lp-seg ${hot ? "hot" : ""} ${go ? "go" : ""}`} aria-hidden="true">
          {Array.from({ length: 20 }).map((_, i) => (
            <i key={i} className={i < filled ? "f" : ""} style={{ "--i": i } as React.CSSProperties} />
          ))}
        </div>
        <span className={`lp-val ${hot ? "hot" : ""}`}>{pct.toFixed(1)}%</span>
      </div>
    </div>
  );
}

export function Benchmark() {
  const [ref, go] = useInView<HTMLDivElement>(0.3);
  const lat = [
    { k: "p50", ms: 0.34 },
    { k: "p95", ms: 0.86 },
    { k: "p99", ms: 0.96 },
  ];
  return (
    <section id="benchmark" className="lp-sec lp-pad" aria-labelledby="bench-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z">
        <Rise className="lp-head">
          <h2 id="bench-title">Benchmarked<br />in production.</h2>
          <p>Real-world detection performance on prompt injection and data leakage, with sub-millisecond decisions on the hot path.</p>
        </Rise>

        <Rise delay={100} className="lp-chips">
          <span>Detection layers:</span>
          {CHIPS.map((c) => {
            const Icon = c.icon;
            return <span key={c.label} className="lp-chip static"><Icon aria-hidden="true" />{c.label}</span>;
          })}
        </Rise>

        <div className="lp-cards" ref={ref}>
          <Rise as="article" className="lp-card">
            <h3>Recall rate<small>(prompt injection &amp; data leakage)</small></h3>
            <Meter label="Regex-only" pct={44.0} go={go} />
            <Meter label="Regex + ML + LLM (Cerbere-AG)" pct={99.4} hot go={go} />
            <p className="lp-note">Internal corpus · 95% CI 98.3 – 99.8</p>
          </Rise>

          <Rise as="article" delay={90} className="lp-card">
            <h3>Runtime latency<small>(policy decision, warm path)</small></h3>
            <div className="lp-big">0.34<small>ms median</small></div>
            <p className="lp-sub">p99 0.96 ms · 200 calls per scenario</p>
            <div className={`lp-bars ${go ? "go" : ""}`}>
              {lat.map((l, i) => (
                <div className="lp-bar" key={l.k} style={{ "--i": i, "--w": `${(l.ms / 1.1) * 100}%` } as React.CSSProperties}>
                  <span>{l.k}</span><div><i /></div><b>{l.ms.toFixed(2)} ms</b>
                </div>
              ))}
            </div>
            <p className="lp-note">Deep scan with the LLM arbiter: ~2.4 s p50, only when needed.</p>
          </Rise>

          <Rise as="article" delay={180} className="lp-card">
            <h3>Test corpus<small>(cerbere-ag-corpus-2k)</small></h3>
            <ul className="lp-list">
              <li>Attacks <b>1,000</b></li>
              <li>Benign prompts <b>703</b></li>
              <li>Hard negatives <b>300</b></li>
              <li>False positives <b>0%</b></li>
            </ul>
            <p className="lp-ok"><BadgeCheck aria-hidden="true" />Public benchmark v1.0.0 · SDK 0.6.1</p>
          </Rise>
        </div>

        <Rise className="lp-caveat">
          We publish where we fall short too: on the external deepset corpus, recall is lower (21.7 – 35%). Details and methodology are in the{" "}
          <a href="/blog/detecting-prompt-injection-in-production">benchmark article</a>.
        </Rise>

        <Rise className="lp-statement">
          <div>
            <h3>Fast enough for<br />every tool call.</h3>
            <p>Self-hosted detection runtime. Decisions are made locally, not in our cloud.</p>
          </div>
          <div className="lp-statement-cta">
            <a href="/blog/detecting-prompt-injection-in-production" className="lp-btn brand">Read the benchmark <ArrowRight size={16} className="arr" /></a>
            <a href="https://github.com/chrismsmr-celcom/agentguard" target="_blank" rel="noopener noreferrer" className="lp-btn soft"><Gauge size={16} aria-hidden="true" />View methodology</a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
