import { createFileRoute } from "@tanstack/react-router";

const title = "AI 智能体安全与运行时执行安全 | Cerbere AG";
const description = "Cerbere AG 是面向 AI 智能体的开源运行时安全与可观测性层。它评估经过已配置集成点的操作、执行策略并记录审计证据。";

export const Route = createFileRoute("/zh")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:locale", content: "zh_CN" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.cerbereag.site/zh" },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
    ],
    links: [
      { rel: "canonical", href: "https://www.cerbereag.site/zh" },
      { rel: "alternate", hrefLang: "en", href: "https://www.cerbereag.site/" },
      { rel: "alternate", hrefLang: "fr", href: "https://www.cerbereag.site/fr" },
      { rel: "alternate", hrefLang: "es", href: "https://www.cerbereag.site/es" },
      { rel: "alternate", hrefLang: "zh-Hans", href: "https://www.cerbereag.site/zh" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.cerbereag.site/" },
    ],
  }),
  component: ChinesePage,
});

function ChinesePage() {
  return <main lang="zh-CN" className="min-h-screen bg-ink text-paper">
    <header className="border-b border-line-black"><div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">
      <a href="/" className="font-mono font-bold tracking-wide">CERBERE <span className="text-amber">AG</span></a>
      <nav className="flex gap-4 font-mono text-sm text-paper/70"><a href="/">EN</a><a href="/fr">FR</a><a href="/es">ES</a><a href="/zh" aria-current="page">中文</a></nav>
    </div></header>
    <article className="wrap max-w-4xl py-16 md:py-24">
      <p className="font-mono text-xs uppercase tracking-widest text-amber">AI 智能体安全 · 运行时安全</p>
      <h1 className="mt-5 max-w-3xl text-4xl leading-tight md:text-6xl">在 AI 智能体执行操作时保护它们。</h1>
      <p className="mt-7 max-w-3xl text-lg leading-8 text-paper/70">Cerbere AG 是面向 AI 智能体的开源运行时安全与可观测性层。它评估通过已配置集成点的工具调用，执行安全策略，并记录决策以供审计。</p>
      <div className="mt-8 flex flex-wrap gap-3"><a className="bg-brand px-5 py-3 font-mono text-sm text-ink" href="/docs">阅读文档</a><a className="border border-line-black px-5 py-3 font-mono text-sm" href="https://github.com/chrismsmr-celcom/cerbere-AG">GitHub 源代码</a></div>
      <section className="mt-16 grid gap-8 md:grid-cols-2">
        <div><h2 className="text-2xl">Cerbere AG 的功能</h2><ul className="mt-4 list-disc space-y-3 pl-5 text-paper/70"><li>在执行前评估经过监控的 LLM 调用和工具调用。</li><li>根据集成方式执行策略：允许、阻止或请求人工审批。</li><li>在已接入的执行路径中追踪敏感数据上下文。</li><li>记录调用轨迹、事件和审计证据，帮助调查智能体行为。</li><li>提供开源 Python SDK，并支持通过 Docker Compose 自行部署。</li></ul></div>
        <div><h2 className="text-2xl">集成方式</h2><ol className="mt-4 list-decimal space-y-3 pl-5 text-paper/70"><li><strong className="text-paper">Python SDK：</strong>显式包装智能体中的 LLM 和工具函数。</li><li><strong className="text-paper">MCP 服务器：</strong>将需要检查的 MCP 工具调用路由到 MCP 服务器。</li><li><strong className="text-paper">原生 Hooks：</strong>部分宿主集成仍处于实验阶段，只覆盖受支持的事件。</li><li><strong className="text-paper">自托管：</strong>将采集服务、数据和控制面板部署在自己的基础设施中。</li></ol></div>
      </section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">安全边界</h2><p className="mt-4 leading-7 text-paper/70">Cerbere 只管理经过已配置集成点的流量。仅使用 MCP 并不会自动拦截直接的 Shell、文件系统、浏览器或网络访问。Cerbere AG 不是操作系统沙箱，也不能替代最小权限、主机隔离或网络安全控制。</p></section>
      <section className="mt-14 border-t border-line-black pt-8"><h2 className="text-2xl">快速开始</h2><pre className="mt-4 overflow-x-auto border border-line-black bg-black/40 p-5 text-sm text-amber">python -m pip install cerbere-ag</pre><p className="mt-4 text-paper/70">该软件包安装 Python SDK。核心组件（Python SDK、MCP 服务器/网关、Collector 和 Dashboard）均采用 Apache 2.0 许可并免费提供。企业 SSO 和合规报告等 Enterprise Edition 功能需要 Team 或 Enterprise 订阅。请阅读开发者指南，选择 SDK、MCP 集成或自托管方式。</p><a href="/docs" className="mt-5 inline-block font-mono text-sm text-amber underline">开发者文档 →</a></section>
      <footer className="mt-20 border-t border-line-black pt-6 text-sm text-paper/50">Cerbere AG · AI 智能体安全 · Runtime security · <a href="/docs" className="underline">文档</a> · <a href="https://pypi.org/project/cerbere-ag/" className="underline">PyPI</a></footer>
    </article>
  </main>;
}
