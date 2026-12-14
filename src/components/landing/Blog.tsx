import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Rise } from "./hooks";
import { blogPosts } from "@/lib/blog-posts";

type Art = "shield" | "chain" | "cloud" | "robot" | "table" | "gate";
type Post = { slug: string; title: string; desc: string; tag: string; meta: string; art: Art };

const bySlug = (s: string) => blogPosts.find((p) => p.slug === s);
const fromLib = (slug: string, tag: string, art: Art): Post => {
  const p = bySlug(slug)!;
  return { slug, title: p.title, desc: p.description, tag, meta: `${p.readTime}`, art };
};

const POSTS: Post[] = [
  { slug: "detecting-prompt-injection-in-production", title: "Detecting prompt injection in production: our first public benchmark", desc: "Benchmark methodology, recall, false positives and latency across detection layers.", tag: "Benchmark", meta: "Published September 2026", art: "shield" },
  { slug: "why-a-cloud-guardrail-is-a-contradiction", title: "Why a cloud guardrail is a contradiction", desc: "Why self-hosting matters when security controls inspect prompts, tool calls and sensitive data.", tag: "Architecture", meta: "Published November 2026", art: "cloud" },
  fromLib("ai-agent-data-lineage-taint-tracking", "Security", "chain"),
  { slug: "physical-ai-data-trust", title: "Physical AI has a data trust problem. We're building Lethe to address it.", desc: "Why integrity, privacy inspection and verifiable provenance matter before training robots.", tag: "Physical AI", meta: "Published December 2026", art: "robot" },
  fromLib("mcp-server-security-tool-poisoning", "Security", "gate"),
  fromLib("ai-agent-governance-runtime-controls", "Governance", "table"),
];

function Art({ kind }: { kind: Art }) {
  const stroke = "#a1a1aa";
  const o = "#ff6624";
  return (
    <div className="lp-art" aria-hidden="true">
      <svg viewBox="0 0 320 180" fill="none" strokeWidth="1.4">
        <rect x="10" y="10" width="300" height="160" rx="8" stroke="#dcdce0" strokeDasharray="4 4" />
        <g className="a" stroke={stroke}>
          {kind === "shield" && (<>
            <rect x="40" y="70" width="46" height="40" rx="8" /><circle cx="56" cy="84" r="3" /><circle cx="70" cy="84" r="3" /><path d="M86 90h30" strokeDasharray="4 3" />
            <path d="M160 40 205 55v38c0 22-18 38-45 48-27-10-45-26-45-48V55Z" stroke={o} fill="#fff1ea" /><path d="M140 90l14 14 26-30" stroke={o} strokeWidth="2.4" />
            <path d="M205 90h35" strokeDasharray="4 3" /><rect x="244" y="72" width="40" height="36" rx="6" /><path d="M252 84l8 6-8 6M266 98h10" />
          </>)}
          {kind === "cloud" && (<>
            <path d="M92 118a24 24 0 0 1 4-47 34 34 0 0 1 66-4 28 28 0 0 1 8 51Z" /><path d="M110 92l78 0" stroke="#dc3d2f" strokeDasharray="4 3" /><path d="M118 76l54 40M172 76l-54 40" stroke="#dc3d2f" />
            <rect x="214" y="70" width="62" height="46" rx="8" stroke={o} fill="#fff1ea" /><path d="M226 86h38M226 98h24" stroke={o} />
          </>)}
          {kind === "chain" && (<>
            <rect x="34" y="72" width="40" height="36" rx="8" /><path d="M74 90h30" /><rect x="104" y="76" width="30" height="28" rx="14" stroke={o} />
            <path d="M134 90h22M156 90l24-30M156 90l24 30" /><rect x="182" y="42" width="34" height="34" rx="8" /><rect x="182" y="104" width="34" height="34" rx="8" /><path d="M216 59h26M216 121h26" />
            <circle cx="262" cy="59" r="14" /><circle cx="262" cy="121" r="14" stroke={o} />
          </>)}
          {kind === "gate" && (<>
            <rect x="36" y="64" width="86" height="52" rx="8" /><path d="M48 80l10 8-10 8M66 98h24" /><path d="M126 90h66" strokeDasharray="4 3" /><path d="M158 70l16 20-16 20" stroke={o} strokeWidth="2" />
            <rect x="198" y="64" width="86" height="52" rx="8" /><circle cx="241" cy="90" r="12" stroke={o} />
          </>)}
          {kind === "robot" && (<>
            <rect x="124" y="50" width="72" height="62" rx="14" /><circle cx="144" cy="78" r="6" /><circle cx="176" cy="78" r="6" /><path d="M148 98h24M160 50V36" /><circle cx="160" cy="32" r="4" stroke={o} />
            <path d="M124 80H92M196 80h32" strokeDasharray="4 3" /><rect x="52" y="64" width="40" height="32" rx="6" /><rect x="228" y="64" width="40" height="32" rx="6" stroke={o} /><path d="M60 140h200" stroke="#dcdce0" />
          </>)}
          {kind === "table" && (<>
            <rect x="48" y="40" width="224" height="100" rx="6" /><path d="M48 66h224M48 92h224M48 118h224M140 40v100M206 40v100" /><path d="M150 100l8 8 14-16" stroke={o} strokeWidth="2.2" /><path d="M216 100l8 8 14-16" stroke={o} strokeWidth="2.2" />
          </>)}
        </g>
      </svg>
    </div>
  );
}

