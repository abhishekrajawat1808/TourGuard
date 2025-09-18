import type { Metadata } from "next";

export const defaultOpenGraph: Metadata["openGraph"] = {
  type: "website",
  url: "https://tourguard.app",
  title: "TourGuard – Smart Tourist Safety & Incident Response",
  description:
    "TourGuard connects tourists, responders, and city systems to prevent incidents and accelerate help—without extra hardware.",
  siteName: "TourGuard",
  images: [
    {
      url: "/assets/og-cover.png",
      width: 1200,
      height: 630,
      alt: "TourGuard safety platform preview"
    }
  ]
};

export const defaultTwitter: Metadata["twitter"] = {
  card: "summary_large_image",
  site: "@tourguard",
  creator: "@tourguard",
  title: "TourGuard – Smart Tourist Safety & Incident Response",
  description:
    "TourGuard connects tourists, responders, and city systems to prevent incidents and accelerate help—without extra hardware.",
  images: ["/assets/og-cover.png"]
};


