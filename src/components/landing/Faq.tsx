import { useId, useState } from "react";
import { Rise } from "./hooks";

const FAQS = [
  { q: "What is Cerbere, and what problem does it solve?", a: "Cerbere AG is an open-core runtime security and observability platform for AI agents. Its core — SDK, MCP server/gateway, Collector and Dashboard — is Apache 2.0; Enterprise Edition features are source-available under separate terms. It evaluates the actions an agent proposes — LLM calls and tool calls routed through the Python SDK, the MCP server/gateway or supported host integrations — applies your policy (allow, block or ask a human) and records the decision as audit evidence." },
  { q: "What does the $0 Community offer include?", a: "Community includes the complete self-hosted Collector and Dashboard, all core detection layers, runtime policies, human approvals, audit log, API keys and alerts. The core is Apache 2.0, with no limits on agents, users or revenue. Enterprise subscriptions add features such as company SSO (OIDC), compliance reports and support." },
  { q: "How does Cerbere track sensitive data across multiple AI agents?", a: "For instrumented paths, Cerbere can associate sensitive-data findings with observed tool interactions and use that context when evaluating later actions. Coverage depends on the integrations in use; uninstrumented activity is not automatically visible." },
  { q: "Can Cerbere prevent AI agents from leaking data outside our infrastructure?", a: "It can block outbound actions that pass through a configured integration when policy says so. It is not an operating-system sandbox: direct shell, filesystem or network activity that bypasses those integrations needs separate controls such as container isolation and egress rules." },
  { q: "Does Cerbere send or store our data on external servers?", a: "The collector and dashboard can be self-hosted in infrastructure you control. If you enable optional model-assisted analysis, relevant content may be sent to the model provider you configure. The default runtime policy path does not require Cerbere-hosted processing." },
  { q: "Which AI agents, frameworks, and protocols does Cerbere support?", a: "Documented integration paths include the Python SDK, MCP server/gateway, HTTPS API and examples for LangChain, CrewAI, OpenAI, DeepSeek and Anthropic. Host hooks such as Claude Code, Codex and Cursor may be experimental. Coverage depends on the integration configured; see the documentation for the current matrix." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="lp-sec lp-pad" aria-labelledby="faq-title">
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="faq-title" style={{ maxWidth: "18ch" }}>The most common questions and answers</h2>
        </Rise>
        <div className="lp-faq">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Rise key={f.q} delay={i * 60} className={`lp-q ${isOpen ? "open" : ""}`}>
                <h3 style={{ font: "inherit", letterSpacing: "inherit" }}>
                  <button type="button" aria-expanded={isOpen} aria-controls={`${base}-${i}`} id={`${base}-b${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.q}<span className="pl" aria-hidden="true" />
                  </button>
                </h3>
                <div className="lp-a" id={`${base}-${i}`} role="region" aria-labelledby={`${base}-b${i}`}>
                  <div><p>{f.a}</p></div>
                </div>
              </Rise>
            );
          })}
        </div>
        <Rise delay={200}>
          <div style={{ marginTop: 32 }}>
            <a href="mailto:christopher-ag@cerbereag.site" className="lp-btn dark sm">Contact us</a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
