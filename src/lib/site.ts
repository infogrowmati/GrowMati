export const SITE_NAME = "growমাটি";
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
if (process.env.NODE_ENV === "production" && !configuredSiteUrl) {
  throw new Error("Set NEXT_PUBLIC_SITE_URL to the canonical production origin, for example https://www.your-domain.com.");
}
export const SITE_URL = (configuredSiteUrl
  ? `${/^https?:\/\//i.test(configuredSiteUrl) ? "" : "https://"}${configuredSiteUrl}`
  : process.env.NODE_ENV === "development" ? "http://localhost:3001" : "").replace(/\/$/, "");
export const DEFAULT_DESCRIPTION =
  "Grow healthier orchards with practical regenerative transition plans, carbon readiness, and farm intelligence.";
export const DEFAULT_SOCIAL_IMAGE = "/opengraph-image.png";

export function absoluteUrl(path: string) {
  return SITE_URL ? new URL(path, SITE_URL).toString() : path;
}
import type { Metadata } from "next";


export function pageMetadata(title: string, description: string, path: string, image = DEFAULT_SOCIAL_IMAGE): Metadata {
  const url = absoluteUrl(path);
  const imageUrl = image.startsWith("http") ? image : absoluteUrl(image);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: imageUrl, width: 1200, height: 630, alt: `${SITE_NAME} — ${title}` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [imageUrl] },
  };
}
