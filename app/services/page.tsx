import Link from "next/link";
import { Footer } from "@/components/Footer";
import { PageNav } from "@/components/PageNav";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { fontSize } from "@/lib/typography";

export const metadata = pageMetadata({
  title: "Services — Studio Manfred",
  description:
    "Customer research, product, UX and service design, and design leadership from senior consultants in Stockholm. Studio Manfred joins your team and does the work.",
  path: "/services",
});

// The same answers as "What we do?" on the home page.
const answers: Record<string, string> = {
  "/services/customer-research": "Of course.",
  "/services/product-ux-service-design": "Yep.",
  "/services/design-leadership": "Just when you need it.",
};

export default function ServicesPage() {
  return (
    <>
      <PageNav variant="blue" />
      <main id="main" tabIndex={-1} className="bg-[var(--color-business-blue)] min-h-screen">
        <Section width="wide" flush padding="first">
          <h1
            className="font-extrabold text-white leading-[var(--line-height-tight)] tracking-[var(--letter-spacing-tight)] mb-10"
            style={{ fontSize: fontSize.sectionTitle }}
          >
            What we do
          </h1>
          <p className="font-light text-white max-w-[60ch]" style={{ fontSize: fontSize.lead, lineHeight: 1.5 }}>
            We&rsquo;re consultants. We join your team and do the work together.
          </p>
        </Section>
        <Section width="wide" flush padding="none" className="pb-24 md:pb-40">
          <ul className="border-t border-white/40" role="list">
            {services.map(({ path, name }) => (
              <li key={path} className="border-b border-white/40">
                <Link href={path} className="group block py-10 text-white">
                  <h2
                    className="font-extrabold leading-[var(--line-height-tight)] tracking-[var(--letter-spacing-tight)] mb-3 underline-offset-8 group-hover:underline"
                    style={{ fontSize: fontSize.articleCardTitle }}
                  >
                    {name}?
                  </h2>
                  <p className="font-light" style={{ fontSize: fontSize.lead }}>{answers[path]}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
