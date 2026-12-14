import { useRef, useState } from "react";
import { Rise, usePrefersReducedMotion } from "./hooks";

const SHOTS = [
  { id: "overview", tab: "Overview", src: "/product/dashboard-overview.webp", url: "self-hosted / overview", title: "Decisions, threats and cost", desc: "Inspect observed policy decisions, security events and approvals in one view." },
  { id: "flow", tab: "Data flow", src: "/product/dashboard-flow.webp", url: "self-hosted / data-flow", title: "Where sensitive data goes", desc: "Inspect sensitive-data findings and the tool interactions captured by configured integrations." },
  { id: "trace", tab: "Traces", src: "/product/dashboard-trace.webp", url: "self-hosted / traces", title: "Replay any run", desc: "Inspect traces, latency, cost and recorded policy decisions for observed runs." },
];

export function Product() {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  const win = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== "mouse" || !win.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    win.current.style.setProperty("--ry", `${(x * 3.2).toFixed(2)}deg`);
    win.current.style.setProperty("--rx", `${(-y * 2.4).toFixed(2)}deg`);
  }
  function reset() {
    win.current?.style.setProperty("--ry", "0deg");
    win.current?.style.setProperty("--rx", "0deg");
  }
  const shot = SHOTS[i]!;

  return (
    <section id="product" className="lp-sec lp-pad" aria-labelledby="product-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z" style={{ textAlign: "center" }}>
        <Rise className="lp-head center">
          <h2 id="product-title">Enhance your workflow using powerful tools</h2>
          <p>Monitor observed agent actions, inspect data flows, and apply policies across configured integrations.</p>
        </Rise>

        <Rise delay={120} className="" >
          <div style={{ marginTop: 28 }}>
            <div className="lp-tabs" role="tablist" aria-label="Dashboard views">
              {SHOTS.map((s, n) => (
                <button key={s.id} type="button" role="tab" aria-selected={i === n} onClick={() => setI(n)}>{s.tab}</button>
              ))}
            </div>
          </div>
        </Rise>

        <Rise delay={160}>
          <div className="lp-shot" onPointerMove={move} onPointerLeave={reset}>
            <div className="lp-win" ref={win}>
              <div className="lp-win-bar"><i /><i /><i /><span>{shot.url}</span></div>
              <div className="lp-win-body">
                {SHOTS.map((s, n) => (
                  <img key={s.id} src={s.src} alt={n === i ? `Cerbere AG dashboard: ${s.title}` : ""} aria-hidden={n !== i} className={n === i ? "on" : ""} loading={n === 0 ? "eager" : "lazy"} decoding="async" width={1600} height={1000} />
                ))}
              </div>
            </div>
          </div>
        </Rise>

        <div className="lp-feats">
          {SHOTS.map((s, n) => (
            <button key={s.id} type="button" className="lp-feat" aria-pressed={i === n} onClick={() => setI(n)}>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
