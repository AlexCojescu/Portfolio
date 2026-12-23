import type { Metadata } from "next";
import Hero from "@/components/Hero";
import MarqueeSec from "@/components/MarqueeSec";
import Experience from "@/components/Experience";
import MyWork from "@/components/MyWork";
import ProjectCards from "@/components/Projects";
import JsonLd from "@/components/JsonLd";
import { PAGE_METADATA } from "@/lib/site";
import { buildProfileStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: {
    absolute: PAGE_METADATA.home.title,
  },
  description: PAGE_METADATA.home.description,
  alternates: {
    canonical: PAGE_METADATA.home.canonical,
  },
  openGraph: {
    url: PAGE_METADATA.home.canonical,
    title: PAGE_METADATA.home.title,
    description: PAGE_METADATA.home.description,
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={buildProfileStructuredData()} />
      <Hero />
      <MarqueeSec />
      <ProjectCards limit={9} showLearnMore />
      <Experience />
      <MyWork />
    </>
  );
}
