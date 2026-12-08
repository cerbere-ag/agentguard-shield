import { createFileRoute } from "@tanstack/react-router";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { blogPosts } from "@/lib/blog-posts";

const post = blogPosts.find((item) => item.slug === "multi-agent-security-identity-privilege-boundaries")!;
const related = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 4);

export const Route = createFileRoute("/blog/multi-agent-security-identity-privilege-boundaries")({
  head: () => ({
    meta: [
      { title: `${post.title} | Cerbere AG` },
      { name: "description", content: post.description },
      { name: "keywords", content: post.keywords.join(", ") },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:type", content: "article" },
      { property: "og:site_name", content: "Cerbere AG" },
      { property: "og:title", content: post.title },
      { property: "og:description", content: post.description },
      { property: "og:url", content: `https://www.cerbereag.site/blog/${post.slug}` },
      { property: "og:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:image", content: "https://www.cerbereag.site/og/detecting-prompt-injection.png" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: post.title },
      { name: "twitter:description", content: post.description },
    ],
    links: [{ rel: "canonical", href: `https://www.cerbereag.site/blog/${post.slug}` }],
  }),
  component: () => <BlogArticle post={post} related={related} />,
});
