import { ArrowRight, Check } from "lucide-react";
import { Rise } from "./hooks";

const CONTACT = "mailto:christopher-ag@cerbereag.site?subject=Cerbere%20AG%20Enterprise%20Licensing";

export function Pricing() {
  return (
    <section id="pricing" className="lp-sec lp-pad" aria-labelledby="pricing-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="pricing-title">Simple, transparent access.</h2>
          <p>Start at $0 for permitted non-commercial use. Talk to our team about commercial licensing.</p>
        </Rise>

        <div className="lp-plans">
          <Rise as="article" className="lp-plan free">
            <h3>Free</h3>
            <p>For personal use, learning and non-commercial research.</p>
            <div className="lp-price"><span className="n">$0</span><small> / always</small></div>
            <a href="/get-started" className="lp-btn brand">Get started for free <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">No payment or subscription.</p>
            <ul>
              {[
                "Source code access under the non-commercial license",
                "Personal, educational and academic research use",
                "Non-commercial security research and experimentation",
                "Self-hosted deployment",
                "Runtime security and observability capabilities",
                "Community contributions"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Commercial use is not included in the Free offer. Read the <a href="https://github.com/cerbere-ag/cerbere-ag/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">license terms</a>.</p>
          </Rise>

          <Rise as="article" delay={100} className="lp-plan ent">
            <h3>Enterprise</h3>
            <p>For organizations evaluating commercial use of Cerbere.</p>
            <div className="lp-price"><span className="n">Custom</span></div>
            <a href={CONTACT} className="lp-btn soft">PARLER AVEC L'ÉQUIPE <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">Commercial use requires prior written authorization.</p>
            <ul>
              {[
                "Discuss a commercial license",
                "Review deployment and integration requirements",
                "Agree on scope, support and service terms",
                "Clarify security and operational requirements"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Terms and pricing are defined after a discussion of your use case.</p>
          </Rise>
        </div>
      </div>
    </section>
  );
}
