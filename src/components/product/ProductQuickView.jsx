import { useEffect, useLayoutEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { X, Star, ShieldCheck, ShoppingCart, Zap, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { useProductQuickView } from "../../context/ProductQuickViewContext";
import useSlideRevealImages from "../../hooks/useSlideRevealImages";
import { getProductDetails } from "../../data/productDetails";
import { formatPrice, calculateDiscount } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";

// Product-card -> showcase transition, GSAP-driven.
//
// The clicked card's image rect (captured in ProductQuickViewContext) is used
// to spawn a fixed-position "ghost" <img> exactly where the card image sits
// on screen. That ghost is then tweened (position + size + a touch of
// rotation, back-eased so it settles rather than snapping) into the slot the
// large product image occupies in the showcase layout — the image visually
// "flies" from the card into the detail presentation. Once it lands, the
// ghost is swapped for the real in-layout image. The left-side info column
// staggers in with GSAP while this happens.
export default function ProductQuickView() {
  const { product, isOpen, closeQuickView, originRectRef } = useProductQuickView();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { isAuthenticated } = useAuth();
  const { openLoginModal } = useAuthModal();
  const navigate = useNavigate();

  const [shouldRender, setShouldRender] = useState(false);
  const [ghostVisible, setGhostVisible] = useState(false);
  const [ghostStyle, setGhostStyle] = useState(null);

  const overlayRef = useRef(null);
  const backdropRef = useRef(null);
  const panelRef = useRef(null);
  const imageSlotRef = useRef(null);
  const leftColRef = useRef(null);
  const ghostRef = useRef(null);
  const tlRef = useRef(null);
  const ghostTweenRef = useRef(null);
  const closingRef = useRef(false);

  const images = product?.images || [];

  // Same slide-reveal transition as the reference video / ProductGallery:
  // the newly picked image slides up from below and covers the still,
  // currently-shown one. `layerA` doubles as the "real" image the entrance
  // ghost-fly-in animation fades up once it lands (see below).
  const { layerA: realImageRef, layerB: incomingImageRef, select: selectImage, activeIndex: activeImage, reset: resetGallery } =
    useSlideRevealImages(images);

  const handleThumbClick = (index) => {
    selectImage(index);
  };

  const details = product ? getProductDetails(product.id) : null;
  const { percentage, savings } = product
    ? calculateDiscount(product.originalPrice, product.discountPrice)
    : { percentage: 0, savings: 0 };
  const stockLabel = !product
    ? null
    : product.stock === 0
    ? { text: "Out of Stock", cls: "badge-error" }
    : product.stock <= 5
    ? { text: `Low Stock — ${product.stock} left`, cls: "badge-warning" }
    : { text: "In Stock", cls: "badge-success" };

  const runClose = useCallback(() => {
    if (closingRef.current || !shouldRender) return;
    closingRef.current = true;
    tlRef.current?.kill();
    ghostTweenRef.current?.kill();
    gsap.killTweensOf(ghostRef.current);

    const tl = gsap.timeline({
      onComplete: () => {
        closingRef.current = false;
        setShouldRender(false);
        setGhostVisible(false);
        setGhostStyle(null);
      },
    });
    tl.to(panelRef.current, { opacity: 0, y: 16, duration: 0.3, ease: "power2.in" }, 0);
    tl.to(backdropRef.current, { opacity: 0, duration: 0.35, ease: "power1.in" }, 0.05);
    tlRef.current = tl;
    closeQuickView();
  }, [closeQuickView, shouldRender]);

  // Mount + entrance animation
  useLayoutEffect(() => {
    if (!isOpen || !product) return;
    closingRef.current = false;
    setShouldRender(true);
    resetGallery();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, product]);

  useLayoutEffect(() => {
    if (!shouldRender || !product) return;

    document.body.style.overflow = "hidden";

    // IMPORTANT: this is the first effect that runs *after* the overlay's
    // JSX has actually mounted (the component returns null until
    // `shouldRender` flips true, so on the very first open the earlier
    // "mount" effect fires while the image <img> refs are still null and
    // its resetGallery() call is a no-op). Re-running it here — now that
    // the refs are guaranteed to point at real DOM nodes — is what
    // actually assigns the slide-reveal layers their `src`, otherwise the
    // showcase image never appears (it "collapses" to blank) even though
    // the thumbnails, which get their src straight from JSX, render fine.
    resetGallery();

    const ctx = gsap.context(() => {
      // Static baseline: panel visible, real image hidden until the ghost lands.
      gsap.set(backdropRef.current, { opacity: 0 });
      gsap.set(panelRef.current, { opacity: 0, y: 24 });
      gsap.set(realImageRef.current, { opacity: 0 });

      const origin = originRectRef.current;
      const slotEl = imageSlotRef.current;
      const finalRect = slotEl ? slotEl.getBoundingClientRect() : null;

      const tl = gsap.timeline();
      tl.to(backdropRef.current, { opacity: 1, duration: 0.35, ease: "power1.out" }, 0);
      tl.to(panelRef.current, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, 0.05);

      const staggerItems = leftColRef.current
        ? leftColRef.current.querySelectorAll(".qv-stagger-item")
        : [];
      if (staggerItems.length) {
        tl.from(
          staggerItems,
          { opacity: 0, y: 18, duration: 0.5, ease: "power2.out", stagger: 0.07 },
          0.15
        );
      }

      if (origin && finalRect && origin.width > 0 && finalRect.width > 0) {
        setGhostStyle({
          position: "fixed",
          top: origin.top,
          left: origin.left,
          width: origin.width,
          height: origin.height,
          opacity: 1,
        });
        setGhostVisible(true);

        // Wait a frame so the ghost element exists in the DOM before tweening it.
        requestAnimationFrame(() => {
          if (!ghostRef.current) return;
          gsap.set(ghostRef.current, {
            position: "fixed",
            top: origin.top,
            left: origin.left,
            width: origin.width,
            height: origin.height,
            rotate: -6,
            opacity: 1,
            zIndex: 70,
          });
          ghostTweenRef.current = gsap.to(ghostRef.current, {
            left: finalRect.left,
            width: finalRect.width,
            height: finalRect.height,
            rotate: 0,
            duration: 0.85,
            ease: "back.out(1.5)",
            delay: 0.05,
            onComplete: () => {
              ghostTweenRef.current = gsap.to(ghostRef.current, {
                opacity: 0,
                duration: 0.18,
                onComplete: () => {
                  setGhostVisible(false);
                  gsap.to(realImageRef.current, { opacity: 1, duration: 0.25 });
                },
                // Safety net: if this tween ever gets killed/interrupted
                // (rapid open/close, etc.) before onComplete runs, the real
                // image must still end up visible instead of staying
                // permanently hidden behind a ghost that's gone.
                onInterrupt: () => {
                  setGhostVisible(false);
                  gsap.set(realImageRef.current, { opacity: 1 });
                },
              });
            },
          });
        });
      } else {
        // No captured origin rect (e.g. opened another way) — simple settle-in.
        gsap.set(realImageRef.current, { opacity: 0, scale: 0.82, y: 40, rotate: -4 });
        tl.to(
          realImageRef.current,
          { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 0.75, ease: "back.out(1.6)" },
          0.1
        );
      }

      tlRef.current = tl;
    }, overlayRef);

    return () => {
      ctx.revert();
      ghostTweenRef.current?.kill();
      gsap.killTweensOf(ghostRef.current);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldRender, product]);

  // Escape-to-close
  useEffect(() => {
    if (!shouldRender) return;
    function onKeyDown(e) {
      if (e.key === "Escape") runClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [shouldRender, runClose]);

  useEffect(() => {
    if (!isOpen && shouldRender) runClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
      ghostTweenRef.current?.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (!shouldRender || !product) return null;

  function handleAddToCart() {
    addToCart(product, 1);
    showToast(`${product.name} added to cart.`, { type: "success" });
  }

  function handleBuyNow() {
    addToCart(product, 1);
    if (!isAuthenticated) {
      openLoginModal({ redirectTo: "/checkout" });
      return;
    }
    runClose();
    navigate("/checkout");
  }

  function handleViewFullDetails() {
    runClose();
    navigate(`/products/${product.brandSlug}/${product.slug}`);
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quickview-title"
    >
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-white/80 backdrop-blur-md"
        onClick={runClose}
      />

      <div
        ref={panelRef}
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-white border border-border rounded-2xl shadow-raised"
      >
        <button
          type="button"
          onClick={runClose}
          aria-label="Close product preview"
          className="absolute right-4 top-4 z-20 flex items-center justify-center h-9 w-9 rounded-full bg-white border border-border text-text-muted hover:text-text hover:border-black/30 transition-colors"
        >
          <X size={16} />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* LEFT: product information */}
          <div
            ref={leftColRef}
            className="order-2 lg:order-1 lg:col-span-5 flex flex-col justify-center gap-4 p-6 sm:p-8 lg:p-10"
          >
            <div className="qv-stagger-item">
              <span className="font-mono text-[11px] text-text-faint uppercase tracking-widest">
                {product.brand} &bull; {product.category}
              </span>
              <h2 id="quickview-title" className="text-2xl sm:text-3xl font-bold text-black tracking-tight mt-1">
                {product.name}
              </h2>
            </div>

            <div className="qv-stagger-item flex items-center gap-3 text-sm flex-wrap">
              <div className="flex items-center gap-1 text-black">
                <Star size={13} fill="currentColor" />
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-text-faint">({product.reviewCount} reviews)</span>
              <span className="text-border">|</span>
              {stockLabel && <span className={stockLabel.cls}>{stockLabel.text}</span>}
            </div>

            {details?.description && (
              <p className="qv-stagger-item text-sm text-gray-600 leading-relaxed line-clamp-3">
                {details.description}
              </p>
            )}

            {product.quickSpecs?.length > 0 && (
              <ul className="qv-stagger-item flex flex-wrap gap-x-4 gap-y-1.5">
                {product.quickSpecs.slice(0, 6).map((spec) => (
                  <li key={spec} className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-black shrink-0" />
                    {spec}
                  </li>
                ))}
              </ul>
            )}

            <div className="qv-stagger-item flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-black">{formatPrice(product.discountPrice)}</span>
              {percentage > 0 && (
                <span className="text-sm text-text-faint line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>
            {percentage > 0 && (
              <p className="qv-stagger-item -mt-3 text-xs text-success">
                Save {formatPrice(savings)} ({percentage}% off)
              </p>
            )}

            <div className="qv-stagger-item flex items-center gap-2 text-xs text-gray-500">
              <ShieldCheck size={14} className="text-black" /> {product.warranty} Warranty
            </div>

            <div className="qv-stagger-item flex flex-wrap items-center gap-3 pt-1">
              <button
                disabled={product.stock === 0}
                onClick={handleAddToCart}
                className="btn bg-black text-white hover:bg-gray-800 px-5 py-2.5 flex-1 min-w-[150px]"
              >
                <ShoppingCart size={15} /> Add to Cart
              </button>
              <button
                disabled={product.stock === 0}
                onClick={handleBuyNow}
                className="btn border border-black text-black hover:bg-black hover:text-white px-5 py-2.5 flex-1 min-w-[150px]"
              >
                <Zap size={15} /> Buy Now
              </button>
            </div>

            <button
              onClick={handleViewFullDetails}
              className="qv-stagger-item inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-black hover:opacity-70 transition-opacity w-fit"
            >
              View Full Specifications <ArrowRight size={13} />
            </button>
          </div>

          {/* RIGHT: large product image */}
          <div className="order-1 lg:order-2 lg:col-span-7 relative bg-[#F7F8FA] flex flex-col items-center justify-center p-8 sm:p-10 lg:p-14 min-h-[260px] sm:min-h-[360px] lg:min-h-[520px]">
            <div
              ref={imageSlotRef}
              className="relative w-full flex-1 max-w-md flex items-center justify-center overflow-hidden"
            >
              {/* Two stacked layers power the slide-reveal transition (see
                  useSlideRevealImages): the still "front" layer stays put
                  while the newly picked image rises from below to cover it. */}
              <img
                ref={realImageRef}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.15)]"
              />
              <img
                ref={incomingImageRef}
                alt={product.name}
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.15)]"
              />
            </div>

            {images.length > 1 && (
              <div className="qv-stagger-item flex items-center gap-2.5 mt-6">
                {images.map((img, i) => (
                  <button
                    key={img + i}
                    type="button"
                    onClick={() => handleThumbClick(i)}
                    aria-label={`Show image ${i + 1}`}
                    aria-current={activeImage === i}
                    className={`h-14 w-14 sm:h-16 sm:w-16 rounded-lg border overflow-hidden flex items-center justify-center bg-white transition-colors ${
                      activeImage === i
                        ? "border-black"
                        : "border-border hover:border-black/40"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain p-1.5" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {ghostVisible && ghostStyle && (
        <img
          ref={ghostRef}
          src={images[0]}
          alt=""
          aria-hidden="true"
          style={{ ...ghostStyle, objectFit: "contain", pointerEvents: "none" }}
          className="drop-shadow-[0_30px_40px_rgba(0,0,0,0.18)]"
        />
      )}
    </div>
  );
}