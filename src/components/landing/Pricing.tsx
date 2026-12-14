import { ArrowRight, Check } from "lucide-react";
import { Rise } from "./hooks";

const CONTACT = "mailto:hello@cerbereag.site?subject=Cerbere%20AG%20Enterprise";

export function Pricing() {
  return (
    <section id="pricing" className="lp-sec lp-pad" aria-labelledby="pricing-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="pricing-title">The core is free. Enterprise adds more.</h2>
          <p>Get the complete self-hosted security core at $0. Contact our team for enterprise capabilities and support.</p>
        </Rise>

        <div className="lp-plans">
          <Rise as="article" className="lp-plan free">
            <h3>Community</h3>
            <p>The complete Cerbere core for developers and organizations.</p>
            <div className="lp-price"><span className="n">$0</span><small> / no subscription</small></div>
            <a href="/get-started" className="lp-btn brand">Get started for free <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">No license key or payment required.</p>
            <ul>
              {[
                "Complete self-hosted Collector and Dashboard",
                "Python SDK and MCP server/gateway",
                "All core detection layers and runtime policies",
                "Human approvals, audit log, API keys and alerts",
                "Unlimited agents, users and revenue",
                "Apache 2.0 for commercial and non-commercial use"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Core security remains available without an Enterprise license key.</p>
            <p className="lp-note"><a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Apache 2.0 core license</a></p>
          </Rise>

          <Rise as="article" delay={100} className="lp-plan ent">
            <h3>Enterprise</h3>
            <p>For organizations that need company-level controls and support.</p>
            <div className="lp-price"><span className="n">Custom</span></div>
            <a href={CONTACT} className="lp-btn soft">PARLER AVEC L'ÉQUIPE <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">Enterprise subscription · Custom terms.</p>
            <ul>
              {[
                "Company SSO (OIDC)",
                "Compliance report (PDF)",
                "Enterprise Edition features with a signed license key",
                "Support and contractual terms",
                "Discuss your deployment and security requirements"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Only currently available Enterprise Edition capabilities are listed.</p>
            <p className="lp-note"><a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/ee/LICENSE.md" target="_blank" rel="noopener noreferrer">Enterprise Edition terms</a> · <a href="https://github.com/christopherdikesa/cerbere-AG/blob/main/docs/LICENSING.md" target="_blank" rel="noopener noreferrer">Plans and licensing</a></p>
          </Rise>
        </div>
      </div>
    </section>
  );
}
