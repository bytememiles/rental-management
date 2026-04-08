import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, test } from "vitest";
import { PropertyPlaceholder } from "../../src/components/PropertyPlaceholder";

test("renders an accessible house SVG with expected elements", async () => {
  const container = document.createElement("div");
  document.body.appendChild(container);

  await act(async () => {
    createRoot(container).render(<PropertyPlaceholder />);
  });

  const svg = container.querySelector("svg");
  expect(svg).not.toBeNull();
  expect(svg?.getAttribute("viewBox")).toBe("0 0 400 240");
  expect(svg?.getAttribute("aria-hidden")).toBe("true");

  // Key structural elements: roof (polygon), door knob (circle), body/windows (rects)
  expect(container.querySelector("polygon")).not.toBeNull();
  expect(container.querySelector("circle")).not.toBeNull();
  expect(container.querySelectorAll("rect").length).toBeGreaterThanOrEqual(4);
});
