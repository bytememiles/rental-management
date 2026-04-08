import { expect, test } from "vitest";
import { formatRent } from "../../src/utils/format";

test("formats whole dollar amounts without decimals", () => {
  expect(formatRent(1500)).toBe("$1,500");
  expect(formatRent(2000)).toBe("$2,000");
});

test("rounds fractional cents to nearest dollar", () => {
  expect(formatRent(1249.99)).toBe("$1,250");
  expect(formatRent(1250.01)).toBe("$1,250");
  expect(formatRent(999.5)).toBe("$1,000");
});

test("formats zero", () => {
  expect(formatRent(0)).toBe("$0");
});

test("formats large amounts with comma separators", () => {
  expect(formatRent(12500)).toBe("$12,500");
  expect(formatRent(100000)).toBe("$100,000");
});