function Card({ p, i }: { p: Post; i: number }) {
  return (
    <a href={`/blog/${p.slug}`} className="lp-post" style={{ "--d": `${i * 70}ms` } as React.CSSProperties}>
      <Art kind={p.art} />
      <div className="lp-post-body">
        <span><span className="lp-tag">{p.tag}</span></span>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="lp-meta">{p.meta}</div>
        <span className="lp-read">Read article <ArrowRight aria-hidden="true" /></span>
      </div>
    </a>
  );
}

export function Blog() {
  const tags = useMemo(() => ["All posts", ...Array.from(new Set(POSTS.map((p) => p.tag)))], []);
  const [tag, setTag] = useState("All posts");
  const list = tag === "All posts" ? POSTS : POSTS.filter((p) => p.tag === tag);
  const [feat, ...rest] = list;
  const cards = rest.slice(0, 3);

  return (
    <section id="blog" className="lp-sec lp-pad" aria-labelledby="blog-title">
      <div className="lp-dots" aria-hidden="true" />
      <div className="lp-z">
        <Rise className="lp-head">
          <h2 id="blog-title">Latest from the blog.</h2>
          <p>Research, engineering deep dives, and security benchmarks for autonomous AI agents.</p>
        </Rise>

        <Rise delay={100} className="lp-filters">
          {tags.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>
          ))}
        </Rise>

        {feat && (
          <a key={feat.slug + tag} href={`/blog/${feat.slug}`} className="lp-feature">
            <Art kind={feat.art} />
            <div className="lp-feature-body">
              <span className="lp-tag hot">Featured · {feat.tag}</span>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
              <div className="lp-meta">{feat.meta}</div>
              <span className="lp-read">Read article <ArrowRight aria-hidden="true" /></span>
            </div>
          </a>
        )}
        {cards.length > 0 && (
          <div className="lp-posts" key={tag}>
            {cards.map((p, i) => <Card key={p.slug} p={p} i={i + 1} />)}
          </div>
        )}

        <Rise className="lp-blog-foot">
          <a href="/blog" className="lp-btn brand">Read all articles <ArrowRight size={16} className="arr" /></a>
          <a href="mailto:christopher-ag@cerbereag.site?subject=Research%20newsletter">Subscribe to research newsletter</a>
        </Rise>
      </div>
    </section>
  );
}
