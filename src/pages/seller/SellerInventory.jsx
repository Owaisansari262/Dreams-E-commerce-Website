import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { products } from "../../data/products";

function inventoryStatus(stock) {
  if (stock === 0) return { label: "Out of Stock", cls: "badge-error" };
  if (stock <= 5) return { label: "Low Stock", cls: "badge-warning" };
  return { label: "In Stock", cls: "badge-success" };
}

export default function SellerInventory() {
  const [filter, setFilter] = useState("all");

  const rows = products.map((p) => ({
    ...p,
    reserved: Math.min(p.stock, Math.round(p.stock * 0.1)),
  }));

  const filtered = filter === "low" ? rows.filter((r) => r.stock > 0 && r.stock <= 5) : filter === "out" ? rows.filter((r) => r.stock === 0) : rows;
  const lowStockCount = rows.filter((r) => r.stock > 0 && r.stock <= 5).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-text tracking-tight">Inventory</h1>
          <p className="text-sm text-text-muted mt-0.5">{products.length} SKUs tracked</p>
        </div>
      </div>

      {lowStockCount > 0 && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-md bg-warning/10 border border-warning/25 mb-5">
          <AlertTriangle size={16} className="text-warning shrink-0" />
          <p className="text-sm text-text">{lowStockCount} product{lowStockCount > 1 ? "s are" : " is"} running low on stock.</p>
        </div>
      )}

      <div className="flex items-center gap-2 mb-4">
        {[["all", "All"], ["low", "Low Stock"], ["out", "Out of Stock"]].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              filter === key ? "bg-accent text-bg" : "bg-surface-2 text-text-muted hover:text-text border border-border"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm min-w-[680px]">
          <thead>
            <tr className="border-b border-border-subtle text-left text-xs text-text-faint uppercase tracking-wide">
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">SKU</th>
              <th className="px-4 py-3 font-medium">Current Stock</th>
              <th className="px-4 py-3 font-medium">Reserved</th>
              <th className="px-4 py-3 font-medium">Available</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((r) => {
              const status = inventoryStatus(r.stock);
              return (
                <tr key={r.id} className="hover:bg-surface-2 transition-colors">
                  <td className="px-4 py-3 text-text">{r.name}</td>
                  <td className="px-4 py-3 font-mono text-xs text-text-muted">{r.sku}</td>
                  <td className="px-4 py-3 font-mono text-text">{r.stock}</td>
                  <td className="px-4 py-3 font-mono text-text-muted">{r.reserved}</td>
                  <td className="px-4 py-3 font-mono text-text">{r.stock - r.reserved}</td>
                  <td className="px-4 py-3"><span className={status.cls}>{status.label}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
