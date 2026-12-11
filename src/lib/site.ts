/** Set SITE_URL only after the production origin is confirmed. */
export function productionOrigin(value = process.env.SITE_URL): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      url.hostname === "localhost" ||
      url.hostname.endsWith(".localhost") ||
      /^[\d.]+$/.test(url.hostname) ||
      url.hostname.includes(":")
    ) {
      throw new Error("Expected a public HTTPS origin");
    }
    return url.origin;
  } catch {
    throw new Error(
      "SITE_URL must be the confirmed public HTTPS origin without a path, credentials, query or fragment.",
    );
  }
}
