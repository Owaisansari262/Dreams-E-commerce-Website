import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Scale, ShoppingCart, Eye, Star, BoxSelect } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatPrice, calculateDiscount } from "../../utils/formatPrice";
import { useWishlist } from "../../context/WishlistContext";
import { useCompare } from "../../context/CompareContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useProductQuickView } from "../../context/ProductQuickViewContext";
import BrandLogo from "../common/BrandLogo";

gsap.registerPlugin(ScrollTrigger);

export default function ProductCard({ product, view = "grid", index }) {
  const { percentage, savings } = calculateDiscount(product.originalPrice, product.discountPrice);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare, count, maxCompare } = useCompare();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { openQuickView } = useProductQuickView();
  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);
  const compareDisabled = !comparing && count >= maxCompare;

  // Scroll-driven image cycling: as the card travels through the viewport
  // while the page is scrolled, step through the product's photos one by
  // one (1st -> 2nd -> 3rd ...), with a soft crossfade on every change.
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  // Separate ref from imgRef on purpose: the crossfade tween above already
  // animates imgRef's own opacity/scale on every photo change, so the
  // hover zoom is applied to this wrapping element instead — the two
  // transforms stack visually without fighting over the same node.
  const imgWrapRef = useRef(null);
  const images = product.images || [];
  const [activeImg, setActiveImg] = useState(0);
  const lastIdxRef = useRef(0);

  useEffect(() => {
    if (images.length < 2 || !cardRef.current) return;
    const el = cardRef.current;
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: (self) => {
        const idx = Math.min(images.length - 1, Math.floor(self.progress * images.length));
        if (idx === lastIdxRef.current) return;
        lastIdxRef.current = idx;
        setActiveImg(idx);
      },
    });
    return () => trigger.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length]);

  useEffect(() => {
    if (!imgRef.current) return;
    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 0.96 },
      { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
    );
  }, [activeImg]);

  // Hover lift + springy image zoom for the grid card — same physics feel
  // as a framer-motion spring, done with gsap since it's already the
  // animation library used everywhere else in this project.
  function handleCardEnter() {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: -8,
        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.12), 0 10px 10px -5px rgba(0,0,0,0.05)",
        duration: 0.5,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    }
    if (imgWrapRef.current) {
      gsap.to(imgWrapRef.current, {
        scale: 1.14,
        y: -6,
        duration: 0.5,
        ease: "back.out(1.7)",
        overwrite: "auto",
      });
    }
  }

  function handleCardLeave() {
    if (cardRef.current) {
      gsap.to(cardRef.current, {
        y: 0,
        boxShadow: "0 0px 0px rgba(0,0,0,0)",
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
    if (imgWrapRef.current) {
      gsap.to(imgWrapRef.current, {
        scale: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        overwrite: "auto",
      });
    }
  }

  const stockLabel =
    product.stock === 0
      ? { text: "Out of Stock", cls: "badge-error" }
      : product.stock <= 5
      ? { text: `Low Stock — ${product.stock} left`, cls: "badge-warning" }
      : { text: "In Stock", cls: "badge-success" };

  const href = `/products/${product.brandSlug}/${product.slug}`;

  function handleAddToCart(e) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    showToast(`${product.name} added to cart.`, { type: "success" });
  }

  // Open the animated quick-view showcase instead of navigating away.
  // Real navigation (open in new tab, middle-click, ctrl/cmd/shift-click)
  // is left completely alone, so the plain <Link> keeps working normally.
  function handleCardClick(e) {
    if (e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const origin =
      e.currentTarget.closest(".group")?.querySelector("img") ||
      e.currentTarget.querySelector("img") ||
      e.currentTarget;
    openQuickView(product, origin);
  }

  if (view === "list") {
    return (
      <div className="group relative card overflow-hidden flex hover:border-accent/40 transition-colors">
        <div className="relative w-36 sm:w-48 shrink-0 bg-surface-3 flex items-center justify-center">
          <Link to={href} onClick={handleCardClick} className="absolute inset-0 flex items-center justify-center">
            {product.images?.[0] ? (
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-contain p-2" loading="lazy" />
            ) : (
              <BoxSelect size={32} className="text-text-faint group-hover:text-accent/60 transition-colors" strokeWidth={1.2} />
            )}
          </Link>
          {percentage > 0 && (
            <span className="absolute top-2 left-2 badge bg-accent text-bg font-bold">{percentage}% OFF</span>
          )}
        </div>
        <div className="p-4 flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
          <div className="flex-1 min-w-0">
            <BrandLogo slug={product.brandSlug} name={product.brand} className="h-3.5 mb-1" />
            <Link to={href} onClick={handleCardClick} className="block text-sm font-medium text-text hover:text-accent transition-colors truncate">
              {product.name}
            </Link>
            <div className="flex items-center gap-1.5 text-xs mt-1">
              <div className="flex items-center gap-0.5 text-warning">
                <Star size={12} fill="currentColor" />
                <span className="font-medium">{product.rating}</span>
              </div>
              <span className="text-text-faint">({product.reviewCount})</span>
              <span className={stockLabel.cls + " ml-2"}>{stockLabel.text}</span>
            </div>
            <div className="hidden sm:flex flex-wrap gap-x-3 gap-y-0.5 mt-2">
              {product.quickSpecs.slice(0, 4).map((spec) => (
                <span key={spec} className="text-[11px] text-text-faint">
                  {spec}
                </span>
              ))}
            </div>
          </div>
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 shrink-0 sm:w-40">
            <div className="text-right">
              <p className="font-mono text-sm font-semibold text-text">{formatPrice(product.discountPrice)}</p>
              {percentage > 0 && (
                <p className="font-mono text-xs text-text-faint line-through">{formatPrice(product.originalPrice)}</p>
              )}
            </div>
            <button disabled={product.stock === 0} onClick={handleAddToCart} className="btn-primary text-xs py-2 px-3 shrink-0">
              <ShoppingCart size={13} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleCardEnter}
      onMouseLeave={handleCardLeave}
      className="group relative card overflow-hidden flex flex-col hover:border-accent/40 transition-colors will-change-transform"
    >
      {/* Image / placeholder */}
      <div className="relative aspect-[4/3] bg-surface-3 flex items-center justify-center overflow-hidden">
        {/* Soft theme-aware glow behind the product image — subtle in both
            light and dark mode since it uses the existing accent tokens. */}
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_35%,_rgb(var(--color-accent-50))_0%,_transparent_70%)] opacity-70 pointer-events-none" />

        {typeof index === "number" && percentage === 0 && (
          <span className="absolute top-2.5 left-2.5 z-10 font-mono text-[11px] font-bold text-text-faint">
            {String(index).padStart(3, "0")}
          </span>
        )}

        <Link to={href} onClick={handleCardClick} ref={imgWrapRef} className="absolute inset-0 z-[1] flex items-center justify-center will-change-transform">
          {images[activeImg] ? (
            <img
              ref={imgRef}
              src={images[activeImg]}
              alt={product.name}
              // Marker only — lets the Home page's Radio scroll journey
              // measure exactly where this card's image sits, so the
              // floating Radio from the Hero can land precisely here.
              {...(product.id === "p-004" ? { "data-radio-card-img": true } : {})}
              className="w-full h-full object-contain p-3"
              loading="lazy"
            />
          ) : (
            <BoxSelect size={40} className="text-text-faint group-hover:text-accent/60 transition-colors" strokeWidth={1.2} />
          )}
        </Link>

        {percentage > 0 && (
          <span className="absolute top-2.5 left-2.5 badge bg-accent text-bg font-bold z-10">
            {percentage}% OFF
          </span>
        )}

        <div className="absolute top-2.5 right-2.5 z-10 flex flex-col gap-1.5">
          <button
            onClick={() => toggleWishlist(product)}
            className={`w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center transition-all duration-150 hover:scale-105 ${
              wishlisted
                ? "text-accent border-accent/60 bg-accent-dim"
                : "text-text-muted border-border hover:text-accent hover:border-accent/40"
            }`}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
          </button>
          <button
            onClick={() => !compareDisabled && toggleCompare(product)}
            disabled={compareDisabled}
            className={`w-8 h-8 rounded-full bg-white border shadow-sm flex items-center justify-center transition-all duration-150 hover:scale-105 disabled:opacity-40 disabled:pointer-events-none disabled:hover:scale-100 ${
              comparing
                ? "text-accent border-accent/60 bg-accent-dim"
                : "text-text-muted border-border hover:text-accent hover:border-accent/40"
            }`}
            aria-label={comparing ? "Remove from compare" : "Add to compare"}
            title={compareDisabled ? `Compare up to ${maxCompare} products` : undefined}
          >
            <Scale size={14} />
          </button>
          <Link
            to={href}
            onClick={handleCardClick}
            className="w-8 h-8 rounded-full bg-white border border-border shadow-sm flex items-center justify-center text-text-muted transition-all duration-150 hover:scale-105 hover:text-accent hover:border-accent/40"
            aria-label="Quick view"
          >
            <Eye size={14} />
          </Link>
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 flex flex-col gap-1.5 flex-1">
        <BrandLogo slug={product.brandSlug} name={product.brand} className="h-3.5" />
        <Link to={href} className="text-sm font-medium text-text hover:text-accent transition-colors line-clamp-2 leading-snug">
          {product.name}
        </Link>

        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center gap-0.5 text-warning">
            <Star size={12} fill="currentColor" />
            <span className="font-medium">{product.rating}</span>
          </div>
          <span className="text-text-faint">({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-1">
          <span className="font-mono text-sm font-semibold text-text">{formatPrice(product.discountPrice)}</span>
          {percentage > 0 && (
            <span className="font-mono text-xs text-text-faint line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        {percentage > 0 && <span className="text-[11px] text-success">Save {formatPrice(savings)}</span>}

        <span className={stockLabel.cls + " w-fit mt-1"}>{stockLabel.text}</span>

        <button
          disabled={product.stock === 0}
          onClick={handleAddToCart}
          className="btn-primary w-full mt-2.5 text-xs py-2"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </div>
  );
}