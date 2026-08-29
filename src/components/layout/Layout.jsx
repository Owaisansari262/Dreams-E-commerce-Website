import { useLayoutEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "./Header";
import Footer from "./Footer";
import SupportChatWidget from "../common/SupportChatWidget";
import LoginModal from "../common/LoginModal";
import ProductQuickView from "../product/ProductQuickView";

gsap.registerPlugin(ScrollTrigger);

export default function Layout() {
  const location = useLocation();
  const progressLineRef = useRef(null);
  // On the homepage, the nav bar is rendered directly inside the hero
  // section instead (see Hero.jsx) — no separate header bar there.
  const isHomepage = location.pathname === "/";

  // Homepage only: thin black scroll-progress line, top of screen.
  useLayoutEffect(() => {
    if (!isHomepage) return;
    const line = progressLineRef.current;
    if (!line) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [isHomepage]);

  return (
    <div className="min-h-screen flex flex-col bg-bg">
      {isHomepage && (
        <div
          ref={progressLineRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] bg-black origin-left z-[9999] pointer-events-none"
        />
      )}
      {!isHomepage && <Header />}
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer noTopMargin={isHomepage} />
      <SupportChatWidget />
      <LoginModal />
      <ProductQuickView />
    </div>
  );
}