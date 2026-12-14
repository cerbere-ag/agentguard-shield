import { useId, useState } from "react";
import { Rise } from "./hooks";

const FAQS = [
  { q: "What is Cerbere, and what problem does it solve?", a: "Cerbere AG is an open-core runtime security and observability platform for AI agents. Its Community core — Python SDK, MCP server and gateway, Collector and Dashboard — is Apache 2.0. It evaluates supported agent actions, applies runtime policy (allow, block or request human approval) and records security evidence." },
  { q: "What does the $0 Community offer include?", a: "Community includes the complete self-hosted Collector and Dashboard, core detection layers, runtime policies, human approvals, audit log, API keys and alerts. The core is Apache 2.0, with no artificial limits on agents, users or revenue. Enterprise adds organization-wide governance, managed rollout, identity controls, dedicated support and compliance services." },
  { q: "Which coding agents can I use with Cerbere?", a: "Cerbere has native hook integrations for Claude Code, Cursor and OpenAI Codex. Other MCP-compatible clients — including Gemini CLI, GitHub Copilot, OpenCode, Cline, Continue, Goose and OpenHands — can route supported tool calls through the Cerbere MCP gateway. The exact events covered depend on the agent and integration path." },
  { q: "How does Cerbere enforce policies on agent actions?", a: "Cerbere evaluates actions that reach its configured integration points: native hooks, the MCP gateway or functions instrumented with the Python SDK. Depending on policy, it can allow, block or hold a supported action for human approval. Activity that bypasses those integration points is outside its visibility." },
  { q: "Can Cerbere prevent AI agents from leaking data outside our infrastructure?", a: "It can block outbound actions that pass through a configured integration when policy says so. It is not an operating-system sandbox: direct shell, filesystem or network activity that bypasses those integrations needs separate controls such as container isolation and egress rules." },
  { q: "Does Cerbere send or store our data on external servers?", a: "The Collector and Dashboard can be self-hosted in infrastructure you control. If you enable optional model-assisted analysis, relevant content may be sent to the model provider you configure. The default runtime policy path does not require Cerbere-hosted processing." },
  { q: "What does Enterprise add?", a: "Enterprise is designed for organizations managing agents across teams and devices. It adds centralized policy hierarchy, SSO and SCIM, per-policy approvals, session-level taint controls, SIEM telemetry routing, managed rollout, private deployment options, dedicated onboarding, policy tuning, priority support and agreed response SLAs. Contact the team to scope the deployment and service level." },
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
            <a href="mailto:hello@cerbereag.site" className="lp-btn dark sm">Contact team</a>
          </div>
        </Rise>
      </div>
    </section>
  );
}
