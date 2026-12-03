import { Reveal } from "@/components/Reveal";

export function Pricing() {
  return (
    <section id="pricing" className="bg-ink py-20 md:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">pricing</span>
          <h2 className="mt-3 text-[clamp(26px,3.4vw,36px)]">Free to deploy. Open source to inspect.</h2>
          <p className="mt-4 text-base leading-7 text-paper/60">Cerbere AG is currently free and self-hosted. No cloud subscription, credit card or hosted account is required.</p>
        </Reveal>
        <Reveal className="mt-10 max-w-3xl border border-line-black bg-black/20 p-8 md:p-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono text-sm font-semibold">Community</div>
              <p className="mt-2 text-sm text-paper/45">Open-source self-hosted deployment</p>
              <div className="mt-5 font-display text-5xl">$0</div>
            </div>
            <a href="/get-started" className="inline-flex items-center justify-center rounded-sm bg-brand px-6 py-3 font-mono text-sm text-ink transition hover:brightness-110">Get started free →</a>
          </div>
          <ul className="mt-8 grid gap-3 text-sm text-paper/75 sm:grid-cols-2">
            {["Self-hosted Docker Compose deployment", "Runtime policy enforcement", "Agent and MCP integrations", "Audit and observability", "No credit card", "Your infrastructure, your data"].map((feature) => <li key={feature} className="flex gap-2"><span className="text-amber">✓</span>{feature}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
