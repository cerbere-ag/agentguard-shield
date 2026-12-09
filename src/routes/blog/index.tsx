import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/cerbere-logo.jpeg";
import { blogPosts } from "@/lib/blog-posts";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "AI Agent Security Blog | Runtime Security, Taint Tracking & Secret Protection | Cerbere AG" },
      { name: "description", content: "Technical guides on AI agent runtime security, governance, secret leakage prevention, secret masking, taint tracking, data lineage, audit evidence, MCP security and agent memory poisoning." },
      { name: "keywords", content: "AI agent security, AI agent runtime security, secret leakage prevention, secret masking, taint tracking, data lineage, AI agent audit trail, MCP security, memory poisoning" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Cerbere AG" },
      { property: "og:title", content: "AI Agent Security Engineering Blog | Cerbere AG" },
      { property: "og:description", content: "Engineering guides and security research for teams building and operating AI agents." },
      { property: "og:url", content: "https://www.cerbereag.site/blog" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.cerbereag.site/blog" }],
  }),
  component: BlogIndex,
});

const existingPosts = [
  {
    slug: "physical-ai-data-trust",
    title: "Physical AI Has a Data Trust Problem. We're Building Lethe to Address It.",
    dek: "Robots are only as reliable as the data used to train them. Why integrity, privacy inspection and verifiable provenance matter before training.",
    date: "2026-12-09",
    tag: "Physical AI",
  },
  {
    slug: "why-a-cloud-guardrail-is-a-contradiction",
    title: "Why a cloud guardrail is a contradiction",
    dek: "Why self-hosting matters when security controls inspect prompts, tool calls and sensitive data.",
    date: "2026-11-06",
    tag: "Architecture",
  },
  {
    slug: "detecting-prompt-injection-in-production",
    title: "Detecting prompt injection in production: our first public benchmark",
    dek: "Benchmark methodology, recall, false positives and latency across detection layers.",
    date: "2026-09-26",
    tag: "Benchmark",
  },
];

function BlogIndex() {
  return (
    <div className="bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
            <img src={logo} width={32} height={32} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
            <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
          </a>
          <Link to="/" className="font-mono text-sm text-paper/70 transition-colors hover:text-amber">← Back to site</Link>
        </div>
      </header>
      <main>
        <section className="wrap py-16 md:py-24">
          <Reveal>
            <span className="eyebrow">Security engineering · Research · Practical guides</span>
            <h1 className="mt-3 max-w-4xl text-[clamp(34px,5vw,56px)] leading-[1.08]">AI agent security, from data exposure to runtime control</h1>
            <p className="mt-5 max-w-2xl text-[16px] leading-7 text-paper/65">Technical articles for security leaders and engineers building, deploying and governing AI agents. We cover the attack surface, practical controls, implementation trade-offs and the boundaries of runtime protection.</p>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Governance & runtime controls","ai-agent-governance-runtime-controls"],
              ["Secret leakage prevention","ai-agent-secret-leakage-prevention"],
              ["Data lineage & taint tracking","ai-agent-data-lineage-taint-tracking"],
              ["Audit trail & evidence","ai-agent-audit-trail-evidence"],
            ].map(([label, slug]) => <a key={slug} href={`/blog/${slug}`} className="border border-line-black p-4 text-sm text-paper/75 transition-colors hover:border-amber hover:text-amber">{label} <span aria-hidden="true">→</span></a>)}
          </div>
        </section>
        <section className="wrap pb-20">
          <div className="mb-5 flex items-end justify-between gap-4 border-b border-line-black pb-4">
            <h2 className="text-2xl">Security engineering guides</h2>
            <span className="font-mono text-xs text-paper/40">{blogPosts.length} guides</span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {blogPosts.map((post) => <Reveal key={post.slug}>
              <Link to={`/blog/${post.slug}` as "/blog"} className="group flex h-full flex-col border border-line-black p-6 transition-colors hover:border-amber md:p-7">
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] text-paper/40"><span className="text-amber">{post.category}</span><span>·</span><time dateTime={post.date}>{post.date}</time><span>·</span><span>{post.readTime}</span></div>
                <h3 className="mt-4 text-xl leading-tight text-paper transition-colors group-hover:text-amber">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-paper/60">{post.description}</p>
                <span className="mt-5 font-mono text-xs text-amber">Read the guide →</span>
              </Link>
            </Reveal>)}
          </div>
          <div className="mb-5 mt-16 border-b border-line-black pb-4"><h2 className="text-2xl">Research and existing articles</h2></div>
          <div className="grid gap-4 md:grid-cols-2">
            {existingPosts.map((post) => <Reveal key={post.slug}>
              <Link to={`/blog/${post.slug}` as "/blog"} className="group block border border-line-black p-6 transition-colors hover:border-amber">
                <div className="font-mono text-[11px] text-amber">{post.tag} · {post.date}</div>
                <h3 className="mt-3 text-xl leading-tight group-hover:text-amber">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-paper/60">{post.dek}</p>
                <span className="mt-5 inline-block font-mono text-xs text-amber">Read article →</span>
              </Link>
            </Reveal>)}
          </div>
        </section>
      </main>
      <footer className="border-t border-line-black bg-cream py-8 text-coal"><div className="wrap flex flex-wrap items-center justify-between gap-3"><a href="/" className="font-mono text-sm">Cerbere AG</a><span className="font-mono text-xs opacity-60">© 2026 Cerbere AG</span></div></footer>
    </div>
  );
}
