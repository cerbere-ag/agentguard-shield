import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "Self-host Cerbere AG | Installation guide" },
      {
        name: "description",
        content:
          "Install Cerbere AG on Windows, macOS or Linux with Docker Compose.",
      },
    ],
  }),
  component: Setup,
});

const cloneCommand =
  "git clone https://github.com/christopherdikesa/cerbere-AG.git\ncd cerbere-AG";

const startCommand =
  "docker compose up -d --build\ndocker compose exec collector python -m collector.cli create-admin --email you@company.com";

function Code({ children }: { children: string }) {
  return (
    <pre className="mt-4 overflow-x-auto rounded-sm border border-white/20 bg-[#111315] p-4 font-mono text-sm leading-7 text-[#F5F5F2] shadow-inner [&>code]:text-inherit">
      <code>{children}</code>
    </pre>
  );
}

function Setup() {
  return (
    <main className="min-h-screen bg-ink px-5 py-16 text-paper md:py-24">
      <div className="mx-auto max-w-3xl">
        <a
          href="/"
          className="font-mono text-sm text-paper/60 transition hover:text-brand"
        >
          ← Cerbere AG
        </a>
        <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-brand">
          Self-hosted deployment
        </p>
        <h1 className="mt-4 text-4xl leading-tight md:text-5xl">
          Run Cerbere inside your infrastructure.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-paper/65">
          Install Cerbere AG on Windows, macOS or Linux. The collector,
          dashboard, PostgreSQL and Redis run in Docker on infrastructure you
          control. Follow the instructions for your operating system below.
        </p>
        <p className="mt-4 max-w-2xl border-l-2 border-brand pl-4 text-sm leading-6 text-paper/65">
          The complete Community core — SDK, MCP server/gateway, Collector and Dashboard — is Apache 2.0 and free to self-host, including commercial use. Company SSO and compliance reports are Enterprise Edition features available with a Team or Enterprise subscription.
        </p>

        <section className="mt-12 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">Before you install</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-paper/65">
            <li>Install Git.</li>
            <li>
              Install Docker Desktop on Windows or macOS, or Docker Engine and
              the Docker Compose plugin on Linux.
            </li>
            <li>
              Start Docker and make sure the <code>docker</code> command works
              in your terminal.
            </li>
            <li>
              Allow at least 2 vCPU and 2 GB RAM for the default deployment.
            </li>
          </ul>
          <p className="mt-4 text-sm leading-6 text-paper/60">
            Docker Compose v2 is required. On Windows, Docker Desktop should be
            configured to use the WSL 2 backend where available.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">1. Windows — PowerShell</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            Install Git for Windows and Docker Desktop, then open PowerShell.
            The repository includes a native PowerShell initialization script.
          </p>
          <Code>{cloneCommand}</Code>
          <Code>{".\\scripts\\selfhost-init.ps1"}</Code>
          <p className="mt-3 text-sm leading-6 text-paper/60">
            If PowerShell blocks the script, run{" "}
            <code>Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass</code>{" "}
            in the same terminal, then execute the script again.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">2. Windows — Command Prompt (CMD)</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            Install Git for Windows and Docker Desktop. Open CMD, then run:
          </p>
          <Code>{cloneCommand}</Code>
          <Code>{'powershell -NoProfile -ExecutionPolicy Bypass -File .\\scripts\\selfhost-init.ps1'}</Code>
          <p className="mt-3 text-sm leading-6 text-paper/60">
            The initialization command must finish successfully before you
            start the containers.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">3. Windows — WSL 2 (alternative)</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            If you use Ubuntu or another Linux distribution through WSL 2,
            enable Docker Desktop's WSL integration, open that Linux terminal,
            and follow the Linux instructions below. Keep the project inside
            the WSL filesystem for better performance.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">4. macOS</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            Install Git and Docker Desktop for Mac. Open Terminal, wait until
            Docker is running, then execute:
          </p>
          <Code>{cloneCommand}</Code>
          <Code>{"./scripts/selfhost-init.sh"}</Code>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">5. Linux</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            Install Git, Docker Engine and the Docker Compose plugin using the
            instructions for your distribution. Make sure your user can run
            Docker commands, then open a terminal:
          </p>
          <Code>{cloneCommand}</Code>
          <Code>{"chmod +x scripts/selfhost-init.sh\n./scripts/selfhost-init.sh"}</Code>
          <p className="mt-3 text-sm leading-6 text-paper/60">
            If your user is not in the Docker group, follow your distribution's
            Docker post-install instructions or use an appropriately
            privileged account. Do not expose the Docker socket to untrusted
            users.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">6. Start Cerbere (all operating systems)</h2>
          <p className="mt-3 text-sm leading-6 text-paper/65">
            Run these commands from the <code>cerbere-AG</code> project
            directory, after the initialization script has created your
            <code> .env</code> file:
          </p>
          <Code>{startCommand}</Code>
          <p className="mt-3 text-sm leading-6 text-paper/60">
            The initialization script generates the required random secrets
            and creates <code>.env</code>. You do not need to find or invent
            these values yourself. It will not overwrite an existing
            <code> .env</code>.
          </p>
          <p className="mt-5 text-sm leading-6 text-paper/65">
            During administrator creation, choose a password when prompted.
            Then open{" "}
            <a
              className="text-brand underline"
              href="http://localhost:8080/login"
              target="_blank"
              rel="noopener noreferrer"
            >
              http://localhost:8080/login
            </a>{" "}
            and sign in with that email and password.
          </p>
          <p className="mt-4 text-sm leading-6 text-paper/60">
            Check that the service is healthy with{" "}
            <code>docker compose ps</code> or{" "}
            <code>docker compose logs -f collector</code>.
          </p>
        </section>

        <section className="mt-8 border border-line-black bg-black/20 p-6 md:p-8">
          <h2 className="text-xl">Important: protect your configuration</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-paper/65">
            <li>
              Never commit or share your <code>.env</code> file. It contains
              private credentials and secrets.
            </li>
            <li>
              Keep a secure backup of <code>.env</code>. Some secrets are
              required to read existing sessions and encrypted data.
            </li>
            <li>
              Cerbere makes no outbound calls by default. Data is sent outside
              your network only when you configure integrations such as an
              external LLM judge, alerts or an OpenTelemetry exporter.
            </li>
            <li>
              For production access, put Cerbere behind HTTPS and configure
              the public URL, trusted proxy and secure cookies as described in
              the self-hosting documentation.
            </li>
          </ul>
        </section>

        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <a
            href="https://github.com/christopherdikesa/cerbere-AG"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-line-black p-6 transition hover:border-brand"
          >
            <h2 className="font-mono text-sm text-brand">SOURCE CODE ↗</h2>
            <p className="mt-2 text-sm text-paper/65">
              Read the README, inspect the Compose stack and follow release
              instructions.
            </p>
          </a>
          <a
            href="https://github.com/christopherdikesa/cerbere-AG/blob/main/docs/SELF_HOSTING.md"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-line-black p-6 transition hover:border-brand"
          >
            <h2 className="font-mono text-sm text-brand">
              FULL SELF-HOSTING DOCS ↗
            </h2>
            <p className="mt-2 text-sm text-paper/65">
              Configuration, HTTPS, backups, upgrades and troubleshooting.
            </p>
          </a>
        </section>

        <p className="mt-10 text-xs leading-5 text-paper/40">
          The public website uses Supabase only to record voluntary signup
          interest. It is separate from your self-hosted Cerbere deployment
          and does not receive your agent traces, policies or runtime events.
        </p>
      </div>
    </main>
  );
}
