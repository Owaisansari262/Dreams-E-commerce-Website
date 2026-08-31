import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import gsap from "gsap";
import "./CardNav.css";

const CLOSE_DELAY = 180;

export default function CardNav({
  items,
  logo,
  search,
  actions,
  className = "",
  ease = "power3.out",
  baseColor = "rgb(var(--color-surface-2))",
  menuColor,
  onExpandedChange,
}) {
  const [isHamburgerOpen, setIsHamburgerOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeL1, setActiveL1] = useState(null);
  const [activeL2, setActiveL2] = useState(null);
  const navRef = useRef(null);
  const cardsRef = useRef([]);
  const tlRef = useRef(null);
  const closeTimerRef = useRef(null);

  const calculateContentHeight = () => {
    const navEl = navRef.current;
    if (!navEl) return 200;

    const contentEl = navEl.querySelector(".card-nav-content");
    if (!contentEl) return 200;

    const prev = {
      visibility: contentEl.style.visibility,
      height: contentEl.style.height,
      overflow: contentEl.style.overflow,
    };

    contentEl.style.visibility = "visible";
    contentEl.style.height = "auto";
    contentEl.style.overflow = "visible";

    contentEl.offsetHeight;

    const contentHeight = contentEl.scrollHeight;

    contentEl.style.visibility = prev.visibility;
    contentEl.style.height = prev.height;
    contentEl.style.overflow = prev.overflow;

    return contentHeight;
  };

  const createTimeline = () => {
    const navEl = navRef.current;
    if (!navEl) return null;
    const contentEl = navEl.querySelector(".card-nav-content");
    if (!contentEl) return null;

    gsap.set(contentEl, { height: 0, overflow: "hidden" });
    gsap.set(cardsRef.current, { y: 12, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    tl.to(contentEl, {
      height: calculateContentHeight,
      duration: 0.35,
      ease,
    });

    tl.to(cardsRef.current, { y: 0, opacity: 1, duration: 0.3, ease, stagger: 0.04 }, "-=0.15");

    return tl;
  };

  useLayoutEffect(() => {
    const tl = createTimeline();
    tlRef.current = tl;

    return () => {
      tl?.kill();
      tlRef.current = null;
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, [ease, items]);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (!tlRef.current) return;
      const contentEl = navRef.current?.querySelector(".card-nav-content");

      if (isExpanded) {
        const newHeight = calculateContentHeight();
        if (contentEl) gsap.set(contentEl, { height: newHeight });

        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          newTl.progress(1);
          tlRef.current = newTl;
        }
      } else {
        tlRef.current.kill();
        const newTl = createTimeline();
        if (newTl) {
          tlRef.current = newTl;
        }
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isExpanded]);

  useLayoutEffect(() => {
    if (!isExpanded || !tlRef.current) return;
    const contentEl = navRef.current?.querySelector(".card-nav-content");
    if (!contentEl) return;
    const newHeight = calculateContentHeight();
    gsap.to(contentEl, { height: newHeight, duration: 0.3, ease });
  }, [activeL1, activeL2, isExpanded]);

  function toggleMenu() {
    const tl = tlRef.current;
    if (!tl) return;
    if (!isExpanded) {
      setActiveL1(null);
      setActiveL2(null);
      setIsHamburgerOpen(true);
      setIsExpanded(true);
      onExpandedChange?.(true);
      tl.play(0);
    } else {
      setIsHamburgerOpen(false);
      onExpandedChange?.(false);
      tl.eventCallback("onReverseComplete", () => setIsExpanded(false));
      tl.reverse();
    }
  }

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleCollapse = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveL1(null);
      setActiveL2(null);
    }, CLOSE_DELAY);
  };

  const openL1 = (idx) => {
    clearCloseTimer();
    setActiveL1(idx);
    setActiveL2(null);
  };

  const openL2 = (idx) => {
    clearCloseTimer();
    setActiveL2(idx);
  };

  const setCardRef = (i) => (el) => {
    if (el) cardsRef.current[i] = el;
  };

  const list = items || [];
  const l1Item = activeL1 != null ? list[activeL1] : null;
  const l2Options = l1Item?.children || [];
  const l2Item = activeL2 != null ? l2Options[activeL2] : null;
  const l3Options = l2Item?.children || [];

  return (
    <div className={`card-nav-container ${className}`}>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id="card-nav-goo">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -9"
            result="goo"
          />
          <feBlend in="SourceGraphic" in2="goo" />
        </filter>
      </svg>
      <nav
        ref={navRef}
        className={`card-nav ${isExpanded ? "open" : ""}`}
        style={{ backgroundColor: baseColor }}
      >
        <div className="card-nav-top">
          <div className="card-nav-inner">
            <button
              type="button"
              className={`hamburger-menu ${isHamburgerOpen ? "open" : ""}`}
              onClick={toggleMenu}
              aria-label={isExpanded ? "Close menu" : "Open menu"}
              aria-expanded={isExpanded}
              style={{ color: menuColor || "inherit" }}
            >
              <div className="hamburger-line" />
              <div className="hamburger-line" />
            </button>

            {logo && <div className="card-nav-logo">{logo}</div>}

            {/* Search is centered independently; actions sit statically on
                the right. No longer coupled through a shared hover-reveal
                group. */}
            {search && <div className="card-nav-search-center">{search}</div>}
            {actions && <div className="card-nav-actions">{actions}</div>}
          </div>
        </div>

        <div className="card-nav-content" aria-hidden={!isExpanded}>
          <div
            className="nav-menu-panel"
            onMouseLeave={scheduleCollapse}
            onMouseEnter={clearCloseTimer}
          >
            <div className="nav-menu-col nav-menu-col-1">
              {list.map((item, idx) => {
                const hasChildren = !!item.children?.length;
                const isActive = activeL1 === idx;
                const body = (
                  <>
                    <span>{item.label}</span>
                    {hasChildren && <ChevronRight size={14} className="nav-menu-chevron" />}
                  </>
                );
                return hasChildren ? (
                  <button
                    key={item.label}
                    type="button"
                    ref={setCardRef(idx)}
                    className={`nav-menu-l1-item ${isActive ? "active" : ""}`}
                    onMouseEnter={() => openL1(idx)}
                    onFocus={() => openL1(idx)}
                    onClick={() => openL1(isActive ? null : idx)}
                    aria-expanded={isActive}
                  >
                    {body}
                  </button>
                ) : (
                  <Link
                    key={item.label}
                    ref={setCardRef(idx)}
                    to={item.to}
                    className="nav-menu-l1-item"
                    onClick={toggleMenu}
                  >
                    {body}
                  </Link>
                );
              })}
            </div>

            {l1Item && (
              <div className="nav-menu-col nav-menu-col-2">
                {l2Options.map((opt, idx) => {
                  const hasChildren = !!opt.children?.length;
                  const isActive = activeL2 === idx;
                  const body = (
                    <>
                      <span>{opt.label}</span>
                      {hasChildren && <ChevronRight size={13} className="nav-menu-chevron" />}
                    </>
                  );
                  return hasChildren ? (
                    <button
                      key={opt.label}
                      type="button"
                      className={`nav-menu-l2-item ${isActive ? "active" : ""}`}
                      onMouseEnter={() => openL2(idx)}
                      onFocus={() => openL2(idx)}
                      onClick={() => openL2(isActive ? null : idx)}
                      aria-expanded={isActive}
                    >
                      {body}
                    </button>
                  ) : (
                    <Link
                      key={opt.label}
                      to={opt.to}
                      className="nav-menu-l2-item"
                      onClick={toggleMenu}
                    >
                      {body}
                    </Link>
                  );
                })}
              </div>
            )}

            {l2Item && l3Options.length > 0 && (
              <div className="nav-menu-col nav-menu-col-3">
                {l3Options.map((leaf) => (
                  <Link
                    key={leaf.label}
                    to={leaf.to}
                    className="nav-menu-l3-item"
                    onClick={toggleMenu}
                  >
                    {leaf.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}