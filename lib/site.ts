import type { Metadata } from "next";

export const siteUrl = "https://www.alexandrucojescu.com";
export const siteDescription = "Alexandru Cojescu’s portfolio: AI, machine learning, software engineering, and business projects.";

export function pageMetadata(title: string, path: string, description = siteDescription): Metadata {
  return {
    title: { absolute: `${title} | Alexandru Cojescu` },
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} | Alexandru Cojescu`, description, url: path, type: "website", siteName: "Alexandru Cojescu", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: `${title} | Alexandru Cojescu`, description, images: ["/opengraph-image"] },
  };
}
