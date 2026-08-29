import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Star } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { FormField, Input, Select } from "../../components/common/FormField";
import { provinces } from "../../components/checkout/ShippingAddress";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isNotEmpty } from "../../utils/validators";

const emptyForm = { label: "", line1: "", city: "", province: "Sindh", postalCode: "", isDefault: false };

export default function Addresses() {
  const { user, saveAddress, removeAddress } = useAuth();
  const { showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const addresses = user?.addresses || [];

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openNew() {
    setForm(emptyForm);
    setShowForm(true);
  }
  function openEdit(addr) {
    setForm(addr);
    setShowForm(true);
  }

  function handleSave() {
    const next = {};
    if (!isNotEmpty(form.line1)) next.line1 = "Street address is required.";
    if (!isNotEmpty(form.city)) next.city = "City is required.";
    setErrors(next);
    if (Object.keys(next).length) return;
    saveAddress({ ...form, label: form.label || "Address" });
    showToast(form.id ? "Address updated." : "Address added.", { type: "success" });
    setShowForm(false);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-semibold text-text tracking-tight">Addresses</h1>
        {!showForm && (
          <button onClick={openNew} className="btn-primary text-sm py-2 px-3.5">
            <Plus size={15} /> Add Address
          </button>
        )}
      </div>

      {showForm ? (
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-text mb-4">{form.id ? "Edit Address" : "New Address"}</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField label="Label"><Input placeholder="Home, Office…" value={form.label} onChange={(e) => update("label", e.target.value)} /></FormField>
            <FormField label="City" required error={errors.city}><Input value={form.city} onChange={(e) => update("city", e.target.value)} invalid={!!errors.city} /></FormField>
            <FormField label="Street Address" required error={errors.line1}>
              <Input className="sm:col-span-2" value={form.line1} onChange={(e) => update("line1", e.target.value)} invalid={!!errors.line1} />
            </FormField>
            <FormField label="Province" required>
              <Select value={form.province} onChange={(e) => update("province", e.target.value)}>
                {provinces.map((p) => <option key={p} value={p}>{p}</option>)}
              </Select>
            </FormField>
            <FormField label="Postal Code"><Input value={form.postalCode} onChange={(e) => update("postalCode", e.target.value)} /></FormField>
          </div>
          <label className="flex items-center gap-2 mt-4 text-sm text-text-muted">
            <input type="checkbox" className="accent-accent" checked={!!form.isDefault} onChange={(e) => update("isDefault", e.target.checked)} />
            Set as default address
          </label>
          <div className="flex gap-3 mt-5">
            <button onClick={handleSave} className="btn-primary">Save Address</button>
            <button onClick={() => setShowForm(false)} className="btn-ghost border border-border">Cancel</button>
          </div>
        </div>
      ) : addresses.length === 0 ? (
        <EmptyState icon={MapPin} title="No saved addresses" message="Add an address to speed up checkout next time." actionLabel="Add Address" onAction={openNew} />
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div key={addr.id} className="card p-4">
              <div className="flex items-start justify-between mb-2">
                <span className="text-sm font-medium text-text flex items-center gap-1.5">
                  {addr.label}
                  {addr.isDefault && <span className="badge-success text-[10px] py-0.5 px-1.5"><Star size={9} fill="currentColor" /> Default</span>}
                </span>
                <div className="flex items-center gap-2">
                  <button onClick={() => openEdit(addr)} className="text-text-faint hover:text-accent" aria-label="Edit"><Pencil size={14} /></button>
                  <button onClick={() => removeAddress(addr.id)} className="text-text-faint hover:text-error" aria-label="Delete"><Trash2 size={14} /></button>
                </div>
              </div>
              <p className="text-sm text-text-muted leading-relaxed">
                {addr.line1}<br />
                {addr.city}, {addr.province} {addr.postalCode}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
