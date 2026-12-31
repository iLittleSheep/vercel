/**
 * Absolute origin of the site, without a trailing slash.
 *
 * Server-only: VERCEL_PROJECT_PRODUCTION_URL is not exposed to the browser, so
 * do not import this from a client component. It lives apart from `site.ts`
 * for that reason.
 */
function resolveBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  // Vercel provides the production domain without a protocol.
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production}`;

  return "http://localhost:3000";
}

export const baseUrl = resolveBaseUrl();
