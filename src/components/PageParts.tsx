import React from "react";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight } from "lucide-react";
import field from "@/assets/orchard-field.jpg";
import { workItems } from "@/lib/work-items";
import { LazyClosingTitle } from "./LazyClosingTitle";
import ScrollReveal from "./ScrollReveal";
import orchardPlanImage from "@/assets/pages/orchard.jpg";
import carbonAuditImage from "@/assets/pages/carbon.jpg";
import dataMrvImage from "@/assets/pages/mrv.jpg";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

const workImages = [orchardPlanImage, carbonAuditImage, dataMrvImage];

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="eyebrow-dot" />
      {children}
    </span>
  );
}

export function WorkGrid() {
  return (
    <div className="work-grid">
      {workItems.map((item, i) => (
        <Link
          href={item.to}
          className={`work-card work-card-${i + 1}`}
          key={item.number}
        >
          <Image
            src={workImages[i]}
            alt=""
            fill
            sizes="(max-width: 900px) 100vw, 55vw"
            className="work-card-image"
          />
          <span className="work-card-image-shade" aria-hidden="true" />
          <span className="work-card-top">
            <span>
              {item.number} / {item.tag}
            </span>
            <ArrowUpRight size={24} />
          </span>
          <div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}

export function ClosingCTA({
  eyebrow = "Let’s begin with what your land is telling you.",
  title = "Make the next season your strongest yet.",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
}) {
  return (
    <section className="closing-cta" data-reveal>
      <div className="container">
        <Eyebrow>{eyebrow}</Eyebrow>
        <div className="closing-row">
          {typeof title === "string" ? (
            <LazyClosingTitle text={title} />
          ) : (
            <h2>{title}</h2>
          )}
        </div>
      </div>
    </section>
  );
}

export function InteriorHero({
  eyebrow,
  title,
  description,
  image = field,
  imageAlt = "Cover crops flourishing beneath orchard trees",
  showAssessmentLink = true,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image?: StaticImageData | false;
  imageAlt?: string;
  showAssessmentLink?: boolean;
}) {
  return (
    <>
      <section className="interior-hero" data-reveal>
        <div className="container">
          <Eyebrow>{eyebrow}</Eyebrow>
          <ScrollReveal>{title}</ScrollReveal>
          <p>{description}</p>
          <div className="hero-link-row">
            {showAssessmentLink && (
              <Link href="/assessment" className="pill-link">
                Assess your orchard <ArrowUpRight size={17} />
              </Link>
            )}
            <Link href="/contact#book-a-call" className="underlined-link">
              Book a call <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      {image && (
        <div className="interior-photo">
          <Image
            src={image}
            placeholder="blur"
            width={1400}
            height={1000}
            alt={imageAlt}
            className="w-full h-auto object-cover"
          />
        </div>
      )}
    </>
  );
}

export function WorkDetail({
  eyebrow,
  title,
  description,
  quote,
  attribution,
  problem,
  lists,
  closing,
  story,
  image,
  imageAlt,
  canonicalPath,
}: {
  eyebrow: string;
  title: string;
  description: string;
  quote: string;
  attribution: string;
  problem: string;
  lists: { label: string; items: string[] }[];
  closing: string;
  story: string[];
  image?: StaticImageData;
  imageAlt: string;
  canonicalPath: string;
}) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: title,
        description,
        provider: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
        url: absoluteUrl(canonicalPath),
        image: image ? absoluteUrl(image.src) : undefined,
      }).replace(/</g, "\\u003c") }} />
      <InteriorHero eyebrow={eyebrow} title={title} description={description} image={image} imageAlt={imageAlt} />
      <section className="quote-section" data-reveal>
        <div className="container">
          <span className="quote-mark">“</span>
          <blockquote>{quote}</blockquote>
          <cite>— {attribution}</cite>
        </div>
      </section>
      <section className="detail-section" data-reveal>
        <div className="container detail-grid">
          <div>
            <Eyebrow>The challenge</Eyebrow>
            <h2>{problem}</h2>
          </div>
          <div>
            {lists.map((list) => (
              <div className="detail-list" key={list.label}>
                <h3>{list.label}</h3>
                <div className="tag-list">
                  {list.items.map((item) => (
                    <span key={item}>↗ {item}</span>
                  ))}
                </div>
              </div>
            ))}
            <p className="detail-closing">{closing}</p>
            <Link href="/assessment" className="underlined-link">
              Explore your next step <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="story-section" data-reveal>
        <div className="container story-grid">
          <Eyebrow>The story</Eyebrow>
          <div>
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>
      <ClosingCTA />
    </>
  );
}
