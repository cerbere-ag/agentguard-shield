import { ArrowUpRight, Github, Linkedin, Mail, ShieldCheck } from "lucide-react";
import { DOCS, GITHUB, LINKEDIN_URL, X_URL } from "@/lib/constants";
import logo from "@/assets/cerbere-logo.jpeg";

const linkClass = "text-sm text-coal/65 transition-colors hover:text-coal";
const headingClass = "mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-coal/45";

export function Footer() {
  return (
    <footer className="bg-amber text-coal">
      <div className="wrap grid gap-12 border-b border-coal/15 py-14 md:grid-cols-[1.4fr_1fr] md:items-end md:py-16">
        <div>
          <a href="/" className="inline-flex items-center gap-3">
            <img src={logo} width={42} height={42} alt="Cerbere AG" className="size-[42px] border border-coal/15 object-cover" />
            <span className="font-mono text-lg font-bold tracking-tight">CERBERE AG</span>
          </a>
          <p className="mt-5 max-w-md text-[15px] leading-7 text-coal/65">Runtime security and observability for AI agents. Inspect actions, enforce policy and retain evidence inside infrastructure you control.</p>
          <div className="mt-6 flex items-center gap-3">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on GitHub" className="flex size-9 items-center justify-center border border-coal/15 text-coal/65 transition hover:border-coal/50 hover:text-coal"><Github size={16} /></a>
            <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on X" className="flex size-9 items-center justify-center border border-coal/15 font-mono text-sm text-coal/65 transition hover:border-coal/50 hover:text-coal">𝕏</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on LinkedIn" className="flex size-9 items-center justify-center border border-coal/15 text-coal/65 transition hover:border-coal/50 hover:text-coal"><Linkedin size={16} /></a>
            <a href="mailto:christopher-ag@cerbereag.site" aria-label="Email Cerbere AG" className="flex size-9 items-center justify-center border border-coal/15 text-coal/65 transition hover:border-coal/50 hover:text-coal"><Mail size={16} /></a>
          </div>
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <span className="inline-flex items-center gap-2 border border-coal/15 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-coal/65"><ShieldCheck size={13} /> Open-source core</span>
          <span className="inline-flex items-center gap-2 border border-coal/15 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-coal/65">Self-hosted deployment</span>
          <span className="inline-flex items-center gap-2 border border-coal/15 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-coal/65">Built for runtime control</span>
        </div>
      </div>

      <div className="wrap grid grid-cols-2 gap-x-8 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:py-14">
        <div>
          <h2 className={headingClass}>Platform</h2>
          <nav className="flex flex-col gap-3">
            <a href="#product" className={linkClass}>Product overview</a>
            <a href="#how-it-works" className={linkClass}>How it works</a>
            <a href="#integrations" className={linkClass}>Integrations</a>
            <a href="#pricing" className={linkClass}>Pricing</a>
            <a href="/get-started" className={linkClass}>Get started</a>
            <a href="/setup" className={linkClass}>Deployment guide</a>
          </nav>
        </div>
        <div>
          <h2 className={headingClass}>Security capabilities</h2>
          <nav className="flex flex-col gap-3">
            <a href="/blog/ai-agent-governance-runtime-controls" className={linkClass}>Runtime policy controls</a>
            <a href="/blog/ai-agent-secret-leakage-prevention" className={linkClass}>Secret leakage prevention</a>
            <a href="/blog/ai-agent-data-lineage-taint-tracking" className={linkClass}>Data lineage & taint tracking</a>
            <a href="/blog/secret-masking-for-ai-agents" className={linkClass}>Secret masking</a>
            <a href="/blog/ai-agent-audit-trail-evidence" className={linkClass}>Audit trail & evidence</a>
            <a href="#benchmark" className={linkClass}>Performance benchmark</a>
          </nav>
        </div>
        <div>
          <h2 className={headingClass}>Resources</h2>
          <nav className="flex flex-col gap-3">
            <a href={DOCS} className={linkClass}>Documentation <ArrowUpRight size={12} className="ml-1 inline" /></a>
            <a href="/blog" className={linkClass}>Security research & blog</a>
            <a href="#research" className={linkClass}>Research notes</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className={linkClass}>Source code <ArrowUpRight size={12} className="ml-1 inline" /></a>
          </nav>
        </div>
        <div>
          <h2 className={headingClass}>Company</h2>
          <nav className="flex flex-col gap-3">
            <a href="mailto:christopher-ag@cerbereag.site" className={linkClass}>Contact</a>
            <a href="https://wa.me/243854442103" target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            <a href={X_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>X / Twitter</a>
          </nav>
        </div>
      </div>

      <div className="border-t border-coal/15">
        <div className="wrap flex flex-col gap-3 py-5 text-[11px] text-coal/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Cerbere AG. All rights reserved.</span>
          <span>Security decisions. Operational evidence. Infrastructure you control.</span>
        </div>
      </div>
    </footer>
  );
}
