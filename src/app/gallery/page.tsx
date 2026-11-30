import type { Metadata } from "next";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FadeIn } from "@/components/animations/FadeIn";
import { generateMetadata } from "@/lib/metadata";
import { generateBreadcrumbSchema, generateWebPageSchema } from "@/lib/schema";
import { pageMetadataMap } from "@/data/seo/pageMetadata";
import { GalleryHero } from "@/components/gallery/GalleryHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { RelatedPages } from "@/components/common/RelatedPages";

const galleryMeta = pageMetadataMap["/gallery"];

export const metadata: Metadata = generateMetadata({
  title: galleryMeta.title,
  description: galleryMeta.description,
  path: "/gallery",
  image: "/images/beach/myra-beach-arch-selfie-point.jpg",
  keywords: galleryMeta.keywords,
});

export default function GalleryPage() {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/gallery" },
  ]);
  const webPageSchema = generateWebPageSchema({
    title: galleryMeta.title,
    description: galleryMeta.description,
    path: "/gallery",
    image: "/images/beach/myra-beach-arch-selfie-point.jpg",
    pageType: "ImageGallery",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {/* Cinematic Visual Lookbook Hero */}
      <GalleryHero />

      {/* Curated Gallery Lookbook */}
      <section className="py-14 sm:py-18 md:py-24 bg-gradient-to-b from-[#FFFFFF] via-[#F9FBFC] to-[#FFFFFF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <SectionHeading
              eyebrow="Curated Visual Archive"
              title="Explore MYRA Golden"
              subtitle="Browse authentic moments across our oceanfront cottages, illuminated pool, multi-cuisine dining, lush gardens and coastal shoreline."
            />
          </FadeIn>
          <div className="mt-8 sm:mt-12">
            <GalleryGrid />
          </div>
        </div>
      </section>

      {/* Related Pages Silo */}
      <RelatedPages currentPath="/gallery" />
    </>
  );
}
