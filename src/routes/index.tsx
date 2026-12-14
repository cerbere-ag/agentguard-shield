import { createFileRoute } from "@tanstack/react-router";
import "@/landing.css";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Logos } from "@/components/landing/Logos";
import { Product } from "@/components/landing/Product";
import { Flow } from "@/components/landing/Flow";
import { Benchmark } from "@/components/landing/Benchmark";
import { Pricing } from "@/components/landing/Pricing";
import { Blog } from "@/components/landing/Blog";
import { Faq } from "@/components/landing/Faq";
import { Cta, Footer } from "@/components/landing/Closing";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: "https://www.cerbereag.site/" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "alternate", hrefLang: "en", href: "https://www.cerbereag.site/" },
      { rel: "alternate", hrefLang: "fr", href: "https://www.cerbereag.site/fr" },
      { rel: "alternate", hrefLang: "es", href: "https://www.cerbereag.site/es" },
      { rel: "alternate", hrefLang: "zh-Hans", href: "https://www.cerbereag.site/zh" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.cerbereag.site/" },
    ],
    meta: [
      { title: "Cerbere AG | Runtime security and observability for AI agents" },
      { name: "description", content: "Runtime security and observability for AI agents: inspect configured tool calls, enforce policies and retain audit evidence. Open-core: Apache 2.0 SDK and MCP server, with commercial licensing for production platform components." },
      { property: "og:title", content: "Cerbere AG | Runtime security and observability for AI agents" },
      { property: "og:description", content: "Inspect observed agent actions, enforce runtime policies and retain audit evidence in infrastructure you control." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#fcfcfb" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="lp">
      <Nav />
      <main>
        <div className="lp-rail">
          <Hero />
        </div>
        <Logos />
        <div className="lp-rail">
          <Product />
          <Flow />
          <Benchmark />
          <Pricing />
          <Blog />
          <Faq />
          <Cta />
        </div>
      </main>
      <div className="lp-rail">
        <Footer />
      </div>
    </div>
  );
}
