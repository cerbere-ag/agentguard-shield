import { createFileRoute } from "@tanstack/react-router";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { Topbar } from "@/components/sections/Topbar";
import { Hero } from "@/components/sections/Hero";
import { DecisionChain } from "@/components/sections/DecisionChain";
import { SeeItWork } from "@/components/sections/SeeItWork";
import { Overhead } from "@/components/sections/Overhead";
import { Benchmark } from "@/components/sections/Benchmark";
import { Research } from "@/components/sections/Research";
import { AgentPrompt } from "@/../public/src/components/sections/AgentPrompt";import { Mission } from "@/components/sections/Mission";
import { Observability } from "@/components/sections/Observability";
import { Deployment } from "@/components/sections/Deployment";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Integrations } from "@/components/Integrations";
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
      { title: "Cerbere AG | Security and observability layer for AI agents" },
      {
        name: "description",
        content:
          "Secure AI agents at runtime with policy enforcement, secret masking, taint tracking and audit trails across MCP tools and agent workflows.",
      },
      { property: "og:title", content: "Cerbere AG | Security and observability layer for AI agents" },
      {
        property: "og:description",
        content:
          "Evaluate actions routed through configured integrations, enforce security policies and keep an audit trail for AI agent activity.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Cerbere AG runtime security for AI agents, showing the detection and policy enforcement workflow." },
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
      <AgentPrompt />
      <Mission />
      <DecisionChain />
      <Observability />
      <Integrations />
      <SeeItWork />
      <Overhead />
      <Benchmark />
      <Research />
      <Deployment />
      <Pricing />
      <Faq />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}
