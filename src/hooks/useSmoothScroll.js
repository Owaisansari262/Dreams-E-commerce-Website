import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Homepage-only smooth scrolling.
 *
 * Wraps native wheel/touch scrolling with Lenis's inertia-based easing (the
 * same technique used on most "premium" marketing sites) so the page glides
 * to a stop instead of moving in raw, 1:1 jumps. GSAP's ScrollTrigger is
 * kept perfectly in sync with the smoothed scroll position via lenis's
 * "scroll" event + gsap.ticker, so every existing scroll-linked animation
 * on the homepage (hero carousel, brand showcase crossfade, product rail,
 * etc.) keeps working exactly as designed — only the underlying scroll
 * motion feels slower and smoother.
 *
 * Mounted/unmounted alongside the Home page only, so no other route's
 * scroll behavior is affected. Respects prefers-reduced-motion by not
 * engaging at all, leaving native scrolling in place.
 */
export default function useSmoothScroll() {
  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      // Higher duration + a gentle ease-out = a slightly slow, controlled,
      // "premium" settle instead of the browser's default instant scroll.
      duration: 1.35,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1,
      syncTouch: false,
    });

    const onLenisScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onLenisScroll);

    const raf = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    // Prevent gsap's ticker from trying to "catch up" after a tab is
    // backgrounded, which otherwise causes sudden score jumps once Lenis
    // is driving the scroll position.
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.off("scroll", onLenisScroll);
      lenis.destroy();
    };
  }, []);
}