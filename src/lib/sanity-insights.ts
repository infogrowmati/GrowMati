import { createClient } from "@sanity/client";
import { fallbackInsights, type Insight } from "@/lib/insights";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "zjamasuj";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";
const readToken = process.env.SANITY_API_READ_TOKEN;

const client = projectId && dataset
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
      ...(readToken ? { token: readToken } : {}),
    })
  : null;

const imageProjection = `"image": heroImage.asset->url, "imageAlt": heroImage.alt`;
const bodyProjection = `body[]{..., _type == "image" => {"asset": asset->{url, metadata{dimensions}}}}`;

const insightsQuery = `*[_type == "insight" && defined(slug.current) && (!defined(publishedAt) || publishedAt <= now())] | order(publishedAt desc){
  "slug": slug.current,
  title,
  "preview": excerpt,
  ${imageProjection},
  ${bodyProjection},
  takeaway
}`;

const insightBySlugQuery = `*[_type == "insight" && slug.current == $slug && (!defined(publishedAt) || publishedAt <= now())][0]{
  "slug": slug.current,
  title,
  "preview": excerpt,
  ${imageProjection},
  ${bodyProjection},
  takeaway
}`;

type SanityInsight = Omit<Insight, "image" | "sections" | "takeaway"> & {
  image?: string;
  imageAlt?: string;
  sections?: Insight["sections"];
  takeaway?: string;
};

function normalizeInsight(post: SanityInsight): Insight {
  return {
    ...post,
    image: post.image || fallbackInsights.find((item) => item.slug === post.slug)?.image || "",
    sections: post.sections || [],
    takeaway: post.takeaway || "",
  };
}

export async function getInsights(): Promise<Insight[]> {
  if (!client) return [...fallbackInsights];

  try {
    const posts = await client.fetch<SanityInsight[]>(insightsQuery, {}, { next: { revalidate: 60 } });
    // Keep the editorial cards present on a newly connected or empty dataset.
    return posts.length ? posts.map(normalizeInsight) : [...fallbackInsights];
  } catch (error) {
    console.error("Could not load published Sanity Insights; using the local fallback.", error);
    return [...fallbackInsights];
  }
}

export async function getInsight(slug: string): Promise<Insight | null> {
  if (!client) return fallbackInsights.find((item) => item.slug === slug) || null;

  try {
    const post = await client.fetch<SanityInsight | null>(insightBySlugQuery, { slug }, { next: { revalidate: 60 } });
    return post ? normalizeInsight(post) : null;
  } catch (error) {
    console.error(`Could not load Sanity Insight "${slug}"; using the local fallback.`, error);
    return fallbackInsights.find((item) => item.slug === slug) || null;
  }
}
