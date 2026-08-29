import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "../../data/products";
import SiteNav from "../layout/SiteNav";

const NAV_HEIGHT = 64;

gsap.registerPlugin(ScrollTrigger);

const SHOWCASE = [
  { id: "p-002", word: "ROUTER" },
  { id: "p-001", word: "SWITCH" },
  { id: "p-003", word: "WI-FI" },
  { id: "p-012", word: "GATEWAY" },
  { id: "p-004", word: "RADIO" },
];

// Active-category text color per slide, in order: Router, Switch, Wi-Fi, Gateway, Radio
const CATEGORY_ACTIVE_COLORS = ["#171717", "#16A34A", "#7C3AED", "#DC2626", "#2563EB"];
// Soft rgba tints of the same colors, used behind the product stage
// so the ambient background glow shifts to match the active category.
const CATEGORY_GLOW_COLORS = [
  "rgba(23,23,23,0.22)",
  "rgba(22,163,74,0.32)",
  "rgba(124,58,237,0.32)",
  "rgba(220,38,38,0.32)",
  "rgba(37,99,235,0.32)",
];

const SLIDES = SHOWCASE.map(({ id, word }) => {
  const product = products.find((p) => p.id === id);
  if (!product) return null;
  return { word, product };
}).filter(Boolean);

