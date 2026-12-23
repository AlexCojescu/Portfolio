import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import AboutSec from "@/components/AboutSec";
import { PAGE_METADATA } from "@/lib/site";

export const metadata: Metadata = {
  title: PAGE_METADATA.about.title,
  description: PAGE_METADATA.about.description,
  alternates: {
    canonical: PAGE_METADATA.about.canonical,
  },
  openGraph: {
    url: PAGE_METADATA.about.canonical,
    title: `${PAGE_METADATA.about.title} | Alexandru Cojescu`,
    description: PAGE_METADATA.about.description,
  },
};

export default function AboutPage() {
  return (
    <>
      <Hero headingAs="h2" />
      <AboutSec />
      <Experience />
    </>
  );
}
