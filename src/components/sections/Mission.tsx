import { Reveal } from "@/components/Reveal";

export function Mission() {
  return (
    <section className="bg-ink py-20 text-paper md:py-28">
      <div className="wrap">
        <Reveal><span className="eyebrow">what we measured</span></Reveal>
        <Reveal>
          <p className="mt-3 max-w-[48ch] font-display text-[clamp(22px,2.6vw,29px)] font-medium leading-[1.32]">
            We built Cerbere AG to check agent actions at the execution boundary. The first engineering question was whether those checks could stay fast without sending every call to a remote model.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal className="border-l border-line-black pl-6">
            <span className="mb-2.5 block font-mono text-sm text-amber">A local runtime measurement</span>
            <h3 className="mb-3 text-xl">0.34 ms median overhead on the warm path.</h3>
            <p className="max-w-[46ch] text-[15.5px] text-paper/65">
              In a published run using Python 3.14.2 on Windows, we measured 200 warm calls. The decision path recorded p50 0.3376 ms, p95 0.8575 ms and p99 0.9597 ms. This is one measured setup, not a latency guarantee for every deployment.
            </p>
          </Reveal>
          <Reveal className="border-l border-line-black pl-6">
            <span className="mb-2.5 block font-mono text-sm text-amber">What the same test did not prove</span>
            <h3 className="mb-3 text-xl">A fast decision is not universal interception.</h3>
            <p className="max-w-[46ch] text-[15.5px] text-paper/65">
              We delivered 415 of 415 observed events to the collector in that test. Cerbere evaluates activity routed through configured SDK, gateway or supported host integrations. Direct shell, filesystem or network actions outside those paths need separate controls.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-8"><a href="/blog/detecting-prompt-injection-in-production" className="font-mono text-sm text-amber underline underline-offset-4">Read the benchmark methodology and limitations →</a></Reveal>
      </div>
    </section>
  );
}
