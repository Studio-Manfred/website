import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { GetInTouchLink } from "@/components/GetInTouchLink";
import { PageNav } from "@/components/PageNav";
import { Section } from "@/components/Section";
import { Button } from "@/components/ds";
import { contact } from "@/lib/contact";
import type { CopyBlock, CopyPageContent } from "@/lib/copy-page";
import { teamPhoto } from "@/lib/team";
import { fontSize } from "@/lib/typography";

const headingClass = "font-extrabold leading-[var(--line-height-tight)] tracking-[var(--letter-spacing-tight)]";
const pointTitle = "font-extrabold text-[var(--color-text-primary)]";
const pointTitleStyle = { fontSize: fontSize.lead, lineHeight: 1.3 };
const bodyStyle = { fontSize: fontSize.lead, lineHeight: 1.5 };

/** Text with [words](/address) turned into links. */
function Copy({ children }: { children: string }) {
  return children.split(/(\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    return (
      <Link key={i} href={link[2]} className="font-semibold underline underline-offset-4">
        {link[1]}
      </Link>
    );
  });
}

function Block({ block, sv }: { block: CopyBlock; sv: boolean }) {
  switch (block.kind) {
    case "text":
      return <p><Copy>{block.text}</Copy></p>;
    case "list":
      return (
        <ul className="list-disc pl-6 flex flex-col gap-3 marker:text-[var(--color-business-blue)]">
          {block.items.map((item) => <li key={item}><Copy>{item}</Copy></li>)}
        </ul>
      );
    case "points":
      return (
        <div className="flex flex-col gap-10">
          {block.items.map(({ title, text }) => (
            <div key={title} className="flex flex-col gap-3">
              <h3 className={pointTitle} style={pointTitleStyle}>{title}</h3>
              {text.map((t) => <p key={t}><Copy>{t}</Copy></p>)}
            </div>
          ))}
        </div>
      );
    case "people":
      return (
        <ul className="flex flex-col gap-10" role="list">
          {block.items.map(({ name, role, text }) => {
            const photo = teamPhoto(name);
            return (
              <li key={name} className="flex items-start gap-6 max-md:flex-col">
                {photo && (
                  <Image src={photo} alt="" width={120} height={120} className="h-[120px] w-[120px] flex-none object-cover" />
                )}
                <div>
                  <h3 className={pointTitle} style={pointTitleStyle}>{name}</h3>
                  <p className="font-normal mb-2" style={{ fontSize: fontSize.body }}>{role}</p>
                  <p>{text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      );
    case "contact":
      return (
        <address className="not-italic">
          {sv ? "Studio Manfred AB, Stockholm" : "Studio Manfred AB, Stockholm, Sweden"}
          <br />
          {sv ? "Organisationsnummer" : "Organisational number"} 559419-6171
          <br />
          <a href={`mailto:${contact.email}`} className="underline underline-offset-4">{contact.email}</a>
          <br />
          {contact.phone}
        </address>
      );
  }
}

/** A text page: the service pages and About. The copy lives in lib/services.ts and lib/about.ts. */
export function CopyPage({ page }: { page: CopyPageContent }) {
  const sv = page.lang === "sv";
  return (
    <>
      <PageNav variant="blue" />
      <main id="main" tabIndex={-1} lang={page.lang}>
        <Section background="blue" width="wide" flush padding="first">
          <p className="text-white font-normal mb-4" style={{ fontSize: fontSize.lead }}>{page.name}</p>
          <h1 className={`${headingClass} text-white mb-10 max-w-[18ch]`} style={{ fontSize: fontSize.sectionTitle }}>
            {page.heading}
          </h1>
          <div className="font-light text-white flex flex-col gap-6 max-w-[60ch] mb-12" style={bodyStyle}>
            {page.intro.map((text) => <p key={text}><Copy>{text}</Copy></p>)}
          </div>
          <Button variant="inverse" size="lg" asChild>
            <GetInTouchLink location={`${page.path}-top`}>{sv ? page.cta.label : undefined}</GetInTouchLink>
          </Button>
        </Section>

        {page.sections.map(({ heading, blocks }) => (
          <Section key={heading} background="white" width="wide" flush padding="tight">
            <div className="grid gap-10 md:grid-cols-[2fr_3fr] md:gap-16">
              <h2 className={`${headingClass} text-[var(--color-business-blue)]`} style={{ fontSize: fontSize.articleCardTitle }}>
                {heading}
              </h2>
              <div className="font-light text-[var(--color-text-primary)] flex flex-col gap-8 max-w-[60ch]" style={bodyStyle}>
                {blocks.map((block, n) => <Block key={n} block={block} sv={sv} />)}
              </div>
            </div>
          </Section>
        ))}

        <Section background="blue" width="wide" flush padding="tight">
          <h2 className={`${headingClass} text-white mb-6 max-w-[20ch]`} style={{ fontSize: fontSize.sectionTitle }}>
            {page.cta.heading}
          </h2>
          <p className="font-light text-white mb-10" style={bodyStyle}><Copy>{page.cta.text}</Copy></p>
          <Button variant="inverse" size="lg" asChild>
            <GetInTouchLink location={`${page.path}-end`}>{page.cta.label}</GetInTouchLink>
          </Button>
        </Section>
      </main>
      <Footer />
    </>
  );
}
