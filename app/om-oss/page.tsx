import { CopyPage } from "@/components/CopyPage";
import { JsonLd } from "@/components/JsonLd";
import { aboutSv } from "@/lib/about-sv";
import { aboutLanguages, pageMetadata } from "@/lib/seo";
import { organizationData } from "@/lib/structured-data";

export const metadata = pageMetadata({ ...aboutSv, languages: aboutLanguages });

export default function OmOssPage() {
  return (
    <>
      <JsonLd data={organizationData()} />
      <CopyPage page={aboutSv} />
    </>
  );
}
