import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="lp-hero lp-pad" aria-labelledby="hero-title">
      <div className="lp-hero-grid" aria-hidden="true" />
      <div className="lp-z">
        <a href="/blog/detecting-prompt-injection-in-production" className="lp-badge lp-up" style={{ "--d": "0ms" } as React.CSSProperties}>
          <b>Research</b>Our first public prompt-injection benchmark<ArrowRight size={14} aria-hidden="true" />
        </a>
        <h1 id="hero-title" className="lp-up" style={{ "--d": "80ms" } as React.CSSProperties}>
          Runtime security for AI agents
        </h1>
        <p className="lp-hero-sub lp-up" style={{ "--d": "160ms" } as React.CSSProperties}>
          Inspect agent actions routed through configured integrations, enforce runtime policies, and keep an auditable record of security decisions.
        </p>
        <div className="lp-up" style={{ "--d": "240ms" } as React.CSSProperties}>
          <a href="/get-started" className="lp-start"><span>Get started</span><i aria-hidden="true"><ArrowRight /></i></a>
          <a href="/docs" className="lp-btn soft sm" style={{ marginLeft: 12 }}>Read the docs</a>
        </div>
        <p className="lp-hint lp-up" style={{ "--d": "320ms" } as React.CSSProperties}>
          Self-hosted · Source-available · $0 for permitted non-commercial use
        </p>
      </div>
    </section>
  );
}
