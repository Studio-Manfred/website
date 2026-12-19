import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { JsonLd } from "./JsonLd";

it("renders the data as JSON-LD that text in it cannot break out of", () => {
  const data = { name: "</script><script>alert(1)</script>" };
  const { container } = render(<JsonLd data={data} />);
  const script = container.querySelector('script[type="application/ld+json"]')!;
  expect(script.innerHTML).not.toContain("<");
  expect(JSON.parse(script.innerHTML)).toEqual(data);
});
