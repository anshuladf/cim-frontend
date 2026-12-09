import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { ApiError } from "./client";
import { callEndpoint, resolvePath } from "./endpoint";

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
  delete process.env.NEXT_PUBLIC_API_BASE_URL;
  delete process.env.API_BASE_URL;
});

test("resolvePath fills placeholders (encoded) and appends the query string", () => {
  assert.equal(resolvePath("/cim/workspaces/{workspaceId}/posts", { params: { workspaceId: "a b/c" } }), "/cim/workspaces/a%20b%2Fc/posts");
  assert.equal(resolvePath("/x", { query: { page: 2, q: "a&b", skip: undefined } }), "/x?page=2&q=a%26b");
  assert.equal(resolvePath("/x?v=1", { query: { page: 2 } }), "/x?v=1&page=2");
  assert.throws(() => resolvePath("/w/{workspaceId}"), /Missing path param "workspaceId"/);
});

test("a mocked endpoint returns the mock and never calls fetch", async () => {
  globalThis.fetch = () => assert.fail("fetch should not be called");
  const data = await callEndpoint({ method: "GET", path: "/x/{id}", useMock: true }, { params: { id: "1" } }, () => ({ ok: 1 }));
  assert.deepEqual(data, { ok: 1 });
});

test("a live endpoint calls base URL + path with method, JSON body and forwarded headers", async () => {
  process.env.API_BASE_URL = "https://api.test/v1/";
  const calls: { url: string; init: RequestInit }[] = [];
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    calls.push({ url, init });
    return new Response(JSON.stringify({ id: "w1" }), { status: 200 });
  }) as typeof fetch;

  const data = await callEndpoint(
    { method: "POST", path: "/cim/workspaces/{workspaceId}/copy", useMock: false },
    { params: { workspaceId: "w 1" }, body: { title: "T" }, init: { headers: { cookie: "s=1" } } },
    () => assert.fail("mock should not be used"),
  );

  assert.deepEqual(data, { id: "w1" });
  assert.equal(calls[0].url, "https://api.test/v1/cim/workspaces/w%201/copy");
  assert.equal(calls[0].init.method, "POST");
  assert.equal(calls[0].init.body, JSON.stringify({ title: "T" }));
  const headers = calls[0].init.headers as Record<string, string>;
  assert.equal(headers.cookie, "s=1");
  assert.equal(headers["Content-Type"], "application/json");
});

test("a full URL in the path ignores the base URL", async () => {
  process.env.API_BASE_URL = "https://api.test";
  let called = "";
  globalThis.fetch = (async (url: string) => {
    called = url;
    return new Response("[]", { status: 200 });
  }) as typeof fetch;
  await callEndpoint({ method: "GET", path: "https://other.test/brands", useMock: false }, {}, () => []);
  assert.equal(called, "https://other.test/brands");
});

test("errors become ApiError with the status and JSON body; a missing base URL explains itself", async () => {
  process.env.API_BASE_URL = "https://api.test";
  globalThis.fetch = (async () => new Response(JSON.stringify({ message: "nope" }), { status: 404 })) as typeof fetch;
  await assert.rejects(
    callEndpoint({ method: "GET", path: "/missing", useMock: false }, {}, () => null),
    (e: unknown) => e instanceof ApiError && e.status === 404 && (e.body as { message: string }).message === "nope",
  );

  delete process.env.API_BASE_URL;
  await assert.rejects(
    callEndpoint({ method: "GET", path: "/x", useMock: false }, {}, () => null),
    /Set NEXT_PUBLIC_API_BASE_URL/,
  );
});
