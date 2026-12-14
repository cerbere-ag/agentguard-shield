import type { CSSProperties } from "react";
import { GithubIcon } from "./brand";

const mask = (u: string) => ({ "--u": `url(${u})` }) as CSSProperties;

const LOGOS: { name: string; mark: React.ReactNode }[] = [
  {
    name: "Claude",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 10;
          const p = (r: number, f: (n: number) => number) => (12 + f(a) * r).toFixed(2);
          return <line key={i} x1={p(3, Math.cos)} y1={p(3, Math.sin)} x2={p(10.5, Math.cos)} y2={p(10.5, Math.sin)} />;
        })}
      </svg>
    ),
  },
  { name: "OpenAI", mark: <span className="m" style={mask("/logos/openai.svg")} /> },
  {
    name: "Codex",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2.5 20.5 7.3v9.4L12 21.5 3.5 16.7V7.3Z" />
        <path d="m9 10 2.6 2L9 14M13.4 14.2h2.8" />
      </svg>
    ),
  },
  { name: "Cursor", mark: <span className="m" style={mask("/logos/cursor.svg")} /> },
  {
    name: "Grok",
    mark: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
        <path d="M4 4l16 16M20 4 13.5 10.5M10.5 13.5 4 20" />
      </svg>
    ),
  },
  { name: "GitHub Copilot", mark: <GithubIcon /> },
  {
    name: "Gemini CLI",
    mark: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 1c.6 5.6 5.4 10.4 11 11-5.6.6-10.4 5.4-11 11-.6-5.6-5.4-10.4-11-11C6.6 11.4 11.4 6.6 12 1Z" />
      </svg>
    ),
  },
  {
    name: "OpenClaw",
    mark: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3c4.6 0 8.5 3.1 8.5 7.4 0 2.6-1.3 4.3-2.6 5.4V20h-3v-2h-5.8v2h-3v-4.2C5 14.7 3.5 13 3.5 10.4 3.5 6.1 7.4 3 12 3Zm-3.3 6.2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Zm6.6 0a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6Z" />
      </svg>
    ),
  },
];

function Set({ hidden }: { hidden?: boolean }) {
  return (
    <div className="lp-marq-set" aria-hidden={hidden || undefined}>
      {LOGOS.map((l) => (
        <span className="lp-logo" key={l.name}>{l.mark}{l.name}</span>
      ))}
    </div>
  );
}

export function Logos() {
  return (
    <section id="agents" className="lp-logos" aria-label="Supported agents">
      <p>Works with all agents you use</p>
      <div className="lp-marq">
        <div className="lp-marq-track">
          <Set />
          <Set hidden />
        </div>
      </div>
    </section>
  );
}
