import { createContext, useContext, useState, useCallback, useMemo, useEffect, useRef } from "react";
import { useToast } from "./ToastContext";

const AuthContext = createContext(null);
const SESSION_KEY = "dnt_session_v1";
const USERS_KEY = "dnt_users_v1";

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

// Seed a demo account so Login can be tried without registering first.
function seedUsers() {
  const existing = readJSON(USERS_KEY, null);
  if (existing) return existing;
  const seeded = [
    {
      id: "u-demo",
      name: "Ahmed Raza",
      email: "demo@dreamsnetwork.pk",
      password: "demo1234",
      phone: "0300-1234567",
      type: "customer",
      businessName: "",
      partnerStatus: "none",
      partnerApplication: null,
      addresses: [
        {
          id: "addr-1",
          label: "Home",
          line1: "House 12, Street 4, DHA Phase 6",
          city: "Karachi",
          province: "Sindh",
          postalCode: "75500",
          isDefault: true,
        },
      ],
    },
  ];
  writeJSON(USERS_KEY, seeded);
  return seeded;
}

function delay(ms = 500) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readJSON(SESSION_KEY, null));
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const approvalTimerRef = useRef(null);

  useEffect(() => {
    seedUsers();
    return () => {
      if (approvalTimerRef.current) window.clearTimeout(approvalTimerRef.current);
    };
  }, []);

  const persistSession = useCallback((u) => {
    setUser(u);
    if (u) writeJSON(SESSION_KEY, u);
    else window.localStorage.removeItem(SESSION_KEY);
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      setLoading(true);
      await delay();
      const users = readJSON(USERS_KEY, []);
      const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      setLoading(false);
      if (!found || found.password !== password) {
        throw new Error("Invalid email or password.");
      }
      persistSession(found);
      return found;
    },
    [persistSession]
  );

  const register = useCallback(
    async (data) => {
      setLoading(true);
      await delay();
      const users = readJSON(USERS_KEY, []);
      if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        setLoading(false);
        throw new Error("An account with this email already exists.");
      }
      const newUser = {
        id: `u-${Date.now()}`,
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone || "",
        type: "customer",
        businessName: "",
        partnerStatus: "none",
        partnerApplication: null,
        addresses: [],
      };
      const nextUsers = [...users, newUser];
      writeJSON(USERS_KEY, nextUsers);
      setLoading(false);
      persistSession(newUser);
      return newUser;
    },
    [persistSession]
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const requestPasswordReset = useCallback(async (email) => {
    setLoading(true);
    await delay();
    setLoading(false);
    // Frontend-only: in production this calls POST /api/auth/forgot-password
    // and the backend emails a reset link. Here we just simulate success.
    return { sent: true, email };
  }, []);

  const resetPassword = useCallback(async (_token, _newPassword) => {
    setLoading(true);
    await delay();
    setLoading(false);
    return { success: true };
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next = { ...prev, ...updates };
        writeJSON(SESSION_KEY, next);
        const users = readJSON(USERS_KEY, []);
        writeJSON(
          USERS_KEY,
          users.map((u) => (u.id === next.id ? next : u))
        );
        return next;
      });
    },
    []
  );

  const saveAddress = useCallback((address) => {
    setUser((prev) => {
      if (!prev) return prev;
      let addresses = prev.addresses || [];
      if (address.id) {
        addresses = addresses.map((a) => (a.id === address.id ? { ...a, ...address } : a));
      } else {
        addresses = [...addresses, { ...address, id: `addr-${Date.now()}` }];
      }
      if (address.isDefault) {
        addresses = addresses.map((a) => ({ ...a, isDefault: a.id === (address.id || addresses[addresses.length - 1].id) }));
      }
      const next = { ...prev, addresses };
      writeJSON(SESSION_KEY, next);
      return next;
    });
  }, []);

  const removeAddress = useCallback((addressId) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, addresses: (prev.addresses || []).filter((a) => a.id !== addressId) };
      writeJSON(SESSION_KEY, next);
      return next;
    });
  }, []);

  const applyForPartner = useCallback(
    (application) => {
      setUser((prev) => {
        if (!prev) return prev;
        const next = {
          ...prev,
          businessName: application.companyName,
          partnerStatus: "pending",
          partnerApplication: { ...application, submittedAt: new Date().toLocaleString("en-PK") },
        };
        writeJSON(SESSION_KEY, next);
        const users = readJSON(USERS_KEY, []);
        writeJSON(USERS_KEY, users.map((u) => (u.id === next.id ? next : u)));
        return next;
      });

      // Frontend-only simulation: in production this application is reviewed
      // by an admin via POST /api/partners/:id/approve. Here we auto-approve
      // after a short delay so the partner dashboard/pricing can be demoed.
      approvalTimerRef.current = window.setTimeout(() => {
        setUser((prev) => {
          if (!prev || prev.partnerStatus !== "pending") return prev;
          const next = { ...prev, partnerStatus: "approved", type: "partner" };
          writeJSON(SESSION_KEY, next);
          const users = readJSON(USERS_KEY, []);
          writeJSON(USERS_KEY, users.map((u) => (u.id === next.id ? next : u)));
          showToast("Your partner application has been approved! Business pricing is now unlocked.", { type: "success", duration: 5000 });
          return next;
        });
      }, 4000);
    },
    [showToast]
  );

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      isPartner: user?.partnerStatus === "approved",
      loading,
      login,
      register,
      logout,
      requestPasswordReset,
      resetPassword,
      updateProfile,
      saveAddress,
      removeAddress,
      applyForPartner,
    }),
    [user, loading, login, register, logout, requestPasswordReset, resetPassword, updateProfile, saveAddress, removeAddress, applyForPartner]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
