import { useId, useState } from "react";
import { Rise } from "./hooks";

const FAQS = [
  { q: "What is Cerbere, and what problem does it solve?", a: "Cerbere AG is an open-source runtime security and observability layer for AI agents. It evaluates the actions an agent proposes — LLM calls and tool calls routed through the Python SDK, the MCP gateway or supported host integrations — applies your policy (allow, block or ask a human) and records the decision as audit evidence." },
  { q: "How does Cerbere track sensitive data across multiple AI agents?", a: "Sensitive values are classified when they enter an observed path, and their provenance is kept as they move through instrumented tool calls. Later actions can then be checked against where the data came from, for example to stop confidential data reaching an external sink without approval." },
  { q: "Can Cerbere prevent AI agents from leaking data outside our infrastructure?", a: "It can block outbound actions that pass through a configured integration when policy says so. It is not an operating-system sandbox: direct shell, filesystem or network activity that bypasses those integrations needs separate controls such as container isolation and egress rules." },
  { q: "Does Cerbere send or store our data on external servers?", a: "No. You self-host the collector and dashboard in infrastructure you control. The runtime path uses local policy and detection layers; if you enable optional model-assisted analysis, that traffic goes to the model provider you configure, so choose it accordingly." },
  { q: "Which AI agents, frameworks, and protocols does Cerbere support?", a: "The Python SDK, the MCP gateway, an HTTPS API and host hooks for tools such as Claude Code, Codex and Cursor. Coverage depends on the integration you configure, and some host integrations are experimental. See the documentation for the current matrix." },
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
