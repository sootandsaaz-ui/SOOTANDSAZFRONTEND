import { cookies } from "next/headers";

/**
 * Server-side calls from the shop to the backend API.
 * In the browser, the shop calls its own /api/* paths, which next.config.mjs forwards to the backend.
 */
const BACKEND = (process.env.BACKEND_URL ?? "http://localhost:4000").replace(/\/$/, "");

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

/** GET a backend endpoint. Pass `auth: true` to forward the shopper's login cookie. */
export async function api<T>(path: string, opts: { auth?: boolean } = {}): Promise<T> {
  const headers: Record<string, string> = {};
  if (opts.auth) {
    const jar = await cookies();
    const c = jar.get("ss_customer");
    if (c) headers.cookie = `ss_customer=${c.value}`;
  }
  const res = await fetch(`${BACKEND}${path}`, { headers, cache: "no-store" });
  if (!res.ok) throw new ApiError(res.status, `${path} → ${res.status}`);
  return res.json() as Promise<T>;
}

/** Like api(), but returns null on 404/401 instead of throwing. */
export async function apiOrNull<T>(path: string, opts: { auth?: boolean } = {}): Promise<T | null> {
  try {
    return await api<T>(path, opts);
  } catch (e) {
    if (e instanceof ApiError && (e.status === 404 || e.status === 401)) return null;
    throw e;
  }
}
