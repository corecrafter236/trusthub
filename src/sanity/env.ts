function requiredEnv(name: string, value: string | undefined) {
  if (!value) {
    throw new Error(`Missing ${name}`);
  }
  return value;
}

export const projectId = requiredEnv(
  "NEXT_PUBLIC_SANITY_PROJECT_ID",
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
);
export const dataset = requiredEnv(
  "NEXT_PUBLIC_SANITY_DATASET",
  process.env.NEXT_PUBLIC_SANITY_DATASET,
);
export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-02-01";
function vercelSiteUrl() {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (productionHost) {
    return productionHost.startsWith("http")
      ? productionHost
      : `https://${productionHost}`;
  }
  const deploymentHost = process.env.VERCEL_URL;
  if (deploymentHost) {
    return `https://${deploymentHost}`;
  }
  return "http://127.0.0.1:3000";
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || vercelSiteUrl();
