import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Rise } from "./hooks";

type Plan = {
  id: string; name: string; tagline: string; monthly: number | null; yearly: number | null; cta: string; href: string; style: "brand" | "dark" | "soft"; fine: string; features: string[]; popular?: boolean;
};

const PLANS: Plan[] = [
  {
    id: "free", name: "Free Plan", tagline: "Get started with autonomous agent guardrails", monthly: 0, yearly: 0,
    cta: "Get Started For Free", href: "/get-started", style: "brand", fine: "No credit card required",
    features: ["Open-source, self-hosted deployment", "Real-time agent monitoring", "Runtime policy enforcement", "Agent and MCP integrations", "Local CLI & community support", "Standard event logging & traces"],
  },
  {
    id: "pro", name: "Pro Plan", tagline: "Advanced protection for active teams", monthly: 49, yearly: 39,
    cta: "Start Free Trial", href: "/get-started", style: "dark", fine: "14-day free trial", popular: true,
    features: ["Everything in Free included", "Unlimited AI agents & runs", "Real-time sensitive data redaction", "Custom taint tracking & blocking rules", "Webhook & Slack alerts", "Priority developer support", "30-day security log history"],
  },
  {
    id: "ent", name: "Enterprise Plan", tagline: "Mission-critical security & compliance", monthly: null, yearly: null,
    cta: "Contact Sales", href: "mailto:christopher-ag@cerbereag.site?subject=Cerbere-AG%20Enterprise", style: "soft", fine: "Custom volume & SLA",
    features: ["Everything in Pro included", "Dedicated self-hosted & on-prem deployment", "Custom SLA & enterprise-grade compliance", "SSO / SAML & RBAC access control", "Custom agent framework integrations", "Dedicated security engineer support", "Unlimited log retention & audit trails"],
  },
];

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="lp-sec lp-pad" aria-labelledby="pricing-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="pricing-title">Smart pricing that grows with your team</h2>
          <p>Choose a plan that adapts to your needs, helping you secure and scale autonomous AI agents effortlessly.</p>
        </Rise>
        <Rise delay={100}>
          <div style={{ marginTop: 28 }}>
            <div className="lp-toggle" role="group" aria-label="Billing period">
              <button type="button" aria-pressed={!yearly} onClick={() => setYearly(false)}>Monthly</button>
              <button type="button" aria-pressed={yearly} onClick={() => setYearly(true)}>Yearly<em>-20%</em></button>
            </div>
          </div>
        </Rise>

        <div className="lp-plans">
          {PLANS.map((p, n) => {
            const price = p.monthly === null ? null : yearly ? p.yearly : p.monthly;
            return (
              <Rise as="article" key={p.id} delay={n * 90} className={`lp-plan ${p.popular ? "pop" : ""} ${p.id}`}>
                {p.popular && <span className="tagp">Most popular</span>}
                <h3>{p.name}</h3>
                <p>{p.tagline}</p>
                <div className="lp-price" aria-live="polite">
                  {price === null ? <span className="n">Custom</span> : <><span className="n" key={`${p.id}${yearly}`}>${price}</span><small>/ month</small></>}
                </div>
                <a href={p.href} className={`lp-btn ${p.style}`}>{p.cta} <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
                <p className="fine">{p.id === "pro" && yearly ? "Billed yearly · 14-day free trial" : p.fine}</p>
                <ul>
                  {p.features.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
                </ul>
              </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
}
