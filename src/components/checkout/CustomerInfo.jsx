import { FormField, Input } from "../common/FormField";

export default function CustomerInfo({ form, onChange, errors }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <FormField label="Full Name" required error={errors?.name}>
        <Input placeholder="Ahmed Raza" value={form.name} onChange={(e) => onChange("name", e.target.value)} invalid={!!errors?.name} />
      </FormField>
      <FormField label="Phone Number" required error={errors?.phone} hint="For delivery & WhatsApp order updates">
        <Input placeholder="0300-1234567" value={form.phone} onChange={(e) => onChange("phone", e.target.value)} invalid={!!errors?.phone} />
      </FormField>
      <FormField label="Email Address" required error={errors?.email} hint="For order confirmation email">
        <Input
          className="sm:col-span-2"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={(e) => onChange("email", e.target.value)}
          invalid={!!errors?.email}
        />
      </FormField>
    </div>
  );
}
