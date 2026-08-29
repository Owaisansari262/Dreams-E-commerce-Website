import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { Loader2, Eye, EyeOff } from "lucide-react";
import AuthCard from "../../components/common/AuthCard";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isNotEmpty } from "../../utils/validators";

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/account";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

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
      navigate(from, { replace: true });
    } catch (err) {
      showToast(err.message, { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Sign In"
      subtitle="Access your orders, wishlist and business pricing."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="text-accent hover:underline font-medium">Create one</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Email Address" required error={errors.email}>
          <Input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} className="bg-white/80" />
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
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-faint hover:text-text">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </FormField>
        <div className="flex justify-end -mt-1">
          <Link to="/forgot-password" className="text-xs text-accent hover:underline">Forgot password?</Link>
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Signing In…</> : "Sign In"}
        </button>
        <p className="text-[11px] text-text-faint text-center pt-1">
          Demo account: demo@dreamsnetwork.pk / demo1234
        </p>
      </form>
    </AuthCard>
  );
}
