import { createContext, useContext, useState, useCallback, useMemo, useRef } from "react";

const ProductQuickViewContext = createContext(null);

export function ProductQuickViewProvider({ children }) {
  const [product, setProduct] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  // Bounding rect of the card image that was clicked — lets the overlay's
  // GSAP timeline start the product image exactly where the card image was
  // on screen, so the "card transforms into the showcase" feel is real
  // rather than a generic fade-in.
  const originRectRef = useRef(null);

  const openQuickView = useCallback((nextProduct, originEl) => {
    if (!nextProduct) return;
    originRectRef.current = originEl?.getBoundingClientRect
      ? originEl.getBoundingClientRect()
      : null;
    setProduct(nextProduct);
    setIsOpen(true);
  }, []);

  const closeQuickView = useCallback(() => {
    setIsOpen(false);
  }, []);

  const value = useMemo(
    () => ({ product, isOpen, openQuickView, closeQuickView, originRectRef }),
    [product, isOpen, openQuickView, closeQuickView]
  );

  return <ProductQuickViewContext.Provider value={value}>{children}</ProductQuickViewContext.Provider>;
}

export function useProductQuickView() {
  const ctx = useContext(ProductQuickViewContext);
  if (!ctx) throw new Error("useProductQuickView must be used within ProductQuickViewProvider");
  return ctx;
}
