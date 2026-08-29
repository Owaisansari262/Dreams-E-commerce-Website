import { MapPin, Plus } from "lucide-react";
import { FormField, Input, Select } from "../common/FormField";

export const provinces = ["Sindh", "Punjab", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad Capital Territory", "Gilgit-Baltistan"];

export default function ShippingAddress({
  savedAddresses,
  selectedAddressId,
  onSelectAddress,
  showNewForm,
  onToggleNewForm,
  form,
  onFormChange,
  errors,
}) {
  return (
    <div>
      {savedAddresses.length > 0 && !showNewForm && (
        <div className="space-y-2.5 mb-3">
          {savedAddresses.map((addr) => {
            const active = selectedAddressId === addr.id;
            return (
              <label
                key={addr.id}
                className={`flex items-start gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
                  active ? "border-accent bg-accent-dim/40" : "border-border hover:border-border"
                }`}
              >
                <input
                  type="radio"
                  name="shippingAddress"
                  className="accent-accent mt-1"
                  checked={active}
                  onChange={() => onSelectAddress(addr.id)}
                />
                <MapPin size={16} className={`mt-0.5 shrink-0 ${active ? "text-accent" : "text-text-faint"}`} />
                <div className="text-sm">
                  <p className="text-text font-medium">{addr.label}</p>
                  <p className="text-text-muted">
                    {addr.line1}, {addr.city}, {addr.province} {addr.postalCode}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      )}

      {savedAddresses.length > 0 && !showNewForm ? (
        <button onClick={onToggleNewForm} className="flex items-center gap-1.5 text-sm text-accent hover:underline">
          <Plus size={14} /> Add a new address
        </button>
      ) : (
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Address Label" required>
            <Input placeholder="e.g. Home, Office" value={form.label} onChange={(e) => onFormChange("label", e.target.value)} />
          </FormField>
          <FormField label="City" required error={errors?.city}>
            <Input placeholder="Karachi" value={form.city} onChange={(e) => onFormChange("city", e.target.value)} invalid={!!errors?.city} />
          </FormField>
          <FormField label="Street Address" required error={errors?.line1} hint="House/office number, street, area">
            <Input
              className="sm:col-span-2"
              placeholder="House 12, Street 4, DHA Phase 6"
              value={form.line1}
              onChange={(e) => onFormChange("line1", e.target.value)}
              invalid={!!errors?.line1}
            />
          </FormField>
          <FormField label="Province" required>
            <Select value={form.province} onChange={(e) => onFormChange("province", e.target.value)}>
              {provinces.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </Select>
          </FormField>
          <FormField label="Postal Code">
            <Input placeholder="75500" value={form.postalCode} onChange={(e) => onFormChange("postalCode", e.target.value)} />
          </FormField>
          {savedAddresses.length > 0 && (
            <button onClick={onToggleNewForm} className="text-sm text-text-muted hover:text-accent text-left sm:col-span-2">
              ← Use a saved address instead
            </button>
          )}
        </div>
      )}
    </div>
  );
}
