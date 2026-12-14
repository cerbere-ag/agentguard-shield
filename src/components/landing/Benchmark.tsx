import { ArrowRight, Gauge } from "lucide-react";
import { Rise } from "./hooks";

export function Benchmark() {
  return (
    <section id="benchmark" className="lp-sec lp-pad" aria-labelledby="bench-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z">
        <Rise className="lp-head">
          <h2 id="bench-title">Our first public benchmark — with limits.</h2>
          <p>A reproducible prompt-injection test from September 2026. These are corpus results, not a production security guarantee.</p>
        </Rise>

        <div className="lp-cards">
          <Rise as="article" className="lp-card">
            <h3>Rules / regex</h3>
            <div className="lp-big">91.5%<small>recall on 106 malicious prompts</small></div>
            <p className="lp-sub">0% false positives on 20 benign prompts and 12 hard negatives in this test.</p>
            <p className="lp-note">Latency: 0.29 ms p50 · 1.48 ms p95.</p>
          </Rise>

          <Rise as="article" delay={90} className="lp-card">
            <h3>Regex + ML</h3>
            <div className="lp-big">98.1%<small>recall on the same attack corpus</small></div>
            <p className="lp-sub">False positives: 5.0% on benign prompts and 33.3% on hard negatives.</p>
            <p className="lp-note">Latency: 0.20 ms p50 · about 448 ms p95.</p>
          </Rise>

          <Rise as="article" delay={180} className="lp-card">
            <h3>Test corpus</h3>
            <ul className="lp-list">
              <li>Malicious prompts <b>106</b></li>
              <li>Benign prompts <b>20</b></li>
              <li>Hard negatives <b>12</b></li>
              <li>Benchmark date <b>Sep 26, 2026</b></li>
            </ul>
            <p className="lp-note">The LLM layer added no measurable recall over regex + ML in this run.</p>
          </Rise>
        </div>

        <Rise className="lp-caveat">
          The corpus is small and does not establish performance across all models, tools, languages or deployment environments. The ML layer's hard-negative false-positive rate is a known limitation. Read the methodology and limitations before evaluating the results.
        </Rise>

        <Rise className="lp-statement">
          <div>
            <h3>Measure the trade-offs.<br />Don't hide them.</h3>
            <p>Detection quality, false positives and latency must be evaluated together for your workload.</p>
          </div>
          <div className="lp-statement-cta">
            <a href="/blog/detecting-prompt-injection-in-production" className="lp-btn brand">Read the benchmark <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <a href="https://github.com/christopherdikesa/cerbere-AG" target="_blank" rel="noopener noreferrer" className="lp-btn soft"><Gauge size={16} aria-hidden="true" />View source</a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
