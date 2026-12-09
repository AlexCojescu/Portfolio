import MotionProvider from "@/components/MotionProvider";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Projects", "/projects");
import MyWork from "@/components/MyWork";
import ProjectCards from "@/components/Projects";

export default function ProjectsPage() {
  return (
    <MotionProvider>
      <ProjectCards headingLevel={1} />
      <MyWork />
    </MotionProvider>
  );
}