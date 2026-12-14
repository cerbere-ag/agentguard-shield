import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/welcome")({
  head: () => ({ meta: [{ title: "You're ready to deploy | Cerbere AG" }] }),
  component: Welcome,
});

function Welcome() {
  return (
    <main className="flex min-h-screen items-center bg-ink px-5 py-20 text-paper">
      <div className="mx-auto max-w-2xl">
        <a href="/" className="font-mono text-sm text-paper/60 transition hover:text-brand">← Cerbere AG</a>
        <p className="mt-16 font-mono text-xs uppercase tracking-[0.2em] text-brand">Registration received</p>
        <h1 className="mt-4 text-4xl leading-tight md:text-6xl">You're ready to deploy.</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-paper/65">Cerbere AG runs in your own infrastructure. Your agent activity, policies and audit data remain under your control. No hosted Cerbere account is required.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="/setup" className="rounded-sm bg-brand px-6 py-3 font-mono text-sm text-ink transition hover:brightness-110">View deployment steps →</a>
          <a href="https://github.com/christopherdikesa/cerbere-AG" target="_blank" rel="noopener noreferrer" className="rounded-sm border border-line-black px-6 py-3 font-mono text-sm transition hover:border-brand hover:text-brand">Open GitHub</a>
        </div>
      </div>
    </main>
  );
}
