import { useId, useState } from "react";
import { Rise } from "./hooks";

const FAQS = [
  { q: "What is Cerbere, and what problem does it solve?", a: "Cerbere AG is the runtime security and governance platform for AI agents. It protects agent workflows with intelligent detection, policy enforcement, human oversight and an auditable security layer." },
  { q: "What does the $0 Community offer include?", a: "Community includes the complete self-hosted Collector and Dashboard, core detection layers, runtime policies, human approvals, audit log, API keys and alerts. The core is Apache 2.0, with no artificial limits on agents, users or revenue. Enterprise adds organization-wide governance, managed rollout, identity controls, dedicated support and compliance services." },
  { q: "Which coding agents can I use with Cerbere?", a: "Cerbere works with the AI agents your team already uses, including Claude Code, Codex CLI, Gemini CLI, Cursor, GitHub Copilot, OpenCode, Pi Agent, Kiro, Kimi Code, Trae, Google Antigravity, Grok Build, OpenHands, Qwen Code, Goose, Hermes, OpenClaw and Devin CLI." },
  { q: "How does Cerbere enforce policies on agent actions?", a: "Cerbere applies runtime policies to agent activity, blocks risky actions, requests human approval when needed and maintains a clear audit trail of decisions." },
  { q: "Can Cerbere prevent AI agents from leaking data outside our infrastructure?", a: "Cerbere helps prevent data exposure by identifying sensitive operations, enforcing security policies and placing human approval into critical workflows." },
  { q: "Does Cerbere send or store our data on external servers?", a: "Cerbere supports self-hosted deployments, giving your organization control over its security infrastructure and operational data." },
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
