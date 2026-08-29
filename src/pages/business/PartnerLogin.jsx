import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Loader2, Building2 } from "lucide-react";
import AuthCard from "../../components/common/AuthCard";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isNotEmpty } from "../../utils/validators";

export default function PartnerLogin() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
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
      const loggedIn = await login(form);
      showToast("Welcome back!", { type: "success" });
      navigate(loggedIn.partnerStatus === "approved" ? "/business/partner-dashboard" : "/business/become-partner", { replace: true });
    } catch (err) {
      showToast(err.message, { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Partner Login"
      subtitle="Sign in to access business pricing, quotes and bulk orders."
      footer={
        <>
          Not a partner yet?{" "}
          <Link to="/business/become-partner" className="text-accent hover:underline font-medium">Become a Partner</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-2 text-xs text-text-faint bg-surface-2 border border-border rounded-md px-3 py-2 mb-1">
          <Building2 size={14} className="text-accent shrink-0" />
          Uses the same account as your regular sign in.
        </div>
        <FormField label="Email Address" required error={errors.email}>
          <Input type="email" placeholder="you@company.com" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} />
        </FormField>
        <FormField label="Password" required error={errors.password}>
          <Input type="password" placeholder="••••••••" value={form.password} onChange={(e) => update("password", e.target.value)} invalid={!!errors.password} />
        </FormField>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Signing In…</> : "Sign In"}
        </button>
      </form>
    </AuthCard>
  );
}
