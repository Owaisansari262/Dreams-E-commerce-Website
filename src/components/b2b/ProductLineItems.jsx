import { Plus, Trash2 } from "lucide-react";
import { Select, Input } from "../common/FormField";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";

export default function ProductLineItems({ lines, onChange }) {
  function updateLine(index, field, value) {
    const next = lines.map((line, i) => (i === index ? { ...line, [field]: value } : line));
    onChange(next);
  }
  function addLine() {
    onChange([...lines, { productId: "", quantity: 10 }]);
  }
  function removeLine(index) {
    onChange(lines.filter((_, i) => i !== index));
  }

  return (
    <div>
      <div className="space-y-3">
        {lines.map((line, i) => {
          const product = products.find((p) => p.id === line.productId);
          return (
            <div key={i} className="flex flex-col sm:flex-row gap-2.5 items-start sm:items-center">
              <Select value={line.productId} onChange={(e) => updateLine(i, "productId", e.target.value)} className="flex-1">
                <option value="">Select a product…</option>
                {products.map((p) => (
                  <option key={p.id} value={p.id}>{p.brand} — {p.name}</option>
                ))}
              </Select>
              <Input
                type="number"
                min={1}
                value={line.quantity}
                onChange={(e) => updateLine(i, "quantity", Math.max(1, Number(e.target.value) || 1))}
                className="w-full sm:w-28"
                placeholder="Qty"
              />
              {product && (
                <span className="font-mono text-xs text-text-faint whitespace-nowrap hidden sm:block">
                  ~{formatPrice(product.discountPrice * line.quantity)}
                </span>
              )}
              <button
                type="button"
                onClick={() => removeLine(i)}
                disabled={lines.length === 1}
                className="p-2 text-text-faint hover:text-error transition-colors disabled:opacity-30 disabled:pointer-events-none shrink-0"
                aria-label="Remove line"
              >
                <Trash2 size={15} />
              </button>
            </div>
          );
        })}
      </div>
      <button type="button" onClick={addLine} className="flex items-center gap-1.5 text-sm text-accent hover:underline mt-3">
        <Plus size={14} /> Add another product
      </button>
    </div>
  );
}
