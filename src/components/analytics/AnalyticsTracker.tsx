"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import {
  GA_MEASUREMENT_ID,
  trackPageView,
  trackViewItemList,
} from "@/lib/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastTrackedPathRef.current === pathname) return;
    lastTrackedPathRef.current = pathname;

    const timer = setTimeout(() => {
      trackPageView(pathname, document.title);
      if (pathname === "/rooms") {
        trackViewItemList("rooms_catalog", "Rooms & Packages");
      } else if (pathname === "/facilities") {
        trackViewItemList("facilities_catalog", "Resort Facilities");
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [pathname]);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
          GA_MEASUREMENT_ID
        )}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-config-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });
        `}
      </Script>
    </>
  );
}
