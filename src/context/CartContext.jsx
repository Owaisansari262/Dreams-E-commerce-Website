import { createContext, useContext, useState, useCallback, useMemo, useEffect } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "dnt_cart_v1";
export const BULK_THRESHOLD = 10;

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readStorage); // { product, quantity, saved }

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage unavailable — cart still works in-memory for this session */
    }
  }, [items]);

  const addToCart = useCallback((product, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((it) => it.product.id === product.id && !it.saved);
      if (existing) {
        const nextQty = Math.min(product.stock, existing.quantity + quantity);
        return prev.map((it) =>
          it.product.id === product.id && !it.saved ? { ...it, quantity: nextQty } : it
        );
      }
      return [...prev, { product, quantity: Math.min(quantity, product.stock), saved: false }];
    });
  }, []);

  const updateQuantity = useCallback((productId, quantity) => {
    setItems((prev) =>
      prev.map((it) =>
        it.product.id === productId
          ? { ...it, quantity: Math.max(1, Math.min(it.product.stock, quantity)) }
          : it
      )
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setItems((prev) => prev.filter((it) => it.product.id !== productId));
  }, []);

  const saveForLater = useCallback((productId) => {
    setItems((prev) => prev.map((it) => (it.product.id === productId ? { ...it, saved: true } : it)));
  }, []);

  const moveToCart = useCallback((productId) => {
    setItems((prev) => prev.map((it) => (it.product.id === productId ? { ...it, saved: false } : it)));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const cartItems = useMemo(() => items.filter((it) => !it.saved), [items]);
  const savedItems = useMemo(() => items.filter((it) => it.saved), [items]);

  const count = useMemo(() => cartItems.reduce((sum, it) => sum + it.quantity, 0), [cartItems]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, it) => sum + it.product.discountPrice * it.quantity, 0),
    [cartItems]
  );
  const originalSubtotal = useMemo(
    () => cartItems.reduce((sum, it) => sum + it.product.originalPrice * it.quantity, 0),
    [cartItems]
  );
  const discount = Math.max(0, originalSubtotal - subtotal);
  const isBulkOrder = useMemo(() => cartItems.some((it) => it.quantity >= BULK_THRESHOLD), [cartItems]);

  const value = useMemo(
    () => ({
      items,
      cartItems,
      savedItems,
      count,
      subtotal,
      originalSubtotal,
      discount,
      isBulkOrder,
      addToCart,
      updateQuantity,
      removeFromCart,
      saveForLater,
      moveToCart,
      clearCart,
    }),
    [items, cartItems, savedItems, count, subtotal, originalSubtotal, discount, isBulkOrder, addToCart, updateQuantity, removeFromCart, saveForLater, moveToCart, clearCart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
