import { ArrowRight, Check } from "lucide-react";
import { Rise } from "./hooks";

const CONTACT = "mailto:christopher-ag@cerbereag.site?subject=Cerbere%20AG%20Enterprise%20Licensing";

export function Pricing() {
  return (
    <section id="pricing" className="lp-sec lp-pad" aria-labelledby="pricing-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="pricing-title">Start free. License production.</h2>
          <p>Use the Apache 2.0 SDK and MCP server at $0. Talk to our team to license the production platform.</p>
        </Rise>

        <div className="lp-plans">
          <Rise as="article" className="lp-plan free">
            <h3>Free</h3>
            <p>For developers building and evaluating with Cerbere.</p>
            <div className="lp-price"><span className="n">$0</span><small> / always</small></div>
            <a href="/get-started" className="lp-btn brand">Get started for free <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">No payment or subscription.</p>
            <ul>
              {[
                "Python SDK under Apache License 2.0",
                "MCP server under Apache License 2.0",
                "Commercial and non-commercial SDK/MCP use",
                "Local, non-production evaluation of the Collector and Dashboard",
                "Documented integration examples",
                "Source code and community contributions"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Production use of the Collector, Dashboard and multi-tenant platform requires a commercial license.</p>
            <p className="lp-note"><a href="https://github.com/cerbere-ag/cerbere-AG-v2/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">Apache 2.0 license</a> · <a href="https://github.com/cerbere-ag/cerbere-AG-v2/blob/main/LICENSE-COMMERCIAL.md" target="_blank" rel="noopener noreferrer">Commercial terms</a></p>
          </Rise>

          <Rise as="article" delay={100} className="lp-plan ent">
            <h3>Enterprise</h3>
            <p>For organizations deploying the Cerbere platform in production.</p>
            <div className="lp-price"><span className="n">Custom</span></div>
            <a href={CONTACT} className="lp-btn soft">PARLER AVEC L'ÉQUIPE <ArrowRight size={16} className="arr" aria-hidden="true" /></a>
            <p className="fine">Commercial license · Terms agreed with our team.</p>
            <ul>
              {[
                "Commercial license for the Collector and Dashboard",
                "Production and self-hosted deployment rights",
                "Licensing for multi-tenant platform features",
                "Hosted or managed use of platform components; commercial product embedding",
                "Deployment, support and service scope discussed with our team"
              ].map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}
            </ul>
            <p className="lp-note">Pricing and terms depend on the deployment and commercial use case.</p>
          </Rise>
        </div>
      </div>
    </section>
  );
}
