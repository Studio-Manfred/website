"use client";

import { useState, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  Button,
  Icon,
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ds";
import { GetInTouchLink } from "@/components/GetInTouchLink";
import { MenuIcon } from "@/components/MenuIcon";
import { contact } from "@/lib/contact";
import { menuGutter } from "@/lib/menu-layout";
import { fontSize } from "@/lib/typography";

const links = [
  { title: "Home", href: "/", line: "Back to start." },
  { title: "Services", href: "/services", line: "Yep. Of course. Just when you need it." },
  {
    title: "Writing",
    href: "/writing",
    line: "Thoughts from the messy middle.",
  },
  {
    title: "Training & Courses",
    href: "/training-and-courses",
    line: "Steal our tricks. We won't mind.",
  },
  { title: "Cases", href: "/cases", line: "Work we're proud of. Mostly." },
  { title: "About", href: "/about", line: "Who's Manfred, anyway?" },
];

interface SiteMenuProps {
  /** Side inset of the rows, the rules and the Get in touch block. The home page keeps its own gutter; a page with a PageNav passes the inset of its nav row. */
  inset?: string;
  /** Colour of the menu button: white on a blue page, blue on a white page. The panel is the opposite: white on a blue page, blue on a white page. */
  tone?: "white" | "blue";
  /** Where the page puts the menu button, for example absolute in the hero or in the nav row. */
  triggerClassName?: string;
  triggerStyle?: CSSProperties;
  /** The panel header must have the page's nav geometry, so the close button sits where the menu button was. */
  headerClassName?: string;
  headerStyle?: CSSProperties;
  /** The row inside the header that holds the close button, for a nav row with its own max width. */
  headerInnerClassName?: string;
  headerInnerStyle?: CSSProperties;
}

// A bare icon in a 48 px box (56 px from md): no ring, no fill (owner decision).
const iconButton =
  "flex h-[48px] w-[48px] shrink-0 items-center justify-center -mr-[12px] md:h-[56px] md:w-[56px] md:-mr-[16px]";
// Each row, then the Get in touch block, fades in after the panel's wipe, 50 ms
// apart (see .menu-reveal in globals.css). The index sets the delay.
const revealStyle = (index: number) =>
  ({ "--menu-reveal-index": index }) as CSSProperties;

const toneClass = {
  white: "text-white",
  blue: "text-[var(--color-business-blue)]",
};

// The panel takes the opposite colour of the page, so the wipe is always seen.
const panelTheme = {
  blue: {
    panel: "bg-[var(--color-business-blue)]",
    text: "text-white",
    closeTone: "white",
    row: "text-white hover:bg-white hover:text-[var(--color-business-blue)] focus-visible:bg-white focus-visible:text-[var(--color-business-blue)] active:bg-white active:text-[var(--color-business-blue)]",
    line: "text-[var(--color-text-on-brand-muted)] group-hover:text-[var(--color-text-on-white-muted)] group-focus-visible:text-[var(--color-text-on-white-muted)] group-active:text-[var(--color-text-on-white-muted)]",
    rule: "bg-white/20",
    phone: "text-[var(--color-text-on-brand-muted)]",
    button: "inverse",
  },
  white: {
    panel: "bg-white",
    text: "text-[var(--color-business-blue)]",
    closeTone: "blue",
    row: "text-[var(--color-business-blue)] hover:bg-[var(--color-business-blue)] hover:text-white focus-visible:bg-[var(--color-business-blue)] focus-visible:text-white active:bg-[var(--color-business-blue)] active:text-white",
    line: "text-[var(--color-text-on-white-muted)] group-hover:text-[var(--color-text-on-brand-muted)] group-focus-visible:text-[var(--color-text-on-brand-muted)] group-active:text-[var(--color-text-on-brand-muted)]",
    rule: "bg-[var(--color-business-blue)]/20",
    phone: "text-[var(--color-text-on-white-muted)]",
    button: "brand",
  },
} as const;

export function SiteMenu({
  inset = menuGutter,
  tone = "white",
  triggerClassName = "",
  triggerStyle,
  headerClassName = "",
  headerStyle,
  headerInnerClassName = "",
  headerInnerStyle,
}: SiteMenuProps) {
  const [open, setOpen] = useState(false);
  const theme = panelTheme[tone === "white" ? "white" : "blue"];
  const pathname = usePathname();
  // The link to the page you are on is not shown. An article (/writing/x) is
  // not the list, so Writing stays.
  const visibleLinks = links.filter(({ href }) => href !== pathname);

  // Next's Link prevents the default click on a client-side navigation, and
  // Radix's SheetClose skips prevented clicks. So the panel closes from our
  // own state, not from SheetClose, on every link.
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className={`${iconButton} ${toneClass[tone]} ${triggerClassName}`}
          style={triggerStyle}
        >
          <MenuIcon />
        </button>
      </SheetTrigger>
      <SheetContent
        side="top"
        showCloseButton={false}
        aria-describedby={undefined}
        className={`menu-panel inset-0 h-dvh w-screen max-w-none gap-0 overflow-y-auto border-0 ${theme.panel} p-0 shadow-none`}
      >
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className={`shrink-0 ${headerClassName}`} style={headerStyle}>
          <div
            className={`flex items-center justify-end ${headerInnerClassName}`}
            style={headerInnerStyle}
          >
            <SheetClose asChild>
              <button
                type="button"
                aria-label="Close menu"
                className={`${iconButton} ${toneClass[theme.closeTone]}`}
              >
                <MenuIcon morph />
              </button>
            </SheetClose>
          </div>
        </div>
        <nav aria-label="Primary">
          <ul>
            {visibleLinks.map(({ title, href, line }, index) => (
              <li
                key={href}
                className="menu-reveal relative"
                style={revealStyle(index)}
              >
                <Link
                  href={href}
                  onClick={close}
                  className={`menu-row group flex items-center justify-between py-[20px] ${theme.row} motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out md:py-[clamp(12px,2.2vh,36px)]`}
                  style={{ paddingInline: inset }}
                >
                  <span className="flex flex-col gap-[6px] md:gap-[10px]">
                    <span
                      className="font-extrabold leading-[var(--line-height-tight)] tracking-[var(--letter-spacing-tight)]"
                      style={{ fontSize: fontSize.menuLink }}
                    >
                      {title}
                    </span>
                    <span className={`text-[15px] font-light ${theme.line} motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out md:text-[18px]`}>
                      {line}
                    </span>
                  </span>
                  <span className="flex group-hover:translate-x-[8px] group-focus-visible:translate-x-[8px] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out">
                    <Icon name="arrow-right" size="lg" />
                  </span>
                </Link>
                <span
                  aria-hidden
                  className={`pointer-events-none absolute bottom-0 h-px ${theme.rule}`}
                  style={{ left: inset, right: inset }}
                />
              </li>
            ))}
          </ul>
        </nav>
        <div
          className="menu-reveal mt-auto flex items-center justify-between gap-[20px] pb-[40px] pt-[24px] max-md:flex-col md:pb-[clamp(24px,4vh,100px)] md:pt-[clamp(16px,2.7vh,48px)]"
          style={{
            paddingInline: inset,
            ...revealStyle(visibleLinks.length),
          }}
        >
          <Button variant={theme.button} size="lg" asChild className="max-md:w-full">
            <GetInTouchLink location="menu" />
          </Button>
          <div className={`flex flex-col gap-1 ${theme.text} max-md:items-center md:items-end`}>
            <a href={`mailto:${contact.email}`} className="font-bold">
              {contact.email}
            </a>
            <span className={`font-light ${theme.phone}`}>
              {contact.phone}
            </span>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
