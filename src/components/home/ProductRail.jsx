import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../product/ProductCard";

gsap.registerPlugin(ScrollTrigger);

// Featured Products — horizontal scroll-hijack row (desktop), matching the
// reference animation: the section pins in place while vertical scroll is
// translated into horizontal movement of the card row, and every other
// card sits lower than its neighbours — producing the alternating
// tall / short "wave" rhythm across the row (card 1 tall, card 2 short,
// card 3 tall, card 4 short, and so on) instead of every card sitting on
// the same baseline.
//
// ProductCard itself — markup, styling, hover behavior, click -> Quick
// View — is completely untouched. Only its position within the row
// (horizontal placement + the alternating vertical offset) is changed.
//
// Below the desktop breakpoint the pin/scroll-hijack is skipped entirely
// (same convention used elsewhere in this app for the same reason —
// scroll-jacking doesn't translate well to touch) in favor of a plain,
// natively swipeable horizontal row.
const CARD_OFFSET_CLASS = "lg:mt-14 xl:mt-16"; // how far the "short" (even-index) cards sit below the "tall" (odd-index) ones
const SCROLL_LENGTH_MULTIPLIER = 1.8; // how much *extra* scroll distance is required beyond the row's own width — higher = the row travels more slowly/gradually per pixel scrolled
const SCRUB = 0.8; // seconds the animation trails the raw scroll input by — smooths out fast/uneven scroll input (trackpad "bubble") instead of snapping 1:1

export default function ProductRail({ eyebrow, title, subtitle, products, action, tinted = false }) {
  const stageRef = useRef(null);
  const trackRef = useRef(null);

  const isCarousel = products.length > 1;

  useLayoutEffect(() => {
    if (!isCarousel) return;
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return; // cards stay in the plain, fully-accessible horizontal-scroll row below

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        let scrollTween;

        const build = () => {
          if (scrollTween) {
            scrollTween.scrollTrigger?.kill();
            scrollTween.kill();
          }
          gsap.set(track, { x: 0 });
          const first = track.firstElementChild;
          const last = track.lastElementChild;
          if (!first || !last) return;
          // getBoundingClientRect reflects real painted geometry even
          // when overflow is visible (unlike scrollWidth, which is
          // unreliable on flex containers without overflow:hidden/auto),
          // so this is the accurate total span of the row.
          const totalWidth = last.getBoundingClientRect().right - first.getBoundingClientRect().left;
          const distance = totalWidth - stage.offsetWidth;
          if (distance <= 0) return;

          scrollTween = gsap.to(track, {
            x: -distance,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              // Scroll length is stretched beyond the row's raw pixel
              // width (SCROLL_LENGTH_MULTIPLIER) so the row travels more
              // gradually per pixel scrolled — this is what makes it feel
              // slower/more deliberate instead of rushing across.
              end: () => `+=${distance * SCROLL_LENGTH_MULTIPLIER}`,
              scrub: SCRUB,
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });
        };

        build();
        // Rebuild if the row's natural width changes (fonts/images
        // finishing load, window resize) so the pin distance stays exact.
        const ro = new ResizeObserver(() => ScrollTrigger.refresh());
        ro.observe(track);

        return () => ro.disconnect();
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [products, isCarousel]);

  return (
    <section className={`py-16 sm:py-20 ${tinted ? "bg-surface/40 border-y border-border-subtle" : ""}`}>
      <div ref={stageRef} className="lg:overflow-hidden">
        <Container>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} action={action} />

          {isCarousel ? (
            <div
              ref={trackRef}
              className="flex gap-5 sm:gap-6 lg:gap-8 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none pb-2 lg:pb-0 will-change-transform"
            >
              {products.map((p, i) => (
                <div
                  key={p.id}
                  className={`shrink-0 snap-start w-[72vw] sm:w-[300px] lg:w-[280px] xl:w-[320px] 2xl:w-[360px] ${
                    i % 2 === 1 ? CARD_OFFSET_CLASS : ""
                  }`}
                >
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          ) : (
            <div data-product-grid className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}