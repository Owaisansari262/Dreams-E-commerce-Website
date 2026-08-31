import { useLayoutEffect, useRef, useState, useEffect } from "react";
import { ShieldCheck, Truck, Headset, Boxes } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import CurvedInput from "./CurvedInput";
import {
  GenuineIllustration,
  RetailToBulkIllustration,
  DeliveryIllustration,
  SupportIllustration,
} from "./WhyChooseUsIllustrations";

gsap.registerPlugin(ScrollTrigger);

// Converts a "#RRGGBB" string to an "rgba(r,g,b,a)" string — used to turn
// each card's solid reference color into its translucent glass version.
function hexToRgba(hex, alpha) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const points = [
  {
    icon: ShieldCheck,
    title: "Genuine & Warrantied",
    desc: "100% authentic products from authorized distribution, with manufacturer-backed warranty on every order.",
    bg: "#2CFBEA",
    rotate: -4,
    Illustration: GenuineIllustration,
  },
  {
    icon: Boxes,
    title: "Retail to Bulk",
    desc: "Buy a single access point or a 500-unit rollout — the same catalog, with tiered pricing for partners.",
    bg: "#EE28EA",
    rotate: 3,
    Illustration: RetailToBulkIllustration,
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Fast, tracked delivery across Pakistan, with dedicated logistics for large B2B and project orders.",
    bg: "#F8D54F",
    rotate: -3,
    Illustration: DeliveryIllustration,
  },
  {
    icon: Headset,
    title: "Technical Support",
    desc: "Pre-sales configuration guidance and post-sales RMA support from engineers who know the gear.",
    bg: "#9B87DD",
    rotate: 4,
    Illustration: SupportIllustration,
  },
];

