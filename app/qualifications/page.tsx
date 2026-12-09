import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("Qualifications", "/qualifications");
import License from "@/components/License";

export default function QualificationsPage() {
  return (
    <>
      <h1 className="sr-only">Qualifications</h1>
      <License />
      <div className="py-12" />

    </>
  );
}