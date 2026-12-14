import { ArrowRight, Check, Minus } from "lucide-react";
import { Rise } from "./hooks";

const CONTACT = "mailto:hello@cerbereag.site?subject=Cerbere%20AG%20Enterprise";

const COMPARISON = [
  { feature: "Self-hosted runtime security core", free: "Included", enterprise: "Included" },
  { feature: "Python SDK, MCP server and gateway", free: "Included", enterprise: "Included" },
  { feature: "Runtime policies, detection and enforcement", free: "Included", enterprise: "Included" },
  { feature: "Audit log, traces and security events", free: "Included", enterprise: "Included" },
  { feature: "Human approvals", free: "Core workflow", enterprise: "Policy-level approval workflows" },
  { feature: "Agents and users", free: "No artificial caps", enterprise: "Centralized fleet management" },
  { feature: "Organization-wide policy hierarchy", free: "—", enterprise: "Included" },
  { feature: "SSO and SCIM provisioning", free: "—", enterprise: "Included" },
  { feature: "Session-level taint tracking", free: "—", enterprise: "Included" },
  { feature: "Business-context drift detection", free: "—", enterprise: "Organization-tuned" },
  { feature: "Context-aware policy recommendations", free: "—", enterprise: "Continuous policy improvement" },
  { feature: "OpenTelemetry and SIEM export", free: "—", enterprise: "Included" },
  { feature: "Managed rollout and fleet oversight", free: "Self-managed", enterprise: "Guided / managed" },
  { feature: "Private and on-prem deployment", free: "Self-hosted", enterprise: "Assisted deployment" },
  { feature: "Onboarding and policy tuning", free: "Documentation", enterprise: "Dedicated onboarding" },
  { feature: "Support", free: "Community", enterprise: "Dedicated support and response SLA" },
  { feature: "Security reviews and compliance evidence", free: "Self-managed audit data", enterprise: "Compliance exports and review sessions" },
];

function ComparisonTable() {
  return (
    <div className="lp-compare-wrap" role="region" aria-label="Community and Enterprise plan comparison" tabIndex={0}>
      <table className="lp-compare">
        <thead>
          <tr><th scope="col">What is included</th><th scope="col">Community · $0</th><th scope="col">Enterprise · Custom</th></tr>
        </thead>
        <tbody>
          {COMPARISON.map((row) => (
            <tr key={row.feature}>
              <th scope="row">{row.feature}</th>
              <td>{row.free === "—" ? <span className="lp-compare-dash"><Minus size={14} aria-label="Not included" /></span> : <span><Check size={14} aria-hidden="true" />{row.free}</span>}</td>
              <td><span><Check size={14} aria-hidden="true" />{row.enterprise}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="lp-sec lp-pad" aria-labelledby="pricing-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z">
        <Rise className="lp-head center">
          <h2 id="pricing-title">Free to build. Enterprise-ready to scale.</h2>
          <p>The complete self-hosted security core stays free. Enterprise is for teams that need centralized governance, managed operations and a partner accountable for security outcomes.</p>
        </Rise>

        <div className="lp-plans">
          <Rise as="article" className="lp-plan free">
            <h3>Community</h3>
            <p>Everything developers need to secure and inspect their agent workflows.</p>
            <div className="lp-price"><span className="n">$0</span><small> / forever</small></div>
            <a href="/get-started" className="lp-btn brand">Get started for free <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">No credit card. No subscription. Apache 2.0 core.</p>
            <ul>
              {[
                "Full self-hosted Collector and Dashboard",
                "Python SDK, MCP server and MCP gateway",
                "Core detection layers and runtime policies",
                "Human approvals, audit log, API keys and alerts",
                "No artificial limits on agents, users or revenue",
                "Commercial and non-commercial use"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Deploy on your infrastructure. Keep control of your data and security policies.</p>
            <p className="lp-note"><a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Apache 2.0 core license</a></p>
          </Rise>

          <Rise as="article" delay={100} className="lp-plan ent">
            <h3>Enterprise</h3>
            <p>Centralized control, managed rollout and dedicated security support for your agent fleet.</p>
            <div className="lp-price"><span className="n">Custom</span></div>
            <div className="lp-enterprise-contact">
              <a className="lp-enterprise-email" href="mailto:hello@cerbereag.site">hello@cerbereag.site</a>
              <a href={CONTACT} className="lp-btn soft">Contact team <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            </div>
            <p className="fine">Tailored to your fleet, deployment and compliance requirements.</p>
            <ul>
              {[
                "Everything in Community",
                "Centralized management across users, devices and agents",
                "Organization-wide policy hierarchy with hardened controls",
                "SSO (OIDC), SCIM and role-based access",
                "Per-policy human approval and session-level taint controls",
                "Business-context drift detection and policy improvement",
                "OpenTelemetry routing to your SIEM and security stack",
                "Managed evaluation and rollout across your fleet",
                "Private / on-prem deployment and architecture reviews",
                "Dedicated onboarding, policy tuning and migration support",
                "Dedicated support channel with agreed response SLAs",
                "Regular security reviews and compliance evidence exports"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Enterprise is a tailored subscription: pricing reflects fleet scope, deployment model, support commitments and compliance requirements.</p>
            <p className="lp-note"><a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/ee/LICENSE.md" target="_blank" rel="noopener noreferrer">Enterprise Edition terms</a> · <a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/docs/LICENSING.md" target="_blank" rel="noopener noreferrer">Plans and licensing</a></p>
          </Rise>
        </div>

        <Rise delay={160}>
          <div className="lp-compare-intro">
            <h3>Community vs. Enterprise</h3>
            <p>Start with the full free core. Upgrade when your organization needs governance and operational ownership across its agent fleet.</p>
          </div>
          <ComparisonTable />
        </Rise>
      </div>
    </section>
  );
}
