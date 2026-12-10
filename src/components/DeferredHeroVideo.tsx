"use client";

import { useEffect, useRef } from "react";

export function DeferredHeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.pause();
  }, []);

  return (
    <video
      ref={videoRef}
      className="home-hero-image home-hero-video object-cover w-full h-full"
      src="/videos/orchard-hero.mp4"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}
