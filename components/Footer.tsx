import Link from "next/link";
import { Section } from "@/components/Section";
import { contact } from "@/lib/contact";

export function Footer() {
  return (
    <>
      {/* Studio Manfred AB */}
      <Section
        background="blue"
        align="center"
        padding="none"
        className="manfred-prose manfred-prose--on-brand text-white pt-20 pb-14 md:pt-32 md:pb-20"
      >
        <h2
          className="font-extrabold text-white mb-8"
          style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
        >
          Studio Manfred AB
        </h2>
        <p
          className="font-light text-white/90"
          style={{ fontSize: "clamp(1rem, 1.75vw, 1.4rem)", lineHeight: 1.8 }}
        >
          Stockholm, Sweden
          <br />
          {contact.phone}
          <br />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          Organisational number: 559419-6171
        </p>
      </Section>

      {/* SeventyOne Group */}
      <Section
        background="blue"
        align="center"
        padding="none"
        className="manfred-prose manfred-prose--on-brand text-white pb-20 md:pb-32"
      >
        <h2
          className="font-extrabold text-white mb-8"
          style={{ fontSize: "clamp(2rem, 4vw, 2.75rem)", letterSpacing: "-0.02em" }}
        >
          <Link href="/group">SeventyOne Group</Link>
        </h2>
        <p
          className="font-light text-white/90 mb-8"
          style={{ fontSize: "clamp(1rem, 1.75vw, 1.4rem)", lineHeight: 1.8 }}
        >
          We are part of the SeventyOne Group. Our fellow companies include{" "}
          <a
            href="https://seventyoneconsulting.se/"
            className="font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            SeventyOne Consulting
          </a>
          , experts in leadership, product, design and change, and{" "}
          <a
            href="https://www.matherstudio.se/about-us"
            className="font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mather Studio
          </a>
          , a curated network of top-tier independent contractors. Hello there{" "}
          <a href="https://www.seventyoneconsulting.se/kontakt/hakan-appelgren" target="_blank" rel="noopener noreferrer">@håkan</a>,{" "}
          <a href="https://www.seventyoneconsulting.se/kontakt/david-cederblad" target="_blank" rel="noopener noreferrer">@david</a> and{" "}
          <a href="https://www.matherstudio.se/contact" target="_blank" rel="noopener noreferrer">@moa</a> 👋🏽
        </p>
        <p className="font-light flex flex-wrap justify-center gap-x-8 gap-y-2" style={{ fontSize: "clamp(1rem, 1.75vw, 1.4rem)" }}>
          <a href="/privacy-policy">Privacy Policy</a>
          <Link href="/faq">FAQ</Link>
          <Link href="/om-oss" lang="sv" hrefLang="sv">
            Om oss på svenska
          </Link>
          <Link href="/vanliga-fragor" lang="sv" hrefLang="sv">
            Vanliga frågor
          </Link>
        </p>
      </Section>
    </>
  );
}
