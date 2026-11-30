"use client";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

function pushDataLayer(eventName: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });

  if (typeof window.gtag === "function" && GA_MEASUREMENT_ID) {
    window.gtag("event", eventName, params);
  }
}

/** Tracks virtual SPA page_view once per route change without duplicating GA4 initial hits. */
export function trackPageView(pagePath: string, pageTitle: string) {
  pushDataLayer("page_view", {
    page_path: pagePath,
    page_title: pageTitle,
    page_location:
      typeof window !== "undefined" ? window.location.href : undefined,
  });
}

/** Tracks non-PII booking enquiry submissions routed to WhatsApp. */
export function trackLeadGenerated(source: string, roomCategory?: string) {
  pushDataLayer("generate_lead", {
    lead_source: source,
    room_preference: roomCategory || "No preference",
    currency: "INR",
  });
}

/** Tracks catalog list impressions on /rooms and /facilities. */
export function trackViewItemList(listId: string, listName: string) {
  pushDataLayer("view_item_list", {
    item_list_id: listId,
    item_list_name: listName,
  });
}

/** Tracks clicks on phone, WhatsApp, or directions shortcuts. */
export function trackContactClick(
  method: "whatsapp" | "phone" | "maps",
  placement: string
) {
  pushDataLayer("contact_click", {
    contact_method: method,
    link_placement: placement,
  });
}