export default function WhyChooseUsNewsletter() {
  const rootRef = useRef(null);
  const cardRefs = useRef([]);
  const glowRefs = useRef([]);
  const iconRefs = useRef([]);
  const titleRefs = useRef([]);
  const descRefs = useRef([]);
  const illustrationRefs = useRef([]);
  const [reduceMotion, setReduceMotion] = useState(false);

  cardRefs.current = [];
  const addCardRef = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el);
  };

  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  // Scroll-in cascade: cards rise + fade + settle from a slightly larger
  // starting rotation into their resting fanned-stack rotation, staggered
  // one after another — mirrors the reference "How it works" card reveal.
  // Independent of every other section's GSAP setup; scoped to rootRef.
  useLayoutEffect(() => {
    if (reduceMotion) return;
    const cards = cardRefs.current;
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((el, i) => {
        const restRotate = points[i].rotate;
        gsap.set(el, { opacity: 0, y: 70, scale: 0.55, rotate: restRotate * 2.5 });
        gsap.to(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          rotate: restRotate,
          duration: 0.9,
          ease: "back.out(2.4)",
          delay: i * 0.12,
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  // Hover: straighten, lift, enlarge and bring the hovered card in front —
  // plus open real flex-layout spacing after it (marginRight, not just a
  // transform) so neighboring cards visibly separate the way they do in
  // the reference. On top of that: a continuous cursor-follow 3D tilt
  // (rotationX/rotationY, independent of the resting `rotate` 2D property
  // so there's no conflict), a radial-gradient glow that tracks the cursor,
  // and a small staggered pop on the icon/title/desc. Everything reverses
  // smoothly on mouse leave.
  const handleEnter = (el, i) => {
    gsap.to(el, {
      rotate: 0,
      scale: 1.1,
      y: -18,
      marginRight: 28,
      zIndex: 20,
      boxShadow: "0 30px 54px -14px rgba(0,0,0,0.45)",
      borderColor: "rgba(255,255,255,0.75)",
      duration: 0.45,
      ease: "power3.out",
    });
    const glow = glowRefs.current[i];
    if (glow) gsap.to(glow, { opacity: 1, duration: 0.35, ease: "power2.out" });

    const staggerTargets = [iconRefs.current[i], illustrationRefs.current[i], titleRefs.current[i], descRefs.current[i]].filter(Boolean);
    gsap.to(staggerTargets, {
      y: -4,
      scale: 1.03,
      duration: 0.4,
      ease: "power3.out",
      stagger: 0.05,
    });
  };

  const handleMove = (el, i, e) => {
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1

    // Cursor-follow 3D tilt: map cursor position to a small rotation range.
    const maxTilt = 10;
    const rotationY = (px - 0.5) * maxTilt * 2;
    const rotationX = -(py - 0.5) * maxTilt * 2;
    gsap.to(el, {
      rotationX,
      rotationY,
      transformPerspective: 900,
      transformOrigin: "center",
      duration: 0.4,
      ease: "power2.out",
    });

    const glow = glowRefs.current[i];
    if (glow) {
      gsap.to(glow, {
        left: `${px * 100}%`,
        top: `${py * 100}%`,
        duration: 0.3,
        ease: "power2.out",
      });
    }
  };

  const handleLeave = (el, i) => {
    gsap.to(el, {
      rotate: points[i].rotate,
      scale: 1,
      y: 0,
      rotationX: 0,
      rotationY: 0,
      marginRight: 0,
      zIndex: 1,
      boxShadow: "0 6px 16px -6px rgba(0,0,0,0.15)",
      borderColor: "rgba(255,255,255,0.4)",
      duration: 0.5,
      ease: "power3.out",
    });
    const glow = glowRefs.current[i];
    if (glow) gsap.to(glow, { opacity: 0, duration: 0.4, ease: "power2.out" });

    const staggerTargets = [iconRefs.current[i], illustrationRefs.current[i], titleRefs.current[i], descRefs.current[i]].filter(Boolean);
    gsap.to(staggerTargets, {
      y: 0,
      scale: 1,
      duration: 0.45,
      ease: "power3.out",
      stagger: 0.05,
    });
  };

  return (
    <section className="relative py-16 sm:py-20 bg-[#F3EFE9] border-b border-border-subtle">
      {/* Cracked/torn-edge divider at the top of the section — same treatment
          used on BrandShowcase. Colored cream (this section's own bg) rather
          than Testimonials' dark bg — the dark fill left a flat black band
          above the jagged edge instead of blending cleanly. */}
      <svg
        className="absolute top-0 left-0 w-full h-[42px] sm:h-[56px] text-[#F3EFE9] z-20"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 L0,18 L70,28 L140,8 L205,24 L270,4 L330,32 L395,14 L460,36 L520,10 L585,26 L645,6 L710,30 L775,16 L840,38 L905,12 L965,28 L1030,4 L1095,32 L1155,14 L1220,26 L1280,8 L1345,30 L1440,16 L1440,0 Z" />
      </svg>

      <Container>
        <SectionHeading
          eyebrow="Why Dreams Network"
          title="Built for how businesses actually buy"
          titleClassName="font-vacation font-normal"
        />

        <div ref={rootRef}>
          {/* Feature cards: fanned, overlapping stack that cascades in on
              scroll and pops forward on hover — recreates the reference
              card behavior. Extra top/bottom padding absorbs the resting
              rotation so tilted corners never clip against the row above
              it or the newsletter card below. */}
          <div
            className="flex flex-wrap sm:flex-nowrap justify-center gap-y-10 py-6 sm:py-10"
            style={{ perspective: 1000 }}
          >
            {points.map((point, i) => {
              const Icon = point.icon;
              const Illustration = point.Illustration;
              return (
                <div
                  key={point.title}
                  ref={addCardRef}
                  onMouseEnter={(e) => handleEnter(e.currentTarget, i)}
                  onMouseMove={(e) => handleMove(e.currentTarget, i, e)}
                  onMouseLeave={(e) => handleLeave(e.currentTarget, i)}
                  style={{ backgroundColor: hexToRgba(point.bg, 0.55), rotate: `${point.rotate}deg`, transformStyle: "preserve-3d" }}
                  className="relative w-[46%] sm:w-1/4 sm:-ml-6 first:ml-0 min-h-[400px] sm:min-h-[460px] flex flex-col rounded-[1.75rem] px-6 py-8 backdrop-blur-md border border-white/40 shadow-[0_6px_16px_-6px_rgba(0,0,0,0.15)] cursor-default overflow-hidden"
                >
                  {/* Cursor-follow glow: purely decorative, sits behind the
                      content, tracks the pointer via GSAP left/top, and
                      fades in/out on enter/leave. */}
                  <div
                    ref={(el) => (glowRefs.current[i] = el)}
                    aria-hidden="true"
                    className="pointer-events-none absolute w-56 h-56 rounded-full opacity-0"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: "translate(-50%, -50%)",
                      background: "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 70%)",
                    }}
                  />
                  <Icon
                    ref={(el) => (iconRefs.current[i] = el)}
                    size={40}
                    strokeWidth={1.75}
                    className="relative text-black/85 mb-6"
                  />
                  {/* Centered line-art illustration filling the previously
                      empty middle of the card — themed to this card's
                      networking/e-commerce point, same stroke style as
                      the icon above it so it reads as one family. */}
                  <div className="relative flex-1 flex items-center justify-center py-2 min-h-0">
                    <Illustration
                      ref={(el) => (illustrationRefs.current[i] = el)}
                      className="w-full max-w-[160px] h-auto text-black/70"
                    />
                  </div>
                  <div className="relative mt-auto">
                    <h3
                      ref={(el) => (titleRefs.current[i] = el)}
                      className="font-black text-black text-lg leading-snug mb-2"
                    >
                      {point.title}
                    </h3>
                    <p
                      ref={(el) => (descRefs.current[i] = el)}
                      className="text-black/70 text-sm leading-relaxed"
                    >
                      {point.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-6 sm:mt-10">
            <CurvedInput
              theme="light"
              bend={22}
              width="100%"
              height={54}
              cornerRadius={10}
              showIcon={false}
              placeholder="you@company.com"
              buttonText="Subscribe"
              backgroundColor="#ffffff"
              textColor="#141416"
              placeholderColor="#8A8F98"
              borderColor="#E4E4E7"
              buttonColor="#1E3A5F"
              buttonTextColor="#ffffff"
              shadowSize="none"
              className="max-w-md"
              onSubmit={(email) => {
                console.log("Subscribe:", email);
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}