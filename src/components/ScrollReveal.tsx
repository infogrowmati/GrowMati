"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollRevealProps = {
  children: string;
  scrollContainerRef?: RefObject<HTMLElement | null>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;
  containerClassName?: string;
  textClassName?: string;
  rotationEnd?: string;
  wordAnimationEnd?: string;
  tag?: "h1" | "h2";
  italicFromWord?: string;
};

export default function ScrollReveal({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,
  containerClassName = "",
  textClassName = "",
  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",
  tag: Tag = "h1",
  italicFromWord,
}: ScrollRevealProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const words = useMemo(() => {
    const textWords = children.split(/(\s+)/);
    const italicStartIndex = italicFromWord
      ? textWords.findIndex((word) => word === italicFromWord)
      : -1;
    return textWords.map((word, index) => {
      if (/^\s+$/.test(word)) return word;
      return (
        <span className="scroll-reveal-word" key={index}>
          {italicStartIndex >= 0 && index >= italicStartIndex ? <em>{word}</em> : word}
        </span>
      );
    });
  }, [children, italicFromWord]);

  useEffect(() => {
    const element = headingRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scroller = scrollContainerRef?.current ?? window;
    const context = gsap.context(() => {
      gsap.fromTo(element, { transformOrigin: "0% 50%", rotate: baseRotation }, {
        ease: "none",
        rotate: 0,
        scrollTrigger: { trigger: element, scroller, start: "top bottom", end: rotationEnd, scrub: true },
      });

      const wordElements = element.querySelectorAll<HTMLElement>(".scroll-reveal-word");
      const trigger = { trigger: element, scroller, start: "top bottom-=20%", end: wordAnimationEnd, scrub: true };
      gsap.fromTo(wordElements, { opacity: baseOpacity, willChange: "opacity" }, {
        ease: "none", opacity: 1, stagger: 0.05, scrollTrigger: trigger,
      });
      if (enableBlur) {
        gsap.fromTo(wordElements, { filter: `blur(${blurStrength}px)` }, {
          ease: "none", filter: "blur(0px)", stagger: 0.05, scrollTrigger: trigger,
        });
      }
    }, element);

    return () => context.revert();
  }, [children, scrollContainerRef, enableBlur, baseRotation, baseOpacity, rotationEnd, wordAnimationEnd, blurStrength]);

  return (
    <Tag ref={headingRef} className={`scroll-reveal-heading ${containerClassName} ${textClassName}`.trim()}>
      {words}
    </Tag>
  );
}
