import { useCallback, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * Product-image selection transition.
 *
 *   - Exactly one image is ever fully visible at rest.
 *   - Picking a new thumbnail cross-fades the old image out while the new
 *     one fades in (with a tiny scale-in for polish), so the previous
 *     picture is always the one that "goes away" and the new one is the
 *     one that "comes in" - never both stacked on top of each other.
 *
 *   Note: this used to be a directional slide-up "cover" transition (new
 *   image translates in from below over the old one). That only works
 *   cleanly when every frame is fully opaque. These product photos are
 *   transparent-background cutouts, so the old (still fully opaque, never
 *   hidden) layer showed straight through the incoming image's transparent
 *   regions - the two pictures visibly overlapped. A cross-fade sidesteps
 *   that entirely since the outgoing layer's opacity is driven all the way
 *   to 0, regardless of what is or isn't transparent in either image.
 *
 * Implemented as a two-layer "double buffer": two <img> elements share the
 * same absolutely-positioned box. Whichever one is currently on top and at
 * rest is the "front" layer; the other is prepped hidden (opacity 0) and
 * becomes the "back" layer that fades in on the next selection. This avoids
 * remounting <img> nodes (no flicker/reflow) and keeps exactly one GSAP
 * timeline alive at a time.
 *
 * Usage:
 *   const { layerA, layerB, select, activeIndex } = useSlideRevealImages(images);
 *   <div className="relative overflow-hidden ...">
 *     <img ref={layerA} className="absolute inset-0 w-full h-full object-contain" />
 *     <img ref={layerB} className="absolute inset-0 w-full h-full object-contain" />
 *   </div>
 *   <button onClick={() => select(i)} />
 */
export default function useSlideRevealImages(images, { duration = 0.4, ease = "power2.out" } = {}) {
  const layerA = useRef(null);
  const layerB = useRef(null);
  const frontRef = useRef("A"); // which layer is currently the settled, visible one
  const tweenRef = useRef(null);
  const targetIndexRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const imagesKey = images.join("|");

  const reset = useCallback(() => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
    frontRef.current = "A";
    targetIndexRef.current = 0;
    setActiveIndex(0);

    const a = layerA.current;
    const b = layerB.current;
    if (a) {
      a.src = images[0] || "";
      gsap.set(a, { opacity: 1, scale: 1, zIndex: 2, clearProps: "yPercent" });
    }
    if (b) {
      b.src = images[0] || "";
      gsap.set(b, { opacity: 0, scale: 1, zIndex: 1, clearProps: "yPercent" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesKey]);

  // (Re)initialize both layers whenever the image set changes (e.g. a
  // different product). No animation here - just a clean, instant reset.
  useLayoutEffect(() => {
    reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesKey]);

  // Clean up any in-flight tween on unmount.
  useLayoutEffect(() => {
    return () => {
      tweenRef.current?.kill();
    };
  }, []);

  const select = useCallback(
    (idx) => {
      if (!images.length || idx === targetIndexRef.current) return;
      targetIndexRef.current = idx;

      // If a transition is already running, finish it instantly first so
      // repeated/rapid clicks never stack conflicting tweens or leave two
      // images both partially visible - the in-progress image simply snaps
      // to "settled" and the new transition starts clean from there.
      if (tweenRef.current) {
        tweenRef.current.progress(1);
        tweenRef.current.kill();
        tweenRef.current = null;
      }

      const frontIsA = frontRef.current === "A";
      const frontEl = frontIsA ? layerA.current : layerB.current;
      const backEl = frontIsA ? layerB.current : layerA.current;
      if (!frontEl || !backEl) return;

      backEl.src = images[idx];
      gsap.set(backEl, { opacity: 0, scale: 1.04, zIndex: 2 });
      gsap.set(frontEl, { zIndex: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          // Fully hide the old layer so it can never bleed through a
          // transparent region of whatever gets picked next.
          gsap.set(frontEl, { opacity: 0 });
          frontRef.current = frontIsA ? "B" : "A";
          setActiveIndex(idx);
          tweenRef.current = null;
        },
      });
      tl.to(frontEl, { opacity: 0, duration: duration * 0.7, ease: "power2.in" }, 0);
      tl.to(backEl, { opacity: 1, scale: 1, duration, ease }, duration * 0.1);

      tweenRef.current = tl;
    },
    [images, duration, ease]
  );

  return { layerA, layerB, select, activeIndex, reset };
}