"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";

const KOALENDAR_URL = "https://koalendar.com/e/meet-with-our-team-749";
const KOALENDAR_SCRIPT = "https://koalendar.com/assets/widget.js";

type KoalendarOptions = { url: string; selector: string };
type KoalendarCommand = (command: "init" | "inline", options?: KoalendarOptions) => void;
type KoalendarQueue = KoalendarCommand & { props?: unknown[][] };

declare global {
  interface Window {
    Koalendar?: KoalendarQueue;
    __growmatiKoalendarInitialized?: boolean;
  }
}

export function KoalendarInline() {
  const widgetRef = useRef<HTMLDivElement>(null);
  const [loadWidget, setLoadWidget] = useState(false);
  const [scriptFailed, setScriptFailed] = useState(false);

  useEffect(() => {
    const element = widgetRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const timeoutId = window.setTimeout(() => setLoadWidget(true), 0);
      return () => window.clearTimeout(timeoutId);
    }

    const observer = new IntersectionObserver(([entry]) => {
      const isVisible = entry?.isIntersecting ?? false;
      document.querySelector<HTMLElement>(".whatsapp-float")
        ?.classList.toggle("koalendar-obscured", isVisible);
      if (isVisible) setLoadWidget(true);
    }, { rootMargin: "300px" });

    observer.observe(element);
    return () => {
      observer.disconnect();
      document.querySelector<HTMLElement>(".whatsapp-float")
        ?.classList.remove("koalendar-obscured");
    };
  }, []);

  useEffect(() => {
    const element = widgetRef.current;
    if (!loadWidget || !element || element.dataset.koalendarQueued) return;

    if (!window.Koalendar) {
      const queue = ((...args: Parameters<KoalendarCommand>) => {
        (queue.props ||= []).push(args);
      }) as KoalendarQueue;
      queue.props = [];
      window.Koalendar = queue;
    }

    element.dataset.koalendarQueued = "true";
    if (!window.__growmatiKoalendarInitialized) {
      window.Koalendar("init");
      window.__growmatiKoalendarInitialized = true;
    }
    window.Koalendar("inline", {
      url: KOALENDAR_URL,
      selector: "#inline-widget-meet-with-our-team-749",
    });
  }, [loadWidget]);

  return (
    <div className="koalendar-embed">
      <div
        ref={widgetRef}
        id="inline-widget-meet-with-our-team-749"
        className="koalendar-inline-widget"
        role="region"
        aria-label="Choose a meeting time with growmati"
      >
        {!loadWidget && <p>Meeting times load when you reach this section.</p>}
      </div>
      {loadWidget && (
        <Script
          id="koalendar-widget-script"
          src={KOALENDAR_SCRIPT}
          strategy="afterInteractive"
          onError={() => setScriptFailed(true)}
        />
      )}
      <p className="koalendar-fallback">
        {scriptFailed ? "The embedded calendar could not load." : "Prefer a separate page?"}{" "}
        <a href={KOALENDAR_URL} target="_blank" rel="noopener noreferrer">
          Open the booking page
        </a>
      </p>
    </div>
  );
}
