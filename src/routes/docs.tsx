import { createFileRoute, Link } from "@tanstack/react-router";
import { DocsGuide } from "@/components/DocsGuide";
import logo from "@/assets/cerbere-logo.jpeg";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation | Cerbere AG" },
      {
        name: "description",
        content:
          "Practical setup, integration, policy, dashboard, troubleshooting, and production guidance for Cerbere AG.",
      },
      { property: "og:title", content: "Documentation | Cerbere AG" },
      {
        property: "og:description",
        content:
          "Connect your agent, validate security decisions, and operate Cerbere AG safely.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Docs,
});

function Docs() {
  return (
    <div className="bg-ink text-paper">
      <header className="sticky top-0 z-50 border-b border-line-black bg-ink/85 backdrop-blur-md">
        <div className="wrap flex h-[68px] items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-mono text-[17px] font-bold">
            <img
              src={logo}
              alt="Cerbere AG logo"
              className="size-8 shrink-0 border border-amber/40 object-cover"
            />
            <span>
              CERBERE<span className="text-amber">&nbsp;AG</span>
            </span>
          </a>
          <Link
            to="/"
            className="font-mono text-sm text-paper/70 transition-colors hover:text-amber"
          >
            ← Back to site
          </Link>
        </div>
      </header>
      <DocsGuide />
    </div>
  );
}
