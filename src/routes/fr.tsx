import { createFileRoute } from "@tanstack/react-router";

const title = "Sécurité des agents IA et de leur exécution | Cerbere AG";
const description = "Cerbere AG est une plateforme de sécurité à l’exécution et d’observabilité dont le cœur open source est sous Apache 2.0. Le cœur — SDK Python, serveur/passerelle MCP, collecteur et tableau de bord — est sous Apache 2.0 et gratuit. Les fonctions Enterprise Edition, dont le SSO d’entreprise et les rapports de conformité, nécessitent un abonnement Team ou Enterprise.";

export const Route = createFileRoute("/fr")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:locale", content: "fr_FR" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/fr" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.cerbereag.site/fr" },
      { rel: "alternate", hrefLang: "en", href: "https://www.cerbereag.site/" },
      { rel: "alternate", hrefLang: "fr", href: "https://www.cerbereag.site/fr" },
      { rel: "alternate", hrefLang: "es", href: "https://www.cerbereag.site/es" },
      { rel: "alternate", hrefLang: "zh-Hans", href: "https://www.cerbereag.site/zh" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.cerbereag.site/" },
    ],
  }),
  component: FrenchPage,
});

function FrenchPage() {
  return <main lang="fr" className="min-h-screen bg-ink text-paper">
    <header className="border-b border-line-black"><div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
      <a href="/" className="font-mono font-bold tracking-wide">CERBERE <span className="text-amber">AG</span></a>
      <nav className="flex gap-4 font-mono text-sm text-paper/70"><a href="/">EN</a><a href="/fr" aria-current="page">FR</a><a href="/es">ES</a><a href="/zh">中文</a></nav>
    </div></header>
    <article className="wrap max-w-4xl py-16 md:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-amber">Sécurité des agents IA · Sécurité à l’exécution</p>
      <h1 className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">Sécurisez les actions de vos agents IA, pendant leur exécution.</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-paper/70">Cerbere AG est une plateforme de sécurité à l’exécution et d’observabilité dont le cœur open source est sous Apache 2.0. Elle évalue les appels aux outils qui passent par des points d’intégration configurés, applique vos politiques et enregistre les décisions pour audit. Le cœur — SDK Python, serveur/passerelle MCP, collecteur et tableau de bord — est sous Apache 2.0 et gratuit. Les fonctions Enterprise Edition, dont le SSO d’entreprise et les rapports de conformité, nécessitent un abonnement Team ou Enterprise.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a className="bg-brand px-5 py-3 font-mono text-sm text-ink" href="/docs">Lire la documentation</a><a className="border border-line-black px-5 py-3 font-mono text-sm" href="https://github.com/cerbere-ag/cerbere-AG-v2">Code source sur GitHub</a></div>
      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div><h2 className="text-2xl">Ce que Cerbere AG apporte</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-paper/70"><li>Évaluation des appels LLM et outils instrumentés avant l’exécution.</li><li>Décisions de politique : autoriser, bloquer ou demander une approbation humaine, selon l’intégration.</li><li>Suivi du contexte des données sensibles sur les chemins instrumentés.</li><li>Traces, événements et éléments d’audit pour comprendre le comportement des agents.</li><li>Cœur complet sous Apache 2.0 : SDK, serveur MCP, collecteur et tableau de bord. SSO d’entreprise et rapports de conformité disponibles avec un abonnement Team ou Enterprise.</li></ul></div>
        <div><h2 className="text-2xl">Comment l’intégrer</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-paper/70"><li><strong className="text-paper">SDK Python :</strong> enveloppez explicitement les fonctions LLM et outils de votre agent.</li><li><strong className="text-paper">Serveur MCP :</strong> routez les appels MCP concernés via le serveur MCP.</li><li><strong className="text-paper">Hooks natifs :</strong> certaines intégrations hôtes sont expérimentales et limitées aux événements pris en charge.</li><li><strong className="text-paper">Auto-hébergement :</strong> gardez le collecteur, les données et le tableau de bord dans votre infrastructure.</li></ol></div>
      </section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">Limites de sécurité à connaître</h2><p className="mt-4 leading-7 text-paper/70">Cerbere ne contrôle que le trafic qui passe par une intégration configurée. MCP ne bloque pas automatiquement les accès directs au shell, au système de fichiers, au navigateur ou au réseau. Cerbere AG n’est pas un sandbox de système d’exploitation et ne remplace pas l’isolation, les permissions minimales ou les contrôles réseau.</p></section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">Démarrage rapide</h2><pre className="mt-4 overflow-x-auto border border-line-black bg-black/40 p-5 text-sm text-amber">python -m pip install cerbere-ag</pre><p className="mt-4 text-paper/70">Le paquet installe le SDK Python. Le collecteur et le tableau de bord s’installent séparément. Consultez le guide pour choisir entre SDK, passerelle MCP et auto-hébergement.</p><a href="/docs" className="mt-5 inline-block font-mono text-sm text-amber underline">Documentation développeur →</a></section>
      <footer className="mt-20 border-t border-line-black pt-6 text-sm text-paper/50">Cerbere AG · Sécurité des agents IA · Runtime security · <a href="/docs" className="underline">Documentation</a> · <a href="https://pypi.org/project/cerbere-ag/" className="underline">PyPI</a></footer>
    </article>
  </main>;
}
