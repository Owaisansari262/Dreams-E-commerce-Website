// PREVIEW COMPONENT — exact visual clone of the "Tasty" HTML template's
// hero header (#fh5co-header), rebuilt in React + GSAP (template originally
// used jQuery Waypoints + animate.css for the fadeIn).
//
// This is a standalone experiment component: it does NOT touch or replace
// the existing orbit-showcase Hero.jsx. It's wired into Home.jsx temporarily
// just so it can be previewed in the browser — see Home.jsx comment.
//
// Background image is the template's own sample photo (hero-bg.jpeg) —
// preview only, swap for a real brand photo before using this for real.

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import heroBg from "../../assets/tasty-preview/hero-bg.jpeg";

export default function HeroTasty() {
  const contentRef = useRef(null);

  useLayoutEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set(contentRef.current, { opacity: 1, y: 0 });
      return;
    }

    // Matches animate.css's fadeIn timing/easing used by the original
    // template (opacity 0 -> 1, ~1s, ease "linear"-ish ease-out).
    gsap.fromTo(
      contentRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1, ease: "power1.out" }
    );
  }, []);

  return (
    <header
      className="tasty-hero-header"
      role="banner"
      style={{
        position: "relative",
        minHeight: "100vh",
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center center",
        backgroundAttachment: "fixed",
        display: "table",
        width: "100%",
      }}
    >
      {/* Dark overlay — exact rgba(0,0,0,0.5) from template's .overlay */}
      <div
        className="tasty-hero-overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0, 0, 0, 0.5)",
          zIndex: 0,
        }}
      />

      <div
        style={{
          display: "table-cell",
          verticalAlign: "middle",
          width: "100%",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          ref={contentRef}
          style={{
            maxWidth: 1170,
            margin: "0 auto",
            padding: "0 15px",
            textAlign: "center",
            opacity: 0,
          }}
        >
          <h1
            style={{
              margin: 0,
              padding: 0,
              marginBottom: 0,
              color: "#fff",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: "clamp(42px, 6vw, 80px)",
              lineHeight: 1.15,
            }}
          >
            The Best Networking Gear <em style={{ fontStyle: "italic", fontWeight: 600 }}>&amp;</em> Support{" "}
            <em style={{ fontStyle: "italic", fontWeight: 600 }}>in</em> Pakistan
          </h1>
          <h2
            style={{
              margin: 0,
              marginBottom: 30,
              color: "#fff",
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 400,
              fontSize: 30,
              lineHeight: 1.5,
              fontStyle: "italic",
            }}
          >
            Brought to you by{" "}
            <span
              style={{
                position: "relative",
                display: "inline-block",
                color: "#fff",
              }}
            >
              Dreams Network &amp; Technology
              <span
                style={{
                  content: '""',
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  height: 2,
                  width: "100%",
                  background: "#ea272d",
                }}
              />
            </span>
          </h2>
        </div>
      </div>
    </header>
  );
}