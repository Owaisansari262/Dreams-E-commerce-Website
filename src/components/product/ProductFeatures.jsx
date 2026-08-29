import { Check } from "lucide-react";

export default function ProductFeatures({ features }) {
  if (!features?.length) return <p className="text-sm text-text-muted">No features listed.</p>;
  return (
    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
      {features.map((f) => (
        <li key={f} className="flex items-start gap-2.5 text-sm text-text-muted">
          <Check size={16} className="text-accent shrink-0 mt-0.5" />
          {f}
        </li>
      ))}
    </ul>
  );
}
