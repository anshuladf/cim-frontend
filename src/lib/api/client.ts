// HTTP client shared by every feature's services. Features never call fetch
// directly: they declare endpoints (see features/*/services/*.endpoints.ts) and
// call them through `callEndpoint` in ./endpoint.ts.

/** A non-2xx response. `body` is the parsed JSON error payload, when there is one. */
export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Base URL for relative endpoint paths.
 * - Browser: NEXT_PUBLIC_API_BASE_URL (inlined at build time — never put secrets in it).
 * - Server:  API_BASE_URL if set (e.g. an internal hostname), otherwise the public one.
 */
export function apiBaseUrl(): string {
  const server = typeof window === "undefined" ? process.env.API_BASE_URL : undefined;
  return (server ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/$/, "");
}

/** Joins the base URL and a path. Absolute URLs (https://…) are used as they are. */
export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const base = apiBaseUrl();
  if (!base) {
    throw new Error(
      `No API base URL for "${path}". Set NEXT_PUBLIC_API_BASE_URL in .env.local, ` +
        `or keep the endpoint on its mock (useMock: true).`,
    );
  }
  return `${base}${path.startsWith("/") ? "" : "/"}${path}`;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(apiUrl(path), {
    credentials: "include", // send the session cookie from the browser
    ...init,
    headers: {
      Accept: "application/json",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });

  if (!res.ok) {
    let body: unknown;
    try {
      body = await res.json();
    } catch {
      // Not JSON.
    }
    throw new ApiError(res.status, `${init.method ?? "GET"} ${path} failed with ${res.status}`, body);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}
