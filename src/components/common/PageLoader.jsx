import { useEffect, useRef, useState } from "react";
import techcartLogo from "../../assets/techcart-logo.png";

// Full-screen splash shown while the site's first paint/assets are still
// settling. Reuses the same network-node line-draw motif as <Logo /> (just
// larger) so it reads as part of the brand rather than a generic spinner,
// plus a lightweight progress bar so the wait doesn't feel dead.
//
// Progress here is a smoothed simulated value (there's no real asset
// manifest to track) — it eases up toward ~92% while waiting, then snaps to
// 100% the instant the page is actually ready, so it never lies about being
// done before it is.
export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const [mounted, setMounted] = useState(true);
  const rafRef = useRef(null);

  useEffect(() => {
    const startedAt = performance.now();
    const MIN_VISIBLE_MS = 900; // avoid a flash on fast connections

    const tick = (now) => {
      const elapsed = now - startedAt;
      // Ease toward 92%: fast at first, slows as it approaches the cap.
      setProgress((prev) => prev + (92 - prev) * 0.04);
      if (elapsed < MIN_VISIBLE_MS + 4000) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);

    const finish = () => {
      const elapsed = performance.now() - startedAt;
      const wait = Math.max(0, MIN_VISIBLE_MS - elapsed);
      window.setTimeout(() => {
        cancelAnimationFrame(rafRef.current);
        setProgress(100);
        window.setTimeout(() => setFading(true), 150);
        window.setTimeout(() => setMounted(false), 650);
      }, wait);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("load", finish);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden={fading}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      className={`fixed inset-0 z-[999] flex flex-col items-center justify-center gap-6 bg-bg transition-opacity duration-500 ease-out ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Modern splash: logo centered inside a slim spinning ring, with a
          gentle breathing pulse — no separate name/text needed since the
          logo image itself already carries the "TechCart.pk" wordmark. */}
      <div className="relative flex items-center justify-center w-24 h-24">
        <div className="absolute inset-0 rounded-full border-[3px] border-surface-3 border-t-accent animate-spin" />
        <img
          src={techcartLogo}
          alt="TechCart.pk"
          className="h-9 w-auto object-contain relative z-10 animate-pulse dark:brightness-0 dark:invert"
        />
      </div>

      <div className="w-40 h-[3px] rounded-full bg-surface-3 overflow-hidden">
        <div
          className="h-full rounded-full bg-accent transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
} 