export default function Hero() {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const scrollCueRef = useRef(null);
  const productAreaRef = useRef(null);
  const glowRef = useRef(null);
  const hoverShadeRef = useRef(null);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const imgRefs = useRef([]);
  const wordRefs = useRef([]);
  const textRefs = useRef([]);
  const categoryRefs = useRef([]);
  const activeIndexRef = useRef(0);
  const idleTweensRef = useRef([]);

  imgRefs.current = [];
  wordRefs.current = [];
  textRefs.current = [];
  categoryRefs.current = [];

  const addImgRef = (el) => el && !imgRefs.current.includes(el) && imgRefs.current.push(el);
  const addWordRef = (el) => el && !wordRefs.current.includes(el) && wordRefs.current.push(el);
  const addTextRef = (el) => el && !textRefs.current.includes(el) && textRefs.current.push(el);
  const addCategoryRef = (el) => el && !categoryRefs.current.includes(el) && categoryRefs.current.push(el);

  useLayoutEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const imgs = imgRefs.current;
      const words = wordRefs.current;
      const texts = textRefs.current;
      if (!imgs.length) return;

      if (reduceMotion) {
        gsap.set([imgs[0], words[0], texts[0]], { opacity: 1, yPercent: 0, scale: 1 });
        return;
      }

      const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
      const RADIUS_X = vw < 640 ? 70 : vw < 1024 ? 100 : 128;
      const DEPTH = vw < 640 ? 340 : vw < 1024 ? 460 : 580;
      const MIN_SCALE = 0.5;
      const MAX_VISIBLE_DELTA = Math.min(2, Math.floor(imgs.length / 2) || 1);
      const ROTATION_FACTOR = 0.5;

      const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
      const mapRange = (inMin, inMax, outMin, outMax, v) => {
        const t = clamp((v - inMin) / (inMax - inMin), 0, 1);
        return outMin + t * (outMax - outMin);
      };

      const wrapDelta = (raw, n) => {
        let d = raw % n;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        return d;
      };

      const zIndexFor = (z) => Math.round(1000 + z);

      const updateOrbit = (progress) => {
        const n = imgs.length;
        imgs.forEach((img, j) => {
          if (!img) return;
          const delta = wrapDelta(j - progress, n);
          const angle = (delta / n) * Math.PI * 2;
          const z = (Math.cos(angle) - 1) * DEPTH;
          const xPercent = Math.sin(angle) * RADIUS_X;
          const absDelta = Math.abs(delta);
          const scale = mapRange(-DEPTH * 2, 0, MIN_SCALE, 1, z);
          const opacity = mapRange(0, MAX_VISIBLE_DELTA, 1, 0, absDelta);
          const blur = mapRange(0, MAX_VISIBLE_DELTA, 0, 10, absDelta);
          const rotationY = angle * (180 / Math.PI) * ROTATION_FACTOR;

          gsap.set(img, {
            opacity,
            z,
            scale,
            xPercent,
            yPercent: 0,
            rotationY,
            filter: blur > 0.4 ? `blur(${blur}px)` : "none",
            zIndex: zIndexFor(z),
            transformPerspective: 900,
          });
        });
      };

      const setFrontIndex = (idx) => {
        activeIndexRef.current = idx;
        imgs.forEach((img, k) => {
          if (img) {
            img.style.pointerEvents = k === idx ? "auto" : "none";
            img.style.cursor = k === idx ? "pointer" : "default";
          }
        });
        // Ambient background glow behind the product/watermark stage shifts
        // to a soft tint of the active category's color.
        if (glowRef.current) {
          gsap.to(glowRef.current, {
            "--glow-color": CATEGORY_GLOW_COLORS[idx % CATEGORY_GLOW_COLORS.length],
            duration: 0.6,
            ease: "power2.out",
            overwrite: "auto",
          });
        }
        // Left-side category label follows the active product: animate the
        // previous label back to its dim/outlined state and bring the new
        // one to solid black, instead of an instant class swap.
        categoryRefs.current.forEach((el, k) => {
          if (!el) return;
          if (k === idx) {
            gsap.to(el, {
              color: CATEGORY_ACTIVE_COLORS[idx % CATEGORY_ACTIVE_COLORS.length],
              scale: 1.05,
              opacity: 1,
              duration: 0.5,
              ease: "power2.out",
              overwrite: "auto",
            });
            el.style.webkitTextStroke = "0px transparent";
          } else {
            gsap.to(el, {
              color: "transparent",
              scale: 1,
              opacity: 0.6,
              duration: 0.5,
              ease: "power2.out",
              overwrite: "auto",
            });
            el.style.webkitTextStroke = "1px #a3a3a3";
          }
        });
      };

      const orbitState = { progress: 0 };
      updateOrbit(0);
      words.forEach((word, i) => {
        if (i === 0) {
          gsap.set(word, { opacity: 0.7, yPercent: 0, scale: 1 });
          gsap.set(texts[i], { opacity: 1, yPercent: 0, filter: "none" });
        } else {
          gsap.set(word, { opacity: 0, yPercent: 80, scale: 0.75 });
          gsap.set(texts[i], { opacity: 0, yPercent: 80, filter: "blur(12px)" });
        }
      });
      setFrontIndex(0);      idleTweensRef.current = imgs.map((img, i) => {
        if (!img) return null;
        return gsap.to(img, {
          y: gsap.utils.random(-16, -10) * (i % 2 === 0 ? 1 : -1),
          rotationZ: gsap.utils.random(2.5, 4.5) * (i % 2 === 0 ? 1 : -1),
          duration: gsap.utils.random(3.2, 4.4),
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.35,
        });
      });

      const getStart = () => {
        const headerEl = document.querySelector("header");
        const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0;
        return `top ${headerHeight}`;
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: getStart,
          end: "bottom bottom",
          // Higher scrub = the timeline trails the scroll position with a
          // gentle, cinematic lag instead of snapping to it — smoother and
          // slower-feeling while still following scroll direction 1:1.
          scrub: 2.4,
          pin: stageRef.current,
          anticipatePin: 1,
          fastScrollEnd: false,
          preventOverlaps: true,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 0; i < SLIDES.length - 1; i++) {
        const nextActive = i + 1;
        const label = `step-${i}`;

        timeline.to(
          orbitState,
          {
            progress: nextActive,
            duration: 2.0,
            ease: "sine.inOut",
            onUpdate: () => updateOrbit(orbitState.progress),
          },
          label
        );

        const currWord = words[i];
        const nextWord = words[i + 1];
        const currText = texts[i];
        const nextText = texts[i + 1];

        timeline
          .to(
            currWord,
            {
              yPercent: -70,
              opacity: 0,
              scale: 1.12,
              duration: 1.8,
              ease: "sine.inOut",
            },
            label
          )
          .to(
            currText,
            {
              yPercent: -60,
              opacity: 0,
              filter: "blur(10px)",
              duration: 1.6,
              ease: "sine.inOut",
              onComplete: () => setFrontIndex(nextActive),
              onReverseComplete: () => setFrontIndex(i),
            },
            label
          )
          .to(
            nextWord,
            {
              yPercent: 0,
              scale: 1,
              opacity: 0.7,
              duration: 1.8,
              ease: "sine.inOut",
            },
            `${label}+=0.2`
          )
          .to(
            nextText,
            {
              yPercent: 0,
              opacity: 1,
              filter: "none",
              duration: 1.6,
              ease: "sine.inOut",
            },
            `${label}+=0.3`
          );
      }

      if (scrollCueRef.current) {
        gsap.to(scrollCueRef.current, {
          opacity: 0,
          y: 15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: getStart,
            end: "+=250",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // More vh per slide = more scroll distance to travel through the same
  // animation, so it progresses more gradually instead of feeling rushed.
  const totalScrollHeight = `${SLIDES.length * 340}vh`;

  return (
    <section
      ref={sectionRef}
      id="home-hero-section"
      className="relative bg-[#F1EFEA] text-neutral-900"
      style={{ height: totalScrollHeight }}
    >
      <div
        ref={stageRef}
        className="relative w-full overflow-hidden flex items-center justify-center transform-gpu bg-[#F1EFEA]"
        style={{ height: `calc(100vh + ${NAV_HEIGHT}px)` }}
      >
        <SiteNav
          onDark={false}
          className="absolute inset-x-0 top-0 z-50"
          onMenuToggle={(isOpen) => setIsMenuOpen(isOpen)}
        />

        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.8)_0%,_rgba(220,220,220,0.4)_70%)] pointer-events-none" />
        {/* Color glow tint: shifts to match the active category's color as
            the user scrolls. Radius extended to 100% so the ambient shade
            reaches across the full hero background, not just the area
            immediately behind the watermark/product stage. */}
        <div
          ref={glowRef}
          className="absolute inset-0 z-0 pointer-events-none transition-none"
          style={{
            "--glow-color": CATEGORY_GLOW_COLORS[0],
            background:
              "radial-gradient(circle at center, var(--glow-color) 0%, rgba(220,220,220,0) 100%)",
          }}
        />

        {/* Router/product hover shade: a subtle full-section dark ambient
            overlay that fades in while the cursor is on the product,
            mirroring the dark drop-shadow the router image already gets
            on hover. Purely a background effect — product/watermark
            elements and their existing GSAP tweens are untouched. */}
        <div
          ref={hoverShadeRef}
          className="absolute inset-0 z-0 pointer-events-none opacity-0 transition-opacity duration-500 ease-out"
          style={{
            background:
              "radial-gradient(circle at center, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.08) 55%, rgba(0,0,0,0) 100%)",
          }}
        />

        {/* Left Side Category Stack */}
        <div
          className={`absolute left-8 lg:left-16 top-[32%] -translate-y-1/2 z-30 hidden sm:flex flex-col items-start text-left gap-1 select-none pointer-events-none transition-all duration-500 ease-in-out ${
            isMenuOpen
              ? "opacity-0 -translate-x-6 pointer-events-none"
              : "opacity-100 translate-x-0"
          }`}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-400 mb-2">
            Categories
          </span>
          {SHOWCASE.map(({ word }, idx) => (
            <span
              key={word}
              ref={addCategoryRef}
              className="text-3xl lg:text-4xl font-black uppercase tracking-wider origin-left"
              style={{
                color: "transparent",
                WebkitTextStroke: "1px #a3a3a3",
                opacity: 0.6,
              }}
            >
              {word}S
            </span>
          ))}
        </div>

        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          {/* Background Watermark Text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
            {SLIDES.map(({ word, product }) => (
              <span
                key={product.id}
                ref={addWordRef}
                className="absolute font-body font-black uppercase text-[15vw] lg:text-[10vw] tracking-[0.03em] leading-none will-change-transform transform-gpu z-0 opacity-70"
                style={{ color: "#ffffff", WebkitTextStroke: "2px #000000" }}
              >
                {word}
              </span>
            ))}
          </div>

          <div
            ref={productAreaRef}
            className="relative z-10 w-full max-w-xl sm:max-w-2xl lg:max-w-3xl h-80 sm:h-96 lg:h-[420px] flex items-center justify-center pointer-events-auto"
            style={{ perspective: "800px" }}
            onMouseEnter={() => {
              if (hoverShadeRef.current) hoverShadeRef.current.style.opacity = "1";
            }}
            onMouseMove={(e) => {
              const idx = activeIndexRef.current;
              const target = imgRefs.current[idx];
              const container = productAreaRef.current;
              if (!target || !container) return;
              idleTweensRef.current[idx]?.pause();
              const rect = container.getBoundingClientRect();
              const relX = (e.clientX - rect.left) / rect.width - 0.5;
              const relY = (e.clientY - rect.top) / rect.height - 0.5;
              gsap.to(target, {
                rotationY: relX * 18,
                rotationX: -relY * 18,
                x: relX * 24,
                y: relY * 24,
                transformPerspective: 800,
                duration: 0.6,
                ease: "power3.out",
                overwrite: "auto",
              });
            }}
            onMouseLeave={() => {
              if (hoverShadeRef.current) hoverShadeRef.current.style.opacity = "0";
              const idx = activeIndexRef.current;
              const target = imgRefs.current[idx];
              if (!target) return;
              gsap.to(target, {
                rotationY: 0,
                rotationX: 0,
                x: 0,
                y: 0,
                duration: 0.7,
                ease: "elastic.out(1, 0.6)",
                overwrite: "auto",
                onComplete: () => idleTweensRef.current[idx]?.resume(),
              });
            }}
          >
            {SLIDES.map(({ word, product }, i) => (
              <Link
                key={product.id}
                to={`/products/${product.brandSlug}/${product.slug}`}
                ref={addImgRef}
                aria-label={`View ${product.name} specifications`}
                title={`View ${product.name}`}
                className="absolute inset-0 flex items-center justify-center will-change-transform transform-gpu"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  loading={i === 0 ? "eager" : "lazy"}
                  // Marker only — lets Home.jsx measure where this image
                  // rests once it becomes the front slide, so the Radio's
                  // scroll journey into Featured Products can start from
                  // this exact spot. Doesn't affect this animation at all.
                  {...(word === "RADIO" ? { "data-radio-hero-img": true } : {})}
                  className={`object-contain filter drop-shadow-[0_25px_30px_rgba(0,0,0,0.18)] pointer-events-none transition-all ${
                    word === "RADIO"
                      ? "max-w-[38%] lg:max-w-[46%] max-h-[50%]"
                      : "max-w-[72%] lg:max-w-[80%] max-h-[80%]"
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>

        {/* Product Details - Character spacing reduced (tracking-normal) */}
        <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-20 flex justify-center px-6">
          <div className="relative h-32 sm:h-40 w-full max-w-sm sm:max-w-2xl overflow-hidden text-center">
            {SLIDES.map(({ product }) => (
              <div
                key={product.id}
                ref={addTextRef}
                className="absolute inset-0 flex flex-col items-center justify-start will-change-transform transform-gpu"
              >
                <h2 className="text-base sm:text-xl lg:text-2xl font-black uppercase text-neutral-900 tracking-tight leading-none">
                  {product.name}
                </h2>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-neutral-500 mt-2">
                  {product.brand} &bull; {product.category}
                </span>
                <Link
                  to={`/products/${product.brandSlug}/${product.slug}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-neutral-900 hover:opacity-60 transition-opacity mt-3 px-4 py-2 bg-neutral-200/60 rounded-full backdrop-blur-sm"
                >
                  See More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div
          ref={scrollCueRef}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-0.5 text-neutral-500 pointer-events-none"
        >
          <span className="text-[9px] font-mono uppercase tracking-[0.25em]">Scroll</span>
          <ArrowDown size={11} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}