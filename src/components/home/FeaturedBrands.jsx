import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { brands } from "../../data/brands";

// Two crossing diagonal ribbons, each an infinite horizontal marquee of
// brand names — matches the reference "tech stack ribbon" animation, with
// brand names standing in for the tech-stack words.

const MARQUEE_SPEED_PX_PER_SEC = 70;

function RibbonMarquee({ direction, bg, textColor, rotate, speed = MARQUEE_SPEED_PX_PER_SEC }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (reduceMotion) return; // static row, still fully readable

      const build = () => {
        tweenRef.current?.kill();
        // Track holds two identical copies of the brand list back-to-back,
        // so animating exactly half its width loops seamlessly.
        const halfWidth = track.scrollWidth / 2;
        const duration = halfWidth / speed;

        if (direction === "right") {
          gsap.set(track, { xPercent: -50 });
          tweenRef.current = gsap.to(track, { xPercent: 0, duration, ease: "none", repeat: -1 });
        } else {
          gsap.set(track, { xPercent: 0 });
          tweenRef.current = gsap.to(track, { xPercent: -50, duration, ease: "none", repeat: -1 });
        }
      };

      build();

      const handleResize = () => build();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, wrapRef);

    return () => {
      tweenRef.current?.kill();
      ctx.revert();
    };
  }, [direction, speed]);

  const doubled = [...brands, ...brands];

  return (
    <div
      ref={wrapRef}
      className="absolute left-1/2 top-1/2 w-[160%] -translate-x-1/2 -translate-y-1/2 overflow-hidden py-4 sm:py-5 shadow-[0_10px_35px_rgba(0,0,0,0.45)]"
      style={{ backgroundColor: bg, transform: `translate(-50%, -50%) rotate(${rotate}deg)` }}
    >
      <div ref={trackRef} className="flex items-center w-max whitespace-nowrap">
        {doubled.map((brand, i) => (
          <span
            key={`${brand.id}-${i}`}
            className="shrink-0 flex items-center font-alphagen font-black uppercase tracking-wide text-lg sm:text-2xl lg:text-3xl px-3 sm:px-4"
            style={{ color: textColor }}
          >
            {brand.name}
            <span className="mx-3 sm:mx-4 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: textColor === "#ffffff" ? "#ffffff" : "#dc2626" }} />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function FeaturedBrands() {
  return (
    <section className="relative py-24 sm:py-32 lg:py-40 bg-surface/40 border-y border-border-subtle overflow-hidden">
      <div className="relative h-40 sm:h-48 lg:h-56">
        <RibbonMarquee direction="left" bg="#0a0a0a" textColor="#ffffff" rotate={-6} />
        <RibbonMarquee direction="right" bg="#1e3a5f" textColor="#ffffff" rotate={6} />
      </div>
    </section>
  );
}