import { useLayoutEffect, useRef } from "react";
import { Star } from "lucide-react";
import gsap from "gsap";
import reviewsBg from "../../assets/bg/Ideias de fundo.jfif";

// Self-contained dark section — only this component's own background/colors
// are overridden inline; nothing global (index.css / CSS variables) is
// touched, so no other section or page is affected.

const reviews = [
  {
    name: "Ahmed Raza",
    role: "IT Manager, Textile Group — Faisalabad",
    quote:
      "We rolled out 40 access points across three factory floors. Ordering, delivery and support were all smoother than our previous vendor.",
    rating: 5,
  },
  {
    name: "Sana Malik",
    role: "Owner, NetPoint Solutions — Lahore",
    quote:
      "Partner pricing and bulk quoting made it easy to fulfil client projects without juggling three different suppliers.",
    rating: 5,
  },
  {
    name: "Bilal Sheikh",
    role: "Network Admin, Private School — Karachi",
    quote:
      "The technical specs on the hover preview alone saved me so much back-and-forth on comparing switches.",
    rating: 4,
  },
  {
    name: "Hina Farooq",
    role: "Procurement Lead, Logistics Co — Islamabad",
    quote:
      "Bulk order of routers arrived earlier than the quoted date, all genuine with proper warranty cards. Will reorder.",
    rating: 5,
  },
  {
    name: "Usman Tariq",
    role: "Freelance Network Consultant",
    quote:
      "Support team actually understood the RMA process end to end. Rare to find that level of technical know-how.",
    rating: 5,
  },
];

const MARQUEE_SPEED_PX_PER_SEC = 45;

export default function Testimonials() {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const tweenRef = useRef(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return; // row stays put, still fully readable

    const ctx = gsap.context(() => {
      const build = () => {
        tweenRef.current?.kill();
        // Track holds two identical copies of the review set back-to-back,
        // so animating exactly half its width loops seamlessly — the
        // instant it "restarts" it looks identical to the frame before.
        const halfWidth = track.scrollWidth / 2;
        const duration = halfWidth / MARQUEE_SPEED_PX_PER_SEC;

        gsap.set(track, { xPercent: 0 });
        tweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration,
          ease: "none",
          repeat: -1,
        });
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
  }, []);

  const doubled = [...reviews, ...reviews];

  return (
    <section
      className="relative py-16 sm:py-20 bg-[#141416] bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{ backgroundImage: `url(${reviewsBg})` }}
    >
      {/* Wavy torn-edge divider — top */}
      <svg
        className="absolute top-0 left-0 w-full h-[42px] sm:h-[56px] text-bg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 L0,18 L70,28 L140,8 L205,24 L270,4 L330,32 L395,14 L460,36 L520,10 L585,26 L645,6 L710,30 L775,16 L840,38 L905,12 L965,28 L1030,4 L1095,32 L1155,14 L1220,26 L1280,8 L1345,30 L1440,16 L1440,0 Z" />
      </svg>

      <div className="text-center mb-10 sm:mb-14 px-4">
        <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.25em] text-[#E8622C] mb-3">
          Reviews
        </p>
        <h2 className="font-alphagen uppercase text-white text-4xl sm:text-5xl lg:text-6xl leading-none tracking-tight">
          Ordered <span className="text-[#E8622C]">&amp;</span> Approved
        </h2>
      </div>

      <div
        ref={wrapRef}
        className="overflow-hidden"
        onMouseEnter={() => tweenRef.current?.timeScale(0.25)}
        onMouseLeave={() => tweenRef.current?.timeScale(1)}
      >
        <div ref={trackRef} className="flex items-stretch w-max gap-5 sm:gap-6">
          {doubled.map((r, i) => (
            <div
              key={`${r.name}-${i}`}
              className="shrink-0 w-[280px] sm:w-[320px] bg-[#F3EFE9] text-neutral-800 p-6"
              style={{ borderRadius: "36px 36px 40px 32px" }}
            >
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star
                    key={k}
                    size={15}
                    className={k < r.rating ? "text-[#7C3F23] fill-[#7C3F23]" : "text-neutral-300"}
                  />
                ))}
              </div>
              <p
                className="text-sm text-neutral-600 leading-relaxed mb-5"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 4,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                }}
              >
                {r.quote}
              </p>
              <p className="text-xs font-bold uppercase tracking-wide text-neutral-900">
                {r.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}