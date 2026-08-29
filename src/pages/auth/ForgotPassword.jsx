import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, MailCheck } from "lucide-react";
import AuthCard from "../../components/common/AuthCard";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail } from "../../utils/validators";

export default function ForgotPassword() {
  const { requestPasswordReset } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await requestPasswordReset(email);
      setSent(true);
    } catch {
      showToast("Something went wrong. Please try again.", { type: "error" });
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <AuthCard title="Check Your Email">
        <div className="text-center">
          <div className="w-14 h-14 rounded-full bg-success/10 border border-success/30 flex items-center justify-center mx-auto mb-4">
            <MailCheck size={24} className="text-success" />
          </div>
          <p className="text-sm text-text-muted mb-6">
            If an account exists for <span className="text-text">{email}</span>, a password reset link has been sent.
          </p>
          <Link to="/login" className="btn-secondary w-full">Back to Sign In</Link>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot Password"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="text-accent hover:underline font-medium">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <FormField label="Email Address" required error={error}>
          <Input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} invalid={!!error} />
        </FormField>
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : "Send Reset Link"}
        </button>
      </form>
    </AuthCard>
  );
}
