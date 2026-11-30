import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  const publicDisallow = ["/api/", "/admin/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: publicDisallow,
      },
      // Generative & Answer Engine crawlers permitted on public hospitality pages
      {
        userAgent: "OAI-SearchBot",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "ChatGPT-User",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "PerplexityBot",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "GPTBot",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "ClaudeBot",
        allow: "/",
        disallow: publicDisallow,
      },
      {
        userAgent: "Google-Extended",
        allow: "/",
        disallow: publicDisallow,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
