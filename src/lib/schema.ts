export const SITE_URL = "https://www.cerbereag.site";
export const APP_URL = "https://app.cerbereag.site";

export const PLANS = [
  { name: "Open Source", price: "0", summary: "Self-hosted, unlimited actions, bring your own LLM, community support on Discord." },
  { name: "Pro", price: "199", summary: "100,000 protected actions per month, 5,000 LLM analyses included, dashboard, signed audit trail, Slack support." },
  { name: "Team", price: "599", summary: "500,000 protected actions per month, 25,000 LLM analyses included, dashboard with 5 seats, signed audit export, priority Slack." },
] as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Cerbere AG",
      url: SITE_URL,
      logo: `${SITE_URL}/favicon.png`,
      description: "Open-source runtime security and observability for AI agents. Cerbere evaluates actions routed through configured integrations, enforces policy decisions and records audit evidence.",
      founder: { "@id": `${SITE_URL}/#founder` },
      knowsAbout: [
        "AI agent runtime security",
        "AI agent governance and policy enforcement",
        "MCP security",
        "Secret masking and sensitive data protection",
        "Taint tracking and data lineage",
        "Security audit trails and evidence",
        "Multi-agent identity and privilege boundaries",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cerbere AG plans",
        itemListElement: PLANS.map((p) => ({
          "@type": "Offer",
          name: p.name,
          price: p.price,
          priceCurrency: "USD",
          description: p.summary,
          url: `${SITE_URL}/#pricing`,
          itemOffered: { "@type": "SoftwareApplication", name: `Cerbere AG ${p.name}` },
        })),
      },
      email: "christopher-ag@cerbereag.site",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "christopher-ag@cerbereag.site",
        telephone: "+243854442103",
      },
      sameAs: [
        "https://github.com/chrismsmr-celcom/cerbere-AG",
        "https://pypi.org/project/cerbere-ag/",
        "https://x.com/CerbereAg",
      ],
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Christopher Dikesa",
      url: "https://github.com/chrismsmr-celcom",
      sameAs: ["https://github.com/chrismsmr-celcom"],
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Cerbere AG",
      inLanguage: ["en", "fr", "es", "zh-Hans"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "Cerbere AG",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Web, Linux, macOS, Windows",
      description: "Open-source runtime security and observability layer for AI agents. The Python SDK evaluates instrumented LLM and tool calls; the MCP Gateway evaluates calls routed through it. Decisions can allow, block or require approval according to configured policy, with traces and audit evidence.",
      url: SITE_URL,
      downloadUrl: "https://pypi.org/project/cerbere-ag/",
      softwareVersion: "See PyPI releases",
      license: "https://www.apache.org/licenses/LICENSE-2.0",
      publisher: { "@id": `${SITE_URL}/#organization` },
      offers: PLANS.map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.price,
        priceCurrency: "USD",
        description: p.summary,
        url: `${SITE_URL}/#pricing`,
      })),
    },
    ...[
      { path: "/", language: "en", name: "AI agent runtime security" },
      { path: "/fr", language: "fr", name: "Sécurité des agents IA" },
      { path: "/es", language: "es", name: "Seguridad de agentes de IA" },
      { path: "/zh", language: "zh-Hans", name: "AI 智能体安全" },
    ].map((page) => ({
      "@type": "WebPage",
      "@id": `${SITE_URL}${page.path}#webpage`,
      url: `${SITE_URL}${page.path}`,
      name: page.name,
      inLanguage: page.language,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#software` },
    })),
  ],
};

export const jsonLdString = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
