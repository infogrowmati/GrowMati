"use client"

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Owns site-wide smooth scrolling and scroll-led reveals. */
export function ExperienceProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Keep global scroll animation state out of the persistent App Router shell.
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let active = true;
    let cleanup = () => {};
    let resetRoute = () => {};

    const onRouteStart = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link || link.target || link.hasAttribute("download")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === pathname) return;
      resetRoute();
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    document.addEventListener("click", onRouteStart, true);

    void Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
      import("lenis"),
    ]).then(([gsapModule, scrollTriggerModule, lenisModule]) => {
      if (!active) return;
      
      const gsap = gsapModule.default;
      const { ScrollTrigger } = scrollTriggerModule;
      const Lenis = lenisModule.default;
      
      gsap.registerPlugin(ScrollTrigger);
      document.documentElement.classList.add("lenis");
      
      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      });
      resetRoute = () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        lenis.scrollTo(0, { immediate: true, force: true });
        lenis.resize();
      };

      const updateScrollTrigger = () => ScrollTrigger.update();
      
      // Lenis raf loop integration with GSAP ticker
      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      lenis.on("scroll", updateScrollTrigger);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        lenis.off("scroll", updateScrollTrigger);
        gsap.ticker.remove(tick);
        lenis.destroy();
        document.documentElement.classList.remove("lenis");
      };
    });

    return () => {
      active = false;
      document.removeEventListener("click", onRouteStart, true);
      cleanup();
    };
  }, [pathname]);

  // Effect 2: Route-specific reveal element triggers
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let active = true;
    let revert = () => {};
    let cancelSchedule = () => {};
    const resetRouteState = () => {
      void import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      });
      document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((element) => {
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
        element.style.removeProperty("visibility");
      });
    };
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const initializeReveals = () => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([gsapModule, scrollTriggerModule]) => {
          if (!active) return;

          const gsap = gsapModule.default;
          const { ScrollTrigger } = scrollTriggerModule;

          gsap.registerPlugin(ScrollTrigger);

          ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
          const context = gsap.context(() => {
            gsap.utils
              .toArray<HTMLElement>("[data-reveal]")
              .forEach((element) => {
                gsap.fromTo(
                  element,
                  // Keep server-rendered content visible if animation setup fails.
                  { y: 28 },
                  {
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    clearProps: "all",
                    scrollTrigger: {
                      trigger: element,
                      start: "top 88%",
                      once: true,
                    },
                  }
                );
              });
          });

          ScrollTrigger.refresh();
          revert = () => context.revert();
        }
      );
    };

    // Wait until the initial route has hydrated before GSAP adds inline styles
    // to server-rendered elements. This avoids React hydration mismatches.
    const idleWindow = window as Window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    if (idleWindow.requestIdleCallback) {
      const idleId = idleWindow.requestIdleCallback(initializeReveals, { timeout: 1000 });
      cancelSchedule = () => idleWindow.cancelIdleCallback?.(idleId);
    } else {
      const timeoutId = window.setTimeout(initializeReveals, 150);
      cancelSchedule = () => window.clearTimeout(timeoutId);
    }

    return () => {
      active = false;
      cancelSchedule();
      revert();
      resetRouteState();
    };
  }, [pathname]);

  return <>{children}</>;
}

