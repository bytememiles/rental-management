import type { AxiosAdapter, AxiosRequestConfig, AxiosResponse } from "axios";
import { beforeEach, expect, test, vi } from "vitest";

type CapturedRequest = {
  url: string;
  method?: string;
  data?: unknown;
};

let captured: CapturedRequest[];

const okResponse = (config: AxiosRequestConfig): AxiosResponse => ({
  data: { data: [], pagy: { count: 0, page: 1, pages: 1 } },
  status: 200,
  statusText: "OK",
  headers: {},
  config,
});

beforeEach(() => {
  captured = [];
  vi.resetModules();
  vi.stubGlobal("window", { location: { search: "" } });
});

async function captureRequests() {
  const { client } = await import("../../src/api/client");

  const adapter: AxiosAdapter = async (config) => {
    const url = client.getUri(config);
    captured.push({ url, method: config.method, data: config.data });
    return okResponse(config);
  };

  client.defaults.adapter = adapter;
}

test("fetchListingLeads forwards include_hidden param", async () => {
  await captureRequests();
  const { fetchListingLeads } = await import("../../src/api/listings");

  await fetchListingLeads(123, 2, true);

  expect(captured).toHaveLength(1);
  expect(captured[0].url).toContain("/listings/123/leads");
  expect(captured[0].url).toContain("page=2");
  expect(captured[0].url).toContain("include_hidden=true");
});

test("fetchLeadTimeline URL-encodes email and forwards include_hidden", async () => {
  await captureRequests();
  const { fetchLeadTimeline } = await import("../../src/api/listings");

  await fetchLeadTimeline(7, "lead@example.com", 1, true);

  expect(captured).toHaveLength(1);
  expect(captured[0].url).toContain("/listings/7/leads/lead%40example.com");
  expect(captured[0].url).toContain("include_hidden=true");
});

test("setListingInquiryHidden PATCHes hidden boolean", async () => {
  await captureRequests();
  const { setListingInquiryHidden } = await import("../../src/api/listings");

  await setListingInquiryHidden(9, 42, true);

  expect(captured).toHaveLength(1);
  expect(captured[0].method).toBe("patch");
  expect(captured[0].url).toContain("/listings/9/inquiries/42");

  // axios serializes JSON bodies as strings by default
  expect(String(captured[0].data)).toContain('"hidden":true');
});

