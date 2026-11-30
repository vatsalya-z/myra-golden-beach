import { SITE_NAME, SITE_URL, PHONE, GOOGLE_BUSINESS_PROFILE } from "./constants";
import { getCanonicalUrl } from "./seo/canonical";
import type { Room } from "@/types/room";
import type { StayPackage } from "@/data/packages";
import type { FacilityItem } from "@/data/facilities";
import type { BlogPost } from "@/types/blog";

export function generateHotelSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Resort", "Hotel", "LodgingBusiness"],
    "@id": `${SITE_URL}/#resort`,
    name: SITE_NAME,
    legalName: "MYRA Golden Beach Resort",
    alternateName: ["MYRA Resort Chirala", "MYRA Beach Resort"],
    description:
      "MYRA Golden Beach Resort is a beachfront coastal resort in Kotha Peta Rural near Chirala, Andhra Pradesh, featuring 10 stay categories including beachfront bamboo cottages, private courtyard villas, ocean-view suites, an illuminated swimming pool with stone waterfall, multi-cuisine coastal restaurant, lush palm gardens and direct Bay of Bengal beach access.",
    url: `${SITE_URL}/`,
    telephone: PHONE,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "RC3F+QW, Kotha Peta Rural",
      addressLocality: "Chirala",
      addressRegion: "Andhra Pradesh",
      postalCode: "523157",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 15.8044375,
      longitude: 80.4248125,
    },
    image: [
      `${SITE_URL}/images/rooms/myra-cottage-interior-hd.jpg`,
      `${SITE_URL}/images/beach/myra-beach-arch-selfie-point.jpg`,
      `${SITE_URL}/images/amenities/resort-pool-illuminated.jpg`,
      `${SITE_URL}/images/rooms/myra-deluxe-room-ac.jpg`,
    ],
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Illuminated Swimming Pool & Waterfall", value: true },
      { "@type": "LocationFeatureSpecification", name: "Kids Shallow Splash Pool", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free High-Speed Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Coastal Multi-Cuisine Restaurant", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Secure On-Site Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Private Direct Beach Access", value: true },
      { "@type": "LocationFeatureSpecification", name: "Lush Garden Lawns & Palm Promenade", value: true },
      { "@type": "LocationFeatureSpecification", name: "Individual Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "24/7 Reception & Concierge", value: true },
      { "@type": "LocationFeatureSpecification", name: "Continuous Power Backup", value: true },
      { "@type": "LocationFeatureSpecification", name: "Daily Housekeeping", value: true },
    ],
    checkinTime: "12:00",
    checkoutTime: "11:00",
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Credit Card, Debit Card, UPI, Net Banking",
    servesCuisine: ["Andhra", "Coastal Seafood", "South Indian", "North Indian", "Multi-cuisine"],
    hasMap: GOOGLE_BUSINESS_PROFILE,
    sameAs: [GOOGLE_BUSINESS_PROFILE],
    inLanguage: "en-IN",
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo/logo.png`,
    },
    image: `${SITE_URL}/images/rooms/myra-deluxe-room-ac.jpg`,
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      streetAddress: "RC3F+QW, Kotha Peta Rural",
      addressLocality: "Chirala",
      addressRegion: "Andhra Pradesh",
      postalCode: "523157",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: PHONE,
      contactType: "customer service and reservations",
      areaServed: "IN",
      availableLanguage: ["English", "Telugu", "Hindi"],
    },
    sameAs: [GOOGLE_BUSINESS_PROFILE],
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
  };
}

export function generateWebPageSchema({
  title,
  description,
  path,
  image,
  pageType = "WebPage",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  pageType?: "WebPage" | "ContactPage" | "CollectionPage" | "ImageGallery";
}) {
  const url = getCanonicalUrl(path);
  const imageUrl = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`
    : `${SITE_URL}/images/og-default.jpg`;

  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#resort`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: imageUrl,
    },
    inLanguage: "en-IN",
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; href: string }[]
) {
  const lastHref = items[items.length - 1]?.href || "/";
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${getCanonicalUrl(lastHref)}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: getCanonicalUrl(item.href),
    })),
  };
}

export function generateFAQSchema(
  faqs: { question: string; answer: string }[],
  path: string = "/"
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${getCanonicalUrl(path)}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateRoomsCatalogSchema(
  roomsList: Room[],
  packagesList: StayPackage[]
) {
  const roomsUrl = getCanonicalUrl("/rooms");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${roomsUrl}#accommodation-list`,
    name: `Accommodation & Packages at ${SITE_NAME}`,
    url: roomsUrl,
    numberOfItems: roomsList.length + packagesList.length,
    itemListElement: [
      ...roomsList.map((room, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "HotelRoom",
          "@id": `${roomsUrl}#${room.id}`,
          name: room.name,
          description: room.description,
          image: `${SITE_URL}${room.images[0]}`,
          url: `${roomsUrl}#${room.id}`,
          bed: room.bedType
            ? {
                "@type": "BedDetails",
                typeOfBed: room.bedType,
              }
            : undefined,
          occupancy: {
            "@type": "QuantitativeValue",
            maxValue:
              room.capacity.adults + (room.capacity.children || 0),
          },
          amenityFeature: room.amenities.map((a) => ({
            "@type": "LocationFeatureSpecification",
            name: a.label,
            value: true,
          })),
          containedInPlace: {
            "@id": `${SITE_URL}/#resort`,
          },
        },
      })),
      ...packagesList.map((pkg, idx) => ({
        "@type": "ListItem",
        position: roomsList.length + idx + 1,
        item: {
          "@type": "Service",
          "@id": `${roomsUrl}#package-${pkg.id}`,
          name: `${pkg.name} (${pkg.duration})`,
          description: `${pkg.tagline} Includes: ${pkg.inclusions.join(", ")}.`,
          provider: {
            "@id": `${SITE_URL}/#resort`,
          },
          serviceType: "Resort Stay Package",
        },
      })),
    ],
  };
}

export function generateFacilitiesSchema(facilitiesList: FacilityItem[]) {
  const facilitiesUrl = getCanonicalUrl("/facilities");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${facilitiesUrl}#facilities-list`,
    name: `Resort Facilities at ${SITE_NAME}`,
    url: facilitiesUrl,
    numberOfItems: facilitiesList.length,
    itemListElement: facilitiesList.map((facility, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "Service",
        "@id": `${facilitiesUrl}#${facility.id}`,
        name: facility.title,
        serviceType: facility.category,
        description: facility.description,
        hoursAvailable: facility.timing,
        image: `${SITE_URL}${facility.images[0]}`,
        provider: {
          "@id": `${SITE_URL}/#resort`,
        },
      },
    })),
  };
}

export function generateBlogCollectionSchema(posts: BlogPost[]) {
  const blogUrl = getCanonicalUrl("/blog");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${blogUrl}#articles`,
    name: `Coastal Stories & Travel Guides — ${SITE_NAME}`,
    url: blogUrl,
    numberOfItems: posts.length,
    itemListElement: posts.map((post, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: getCanonicalUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
  };
}

export function generateBlogPostSchema(post: {
  title: string;
  excerpt: string;
  slug: string;
  coverImage: string;
  publishedAt: string;
  updatedAt?: string;
  category?: string;
  tags?: string[];
}) {
  const postUrl = getCanonicalUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${postUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${post.coverImage}`,
    url: postUrl,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    ...(post.category ? { articleSection: post.category } : {}),
    ...(post.tags && post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${postUrl}#webpage`,
    },
    author: {
      "@id": `${SITE_URL}/#organization`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}
