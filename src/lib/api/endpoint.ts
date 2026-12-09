import { apiFetch } from "./client";

export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/**
 * One API endpoint. Declared in a feature's `*.endpoints.ts` file — the single
 * place to paste the real path and switch an endpoint from its mock to the API.
 */
export interface EndpointConfig {
  method: HttpMethod;
  /**
   * Path relative to the API base URL (or a full https:// URL).
   * `{name}` placeholders are filled from the call's params, e.g.
   * "/cim/workspaces/{workspaceId}/overview".
   */
  path: string;
  /** true → return the local mock data; false → call the real API. */
  useMock: boolean;
}

export interface CallOptions {
  /** Values for the `{name}` placeholders in the path. */
  params?: Record<string, string | number>;
  /** Query-string values; undefined ones are skipped. */
  query?: Record<string, string | number | boolean | undefined>;
  /** JSON request body. */
  body?: unknown;
  /** Extra fetch options, e.g. forwarded headers when calling from the server. */
  init?: RequestInit;
}

/** Simulated latency for mocked endpoints (ms), to preview loading states. 0 by default. */
const MOCK_LATENCY_MS = Number(process.env.NEXT_PUBLIC_MOCK_LATENCY_MS ?? 0) || 0;
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fills `{name}` placeholders and appends the query string. */
export function resolvePath(path: string, { params = {}, query }: Pick<CallOptions, "params" | "query"> = {}): string {
  const filled = path.replace(/\{(\w+)\}/g, (_, name: string) => {
    if (params[name] === undefined) throw new Error(`Missing path param "${name}" for ${path}`);
    return encodeURIComponent(String(params[name]));
  });
  const qs = Object.entries(query ?? {})
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
    .join("&");
  return qs ? `${filled}${filled.includes("?") ? "&" : "?"}${qs}` : filled;
}

/**
 * Calls an endpoint, or serves `mock` while the endpoint is still on its mock.
 * The mock and the API must return the same shape (the generic `T`).
 */
export async function callEndpoint<T>(
  endpoint: EndpointConfig,
  options: CallOptions,
  mock: () => T | Promise<T>,
): Promise<T> {
  if (endpoint.useMock) {
    if (MOCK_LATENCY_MS > 0) await delay(MOCK_LATENCY_MS);
    return mock();
  }
  const { body, init = {} } = options;
  return apiFetch<T>(resolvePath(endpoint.path, options), {
    ...init,
    method: endpoint.method,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
