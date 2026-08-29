import { useState } from "react";
import { Loader2 } from "lucide-react";
import { FormField, Input } from "../../components/common/FormField";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isValidEmail, isValidPKPhone, isNotEmpty } from "../../utils/validators";

export default function Profile() {
  const { user, updateProfile } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", phone: user?.phone || "" });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    const next = {};
    if (!isNotEmpty(form.name)) next.name = "Name is required.";
    if (!isValidEmail(form.email)) next.email = "Enter a valid email address.";
    if (!isValidPKPhone(form.phone)) next.phone = "Enter a valid phone number.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    window.setTimeout(() => {
      updateProfile(form);
      setSaving(false);
      showToast("Profile updated.", { type: "success" });
    }, 500);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text tracking-tight mb-5">Profile</h1>

      <div className="card p-5 sm:p-6 max-w-xl">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Full Name" required error={errors.name}>
            <Input value={form.name} onChange={(e) => update("name", e.target.value)} invalid={!!errors.name} />
          </FormField>
          <FormField label="Phone Number" required error={errors.phone}>
            <Input value={form.phone} onChange={(e) => update("phone", e.target.value)} invalid={!!errors.phone} />
          </FormField>
          <FormField label="Email Address" required error={errors.email}>
            <Input className="sm:col-span-2" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} invalid={!!errors.email} />
          </FormField>
          <FormField label="Account Type">
            <Input className="sm:col-span-2" value={user?.type === "partner" ? "Business Partner" : "Retail Customer"} disabled />
          </FormField>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-primary mt-5">
          {saving ? <><Loader2 size={16} className="animate-spin" /> Saving…</> : "Save Changes"}
        </button>
      </div>
    </div>
  );
}
