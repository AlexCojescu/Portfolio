import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("About", "/about");
import Hero from "@/components/Hero";
import Experience from "@/components/Experiece";
import AboutSec from "@/components/AboutSec";

export default function AboutPage() {
  return (
    <>
      <Hero />
      <AboutSec />
      <Experience />
    </>
  );
}