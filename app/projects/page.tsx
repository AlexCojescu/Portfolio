import type { Metadata } from "next";
import MyWork from "@/components/MyWork";
import ProjectCards from "@/components/Projects";
import { PAGE_METADATA } from "@/lib/site";

export const metadata: Metadata = {
  title: PAGE_METADATA.projects.title,
  description: PAGE_METADATA.projects.description,
  alternates: {
    canonical: PAGE_METADATA.projects.canonical,
  },
  openGraph: {
    url: PAGE_METADATA.projects.canonical,
    title: `${PAGE_METADATA.projects.title} | Alexandru Cojescu`,
    description: PAGE_METADATA.projects.description,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectCards headingAs="h1" />
      <MyWork />
    </>
  );
}
