import { createFileRoute } from "@tanstack/react-router";

const title = "Seguridad de agentes de IA y de su ejecución | Cerbere AG";
const description = "Cerbere AG es una plataforma de seguridad en tiempo de ejecución y observabilidad cuyo núcleo open source usa Apache 2.0. El núcleo — SDK de Python, servidor/pasarela MCP, colector y panel — usa Apache 2.0 y es gratuito. Las funciones Enterprise Edition, como SSO corporativo e informes de cumplimiento, requieren una suscripción Team o Enterprise.";

export const Route = createFileRoute("/es")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:locale", content: "es_ES" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/es" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.cerbereag.site/es" },
      { rel: "alternate", hrefLang: "en", href: "https://www.cerbereag.site/" },
      { rel: "alternate", hrefLang: "fr", href: "https://www.cerbereag.site/fr" },
      { rel: "alternate", hrefLang: "es", href: "https://www.cerbereag.site/es" },
      { rel: "alternate", hrefLang: "zh-Hans", href: "https://www.cerbereag.site/zh" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.cerbereag.site/" },
    ],
  }),
  component: SpanishPage,
});

function SpanishPage() {
  return <main lang="es" className="min-h-screen bg-ink text-paper">
    <header className="border-b border-line-black"><div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
      <a href="/" className="font-mono font-bold tracking-wide">CERBERE <span className="text-amber">AG</span></a>
      <nav className="flex gap-4 font-mono text-sm text-paper/70"><a href="/">EN</a><a href="/fr">FR</a><a href="/es" aria-current="page">ES</a><a href="/zh">中文</a></nav>
    </div></header>
    <article className="wrap max-w-4xl py-16 md:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-amber">Seguridad de agentes de IA · Seguridad en tiempo de ejecución</p>
      <h1 className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">Protege las acciones de tus agentes de IA mientras se ejecutan.</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-paper/70">Cerbere AG es una plataforma open source de seguridad en tiempo de ejecución y observabilidad para agentes de IA. Evalúa las llamadas a herramientas que pasan por puntos de integración configurados, aplica tus políticas y registra decisiones para su auditoría. El núcleo — SDK de Python, servidor/pasarela MCP, colector y panel — usa Apache 2.0 y es gratuito. Las funciones Enterprise Edition, como SSO corporativo e informes de cumplimiento, requieren una suscripción Team o Enterprise.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a className="bg-brand px-5 py-3 font-mono text-sm text-ink" href="/docs">Leer la documentación</a><a className="border border-line-black px-5 py-3 font-mono text-sm" href="https://github.com/cerbere-ag/cerbere-AG-v2">Código fuente en GitHub</a></div>
      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div><h2 className="text-2xl">Qué ofrece Cerbere AG</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-paper/70"><li>Evaluación de llamadas LLM y herramientas instrumentadas antes de ejecutarse.</li><li>Decisiones de política: permitir, bloquear o solicitar aprobación humana, según la integración.</li><li>Seguimiento del contexto de datos sensibles en rutas instrumentadas.</li><li>Trazas, eventos y evidencias de auditoría para investigar el comportamiento de los agentes.</li><li>Núcleo completo bajo Apache 2.0: SDK, servidor MCP, colector y panel. SSO corporativo e informes de cumplimiento disponibles con una suscripción Team o Enterprise.</li></ul></div>
        <div><h2 className="text-2xl">Opciones de integración</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-paper/70"><li><strong className="text-paper">SDK de Python:</strong> instrumenta explícitamente las funciones LLM y herramientas de tu agente.</li><li><strong className="text-paper">Servidor MCP:</strong> endirige las llamadas MCP correspondientes a través del servidor MCP.</li><li><strong className="text-paper">Hooks nativos:</strong> algunas integraciones con hosts son experimentales y cubren eventos específicos.</li><li><strong className="text-paper">Autoalojamiento:</strong> mantén el colector, los datos y el panel dentro de tu infraestructura.</li></ol></div>
      </section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">Límites de seguridad</h2><p className="mt-4 leading-7 text-paper/70">Cerbere solo gobierna el tráfico que pasa por una integración configurada. MCP no intercepta automáticamente el acceso directo a shell, sistema de archivos, navegador o red. Cerbere AG no es un sandbox del sistema operativo ni sustituye el aislamiento, los permisos mínimos o los controles de red.</p></section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">Inicio rápido</h2><pre className="mt-4 overflow-x-auto border border-line-black bg-black/40 p-5 text-sm text-amber">python -m pip install cerbere-ag</pre><p className="mt-4 text-paper/70">El paquete instala el SDK de Python. El colector y el panel se despliegan por separado. Consulta la guía para elegir entre SDK, pasarela MCP y autoalojamiento.</p><a href="/docs" className="mt-5 inline-block font-mono text-sm text-amber underline">Documentación para desarrolladores →</a></section>
      <footer className="mt-20 border-t border-line-black pt-6 text-sm text-paper/50">Cerbere AG · Seguridad de agentes de IA · Runtime security · <a href="/docs" className="underline">Documentación</a> · <a href="https://pypi.org/project/cerbere-ag/" className="underline">PyPI</a></footer>
    </article>
  </main>;
}
