"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SplitText = dynamic(() => import("@/components/SplitText"), { ssr: false });

export function LazyClosingTitle({ text }: { text: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setAnimate(true);
      observer.disconnect();
    }, { rootMargin: "120px" });

    observer.observe(heading);
    return () => observer.disconnect();
  }, []);

  if (animate) {
    return (
      <SplitText
        text={text}
        tag="h2"
        className="closing-title-split"
        delay={50}
        duration={1.25}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="left"
      />
    );
  }

  return <h2 ref={headingRef} className="closing-title-split">{text}</h2>;
}
