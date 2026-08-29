import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { X, Loader2, Eye, EyeOff } from "lucide-react";
import { FormField, Input } from "./FormField";
import Logo from "./Logo";
import { GoogleIcon, FacebookIcon } from "./SocialIcons";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isNotEmpty } from "../../utils/validators";

export default function LoginModal() {
  const { isOpen, redirectTo, closeLoginModal } = useAuthModal();
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleClose = useCallback(() => {
    if (submitting) return;
    closeLoginModal();
    setForm({ email: "", password: "" });
    setErrors({});
    setShowPassword(false);
  }, [closeLoginModal, submitting]);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") handleClose();
    }
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isNotEmpty(form.password)) next.password = "Password is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await login(form);
      showToast("Welcome back!", { type: "success" });
      handleClose();
      if (redirectTo) navigate(redirectTo);
    } catch (err) {
      showToast(err.message, { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  function handleSocialLogin(provider) {
    showToast(`${provider} login isn't connected yet.`, { type: "info" });
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="login-modal-title"
    >
      <div
        className="absolute inset-0 bg-text/45 backdrop-blur-sm"
        onClick={handleClose}
      />

      <div
        className="relative w-full max-w-md rounded-2xl border border-white/60 bg-white/70 backdrop-blur-2xl shadow-raised p-6 sm:p-8 animate-fade-up"
        style={{ boxShadow: "0 8px 32px -8px rgba(18,21,26,0.25), inset 0 1px 0 rgba(255,255,255,0.5)" }}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close login"
          className="absolute right-4 top-4 flex items-center justify-center h-8 w-8 rounded-full bg-white/60 border border-white/70 text-text-faint hover:text-text hover:bg-white/90 transition-colors"
        >
          <X size={16} />
        </button>

        <div className="flex justify-center mb-6">
          <Logo />
        </div>

        <h2 id="login-modal-title" className="text-xl font-semibold text-text tracking-tight text-center mb-1.5">
          Sign In
        </h2>
        <p className="text-sm text-text-muted text-center mb-6">
          Sign in to continue with your purchase.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormField label="Email Address" required error={errors.email}>
            <Input
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              invalid={!!errors.email}
              autoFocus
              className="bg-white/80"
            />
          </FormField>
          <FormField label="Password" required error={errors.password}>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => update("password", e.target.value)}
                invalid={!!errors.password}
                className="pr-10 bg-white/80"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-text-faint hover:text-text"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </FormField>

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Signing In…
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="text-[11px] text-text-faint text-center pt-1">
            Demo account: demo@dreamsnetwork.pk / demo1234
          </p>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-text-faint">or continue with</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            aria-label="Continue with Google"
            title="Continue with Google"
            className="flex items-center justify-center h-11 w-11 rounded-full bg-white/85 border border-white/70 shadow-sm hover:bg-white hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <GoogleIcon size={20} />
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            aria-label="Continue with Facebook"
            title="Continue with Facebook"
            className="flex items-center justify-center h-11 w-11 rounded-full bg-white/85 border border-white/70 shadow-sm hover:bg-white hover:shadow-md hover:scale-105 transition-all duration-200"
          >
            <FacebookIcon size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
