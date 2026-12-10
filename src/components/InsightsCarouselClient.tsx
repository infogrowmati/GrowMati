"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Insight } from "@/lib/insights";

export function InsightsCarouselClient({ insights }: { insights: Insight[] }) {
  const trackRef = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>(".insight-card");
    track.scrollBy({ left: direction * ((card?.offsetWidth ?? 320) + 20), behavior: "smooth" });
  }

  if (!insights.length) return <p>New field notes are coming soon.</p>;

  return (
    <div className="insights-carousel-wrap">
      <div className="insights-carousel" ref={trackRef} aria-label="Growমাটি insights">
        {insights.map((insight) => (
          <Link className="insight-card" href={`/blog/${insight.slug}`} key={insight.slug}>
            <div className="insight-card-image">
              {insight.image && <Image src={insight.image} alt={insight.imageAlt || ""} fill sizes="(max-width: 700px) 85vw, (max-width: 1100px) 45vw, 30vw" />}
            </div>
            <div className="insight-card-copy">
              <h3>{insight.title}</h3>
              <p>{insight.preview}</p>
              <span className="insight-read-link">Read the insight <ArrowUpRight size={16} /></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="insights-controls" aria-label="Carousel controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous insight"><ArrowLeft size={18} /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next insight"><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}
