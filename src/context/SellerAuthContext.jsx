import { createContext, useContext, useState, useCallback, useMemo } from "react";

const SellerAuthContext = createContext(null);
const SESSION_KEY = "dnt_seller_session_v1";

// Single seeded internal seller/admin account — sellers are provisioned
// internally in this platform, not self-registered like customers.
const SELLER_ACCOUNT = {
  id: "seller-001",
  name: "Store Admin",
  email: "seller@dreamsnetwork.pk",
  password: "seller1234",
  role: "Admin",
  storeName: "Dreams Network & Technology",
};

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable this session */
  }
}
function delay(ms = 500) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function SellerAuthProvider({ children }) {
  const [seller, setSeller] = useState(() => readJSON(SESSION_KEY, null));
  const [loading, setLoading] = useState(false);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    await delay(400);
    setLoading(false);
    if (email.toLowerCase() !== SELLER_ACCOUNT.email || password !== SELLER_ACCOUNT.password) {
      throw new Error("Invalid seller credentials.");
    }
    setSeller(SELLER_ACCOUNT);
    writeJSON(SESSION_KEY, SELLER_ACCOUNT);
    return SELLER_ACCOUNT;
  }, []);

  const logout = useCallback(() => {
    setSeller(null);
    window.localStorage.removeItem(SESSION_KEY);
  }, []);

  const value = useMemo(
    () => ({ seller, isSellerAuthenticated: !!seller, loading, login, logout }),
    [seller, loading, login, logout]
  );

  return <SellerAuthContext.Provider value={value}>{children}</SellerAuthContext.Provider>;
}

export function useSellerAuth() {
  const ctx = useContext(SellerAuthContext);
  if (!ctx) throw new Error("useSellerAuth must be used within SellerAuthProvider");
  return ctx;
}
