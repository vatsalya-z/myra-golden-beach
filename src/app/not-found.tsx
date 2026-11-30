import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/common/Button";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description:
    "The requested page could not be found on MYRA Golden Beach Resort. Explore our rooms, facilities, gallery, or contact desk.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[80vh] bg-[#F9FBFC] flex items-center justify-center px-4 py-16">
      <div className="text-center max-w-xl">
        <div className="font-playfair text-7xl sm:text-8xl font-bold text-[#F6C46A] mb-3">
          404
        </div>
        <h1 className="font-playfair text-2xl sm:text-3xl font-bold text-[#063B49] mb-4">
          Page Not Found
        </h1>
        <p className="text-[#607780] text-sm sm:text-base mb-8 leading-relaxed">
          The page you are looking for does not exist or may have moved. Explore
          our beachfront rooms, resort facilities, photo gallery, or contact our
          team directly.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <Button href="/" variant="primary" size="lg">
            Return Home
          </Button>
          <Button href="/rooms" variant="outline" size="lg">
            Rooms &amp; Packages
          </Button>
        </div>

        <nav
          aria-label="Helpful resort pages"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#0B7285]"
        >
          <Link href="/facilities" className="hover:underline">
            Resort Facilities
          </Link>
          <Link href="/gallery" className="hover:underline">
            Photo Gallery
          </Link>
          <Link href="/blog" className="hover:underline">
            Chirala Travel Guide
          </Link>
          <Link href="/contact" className="hover:underline">
            Contact Us
          </Link>
        </nav>
      </div>
    </div>
  );
}
