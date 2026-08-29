import { Banknote, Landmark, CreditCard } from "lucide-react";

export const paymentOptions = [
  { id: "cod", label: "Cash on Delivery", desc: "Pay in cash when your order arrives", icon: Banknote, disabled: false },
  { id: "bank", label: "Bank Transfer", desc: "Transfer to our business account, we confirm within 24h", icon: Landmark, disabled: false },
  { id: "card", label: "Credit / Debit Card", desc: "Coming soon — payment gateway integration in progress", icon: CreditCard, disabled: true },
];

export default function PaymentMethod({ value, onChange }) {
  return (
    <div className="space-y-2.5">
      {paymentOptions.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.id;
        return (
          <label
            key={opt.id}
            className={`flex items-center gap-3 p-3.5 rounded-md border transition-colors ${
              opt.disabled
                ? "border-border-subtle opacity-50 cursor-not-allowed"
                : active
                ? "border-accent bg-accent-dim/40 cursor-pointer"
                : "border-border hover:border-border cursor-pointer"
            }`}
          >
            <input
              type="radio"
              name="paymentMethod"
              className="accent-accent"
              checked={active}
              disabled={opt.disabled}
              onChange={() => onChange(opt.id)}
            />
            <Icon size={16} className={active ? "text-accent" : "text-text-faint"} />
            <div className="flex-1">
              <p className="text-sm text-text font-medium">{opt.label}</p>
              <p className="text-xs text-text-faint">{opt.desc}</p>
            </div>
          </label>
        );
      })}
    </div>
  );
}
