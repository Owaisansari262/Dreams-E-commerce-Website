import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Loader2, Eye, EyeOff } from "lucide-react";
import AuthCard from "../../components/common/AuthCard";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isValidPKPhone, isNotEmpty, minLength } from "../../utils/validators";

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!isNotEmpty(form.name)) next.name = "Full name is required.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isValidPKPhone(form.phone)) next.phone = "Enter a valid phone number, e.g. 0300-1234567.";
    if (!minLength(form.password, 8)) next.password = "Password must be at least 8 characters.";
    if (form.confirmPassword !== form.password) next.confirmPassword = "Passwords do not match.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register(form);
      showToast("Account created — welcome to Dreams Network & Technology!", { type: "success" });
      navigate("/account", { replace: true });
    } catch (err) {
      showToast(err.message, { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create Account"
      subtitle="Join to track orders, save addresses and unlock partner pricing."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-accent hover:underline font-medium">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Full Name" required error={errors.name}>
          <Input placeholder="Ahmed Raza" value={form.name} onChange={(e) => update("name", e.target.value)} invalid={!!errors.name} />
        </FormField>
        <FormField label="Email Address" required error={errors.email}>
          <Input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} />
        </FormField>
        <FormField label="Phone Number" required error={errors.phone}>
          <Input placeholder="0300-1234567" value={form.phone} onChange={(e) => update("phone", e.target.value)} invalid={!!errors.phone} />
        </FormField>
        <FormField label="Password" required error={errors.password}>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="At least 8 characters"
              value={form.password}
              onChange={(e) => update("password", e.target.value)}
              invalid={!!errors.password}
              className="pr-10"
            />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-text-faint hover:text-text">
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </FormField>
        <FormField label="Confirm Password" required error={errors.confirmPassword}>
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Re-enter password"
            value={form.confirmPassword}
            onChange={(e) => update("confirmPassword", e.target.value)}
            invalid={!!errors.confirmPassword}
          />
        </FormField>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Creating Account…</> : "Create Account"}
        </button>
        <p className="text-[11px] text-text-faint text-center pt-1">
          Need bulk/business pricing?{" "}
          <Link to="/business/become-partner" className="text-accent hover:underline">Become a Partner</Link> instead.
        </p>
      </form>
    </AuthCard>
  );
}
