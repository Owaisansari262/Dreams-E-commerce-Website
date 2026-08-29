import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import AuthCard from "../../components/common/AuthCard";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { minLength } from "../../utils/validators";

export default function ResetPassword() {
  const { resetPassword } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const next = {};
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
      await resetPassword("mock-token", form.password);
      showToast("Password updated — please sign in.", { type: "success" });
      navigate("/login", { replace: true });
    } catch {
      showToast("Something went wrong. Please try again.", { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Reset Password"
      subtitle="Choose a new password for your account."
      footer={
        <>
          <Link to="/login" className="text-accent hover:underline font-medium">Back to Sign In</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="New Password" required error={errors.password}>
          <Input type="password" placeholder="At least 8 characters" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} invalid={!!errors.password} />
        </FormField>
        <FormField label="Confirm New Password" required error={errors.confirmPassword}>
          <Input type="password" placeholder="Re-enter password" value={form.confirmPassword} onChange={(e) => setForm((p) => ({ ...p, confirmPassword: e.target.value }))} invalid={!!errors.confirmPassword} />
        </FormField>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Updating…</> : "Update Password"}
        </button>
      </form>
    </AuthCard>
  );
}
