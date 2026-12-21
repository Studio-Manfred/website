import { CopyPage } from "@/components/CopyPage";
import { JsonLd } from "@/components/JsonLd";
import { faqSv } from "@/lib/faq";
import { faqLanguages, pageMetadata } from "@/lib/seo";
import { faqData } from "@/lib/structured-data";

export const metadata = pageMetadata({ ...faqSv, languages: faqLanguages });

export default function VanligaFragorPage() {
  return (
    <>
      <JsonLd data={faqData(faqSv)} />
      <CopyPage page={faqSv} />
    </>
  );
}
