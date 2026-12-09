import MotionProvider from "@/components/MotionProvider";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Portfolio", "/");
import Hero from "@/components/Hero";
import MarqueeSec from "@/components/MarqueeSec";
import Experience from "@/components/Experiece";
import MyWork from "@/components/MyWork";
import ProjectCards from "@/components/Projects";

export default function Home() {
  return (
    <MotionProvider>
      <Hero />
      <MarqueeSec />
      <ProjectCards limit={9} showLearnMore />
      <Experience />
      <MyWork />
    </MotionProvider>
  );
}
