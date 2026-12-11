import { useEffect, useState } from "react";
import { Reveal } from "./Reveal";

const faqs = [
  { q: "How does Cerbere connect to an agent?", a: "Use the Python SDK, the MCP server, the HTTPS API or a supported host hook. The exact coverage depends on the integration. Cerbere evaluates activity routed through those configured paths; it does not automatically intercept every process or network call on a machine." },
  { q: "Does Cerbere support the EU AI Act?", a: "Cerbere can provide runtime event records, policy decisions and audit evidence that may support logging, human oversight and internal governance work for systems in scope. It does not certify compliance, determine a system's legal risk class or replace legal advice and a conformity assessment." },
  { q: "Can I self-host Cerbere AG?", a: "Yes. The current Community offering is free and self-hosted. You run the deployment in infrastructure you control, bring your own model provider and manage your own operational environment." },
  { q: "What can the dashboard help me observe?", a: "Depending on the configured integration and available telemetry, you can review agent activity, decisions, latency, token consumption, costs, alerts and audit events." },
  { q: "Can token spikes indicate an agent loop?", a: "They can be a warning signal. Unexpected token growth may come from repeated retries, a loop, oversized context or hostile input. A spike is not proof of an attack; inspect the run trace and surrounding events." },
  { q: "What happens when an action is blocked?", a: "The configured integration receives a deny decision with a reason. The decision is recorded for review. Your agent should stop rather than retry the same denied action in a loop." },
  { q: "Can a human approve a sensitive action?", a: "For supported workflows, policy can route an action for human review instead of allowing it to proceed automatically. The exact approval flow depends on the integration and deployment configuration." },
  { q: "Where do alerts go?", a: "Configure the alert destinations available in your deployment. Notifications can surface blocked actions, approval requests and configured usage or budget thresholds." },
  { q: "Does Cerbere send every request to an LLM judge?", a: "No. The runtime path uses local policy and detection layers; optional model-assisted analysis can be used for ambiguous cases. The model provider and deployment configuration affect latency and data handling." },
  { q: "Do you guarantee that every agent action is intercepted?", a: "No. Cerbere evaluates actions that pass through configured SDK, gateway, API or supported host integrations. Direct shell, filesystem or network activity outside those paths requires separate controls." },
  { q: "Is there a subscription or credit card requirement?", a: "The current Community self-hosted offering is $0 and does not require a credit card. You operate the infrastructure and any model services you choose to connect." },
];

const marqueeCss =
  ".faq-marquee{animation:faq-scroll 48s linear infinite}" +
  ".faq-marquee:hover{animation-play-state:paused}" +
  "@keyframes faq-scroll{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 8px))}}" +
  "@media (prefers-reduced-motion: reduce){.faq-marquee{animation:none;overflow-x:auto}}";

export function Faq() {
  const [selectedFaq, setSelectedFaq] = useState<typeof faqs[0] | null>(null);

  useEffect(() => {
    if (!selectedFaq) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedFaq(null);
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [selectedFaq]);

  return (
    <section className="bg-ink py-20 md:py-28" id="faq">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">faq</span>
          <h2 className="mt-3 text-[clamp(26px,3.4vw,36px)]">Frequently Asked Questions</h2>
        </Reveal>

        <Reveal>
          <div className="relative mt-10 overflow-hidden">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent" />

            <div className="faq-marquee flex w-max gap-4 pb-6">
              {[...faqs, ...faqs].map((item, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedFaq(item)}
                  className="flex-none w-[280px] md:w-[320px] rounded-sm border border-line-black bg-black/20 p-6 text-left transition-all hover:border-amber hover:bg-black/40 active:scale-[0.98]"
                >
                  <h3 className="font-display text-lg font-medium text-paper">{item.q}</h3>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-amber">
                    Read answer
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <style>{marqueeCss}</style>

      {selectedFaq && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedFaq.q}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedFaq(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-sm border border-amber bg-ink p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              autoFocus
              onClick={() => setSelectedFaq(null)}
              className="absolute right-4 top-4 text-paper/50 transition-colors hover:text-amber"
              aria-label="Close"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            <span className="font-mono text-xs font-semibold text-amber">FAQ</span>
            <h3 className="mt-3 font-display text-xl font-medium text-paper">{selectedFaq.q}</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/70">{selectedFaq.a}</p>

            <button
              type="button"
              onClick={() => setSelectedFaq(null)}
              className="mt-8 w-full rounded-sm bg-amber py-2.5 font-mono text-sm font-medium text-ink transition-colors hover:bg-amber-deep"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
