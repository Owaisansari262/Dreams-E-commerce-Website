import { useLayoutEffect, useRef, useState, useEffect, forwardRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../common/Container";
import { brandShowcase } from "../../data/brandShowcase";
import featuredProductsBg from "../../assets/bg/featured-products-bg.jfif";

gsap.registerPlugin(ScrollTrigger);

// Small self-contained CSS for the per-letter "wobble" idle animation on the
// alphagen-font brand names (Ubiquiti., MikroTik., Cambium., Grandstream.).
// Each character gets its own staggered delay so they bounce slightly out of
// phase with one another instead of moving as one rigid block — this is
// purely decorative and independent of the GSAP scroll-crossfade logic
// below, which is left untouched.
function WobbleStyles() {
  return (
    <style>{`
      @keyframes brand-letter-wobble {
        0%, 100% { transform: translateY(0) rotate(0deg); }
        50% { transform: translateY(-0.06em) rotate(-1.5deg); }
      }
      .brand-letter {
        display: inline-block;
        animation: brand-letter-wobble 2.2s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .brand-letter { animation: none; }
      }
    `}</style>
  );
}

// forwardRef added only so BrandShowcase's new scroll blur-reveal effect
// (below) can target this element directly — the wobble animation itself
// is untouched.
const WobbleText = forwardRef(function WobbleText(
  { text, className = "", style = {} },
  ref
) {
  return (
    <span ref={ref} className={className} style={style}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="brand-letter"
          style={{ animationDelay: `${i * 0.09}s` }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
});

// Brand Showcase — replaces the old "Featured Products" horizontal
// scroll-jack row. Reference behavior: no section heading, left column of
// eyebrow/heading/description scrolls normally, right column image stays
// fixed on screen and smoothly crossfades into the next brand's image
// (with its own accent-colored frame) as its text block scrolls into
// view. Pure vertical scroll — no pinning, no horizontal hijack.
//
// Adding a brand later = adding one entry to src/data/brandShowcase.js.
// This component just maps over that array; nothing here is hardcoded to
// four brands.
function BrandCopy({ brand, className = "", highlightRef, titleLineRef }) {
  return (
    <div className={className}>
      <p className="label-eyebrow" style={{ color: brand.accent }}>
        {brand.index}, {brand.eyebrow.toUpperCase()}
      </p>
      <h3 className="mt-3 text-5xl sm:text-6xl leading-[1.1] tracking-tight">
        <WobbleText
          ref={highlightRef}
          text={brand.highlight}
          className={`font-alphagen font-black tracking-wide ${
            brand.id === "grandstream" ? "text-[5.25rem] sm:text-[7rem]" : "text-8xl sm:text-9xl"
          }`}
          style={{ color: brand.accent }}
        />
        <br />
        <span ref={titleLineRef} className="font-black text-text">{brand.titleLine}</span>
      </h3>
      <p className="mt-5 text-text-muted leading-relaxed max-w-md">{brand.description}</p>
      <Link
        to={brand.href}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors"
        style={{ color: brand.accent }}
      >
        Explore {brand.highlight.replace(/\.$/, "")} <ArrowRight size={15} />
      </Link>
    </div>
  );
}

const BrandImageFrame = forwardRef(function BrandImageFrame(
  { brand, className = "", imgClassName = "" },
  ref
) {
  return (
    <div
      ref={ref}
      className={`rounded-[2rem] border-2 overflow-hidden ${className}`}
      style={{
        borderColor: brand.accent,
        background: `linear-gradient(145deg, ${brand.accent}1A, transparent 60%)`,
      }}
    >
      <img
        src={brand.image}
        alt={brand.highlight.replace(/\.$/, "")}
        draggable={false}
        className={`w-full h-full object-contain ${imgClassName}`}
      />
    </div>
  );
});

export default function BrandShowcase() {
  const rootRef = useRef(null);
  const blockRefs = useRef([]);
  const imageRefs = useRef([]);
  // Separate ref lists for the desktop vs. mobile/tablet renders of each
  // brand's big highlight name (e.g. "Ubiquiti.") — both layouts exist in
  // the DOM at once (toggled via CSS), so each needs its own scroll blur
  // reveal wired up against the version that's actually visible.
  const desktopHighlightRefs = useRef([]);
  const mobileHighlightRefs = useRef([]);
  const desktopTitleLineRefs = useRef([]);
  const mobileTitleLineRefs = useRef([]);
  const [reduceMotion, setReduceMotion] = useState(false);

  blockRefs.current = [];
  imageRefs.current = [];
  desktopHighlightRefs.current = [];
  mobileHighlightRefs.current = [];
  desktopTitleLineRefs.current = [];
  mobileTitleLineRefs.current = [];
  const addBlockRef = (el) => el && blockRefs.current.push(el);
  const addImageRef = (el) => el && imageRefs.current.push(el);
  const addDesktopHighlightRef = (el) => el && desktopHighlightRefs.current.push(el);
  const addMobileHighlightRef = (el) => el && mobileHighlightRefs.current.push(el);
  const addDesktopTitleLineRef = (el) => el && desktopTitleLineRefs.current.push(el);
  const addMobileTitleLineRef = (el) => el && mobileTitleLineRefs.current.push(el);

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useLayoutEffect(() => {
    if (reduceMotion) return; // simple stacked layout below handles this case instead
    const images = imageRefs.current;
    const blocks = blockRefs.current;
    if (!images.length || !blocks.length) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        gsap.set(images, { opacity: 0 });
        gsap.set(images[0], { opacity: 1 });

        // Image crossfade is intentionally fast and NOT scrubbed to scroll
        // speed — as soon as a brand's text block reaches the middle of the
        // viewport, its product image should swap in right away, quick and
        // snappy, regardless of how slowly the user is scrolling through
        // the (slower, smoother) text above. Scrubbing this to scroll
        // position was what made the image feel like it lagged behind /
        // didn't fully show up.
        const triggers = [];
        for (let i = 1; i < blocks.length; i++) {
          const crossfadeIn = () => {
            gsap.to(images[i - 1], { opacity: 0, duration: 0.35, ease: "power1.out", overwrite: true });
            gsap.to(images[i], { opacity: 1, duration: 0.35, ease: "power1.out", overwrite: true });
          };
          const crossfadeOut = () => {
            gsap.to(images[i], { opacity: 0, duration: 0.35, ease: "power1.out", overwrite: true });
            gsap.to(images[i - 1], { opacity: 1, duration: 0.35, ease: "power1.out", overwrite: true });
          };

          const st = ScrollTrigger.create({
            trigger: blocks[i],
            start: "top 60%",
            end: "top 40%",
            onEnter: crossfadeIn,
            onEnterBack: crossfadeIn,
            onLeaveBack: crossfadeOut,
          });
          triggers.push(st);
        }

        // Product photos load a beat after layout first runs; once they're
        // in, re-measure so each transition's start/end points line up with
        // the final, settled positions of the text blocks instead of a
        // pre-image-load layout.
        const imgEls = Array.from(rootRef.current.querySelectorAll("img"));
        let pending = imgEls.filter((img) => !img.complete).length;
        if (pending > 0) {
          const onLoad = () => {
            pending -= 1;
            if (pending === 0) ScrollTrigger.refresh();
          };
          imgEls.forEach((img) => {
            if (!img.complete) img.addEventListener("load", onLoad, { once: true });
          });
        }

        // Brand-name blur → sharp reveal. Independent of the crossfade
        // triggers above — its own ScrollTrigger per highlight element,
        // scrubbed directly to scroll position so the blur clears in step
        // with the user's scroll instead of firing all at once.
        const highlightTriggers = desktopHighlightRefs.current.map((el, i) => {
          const targets = [el, desktopTitleLineRefs.current[i]].filter(Boolean);
          gsap.set(targets, { filter: "blur(13px)" });
          return gsap.to(targets, {
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 100%",
              end: "top 35%",
              scrub: true,
            },
          }).scrollTrigger;
        });

        return () => {
          triggers.forEach((t) => t.kill());
          highlightTriggers.forEach((t) => t.kill());
        };
      }, rootRef);

      return () => ctx.revert();
    });

    // Mobile/tablet brand-name blur → sharp reveal — same effect as above,
    // wired up separately since the stacked mobile layout has no block
    // refs of its own to reuse; the existing desktop crossfade logic above
    // is untouched by this.
    mm.add("(max-width: 1023.98px)", () => {
      const ctx = gsap.context(() => {
        mobileHighlightRefs.current.forEach((el, i) => {
          const targets = [el, mobileTitleLineRefs.current[i]].filter(Boolean);
          gsap.set(targets, { filter: "blur(13px)" });
          gsap.to(targets, {
            filter: "blur(0px)",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 100%",
              end: "top 40%",
              scrub: true,
            },
          });
        });
      }, rootRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [reduceMotion]);

  return (
    <section
      className="relative py-16 sm:py-24 bg-bg bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${featuredProductsBg})` }}
    >
      {/* Readability overlay: keeps the texture visible while lifting
          contrast for the text sitting on top of it. Purely visual —
          sits behind the content (z-0), doesn't touch the scroll refs. */}
      <div className="absolute inset-0 bg-bg/75" />

      {/* Cracked/torn-edge divider at the top of the section — same
          treatment used on the reviews/footer sections, in the page's
          plain bg color so it reads as the light area above "tearing"
          into this section's textured background. */}
      <svg
        className="absolute top-0 left-0 w-full h-[42px] sm:h-[56px] text-bg z-20"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 L0,18 L70,28 L140,8 L205,24 L270,4 L330,32 L395,14 L460,36 L520,10 L585,26 L645,6 L710,30 L775,16 L840,38 L905,12 L965,28 L1030,4 L1095,32 L1155,14 L1220,26 L1280,8 L1345,30 L1440,16 L1440,0 Z" />
      </svg>

      <WobbleStyles />
      <Container className="relative z-10">
        <div ref={rootRef}>
          {/* Desktop: sticky crossfade showcase. Hidden entirely (in favor of
              the simple stacked layout below) when the user prefers reduced
              motion, so no one is left with only the first brand visible. */}
          <div className={reduceMotion ? "hidden" : "hidden lg:grid lg:grid-cols-2 lg:gap-16 xl:gap-24"}>
            <div className="flex flex-col gap-12 xl:gap-16">
              {brandShowcase.map((brand, i) => (
                <div
                  key={brand.id}
                  ref={addBlockRef}
                  // 75vh here gives each brand a viewport-ish scroll distance
                  // before crossfading into the next one. Every earlier
                  // block keeps this; the last needs no extra height after
                  // its own text since there's no next brand to crossfade
                  // into, and a full block here was just leaving a big
                  // blank gap before the next section. Every earlier block
                  // keeps 75vh since that's what the GSAP scroll triggers
                  // above are timed against (trigger uses each block's top
                  // offset, not this last block's height, so this is safe).
                  className={`flex flex-col justify-center ${
                    i === brandShowcase.length - 1 ? "min-h-0" : "min-h-[75vh]"
                  }`}
                >
                  <BrandCopy
                    brand={brand}
                    highlightRef={addDesktopHighlightRef}
                    titleLineRef={addDesktopTitleLineRef}
                  />
                </div>
              ))}
            </div>

            <div className="relative">
              <div className="sticky top-24">
                <div className="relative h-[520px] xl:h-[580px]">
                  {brandShowcase.map((brand) => (
                    <BrandImageFrame
                      key={brand.id}
                      ref={addImageRef}
                      brand={brand}
                      className="absolute inset-0"
                      imgClassName="p-12 xl:p-16"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Simple stacked layout: used on mobile/tablet always, and on
              desktop too when prefers-reduced-motion is set. No scroll-jack,
              no sticky positioning — just normal document flow, matching the
              convention used elsewhere in this app (e.g. ProductRail). */}
          <div className={reduceMotion ? "block" : "lg:hidden"}>
            {brandShowcase.map((brand, i) => (
              <div
                key={brand.id}
                className={`py-8 sm:py-9 ${
                  i !== brandShowcase.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <BrandImageFrame brand={brand} className="aspect-[4/3] mb-8" imgClassName="p-10" />
                <BrandCopy
                  brand={brand}
                  highlightRef={addMobileHighlightRef}
                  titleLineRef={addMobileTitleLineRef}
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}