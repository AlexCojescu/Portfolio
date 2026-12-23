import type { Metadata } from "next";
import License from "@/components/License";
import Qualifications from "@/components/Qualifications";
import { PAGE_METADATA } from "@/lib/site";

export const metadata: Metadata = {
  title: PAGE_METADATA.qualifications.title,
  description: PAGE_METADATA.qualifications.description,
  alternates: {
    canonical: PAGE_METADATA.qualifications.canonical,
  },
  openGraph: {
    url: PAGE_METADATA.qualifications.canonical,
    title: `${PAGE_METADATA.qualifications.title} | Alexandru Cojescu`,
    description: PAGE_METADATA.qualifications.description,
  },
};

export default function QualificationsPage() {
  return (
    <>
      <License />
      <Qualifications />
    </>
  );
}
