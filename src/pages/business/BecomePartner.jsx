import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Loader2, CheckCircle2, Clock, Building2 } from "lucide-react";
import Container from "../../components/common/Container";
import { FormField, Input, Select, Textarea } from "../../components/common/FormField";
import { businessTypes, purchaseVolumes } from "../../data/business";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isValidPKPhone, isNotEmpty } from "../../utils/validators";

const emptyForm = {
  companyName: "",
  contactPerson: "",
  email: "",
  phone: "",
  businessType: businessTypes[0],
  city: "",
  businessDetails: "",
  website: "",
  expectedVolume: purchaseVolumes[0],
};

export default function BecomePartner() {
  const { user, isAuthenticated, applyForPartner } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    ...emptyForm,
    contactPerson: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function validate() {
    const next = {};
    if (!isNotEmpty(form.companyName)) next.companyName = "Company name is required.";
    if (!isNotEmpty(form.contactPerson)) next.contactPerson = "Contact person is required.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isValidPKPhone(form.phone)) next.phone = "Enter a valid phone number.";
    if (!isNotEmpty(form.city)) next.city = "City is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast("Please sign in first to submit a partner application.", { type: "info" });
      navigate("/login", { state: { from: "/business/become-partner" } });
      return;
    }
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      applyForPartner(form);
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  }

  if (user?.partnerStatus === "approved") {
    return (
      <Container className="py-16 max-w-lg text-center">
        <CheckCircle2 size={40} className="text-success mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-text mb-2">You're already an approved partner</h1>
        <p className="text-sm text-text-muted mb-6">Head to your partner dashboard to view business pricing, quotes and bulk orders.</p>
        <Link to="/business/partner-dashboard" className="btn-primary">Go to Partner Dashboard</Link>
      </Container>
    );
  }

  if (submitted || user?.partnerStatus === "pending") {
    return (
      <Container className="py-16 max-w-lg text-center">
        <Clock size={40} className="text-accent mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-text mb-2">Application Submitted</h1>
        <p className="text-sm text-text-muted mb-6">
          Thanks — our team is reviewing your application for <span className="text-text">{form.companyName || user?.businessName}</span>.
          You'll be notified once it's approved and business pricing is unlocked.
        </p>
        <Link to="/account" className="btn-secondary">Back to My Account</Link>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-10 max-w-2xl">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <Link to="/business/become-partner" className="hover:text-accent">Business</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Become a Partner</span>
      </nav>

      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-accent-dim flex items-center justify-center text-accent shrink-0">
          <Building2 size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Become a Partner</h1>
      </div>
      <p className="text-sm text-text-muted mb-7">
        Register your business to unlock partner pricing, bulk order tools and a dedicated account manager.
      </p>

      <form onSubmit={handleSubmit} className="card p-5 sm:p-6 space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Company Name" required error={errors.companyName}>
            <Input value={form.companyName} onChange={(e) => update("companyName", e.target.value)} invalid={!!errors.companyName} />
          </FormField>
          <FormField label="Contact Person" required error={errors.contactPerson}>
            <Input value={form.contactPerson} onChange={(e) => update("contactPerson", e.target.value)} invalid={!!errors.contactPerson} />
          </FormField>
          <FormField label="Email Address" required error={errors.email}>
            <Input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} />
          </FormField>
          <FormField label="Phone Number" required error={errors.phone}>
            <Input value={form.phone} onChange={(e) => update("phone", e.target.value)} invalid={!!errors.phone} />
          </FormField>
          <FormField label="Business Type" required>
            <Select value={form.businessType} onChange={(e) => update("businessType", e.target.value)}>
              {businessTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
          </FormField>
          <FormField label="City" required error={errors.city}>
            <Input value={form.city} onChange={(e) => update("city", e.target.value)} invalid={!!errors.city} />
          </FormField>
          <FormField label="Website" hint="Optional">
            <Input value={form.website} onChange={(e) => update("website", e.target.value)} placeholder="https://" />
          </FormField>
          <FormField label="Expected Purchase Volume" required>
            <Select value={form.expectedVolume} onChange={(e) => update("expectedVolume", e.target.value)}>
              {purchaseVolumes.map((v) => <option key={v} value={v}>{v}</option>)}
            </Select>
          </FormField>
        </div>
        <FormField label="Business Details" hint="Tell us about your business and what you're looking to purchase">
          <Textarea rows={4} value={form.businessDetails} onChange={(e) => update("businessDetails", e.target.value)} />
        </FormField>

        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : "Submit Application"}
        </button>
        {!isAuthenticated && (
          <p className="text-xs text-text-faint">You'll be asked to sign in before your application is submitted.</p>
        )}
      </form>
    </Container>
  );
}
