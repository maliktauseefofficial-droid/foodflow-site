const fallbackApiUrl = "http://localhost:10000";

export const apiBaseUrl = (process.env.NEXT_PUBLIC_API_URL ?? fallbackApiUrl).replace(/\/$/, "");

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
  });
  const payload = (await response.json().catch(() => null)) as { data?: T; error?: string } | null;
  if (!response.ok) {
    throw new ApiError(payload?.error ?? `API request failed with ${response.status}`, response.status);
  }
  return (payload?.data ?? payload) as T;
}

export function apiGet<T>(path: string, init: RequestInit = {}) {
  return apiFetch<T>(path, { ...init, method: "GET" });
}

export function apiPost<T>(path: string, body: unknown, init: RequestInit = {}) {
  return apiFetch<T>(path, { ...init, method: "POST", body: JSON.stringify(body) });
}

export function apiPatch<T>(path: string, body: unknown, init: RequestInit = {}) {
  return apiFetch<T>(path, { ...init, method: "PATCH", body: JSON.stringify(body) });
}
