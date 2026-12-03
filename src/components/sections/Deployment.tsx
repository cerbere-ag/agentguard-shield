import { Reveal } from "@/components/Reveal";

export function Deployment() {
  return (
    <section className="bg-cream py-20 text-coal md:py-28">
      <div className="wrap">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">deployment</span>
          <h2 className="mt-3 text-[clamp(26px,3.4vw,36px)]">Your infrastructure. Your data. Your control.</h2>
          <p className="mt-4 text-[15px] text-coal/70">Cerbere AG runs inside infrastructure you control. Your agent activity, policies and audit data stay in your environment.</p>
        </Reveal>
        <div className="mt-12 grid gap-px border border-line-cream bg-line-cream md:grid-cols-2">
          <Reveal className="bg-cream p-8">
            <span className="font-mono text-[12.5px] font-semibold text-amber-deep">production</span>
            <h3 className="mb-3 mt-3.5 text-xl">Self-hosted deployment</h3>
            <p className="text-[15px] text-coal/70">Deploy the collector, dashboard, PostgreSQL and Redis with Docker Compose on your own server. You operate the infrastructure and retain control of your data.</p>
          </Reveal>
          <Reveal className="bg-cream p-8">
            <span className="font-mono text-[12.5px] font-semibold text-amber-deep">development</span>
            <h3 className="mb-3 mt-3.5 text-xl">Start locally</h3>
            <p className="text-[15px] text-coal/70">Run Cerbere in a local or test environment before connecting the agents and tools you want to protect.</p>
          </Reveal>
        </div>
        <Reveal className="mt-8">
          <a href="/get-started" className="inline-flex items-center rounded-sm bg-coal px-6 py-3 font-mono text-sm text-cream transition hover:bg-coal/90">Get the deployment guide <span className="ml-2" aria-hidden="true">→</span></a>
        </Reveal>
      </div>
    </section>
  );
}
