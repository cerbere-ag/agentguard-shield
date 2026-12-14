import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";

type Install = { id: string; label: string; cmd: string; hint: string };

const DEFAULT: Install = {
  id: "pip",
  label: "pip",
  cmd: "pip install cerbere-ag",
  hint: "Installs the Apache 2.0 Python SDK. The full self-hosted core, including Collector and Dashboard, is free.",
};

const INSTALLS: Install[] = [
  { id: "linux", label: "Linux", cmd: "python3 -m pip install cerbere-ag", hint: "On Debian or Ubuntu, run sudo apt install python3-pip first if pip is missing." },
  { id: "macos", label: "macOS", cmd: "pip3 install cerbere-ag", hint: "Works with Homebrew Python or the python.org installer." },
  { id: "windows", label: "Windows", cmd: "py -m pip install cerbere-ag", hint: "Run it in PowerShell or Command Prompt, using the Python launcher." },
  { id: "uv", label: "uv", cmd: "uv add cerbere-ag", hint: "Adds the SDK to your project and its lockfile." },
];

function InstallSwitcher() {
  const [sel, setSel] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = INSTALLS.find((i) => i.id === sel) ?? DEFAULT;

  async function copy() {
    try {
      await navigator.clipboard.writeText(active.cmd);
    } catch {
      const t = document.createElement("textarea");
      t.value = active.cmd;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopied(true);
  }
  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  function onKey(e: React.KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + INSTALLS.length) % INSTALLS.length;
    setSel(INSTALLS[n]!.id);
    refs.current[n]?.focus();
  }

  return (
    <div>
      <div className="lp-install">
        <div className="lp-cmd" role="tabpanel" aria-label="Install command">
          <code key={active.id}><span className="pr" aria-hidden="true">$</span>{active.cmd}</code>
          <button type="button" className={`lp-copy ${copied ? "ok" : ""}`} onClick={copy} aria-label={copied ? "Copied" : "Copy install command"} title={copied ? "Copied" : "Copy"}>
            {copied ? <Check /> : <Copy />}
          </button>
        </div>
        <div className="lp-os" role="tablist" aria-label="Operating system">
          {INSTALLS.map((o, i) => (
            <button
              key={o.id}
              ref={(el) => { refs.current[i] = el; }}
              type="button"
              role="tab"
              aria-selected={sel === o.id}
              tabIndex={sel === o.id || (sel === null && i === 0) ? 0 : -1}
              onClick={() => setSel((c) => (c === o.id ? null : o.id))}
              onKeyDown={(e) => onKey(e, i)}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <p className="lp-hint" aria-live="polite">{active.hint}</p>
    </div>
  );
}

export function Hero() {
  return (
    <section className="lp-hero lp-pad" aria-labelledby="hero-title">
      <div className="lp-hero-grid" aria-hidden="true" />
      <div className="lp-z">
        <a href="/blog/detecting-prompt-injection-in-production" className="lp-badge lp-up" style={{ "--d": "0ms" } as React.CSSProperties}>
          <b>New</b>Our first public prompt-injection benchmark<ArrowRight size={14} aria-hidden="true" />
        </a>
        <h1 id="hero-title" className="lp-up" style={{ "--d": "80ms" } as React.CSSProperties}>
          Work with the agents your team already uses.
        </h1>
        <p className="lp-hero-sub lp-up" style={{ "--d": "160ms" } as React.CSSProperties}>
          Secure Claude Code, Cursor and OpenAI Codex with native agent hooks. Bring other MCP-compatible agents through Cerbere's gateway. Enforce runtime policies on supported actions and keep an auditable record of every decision Cerbere observes.
        </p>
        <div className="lp-up" style={{ "--d": "240ms" } as React.CSSProperties}>
          <a href="/get-started" className="lp-start"><span>Get started free</span><i aria-hidden="true"><ArrowRight /></i></a>
        </div>
        <div className="lp-up" style={{ "--d": "320ms" } as React.CSSProperties}>
          <InstallSwitcher />
        </div>
      </div>
    </section>
  );
}
