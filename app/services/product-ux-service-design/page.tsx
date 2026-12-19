import { CopyPage } from "@/components/CopyPage";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { serviceData } from "@/lib/structured-data";

const page = services.find((s) => s.path === "/services/product-ux-service-design")!;

export const metadata = pageMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={serviceData(page)} />
      <CopyPage page={page} />
    </>
  );
}
