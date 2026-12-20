import { CopyPage } from "@/components/CopyPage";
import { JsonLd } from "@/components/JsonLd";
import { about } from "@/lib/about";
import { aboutLanguages, pageMetadata } from "@/lib/seo";
import { organizationData } from "@/lib/structured-data";

export const metadata = pageMetadata({ ...about, languages: aboutLanguages });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationData()} />
      <CopyPage page={about} />
    </>
  );
}
