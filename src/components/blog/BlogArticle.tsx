import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import logo from "@/assets/cerbere-logo.jpeg";
import type { BlogPost } from "@/lib/blog-posts";

const GITHUB = "https://github.com/chrismsmr-celcom/cerbere-AG";

export function BlogArticle({ post, related }: { post: BlogPost; related: BlogPost[] }) {
  return <div className="bg-ink text-paper">
    <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
      <div className="wrap flex h-[68px] items-center justify-between">
        <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
          <img src={logo} width={32} height={32} alt="Cerbere AG logo" className="size-8 shrink-0 border border-amber/40 object-cover" />
          <span>CERBERE<span className="text-amber">&nbsp;AG</span></span>
        </a>
        <Link to="/blog" className="font-mono text-sm text-paper/70 transition-colors hover:text-amber">← All articles</Link>
      </div>
    </header>
    <main>
      <article className="wrap max-w-[780px] py-16 md:py-24">
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-paper/45">
            <span className="text-amber">{post.category}</span><span>·</span><time dateTime={post.date}>{post.date}</time><span>·</span><span>{post.readTime}</span>
          </div>
          <h1 className="mt-5 text-[clamp(32px,5vw,52px)] leading-[1.08] tracking-tight">{post.title}</h1>
          <p className="mt-6 max-w-[68ch] text-lg leading-relaxed text-paper/70">{post.intro}</p>
          <p className="mt-5 text-xs leading-relaxed text-paper/40">A technical guide from Cerbere AG. Product-specific statements describe configured and instrumented integration paths, not universal host-level coverage.</p>
        </Reveal>
        <div className="mt-12 space-y-12">
          {post.sections.map((section, index) => <section key={section.heading}>
            <h2 className="border-t border-line-black pt-7 text-2xl leading-tight md:text-[28px]">{index + 1}. {section.heading}</h2>
            <div className="mt-5 space-y-4 text-[15.5px] leading-8 text-paper/75">
              {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
            </div>
            {section.bullets && <ul className="mt-5 space-y-3 border border-line-black bg-black/15 p-5 text-[14.5px] leading-6 text-paper/75">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" /><span>{bullet}</span></li>)}</ul>}
            {section.note && <p className="mt-4 border-l-2 border-amber bg-black/20 p-5 text-sm text-paper/70">{section.note}</p>}
          </section>)}
        </div>
        <Reveal className="mt-14 border-l-2 border-amber bg-black/20 p-6 md:p-8">
          <div className="font-mono text-xs uppercase tracking-wider text-amber">Key takeaway</div>
          <p className="mt-3 text-[16px] leading-7 text-paper/85">{post.takeaway}</p>
        </Reveal>
        <section className="mt-14 border-t border-line-black pt-8">
          <h2 className="text-lg">Standards and further reading</h2>
          <ul className="mt-4 space-y-2 text-sm text-paper/60">
            <li><a className="underline decoration-paper/25 underline-offset-4 hover:text-amber" href="https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">OWASP AI Agent Security Cheat Sheet</a></li>
            <li><a className="underline decoration-paper/25 underline-offset-4 hover:text-amber" href="https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications/" target="_blank" rel="noopener noreferrer">OWASP Top 10 for Agentic Applications</a></li>
            <li><a className="underline decoration-paper/25 underline-offset-4 hover:text-amber" href="https://www.microsoft.com/en-us/security/blog/2026/06/04/updating-taxonomy-failure-modes-agentic-ai-systems-year-red-teaming-taught-us/" target="_blank" rel="noopener noreferrer">Microsoft Security: lessons from agentic AI red teaming</a></li>
            <li><a className="underline decoration-paper/25 underline-offset-4 hover:text-amber" href="https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.2400-102e2026.ipd.pdf" target="_blank" rel="noopener noreferrer">NIST: Adversarial Machine Learning and Agentic Systems (2026 draft)</a></li>
          </ul>
        </section>
        <section className="mt-16 border-t border-line-black pt-8">
          <h2 className="text-xl">Explore related engineering guides</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {related.map((item) => <Link key={item.slug} to={`/blog/${item.slug}` as "/blog"} className="border border-line-black p-4 transition-colors hover:border-amber">
              <span className="font-mono text-[10px] uppercase tracking-wider text-amber">{item.category}</span>
              <span className="mt-2 block text-sm leading-6 text-paper/80">{item.title}</span>
            </Link>)}
          </div>
        </section>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-line-black pt-8">
          <p className="max-w-lg text-sm leading-6 text-paper/55">Cerbere AG is open source and self-hostable. Review the implementation and integration boundaries before deploying it in production.</p>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="inline-flex items-center border border-line-black px-4 py-2.5 font-mono text-sm transition-colors hover:border-amber hover:text-amber">View source code →</a>
        </div>
      </article>
    </main>
    <footer className="border-t border-line-black bg-cream py-8 text-coal"><div className="wrap flex flex-wrap items-center justify-between gap-3"><Link to="/blog" className="font-mono text-sm hover:underline">Cerbere AG Blog</Link><span className="font-mono text-xs opacity-60">© 2026 Cerbere AG</span></div></footer>
  </div>;
}