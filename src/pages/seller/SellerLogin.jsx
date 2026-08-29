import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Loader2, Radio } from "lucide-react";
import { FormField, Input } from "../../components/common/FormField";
import { useSellerAuth } from "../../context/SellerAuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isNotEmpty } from "../../utils/validators";

export default function SellerLogin() {
  const { login } = useSellerAuth();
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
      await login(form);
      navigate("/seller", { replace: true });
    } catch (err) {
      showToast(err.message, { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-6">
          <div className="w-11 h-11 rounded-md bg-accent flex items-center justify-center mb-3">
            <Radio size={20} className="text-bg" />
          </div>
          <h1 className="text-lg font-semibold text-text">Seller Console</h1>
          <p className="text-sm text-text-muted mt-0.5">Dreams Network & Technology</p>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4">
          <FormField label="Email Address" required error={errors.email}>
            <Input type="email" placeholder="seller@dreamsnetwork.pk" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} />
          </FormField>
          <FormField label="Password" required error={errors.password}>
            <Input type="password" placeholder="••••••••" value={form.password} onChange={(e) => update("password", e.target.value)} invalid={!!errors.password} />
          </FormField>
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? <><Loader2 size={16} className="animate-spin" /> Signing In…</> : "Sign In"}
          </button>
          <p className="text-[11px] text-text-faint text-center pt-1">
            Demo: seller@dreamsnetwork.pk / seller1234
          </p>
        </form>
        <Link to="/" className="block text-center text-xs text-text-faint hover:text-accent mt-5">← Back to storefront</Link>
      </div>
    </div>
  );
}
