import { useRef, useEffect, useState, useCallback } from "react";
import { gsap } from "gsap";

import "./AccordionGallery.css";

// Adapted from React Bits' AccordionGallery. The original expands photo
// panels; this app's "Why Dreams Network" cards use icon + title +
// description instead of images, so each panel expands to reveal that
// content (matching the app's existing feature-card look) rather than a
// picture. The expand/collapse mechanics (flex-grow layout, tilt, hover or
// click trigger, GSAP-driven transitions) are unchanged from the source.
const AccordionGallery = ({
  items = [],
  defaultIndex = 0,
  accentColor,
  height = 320,
  gap = 14,
  radius = 16,
  expandRatio = 0.46,
  orientation = "horizontal",
  duration = 0.6,
  ease = "power3.out",
  tilt = 6,
  stagger = 0.06,
  trigger = "hover",
  className = "",
}) => {
  const rootRef = useRef(null);
  const panelRefs = useRef([]);
  const barRefs = useRef([]);
  const textRefs = useRef([]);
  const tlRef = useRef(null);
  const firstRunRef = useRef(true);

  const vertical = orientation === "vertical";
  const count = items.length;
  const [active, setActive] = useState(Math.min(Math.max(defaultIndex, 0), Math.max(count - 1, 0)));

  const prefersReduced =
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;

  const applyLayout = useCallback(
    (animate) => {
      const panels = panelRefs.current;
      if (!panels.length) return;

      const r = Math.min(Math.max(expandRatio, 0.2), 0.9);
      const grow = count > 1 ? (r * (count - 1)) / (1 - r) : 1;

      tlRef.current?.kill();
      const dur = animate && !prefersReduced ? duration : 0;
      const tl = gsap.timeline();

      panels.forEach((panel, i) => {
        if (!panel) return;
        const isActive = i === active;
        const bar = barRefs.current[i];
        const text = textRefs.current[i];

        const rot = isActive ? 0 : i < active ? tilt : -tilt;
        const rotProp = vertical ? { rotateX: -rot } : { rotateY: rot };

        tl.to(panel, { flexGrow: isActive ? grow : 1, ...rotProp, duration: dur, ease }, 0);

        if (bar && text) {
          if (isActive) {
            tl.to(
              [bar, text],
              { opacity: 1, x: 0, duration: dur, ease, stagger: prefersReduced ? 0 : stagger },
              0
            );
          } else {
            tl.to([bar, text], { opacity: 0, x: -10, duration: dur * 0.6, ease }, 0);
          }
        }
      });

      tlRef.current = tl;
    },
    [active, count, expandRatio, duration, ease, vertical, tilt, stagger, prefersReduced]
  );

  useEffect(() => {
    applyLayout(!firstRunRef.current);
    firstRunRef.current = false;
  }, [applyLayout]);

  useEffect(() => () => tlRef.current?.kill(), []);

  const handleEnter = (i) => {
    if (trigger === "hover") setActive(i);
  };

  const handleClick = (i) => setActive(i);

  const handleKeyDown = (i, e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i + 1) % count);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i - 1 + count) % count);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`accordion-gallery${vertical ? " accordion-gallery--vertical" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={{
        ...(accentColor ? { "--ag-accent": accentColor } : {}),
        "--ag-gap": `${gap}px`,
        "--ag-radius": `${radius}px`,
        height: vertical ? `${Math.round(height * 1.6)}px` : `${height}px`,
      }}
      role="list"
      aria-label="Why Dreams Network"
    >
      {items.map((item, i) => {
        const isActive = i === active;
        const Icon = item.icon;
        return (
          <div
            key={item.title ?? i}
            ref={(el) => (panelRefs.current[i] = el)}
            className={`ag-panel${isActive ? " ag-panel--active" : ""}`}
            style={{ borderRadius: `${radius}px` }}
            onClick={() => handleClick(i)}
            onMouseEnter={() => handleEnter(i)}
            onFocus={() => setActive(i)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            role="listitem"
            tabIndex={0}
            aria-current={isActive ? "true" : undefined}
            aria-label={item.title}
          >
            <div className="ag-panel__icon">{Icon && <Icon size={19} />}</div>
            <div className="ag-panel__label" aria-hidden="true">
              <span className="ag-panel__bar" ref={(el) => (barRefs.current[i] = el)} />
              <span className="ag-panel__text" ref={(el) => (textRefs.current[i] = el)}>
                <span className="ag-panel__title">{item.title}</span>
                <span className="ag-panel__desc">{item.desc}</span>
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccordionGallery;