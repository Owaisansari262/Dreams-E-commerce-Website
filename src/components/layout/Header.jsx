import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import SiteNav from "./SiteNav";

// Standard sticky header used on every page except the homepage — on the
// homepage the same nav (SiteNav) is rendered directly inside Hero instead,
// see Hero.jsx.
export default function Header() {
  const headerRef = useRef(null);

  // Entrance animation — header settles in on first load.
  useLayoutEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      gsap.set(headerRef.current, { opacity: 1, y: 0 });
      return;
    }

    gsap.set(headerRef.current, { y: -16, opacity: 0 });
    gsap.to(headerRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.5,
      ease: "power3.out",
      delay: 0.05,
    });
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-50">
      <SiteNav onDark={false} />
    </header>
  );
}