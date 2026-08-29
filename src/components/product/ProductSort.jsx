import { ArrowDownUp } from "lucide-react";

export const SORT_OPTIONS = [
  { value: "relevance", label: "Relevance" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Popular" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Rating" },
  { value: "discount", label: "Discount" },
];

export default function ProductSort({ value, onChange }) {
  return (
    <div className="relative flex items-center gap-2">
      <ArrowDownUp size={14} className="text-text-faint hidden sm:block" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 rounded-md bg-surface-2 border border-border pl-3 pr-8 text-sm text-text focus:border-accent/60 appearance-none cursor-pointer"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
