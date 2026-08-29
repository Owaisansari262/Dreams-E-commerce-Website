import { createContext, useContext, useState, useCallback, useMemo } from "react";

const CompareContext = createContext(null);
const MAX_COMPARE = 4;

export function CompareProvider({ children }) {
  const [items, setItems] = useState([]);

  const isComparing = useCallback((id) => items.some((p) => p.id === id), [items]);

  const toggleCompare = useCallback((product) => {
    setItems((prev) => {
      if (prev.some((p) => p.id === product.id)) return prev.filter((p) => p.id !== product.id);
      if (prev.length >= MAX_COMPARE) return prev; // silently cap — UI should disable instead
      return [...prev, product];
    });
  }, []);

  const removeFromCompare = useCallback((id) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const clearCompare = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({ items, count: items.length, maxCompare: MAX_COMPARE, isComparing, toggleCompare, removeFromCompare, clearCompare }),
    [items, isComparing, toggleCompare, removeFromCompare, clearCompare]
  );

  return <CompareContext.Provider value={value}>{children}</CompareContext.Provider>;
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error("useCompare must be used within CompareProvider");
  return ctx;
}
