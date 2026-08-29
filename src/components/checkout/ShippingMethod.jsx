import { Truck, Zap } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";

export const shippingOptions = [
  { id: "standard", label: "Standard Delivery", eta: "3–5 business days", cost: 0, icon: Truck },
  { id: "express", label: "Express Delivery", eta: "1–2 business days", cost: 800, icon: Zap },
];

export default function ShippingMethod({ value, onChange }) {
  return (
    <div className="space-y-2.5">
      {shippingOptions.map((opt) => {
        const Icon = opt.icon;
        const active = value === opt.id;
        return (
          <label
            key={opt.id}
            className={`flex items-center gap-3 p-3.5 rounded-md border cursor-pointer transition-colors ${
              active ? "border-accent bg-accent-dim/40" : "border-border hover:border-border"
            }`}
          >
            <input
              type="radio"
              name="shippingMethod"
              className="accent-accent"
              checked={active}
              onChange={() => onChange(opt.id)}
            />
            <Icon size={16} className={active ? "text-accent" : "text-text-faint"} />
            <div className="flex-1">
              <p className="text-sm text-text font-medium">{opt.label}</p>
              <p className="text-xs text-text-faint">{opt.eta}</p>
            </div>
            <span className="font-mono text-sm text-text">{opt.cost === 0 ? "Free" : formatPrice(opt.cost)}</span>
          </label>
        );
      })}
    </div>
  );
}
