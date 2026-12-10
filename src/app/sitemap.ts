import type { MetadataRoute } from "next";
import { getInsights } from "@/lib/sanity-insights";
import { SITE_URL } from "@/lib/site";

const staticRoutes = [
  "",
  "/about",
  "/our-work",
  "/technologies",
  "/careers",
  "/contact",
  "/assessment",
  "/waitlist",
  "/blog",
  "/work/orchard-transition",
  "/work/carbon-audit",
  "/work/data-mrv-engine",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!SITE_URL) throw new Error("Set NEXT_PUBLIC_SITE_URL to the production site origin before generating the sitemap.");
  const insights = await getInsights();

  return [
    ...staticRoutes.map((path) => ({
      url: `${SITE_URL}${path || "/"}`,
      changeFrequency: path === "/blog" ? "weekly" as const : "monthly" as const,
      priority: path === "" ? 1 : path === "/blog" ? 0.8 : 0.7,
    })),
    ...insights.map((insight) => ({
      url: `${SITE_URL}/blog/${insight.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
