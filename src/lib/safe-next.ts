// Only allows redirecting to a path on this site, never to another origin.
export function safeNext(value: string | null | undefined, fallback = "/events"): string {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.startsWith("/\\")) return fallback;
  return value;
}
