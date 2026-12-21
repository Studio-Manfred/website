import { CopyPage } from "@/components/CopyPage";
import { JsonLd } from "@/components/JsonLd";
import { faqEn } from "@/lib/faq";
import { faqLanguages, pageMetadata } from "@/lib/seo";
import { faqData } from "@/lib/structured-data";

export const metadata = pageMetadata({ ...faqEn, languages: faqLanguages });

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqData(faqEn)} />
      <CopyPage page={faqEn} />
    </>
  );
}
