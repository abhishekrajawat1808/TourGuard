"use client";
import Script from "next/script";

export function SiteSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TourGuard",
    url: "https://tourguard.app",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://tourguard.app/?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  } as const;

  const product = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "TourGuard",
    description:
      "Smart Tourist Safety & Instant Response—anywhere, anytime. Geofences, SOS, safe routes, digital ID.",
    brand: { "@type": "Brand", name: "TourGuard" },
    offers: {
      "@type": "Offer",
      url: "https://tourguard.app",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/PreOrder"
    }
  } as const;

  const blob = JSON.stringify([jsonLd, product]);
  return <Script id="schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: blob }} />;
}


