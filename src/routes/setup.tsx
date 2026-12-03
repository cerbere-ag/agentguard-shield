import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "Self-host Cerbere AG | Deployment guide" },
      { name: "description", content: "Deploy Cerbere AG inside your own infrastructure with Docker Compose." },
    ],
  }),
  component: Setup,
});

function Setup() {
  const command = "git clone https://github.com/chrismsmr-celcom/cerbere-AG.git && cd cerbere-AG\n./scripts/selfhost-init.sh\ndocker compose up -d --build";

  return (
    <main className="min-h-screen bg-ink px-5 py-16 text-paper md:py-24">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="font-mono text-sm text-paper/60 transition hover:text-brand">← Cerbere AG</a>
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-brand">Self-hosted deployment</p>
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">Run Cerbere inside your infrastructure.</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-paper/65">Cerbere AG is self-hosted by design. The collector, dashboard, PostgreSQL database and Redis run on infrastructure you control. Your runtime security data does not need to be sent to a centralized Cerbere cloud.</p>

        <section className="mt-12 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">1. Prepare your server</h2>
          <p className="mt-3 text-sm leading-6 text-paper/60">Install Docker Engine and the Docker Compose plugin on a Linux machine or server you control.</p>
          <h2 className="mt-8 text-xl">2. Clone and start Cerbere</h2>
          <pre className="mt-4 overflow-x-auto rounded-sm border border-line-black bg-black/40 p-4 text-sm leading-7 text-brand"><code>{command}</code></pre>
          <p className="mt-3 text-sm leading-6 text-paper/60">The initialization script creates the local environment file and generates the required secrets before the services start.</p>
          <h2 className="mt-8 text-xl">3. Open your local dashboard</h2>
          <p className="mt-3 text-sm leading-6 text-paper/60">Once the containers are healthy, open <code className="text-brand">http://localhost:8080</code> from the machine or network where the dashboard is exposed.</p>
          <h2 className="mt-8 text-xl">4. Create your administrator and connect an agent</h2>
          <pre className="mt-4 overflow-x-auto rounded-sm border border-line-black bg-black/40 p-4 text-sm leading-7 text-brand"><code>docker compose exec collector python -m collector.cli create-admin --email you@company.com</code></pre>
          <p className="mt-3 text-sm leading-6 text-paper/60">Sign in to the dashboard, create an API key and follow the integration guide for your agent framework or MCP client.</p>
          <h2 className="mt-8 text-xl">Optional: connect Claude Code through MCP</h2>
          <p className="mt-3 text-sm leading-6 text-paper/60">From the cloned repository, install the MCP server package and point it at your local collector. Replace the example API key with the key created in your dashboard.</p>
          <pre className="mt-4 overflow-x-auto rounded-sm border border-line-black bg-black/40 p-4 text-sm leading-7 text-brand"><code>{`pip install ./mcp
claude mcp add cerbereag \\
  -e AGENTGUARD_MCP_COLLECTOR_URL=http://localhost:8080 \\
  -e AGENTGUARD_API_KEY=ag-your-key \\
  -- cerbere-ag-mcp`}</code></pre>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <a href="https://github.com/chrismsmr-celcom/cerbere-AG" target="_blank" rel="noopener noreferrer" className="border border-line-black p-6 transition hover:border-brand">
            <h2 className="font-mono text-sm text-brand">SOURCE CODE ↗</h2>
            <p className="mt-2 text-sm text-paper/65">Read the README, inspect the Compose stack and follow release instructions.</p>
          </a>
          <a href="/docs" className="border border-line-black p-6 transition hover:border-brand">
            <h2 className="font-mono text-sm text-brand">DOCUMENTATION →</h2>
            <p className="mt-2 text-sm text-paper/65">Read the integration and runtime security documentation.</p>
          </a>
        </section>

        <p className="mt-10 text-xs leading-5 text-paper/40">Note: the public website uses Supabase only to record voluntary signup interest. That is separate from your self-hosted Cerbere deployment and does not receive your agent traces, policies or runtime events.</p>
      </div>
    </main>
  );
}
