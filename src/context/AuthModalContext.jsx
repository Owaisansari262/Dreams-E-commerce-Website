import { createContext, useContext, useState, useCallback, useMemo } from "react";

const AuthModalContext = createContext(null);

export function AuthModalProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [redirectTo, setRedirectTo] = useState(null);

  const openLoginModal = useCallback((options = {}) => {
    setRedirectTo(options.redirectTo || null);
    setIsOpen(true);
  }, []);

  const closeLoginModal = useCallback(() => {
    setIsOpen(false);
    setRedirectTo(null);
  }, []);

  const value = useMemo(
    () => ({ isOpen, redirectTo, openLoginModal, closeLoginModal }),
    [isOpen, redirectTo, openLoginModal, closeLoginModal]
  );

  return <AuthModalContext.Provider value={value}>{children}</AuthModalContext.Provider>;
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}
