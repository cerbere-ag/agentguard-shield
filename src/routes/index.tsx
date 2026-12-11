import { createFileRoute } from "@tanstack/react-router";
import "@/enterprise.css";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { Topbar } from "@/components/sections/Topbar";
import { Hero } from "@/components/sections/Hero";
import { ProductExperience } from "@/components/sections/ProductExperience";
import { AgentPrompt } from "@/../public/src/components/sections/AgentPrompt";
import { Overhead } from "@/components/sections/Overhead";
import { Benchmark } from "@/components/sections/Benchmark";
import { Research } from "@/components/sections/Research";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Faq } from "@/components/Faq";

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
      { name: "description", content: "Connect AI agents through runtime security controls, observability, audit evidence and human approval workflows. Self-hosted and open source." },
      { property: "og:title", content: "Cerbere AG | Runtime security and observability for AI agents" },
      { property: "og:description", content: "Inspect configured agent actions, enforce policy and retain audit evidence inside infrastructure you control." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { name: "theme-color", content: "#0d1117" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-ink text-paper">
      <ScrollProgress />
      <Topbar />
      <Hero />
      <ProductExperience />
      <AgentPrompt />
      <Overhead />
      <Benchmark />
      <Research />
      <Pricing />
      <Faq />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}
