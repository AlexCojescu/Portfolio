import Hero from "@/components/Hero";
import MarqueeSec from "@/components/MarqueeSec";
import Experience from "@/components/Experiece";
import Projects from "@/components/MyWork";
import MyWorkSection from "@/components/Projects";
import ProPlanFAQ from "@/components/ProPlanFAQ";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeSec />
      <MyWorkSection />
      <Experience />
      <Projects />
      <ProPlanFAQ />
    </>
  );
}
