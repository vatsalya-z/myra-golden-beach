import { SITE_NAME, SITE_URL } from "@/lib/constants";

export interface PageMetadataEntry {
  path: string;
  title: string;
  description: string;
  keywords: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  canonical: string;
  ogImage: string;
  schemaTypes: string[];
}

export const pageMetadataMap: Record<string, PageMetadataEntry> = {
  "/": {
    path: "/",
    title: `${SITE_NAME} | Beach Resort in Chirala, Andhra Pradesh`,
    description:
      "Discover MYRA Golden Beach Resort near Chirala, Andhra Pradesh. Book beachfront bamboo cottages, poolside AC rooms, suites, swimming pool and coastal Andhra dining.",
    keywords: [
      "MYRA Golden Beach Resort",
      "beach resort in Chirala",
      "resort in Andhra Pradesh",
      "coastal resort near Chirala",
      "hotel near Vodarevu beach",
      "beach resort Andhra Pradesh",
      "Kotha Peta Rural resort",
    ],
    primaryKeyword: "MYRA Golden Beach Resort",
    secondaryKeywords: [
      "Beach Resort in Chirala",
      "Resort in Chirala Andhra Pradesh",
      "Beach Stay Near Chirala",
      "Resort Near Vodarevu Beach",
    ],
    canonical: SITE_URL,
    ogImage: `${SITE_URL}/images/og-default.jpg`,
    schemaTypes: ["Resort", "Hotel", "LodgingBusiness", "Organization", "WebSite", "WebPage", "FAQPage"],
  },
  "/about": {
    path: "/about",
    title: "About Us | Coastal Hospitality Near Chirala",
    description:
      "Discover MYRA Golden Beach Resort, its warm Andhra hospitality, beachfront bamboo cottages, swimming pool, and coastal stay experience near Chirala, Andhra Pradesh.",
    keywords: [
      "about MYRA Golden Beach Resort",
      "coastal resort Andhra Pradesh",
      "beach resort near Chirala",
      "resort hospitality Chirala",
      "bamboo beach cottages Chirala",
    ],
    primaryKeyword: "About MYRA Golden Beach Resort",
    secondaryKeywords: [
      "Coastal Resort Hospitality Andhra Pradesh",
      "Beach Resort Story Chirala",
      "Resort Near Chirala Beach",
    ],
    canonical: `${SITE_URL}/about`,
    ogImage: `${SITE_URL}/images/gmaps/myra-beach-cottages.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "Organization"],
  },
  "/rooms": {
    path: "/rooms",
    title: "Rooms, Cottages & Holiday Packages in Chirala",
    description:
      "Explore 10 coastal stays — beachfront bamboo cottages, private courtyard villas, ocean-view honeymoon suites & poolside AC rooms — plus 6 holiday packages in Chirala.",
    keywords: [
      "rooms at MYRA Golden Beach Resort",
      "beachfront bamboo cottage chirala",
      "ocean view honeymoon suite chirala",
      "poolside luxury room chirala",
      "family suite beach resort andhra pradesh",
      "chirala beach holiday packages",
    ],
    primaryKeyword: "Rooms at MYRA Golden Beach Resort",
    secondaryKeywords: [
      "Beachfront Cottages Chirala",
      "Family Suite Beach Resort Andhra Pradesh",
      "Chirala Resort Holiday Packages",
    ],
    canonical: `${SITE_URL}/rooms`,
    ogImage: `${SITE_URL}/images/rooms/myra-cottage-interior-hd.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "ItemList", "HotelRoom", "OfferCatalog", "FAQPage"],
  },
  "/facilities": {
    path: "/facilities",
    title: "Resort Facilities, Swimming Pool & Coastal Dining",
    description:
      "Explore illuminated swimming pool with waterfall, direct Chirala beach access, candlelight coastal dining, manicured gardens, high-speed Wi-Fi and 24/7 hospitality.",
    keywords: [
      "MYRA Golden Beach Resort facilities",
      "swimming pool resort chirala",
      "beachfront dining chirala",
      "day outing resort chirala",
      "family resort amenities andhra pradesh",
    ],
    primaryKeyword: "MYRA Golden Beach Resort Facilities",
    secondaryKeywords: [
      "Resort With Swimming Pool in Chirala",
      "Multi-Cuisine Coastal Dining Chirala",
      "Beachfront Event Lawn Chirala",
    ],
    canonical: `${SITE_URL}/facilities`,
    ogImage: `${SITE_URL}/images/facilities/pool-bg.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "ItemList", "Service", "FAQPage"],
  },
  "/gallery": {
    path: "/gallery",
    title: "Photo Gallery | Cottages, Pool & Rooms in Chirala",
    description:
      "Explore authentic high-resolution photographs of MYRA Golden Beach Resort, including beachfront cottages, swimming pool, dining spaces, lawn and room interiors near Chirala.",
    keywords: [
      "MYRA Golden Beach Resort gallery",
      "chirala beach resort photos",
      "swimming pool photos myra resort",
      "beach cottage photos andhra pradesh",
      "resort room images chirala",
    ],
    primaryKeyword: "MYRA Golden Beach Resort Gallery",
    secondaryKeywords: [
      "MYRA Golden Beach Resort Photos",
      "Chirala Beach Resort Images",
      "Resort Swimming Pool Photos Chirala",
    ],
    canonical: `${SITE_URL}/gallery`,
    ogImage: `${SITE_URL}/images/beach/myra-beach-arch-selfie-point.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "ImageGallery"],
  },
  "/blog": {
    path: "/blog",
    title: "Travel Blog & Chirala Coast Guides",
    description:
      "Explore travel guides, beach holiday ideas, Vodarevu beach tips, and coastal Andhra getaway plans around Chirala and Bapatla.",
    keywords: [
      "Chirala beach travel guide",
      "andhra pradesh beach holidays blog",
      "places to visit near chirala",
      "vodarevu beach travel tips",
      "coastal vacation andhra pradesh",
    ],
    primaryKeyword: "Chirala Beach Travel Guide",
    secondaryKeywords: [
      "Andhra Pradesh Beach Holidays Blog",
      "Places to Visit Near Chirala",
      "Vodarevu Beach Travel Tips",
    ],
    canonical: `${SITE_URL}/blog`,
    ogImage: `${SITE_URL}/images/blog/coastal-beauty-chirala.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "CollectionPage", "ItemList"],
  },
  "/contact": {
    path: "/contact",
    title: "Contact Us | Chirala Location & Direct Booking",
    description:
      "Contact MYRA Golden Beach Resort for room availability, stay enquiries, directions and facility details near Chirala, Andhra Pradesh. Call or message via WhatsApp.",
    keywords: [
      "contact MYRA Golden Beach Resort",
      "MYRA resort phone number",
      "MYRA golden beach resort address",
      "book myra golden beach resort whatsapp",
      "how to reach myra resort chirala",
    ],
    primaryKeyword: "Contact MYRA Golden Beach Resort",
    secondaryKeywords: [
      "MYRA Golden Beach Resort Phone Number",
      "MYRA Resort Chirala Address",
      "Book MYRA Golden Beach Resort WhatsApp",
    ],
    canonical: `${SITE_URL}/contact`,
    ogImage: `${SITE_URL}/images/hero/contact-reception-desktop.jpg`,
    schemaTypes: ["WebPage", "BreadcrumbList", "ContactPage"],
  },
};
