import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socialLinks = ["Facebook", "LinkedIn", "Instagram", "YouTube"];
import Container from "../common/Container";
import { footerColumns, legalLinks } from "../../data/navigation";
import footerBgImage from "../../assets/bg/footer-smoke-bg.jfif";

// AnimatedContainer — same blur/fade-up entrance used by the reference
// sticky-footer component, adapted to plain JS (no TS) + `motion/react`.
// `viewport={{ once: false }}` so it replays every time the footer scrolls
// back into view — whether you're scrolling down into it or back up into
// it — instead of only ever playing once per page load.
function AnimatedContainer({ delay = 0.1, children, className }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ filter: "blur(4px)", translateY: -8, opacity: 0 }}
      whileInView={{ filter: "blur(0px)", translateY: 0, opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ delay, duration: 0.8 }}
    >
      {children}
    </motion.div>
  );
}

export default function Footer({ noTopMargin = false }) {
  // Sticky-reveal mechanism (same idea as the reference component — the
  // footer's actual content sits in a `fixed` layer, while an invisible
  // spacer of the same height holds its place in normal flow, so the
  // footer appears to "slide up from under" the page as you scroll to
  // the bottom).
  //
  // Unlike the reference component (which uses raw CSS `position: sticky`,
  // moving in exact 1:1 lockstep with the scrollbar and feeling like an
  // instant snap), the reveal here is driven by a GSAP ScrollTrigger with
  // a `scrub` value — the visible position eases and trails a little
  // behind the actual scroll position, which is what makes it read as a
  // slow, smooth appear instead of a sudden pop.
  const spacerRef = useRef(null);
  const fixedRef = useRef(null);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const update = () => setHeight(el.offsetHeight);
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  useLayoutEffect(() => {
    if (!height) return;
    const spacer = spacerRef.current;
    const fixed = fixedRef.current;
    if (!spacer || !fixed) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set(fixed, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fixed,
        { yPercent: 100 },
        {
          yPercent: 0,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: spacer,
            start: "top bottom",
            end: "top top",
            // scrub: true = ties 1:1 to the actual scroll position every
            // frame (no trailing/chase easing at all) — this removes the
            // "catching up" lag a numeric scrub value introduces, which is
            // what was reading as stutter/bubble during scroll.
            scrub: true,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [height]);

  const content = (
    // NOTE: The footer intentionally does NOT use the site's shared
    // bg/surface/border/text/accent tokens. Those tokens now point to the
    // light theme; the footer keeps its own frozen "footer*" tokens
    // (defined in tailwind.config.js) so its look never changes when the
    // rest of the site's theme changes.
    <div
      ref={contentRef}
      className="relative bg-footerBg bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${footerBgImage})` }}
    >
      {/* Dark scrim so text stays readable regardless of how bright the
          smoke background gets in any given spot */}
      <div className="absolute inset-0 bg-black/55 pointer-events-none" aria-hidden="true" />

      {/* Cracked/torn-edge divider at the top of the footer */}
      <svg
        className="absolute top-0 left-0 w-full h-[42px] sm:h-[56px] text-bg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 L0,20 L180,32 L360,12 L540,30 L720,16 L900,34 L1080,14 L1260,28 L1440,18 L1440,0 Z" />
      </svg>

      <div className="relative">
      <Container className="py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          <AnimatedContainer className="col-span-2 lg:col-span-1">
            <p className="text-sm text-footerTextMuted leading-relaxed">
              Enterprise networking, wireless, fiber, security and communication
              equipment for businesses of every size.
            </p>
            <div className="flex items-center gap-2 mt-5">
              {socialLinks.map((name) => (
                <a
                  key={name}
                  href="#"
                  className="w-8 h-8 rounded-md bg-footerSurface3 border border-footerBorder flex items-center justify-center text-[11px] font-mono text-footerTextMuted hover:text-footerAccent hover:border-footerAccent/40 transition-colors"
                  aria-label={name}
                  title={name}
                >
                  {name[0]}
                </a>
              ))}
            </div>
          </AnimatedContainer>

          {footerColumns.map((col, index) => (
            <AnimatedContainer key={col.title} delay={0.1 + index * 0.1}>
              <div className="mb-10 md:mb-0">
                <h4 className="text-sm font-semibold text-footerText mb-4">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link to={link.to} className="text-sm text-footerTextMuted hover:text-footerAccent transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedContainer>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mt-12 pt-8 border-t border-footerBorderSubtle">
          <div className="space-y-2.5 text-sm text-footerTextMuted">
            <p className="flex items-center gap-2">
              <MapPin size={15} className="text-footerAccent shrink-0" /> Karachi, Pakistan
            </p>
            <p className="flex items-center gap-2">
              <Phone size={15} className="text-footerAccent shrink-0" /> +92 300 1234567
            </p>
            <p className="flex items-center gap-2">
              <Mail size={15} className="text-footerAccent shrink-0" /> sales@dreamsnetwork.pk
            </p>
          </div>
          <form className="flex items-start gap-2" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Subscribe for deals & product updates"
              className="flex-1 h-10 rounded-md bg-footerSurface2 border border-footerBorder px-3.5 text-sm text-footerText placeholder:text-footerTextFaint focus:border-footerAccent/60"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-md font-semibold text-sm transition-all duration-200 bg-footerAccent text-footerBtnText hover:bg-footerAccentHover px-5 py-2.5 shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </Container>

      <div className="border-t border-footerBorder">
        <Container className="py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-footerTextFaint">
            © {new Date().getFullYear()} Dreams Network &amp; Technology. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            {legalLinks.map((link) => (
              <Link key={link.label} to={link.to} className="text-xs text-footerTextFaint hover:text-footerAccent transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </Container>
      </div>
      </div>
    </div>
  );

  return (
    <footer
      ref={spacerRef}
      className={`relative w-full ${noTopMargin ? "" : "mt-24"}`}
      style={{
        height: height || undefined,
        clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)",
      }}
    >
      <div ref={fixedRef} className="fixed bottom-0 w-full will-change-transform" style={{ height: height || undefined }}>
        {content}
      </div>
    </footer>
  );
}