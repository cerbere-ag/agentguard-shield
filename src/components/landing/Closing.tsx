import { useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { DOCS, GITHUB, LINKEDIN_URL, X_URL } from "@/lib/constants";
import { GithubIcon, LinkedinIcon, MARK_GRAY, XIcon } from "./brand";
import { Rise, usePrefersReducedMotion } from "./hooks";

function Landscape() {
  return (
    <svg className="lp-cta-art-svg" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" width="100%" height="100%">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f2f0" /><stop offset=".55" stopColor="#d9dfdd" /><stop offset="1" stopColor="#c3cdc8" /></linearGradient>
        <linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb0b2" /><stop offset="1" stopColor="#b9c6bd" /></linearGradient>
        <linearGradient id="mid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f9a6a" /><stop offset="1" stopColor="#5f7f4b" /></linearGradient>
        <linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5d7e44" /><stop offset="1" stopColor="#3f5b2d" /></linearGradient>
        <filter id="brush" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.0025 0.09" numOctaves="3" seed="7" result="n" /><feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.1 -.35" result="a" /><feComposite in="a" in2="SourceGraphic" operator="in" /></filter>
        <filter id="soft"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="3" /><feColorMatrix type="saturate" values="0" /><feComponentTransfer><feFuncA type="linear" slope=".09" /></feComponentTransfer></filter>
      </defs>
      <rect width="1200" height="420" fill="url(#sky)" />
      <g filter="url(#soft)" opacity=".7"><ellipse cx="260" cy="90" rx="260" ry="34" fill="#fff" /><ellipse cx="880" cy="60" rx="320" ry="30" fill="#fff" /></g>
      <path d="M0 190 C160 165 300 205 470 182 S800 160 1000 188 1130 180 1200 172 V260 H0Z" fill="url(#far)" filter="url(#soft)" opacity=".9" />
      <path d="M0 232 C150 205 330 250 520 222 S880 200 1050 226 1150 222 1200 214 V420 H0Z" fill="url(#mid)" />
      <path d="M0 232 C150 205 330 250 520 222 S880 200 1050 226 1150 222 1200 214 V420 H0Z" fill="#e6f0d6" filter="url(#brush)" opacity=".16" />
      <path d="M0 292 C200 262 380 310 600 282 S980 262 1200 288 V420 H0Z" fill="url(#near)" />
      <path d="M0 292 C200 262 380 310 600 282 S980 262 1200 288 V420 H0Z" fill="#cfe3b6" filter="url(#brush)" opacity=".14" />
      <rect width="1200" height="420" filter="url(#grain)" />
    </svg>
  );
}

export function Cta() {
  const art = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const move = (e: React.PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== "mouse" || !art.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    art.current.style.transform = `translate(${(-x * 14).toFixed(1)}px, ${(-y * 8).toFixed(1)}px) scale(1.04)`;
  };
  const reset = () => { if (art.current) art.current.style.transform = "scale(1.04)"; };
  return (
    <section className="lp-pad lp-cta-wrap" aria-labelledby="cta-title">
      <Rise>
        <div className="lp-cta" onPointerMove={move} onPointerLeave={reset}>
          <div className="lp-cta-art" ref={art} style={{ transform: "scale(1.04)" }}><Landscape /></div>
          <div>
            <h2 id="cta-title">Track sensitive data in instrumented agent workflows. Apply policy to observed tool calls and retain decision traces.</h2>
            <a href="/get-started" className="lp-btn dark sm">Get Started <ArrowRight size={15} className="arr" /></a>
          </div>
        </div>
      </Rise>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="lp-foot lp-pad" aria-label="Footer">
      <div className="lp-foot-top">
        <nav aria-label="Footer">
          <a href="#product">Features</a>
          <a href="#benchmark">Security</a>
          <a href="#agents">Agents</a>
          <a href={DOCS}>Docs</a>
          <a href="#faq">FAQ</a>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
        </nav>
        <div className="lp-social">
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on GitHub"><GithubIcon /></a>
          <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on X"><XIcon /></a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="Cerbere AG on LinkedIn"><LinkedinIcon /></a>
          <a href="mailto:christopher-ag@cerbereag.site" aria-label="Email Cerbere AG"><Mail /></a>
        </div>
      </div>
      <Rise className="lp-word" >
        <img src={MARK_GRAY} alt="" width={170} height={100} />
        <span aria-hidden="true">Cerbere-AG.</span>
      </Rise>
      <div className="lp-foot-bot">
        <span>© {new Date().getFullYear()} Cerbere-AG</span>
        <nav aria-label="Legal">
          <a href={`${GITHUB}/blob/main/LICENSE`} target="_blank" rel="noopener noreferrer">Core Apache 2.0 license</a>
          <a href={`${GITHUB}/blob/main/ee/LICENSE.md`} target="_blank" rel="noopener noreferrer">Enterprise Edition terms</a>
          <a href="mailto:christopher-ag@cerbereag.site">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
