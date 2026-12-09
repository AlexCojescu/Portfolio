import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Contact", "/contact");
import ContactForm from "@/components/Contactme";

export default function ContactPage() {
  return <ContactForm />;
}