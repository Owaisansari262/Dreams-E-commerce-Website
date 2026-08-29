import { useState } from "react";
import { Loader2 } from "lucide-react";
import { FormField, Input, Textarea } from "../../components/common/FormField";
import { useSellerAuth } from "../../context/SellerAuthContext";
import { useToast } from "../../context/ToastContext";

export default function SellerSettings() {
  const { seller } = useSellerAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    storeName: seller?.storeName || "Dreams Network & Technology",
    supportEmail: "support@dreamsnetwork.pk",
    supportPhone: "021-111-000-000",
    address: "Shahrah-e-Faisal, Karachi, Sindh, Pakistan",
    lowStockThreshold: 5,
    returnWindow: 7,
  });
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      showToast("Settings saved.", { type: "success" });
    }, 500);
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Store Settings</h1>
      <p className="text-sm text-text-muted mb-5">General storefront and operations configuration.</p>

      <div className="card p-5 sm:p-6 max-w-2xl space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Store Name"><Input value={form.storeName} onChange={(e) => update("storeName", e.target.value)} /></FormField>
          <FormField label="Support Email"><Input type="email" value={form.supportEmail} onChange={(e) => update("supportEmail", e.target.value)} /></FormField>
          <FormField label="Support Phone"><Input value={form.supportPhone} onChange={(e) => update("supportPhone", e.target.value)} /></FormField>
          <FormField label="Low Stock Threshold"><Input type="number" value={form.lowStockThreshold} onChange={(e) => update("lowStockThreshold", e.target.value)} /></FormField>
          <FormField label="Return Window (days)"><Input type="number" value={form.returnWindow} onChange={(e) => update("returnWindow", e.target.value)} /></FormField>
        </div>
        <FormField label="Business Address">
          <Textarea rows={2} value={form.address} onChange={(e) => update("address", e.target.value)} />
        </FormField>
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? <><Loader2 size={16} className="animate-spin" /> Saving…</> : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
