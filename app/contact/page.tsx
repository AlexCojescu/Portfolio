import type { Metadata } from "next";
import ContactForm from "@/components/Contactme";
import { PAGE_METADATA } from "@/lib/site";

export const metadata: Metadata = {
  title: PAGE_METADATA.contact.title,
  description: PAGE_METADATA.contact.description,
  alternates: {
    canonical: PAGE_METADATA.contact.canonical,
  },
  openGraph: {
    url: PAGE_METADATA.contact.canonical,
    title: `${PAGE_METADATA.contact.title} | Alexandru Cojescu`,
    description: PAGE_METADATA.contact.description,
  },
};

export default function ContactPage() {
  return <ContactForm />;
}
