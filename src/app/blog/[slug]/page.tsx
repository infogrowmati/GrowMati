import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getInsight, getInsights } from "@/lib/sanity-insights";
import { Eyebrow } from "@/components/PageParts";
import { ArticleEngagement } from "./ArticleEngagement";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { fallbackInsights } from "@/lib/insights";
import { absoluteUrl, pageMetadata, SITE_NAME } from "@/lib/site";

export async function generateStaticParams() {
  const insights = await getInsights();
  const slugs = insights.length ? insights.map(({ slug }) => slug) : [fallbackInsights[0].slug];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const insight = await getInsight(slug);
  return insight
    ? pageMetadata(insight.title, insight.preview, `/blog/${insight.slug}`, typeof insight.image === "string" ? insight.image : insight.image.src)
    : { title: "Insight not found", robots: { index: false, follow: true } };
}

export default async function InsightArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = await getInsight(slug);
  if (!insight) notFound();

  return (
    <InsightArticle insight={insight} />
  );
}

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const image = value.asset as { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } } | undefined;
      if (!image?.url) return null;
      const width = image.metadata?.dimensions?.width || 1200;
      const height = image.metadata?.dimensions?.height || 800;
      return (
        <figure className="insight-inline-image">
          <Image src={image.url} alt={String(value.alt || "")} width={width} height={height} sizes="(max-width: 700px) 100vw, 760px" />
          {value.caption && <figcaption>{String(value.caption)}</figcaption>}
        </figure>
      );
    },
  },
  marks: {
    link: ({ children, value }) => {
      const href = typeof value?.href === "string" ? value.href.trim() : "";
      if (!href) return <>{children}</>;
      const external = /^https?:\/\//i.test(href);
      return <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{children}</a>;
    },
  },
};

function InsightArticle({ insight }: { insight: NonNullable<Awaited<ReturnType<typeof getInsight>>> }) {
  const imageUrl = typeof insight.image === "string" ? insight.image : insight.image.src;
  return (
    <main className="insight-article-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: insight.title,
        description: insight.preview,
        image: imageUrl,
        mainEntityOfPage: absoluteUrl(`/blog/${insight.slug}`),
        publisher: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
      }).replace(/</g, "\\u003c") }} />
      <header className="insight-article-header container">
        <Link href="/blog" className="underlined-link"><ArrowLeft size={17} /> All insights</Link>
        <Eyebrow>Field notes · Farm intelligence</Eyebrow>
        <h1>{insight.title}</h1>
        <p className="insight-article-deck">{insight.preview}</p>
      </header>
      {insight.image && <div className="insight-article-hero container">
        <Image src={insight.image} alt={insight.imageAlt || ""} fill priority sizes="(max-width: 1100px) 100vw, 90vw" />
      </div>}
      <article className="insight-article-body">
        {insight.body?.length ? <PortableText value={insight.body as never} components={portableTextComponents} /> : insight.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
        {insight.takeaway && <aside className="insight-takeaway"><span>In short</span><p>{insight.takeaway}</p></aside>}
      </article>
      <div className="container"><ArticleEngagement slug={insight.slug} /></div>
    </main>
  );
}
