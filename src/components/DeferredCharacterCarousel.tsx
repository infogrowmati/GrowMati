"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { CharacterCarouselCard, CharacterCarouselProps } from "@/shaders/character-carousel/CharacterCarousel";

const InteractiveCarousel = dynamic(
  () => import("@/shaders/character-carousel/CharacterCarousel").then((module) => module.CharacterCarousel),
  { ssr: false },
);

export function DeferredCharacterCarousel({ cards, ...props }: CharacterCarouselProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setShouldLoad(true);
      observer.disconnect();
    }, { rootMargin: "320px" });

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={frameRef} className="crop-carousel-frame">
      {shouldLoad ? (
        <InteractiveCarousel {...props} cards={cards} />
      ) : (
        <div className="crop-carousel-placeholder" aria-label="Orchard crops">
          {(cards as CharacterCarouselCard[] | undefined)?.map((card) => <span key={card.name}>{card.name}</span>)}
        </div>
      )}
    </div>
  );
}
