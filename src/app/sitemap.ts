import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { blogPosts } from "@/data/blogPosts";
import { getCanonicalUrl } from "@/lib/seo/canonical";

// Deterministic content modification dates (update when page copy or offerings change)
const PAGE_LAST_MODIFIED: Record<string, string> = {
  "/": "2026-11-30",
  "/about": "2026-11-24",
  "/rooms": "2026-11-30",
  "/facilities": "2026-11-30",
  "/gallery": "2026-11-24",
  "/blog": "2026-11-24",
  "/contact": "2026-11-24",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: getCanonicalUrl("/"),
      changeFrequency: "weekly",
      priority: 1.0,
      lastModified: new Date(PAGE_LAST_MODIFIED["/"]),
      images: [
        `${SITE_URL}/images/hero/myra-hero-1-desktop-v2.jpg`,
        `${SITE_URL}/images/hero/myra-hero-2-desktop.jpg`,
        `${SITE_URL}/images/hero/myra-hero-3-desktop.jpg`,
      ],
    },
    {
      url: getCanonicalUrl("/about"),
      changeFrequency: "monthly",
      priority: 0.8,
      lastModified: new Date(PAGE_LAST_MODIFIED["/about"]),
      images: [
        `${SITE_URL}/images/gmaps/myra-beach-cottages.jpg`,
        `${SITE_URL}/images/gmaps/myra-resort-signboard.jpg`,
      ],
    },
    {
      url: getCanonicalUrl("/rooms"),
      changeFrequency: "weekly",
      priority: 0.9,
      lastModified: new Date(PAGE_LAST_MODIFIED["/rooms"]),
      images: [
        `${SITE_URL}/images/rooms/myra-cottage-interior-hd.jpg`,
        `${SITE_URL}/images/rooms/myra-honeymoon-suite-hd.jpg`,
        `${SITE_URL}/images/rooms/myra-poolside-room-hd.jpg`,
        `${SITE_URL}/images/rooms/myra-deluxe-room-ac.jpg`,
      ],
    },
    {
      url: getCanonicalUrl("/facilities"),
      changeFrequency: "monthly",
      priority: 0.85,
      lastModified: new Date(PAGE_LAST_MODIFIED["/facilities"]),
      images: [
        `${SITE_URL}/images/facilities/pool-bg.jpg`,
        `${SITE_URL}/images/facilities/pool.jpg`,
        `${SITE_URL}/images/facilities/beach.jpg`,
      ],
    },
    {
      url: getCanonicalUrl("/gallery"),
      changeFrequency: "monthly",
      priority: 0.75,
      lastModified: new Date(PAGE_LAST_MODIFIED["/gallery"]),
      images: [
        `${SITE_URL}/images/beach/myra-beach-arch-selfie-point.jpg`,
        `${SITE_URL}/images/amenities/resort-pool-illuminated.jpg`,
      ],
    },
    {
      url: getCanonicalUrl("/blog"),
      changeFrequency: "weekly",
      priority: 0.8,
      lastModified: new Date(PAGE_LAST_MODIFIED["/blog"]),
      images: [`${SITE_URL}/images/blog/coastal-beauty-chirala.jpg`],
    },
    {
      url: getCanonicalUrl("/contact"),
      changeFrequency: "monthly",
      priority: 0.9,
      lastModified: new Date(PAGE_LAST_MODIFIED["/contact"]),
      images: [`${SITE_URL}/images/hero/contact-reception-desktop.jpg`],
    },
  ];

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: getCanonicalUrl(`/blog/${post.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    images: [`${SITE_URL}${post.coverImage}`],
  }));

  return [...staticPages, ...blogPages];
}
