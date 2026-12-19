import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HomeMenu } from "./HomeMenu";

// The menu hides the link to the page you are on. The home page is "/".
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

// Next's Link calls preventDefault on a client-side navigation, so the mock
// does too. A close handler that skips prevented clicks would then fail here.
vi.mock("next/link", () => ({
  default: ({
    href,
    onClick,
    children,
    ...rest
  }: React.ComponentPropsWithoutRef<"a"> & { href: string }) => (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        event.preventDefault();
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete (window as unknown as { manfred?: unknown }).manfred;
});

async function openMenu() {
  const user = userEvent.setup();
  render(<HomeMenu />);
  const trigger = screen.getByRole("button", { name: "Open menu" });
  await user.click(trigger);
  return { user, trigger };
}

describe("HomeMenu", () => {
  it("renders a closed menu button", () => {
    render(<HomeMenu />);
    const trigger = screen.getByRole("button", { name: "Open menu" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens the panel when the button is clicked", async () => {
    const { trigger } = await openMenu();
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("lists every page but Home on the home page", async () => {
    await openMenu();
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const links = within(nav).getAllByRole("link");
    const expected = [
      ["Services", "/services"],
      ["Writing", "/writing"],
      ["Training & Courses", "/training-and-courses"],
      ["Cases", "/cases"],
      ["About", "/about"],
    ];
    expect(links).toHaveLength(expected.length);
    expect(within(nav).queryByText("Home")).not.toBeInTheDocument();
    links.forEach((link, index) => {
      const [title, href] = expected[index];
      expect(link).toHaveAttribute("href", href);
      expect(within(link).getByText(title)).toBeInTheDocument();
    });
  });

  it("shows a short line under each link", async () => {
    await openMenu();
    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const line of [
      "Thoughts from the messy middle.",
      "Steal our tricks. We won't mind.",
      "Work we're proud of. Mostly.",
    ]) {
      expect(within(nav).getByText(line)).toBeInTheDocument();
    }
  });

  it("closes on Escape and returns focus to the menu button", async () => {
    const { user, trigger } = await openMenu();
    await user.keyboard("{Escape}");
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when the close button is clicked", async () => {
    const { user } = await openMenu();
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });

  it("has no Manfred wordmark in the open panel", async () => {
    await openMenu();
    const dialog = screen.getByRole("dialog", { name: "Menu" });
    expect(within(dialog).queryByRole("img", { name: /Manfred/ })).toBeNull();
    expect(
      within(dialog).queryByRole("link", { name: /Manfred home/ }),
    ).toBeNull();
  });

  it("closes when another link is clicked", async () => {
    const { user } = await openMenu();
    await user.click(screen.getByRole("link", { name: /^Writing/ }));
    await waitFor(() =>
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument(),
    );
  });

  it("reports the Get in touch click with the menu location", async () => {
    const manfred = vi.fn();
    (window as unknown as { manfred?: typeof manfred }).manfred = manfred;
    window.history.pushState({}, "", "/");
    const { user } = await openMenu();
    const link = screen.getByRole("link", { name: "Get in touch" });
    expect(link).toHaveAttribute("href", "mailto:hello@studiomanfred.com");
    link.addEventListener("click", (event) => event.preventDefault());
    await user.click(link);
    expect(manfred).toHaveBeenCalledWith("Get in touch", {
      props: { location: "menu", page: "/" },
    });
  });

  it("shows the email as a link and the phone number as plain text", async () => {
    await openMenu();
    expect(
      screen.getByRole("link", { name: "hello@studiomanfred.com" }),
    ).toHaveAttribute("href", "mailto:hello@studiomanfred.com");
    expect(screen.getByText("079 — 336 29 10")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /079/ })).not.toBeInTheDocument();
  });

  it("has no sticky bar", () => {
    render(<HomeMenu />);
    expect(screen.queryByTestId("home-menu-bar")).toBeNull();
  });
});
