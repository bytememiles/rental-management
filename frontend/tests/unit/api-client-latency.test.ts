import type { AxiosInstance } from "axios";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

let capturedUrls: string[];

beforeEach(() => {
  capturedUrls = [];
  vi.resetModules();
});

afterEach(() => {
  vi.restoreAllMocks();
});

async function importClientWithLatency(
  latency?: string,
): Promise<AxiosInstance> {
  const search = latency != null ? `?latency=${latency}` : "";
  vi.stubGlobal("window", { location: { search } });

  const { client } = await import("../../src/api/client");

  // Replace the transport layer to capture request URLs without making HTTP calls
  client.defaults.adapter = (config) => {
    const url = client.getUri(config);
    capturedUrls.push(url);
    return Promise.resolve({
      data: {},
      status: 200,
      statusText: "OK",
      headers: {},
      config,
    });
  };

  return client;
}

test("forwards latency param from URL to all API requests", async () => {
  const client = await importClientWithLatency("500");

  await client.get("/health");
  await client.get("/listings", { params: { status: "active" } });

  expect(capturedUrls).toHaveLength(2);
  expect(capturedUrls[0]).toContain("latency=500");
  expect(capturedUrls[1]).toContain("latency=500");
  expect(capturedUrls[1]).toContain("status=active");
});

test("does not add latency param when absent from URL", async () => {
  const client = await importClientWithLatency();

  await client.get("/health");
  await client.get("/listings");

  expect(capturedUrls).toHaveLength(2);
  expect(capturedUrls[0]).not.toContain("latency");
  expect(capturedUrls[1]).not.toContain("latency");
});

test("does not add latency param when URL has empty value", async () => {
  const client = await importClientWithLatency("");

  await client.get("/health");

  expect(capturedUrls).toHaveLength(1);
  expect(capturedUrls[0]).not.toContain("latency");
});
