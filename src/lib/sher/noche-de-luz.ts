const localOrigin = "http://127.0.0.1:3082";
const deploymentOrigin = process.env.SHER_NOCHE_DE_LUZ_PREVIEW_ORIGIN ?? "";
const previewOrigin = process.env.VERCEL_ENV === "preview"
  && /^https:\/\/[a-z0-9]+(?:-[a-z0-9]+)*\.vercel\.app$/.test(deploymentOrigin)
  ? deploymentOrigin
  : undefined;
const productionOrigin = process.env.VERCEL_ENV === "production"
  && /^https:\/\/[a-z0-9]+(?:-[a-z0-9]+)*\.vercel\.app$/.test(deploymentOrigin)
  ? deploymentOrigin
  : undefined;
const origin = process.env.NODE_ENV === "development" ? localOrigin : previewOrigin ?? productionOrigin;

export const nocheDeLuzDemo = {
  enabled: Boolean(origin) && (process.env.SHER_NOCHE_DE_LUZ_PREVIEW === "true" || process.env.SHER_NOCHE_DE_LUZ_PRODUCTION === "true" && process.env.VERCEL_ENV === "production"),
  url: origin ? origin + "/noche-de-luz.demo.html" : undefined,
  cover: process.env.NODE_ENV === "development" ? localOrigin + "/portada.png" : "/images/sh-01d/noche-de-luz.png",
} as const;
