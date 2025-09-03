import type { IncomingMessage } from "http";
import { headers } from "next/headers";

export async function getBaseUrlFromHeaders() {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? (process.env.NODE_ENV === "production" ? "https" : "http");
  const host  = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  return `${proto}://${host}`;
}

export async function getDomainFromHeaders() {
  const h = await headers();
  const host  = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  return host;
}

export function getBaseUrl(req?: IncomingMessage) {
  // Ưu tiên header do proxy set
  const proto =
    (req?.headers["x-forwarded-proto"] as string) ||
    (process.env.NODE_ENV === "production" ? "https" : "http");

  const host =
    (req?.headers["x-forwarded-host"] as string) ||
    (req?.headers["host"] as string) ||
    "localhost:3000";

  return `${proto}://${host}`;
}