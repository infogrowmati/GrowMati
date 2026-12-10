import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Eyebrow } from "@/components/PageParts";
import { getInsights } from "@/lib/sanity-insights";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata("Growmati Insights", "Notes and perspectives on regenerative orchard transitions, carbon readiness, and farm intelligence.", "/blog");

export default async function BlogPage() {
  const insights = await getInsights();
  return (
    <section className="blog-index">
      <div className="container">
        <Eyebrow>Field notes · Farm intelligence</Eyebrow>
        <h1>Growমাটি Insights</h1>
        <p className="blog-index-intro">
          Short perspectives on building healthier orchards, making informed
          transitions, and learning from what happens in the field.
        </p>
        {insights.length ? <div className="blog-grid">
          {insights.map((insight) => (
            <Link className="blog-article" href={`/blog/${insight.slug}`} key={insight.slug}>
              <div className="blog-article-image">
                {insight.image && <Image src={insight.image} alt={insight.imageAlt || ""} fill sizes="(max-width: 700px) 100vw, 50vw" />}
              </div>
              <div className="blog-article-copy">
                <h2>{insight.title}</h2>
                <p>{insight.preview}</p>
                <span className="insight-read-link">Read the insight <ArrowUpRight size={16} /></span>
              </div>
            </Link>
          ))}
        </div> : <p>No insights have been published yet. Please check back soon.</p>}
      </div>
    </section>
  );
}
