import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2, BoxSelect, X } from "lucide-react";
import { FormField, Input, Select, Textarea } from "../../components/common/FormField";
import EmptyState from "../../components/common/EmptyState";
import { products as seedProducts } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import { useToast } from "../../context/ToastContext";

const statuses = ["Published", "Draft", "Unpublished", "Out of Stock", "Coming Soon"];

function statusBadge(status) {
  if (status === "Published") return "badge-success";
  if (status === "Out of Stock") return "badge-error";
  if (status === "Draft" || status === "Coming Soon") return "badge-muted";
  return "badge-warning";
}

const emptyForm = { name: "", brand: "", category: "", model: "", sku: "", originalPrice: "", discountPrice: "", stock: "", description: "" };

export default function SellerProducts() {
  const { showToast } = useToast();
  const [list, setList] = useState(() => seedProducts.map((p) => ({ ...p, status: p.stock === 0 ? "Out of Stock" : "Published" })));
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filtered = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function openAdd() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  }
  function openEdit(p) {
    setForm({ ...p });
    setEditingId(p.id);
    setShowForm(true);
  }

  function handleSave() {
    if (!form.name || !form.sku) {
      showToast("Product name and SKU are required.", { type: "error" });
      return;
    }
    if (editingId) {
      setList((prev) => prev.map((p) => (p.id === editingId ? { ...p, ...form } : p)));
      showToast("Product updated.", { type: "success" });
    } else {
      const newProduct = { ...form, id: `p-custom-${Date.now()}`, status: "Draft", stock: Number(form.stock) || 0, discountPrice: Number(form.discountPrice) || 0, originalPrice: Number(form.originalPrice) || 0 };
      setList((prev) => [newProduct, ...prev]);
      showToast("Product added as Draft.", { type: "success" });
    }
    setShowForm(false);
  }

  function handleDelete(id) {
    setList((prev) => prev.filter((p) => p.id !== id));
    showToast("Product deleted.", { type: "success" });
  }

  function toggleStatus(id, status) {
    setList((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl font-semibold text-text tracking-tight">Products</h1>
          <p className="text-sm text-text-muted mt-0.5">{list.length} products in your catalog</p>
        </div>
        {!showForm && (
          <button onClick={openAdd} className="btn-primary text-sm py-2 px-3.5">
            <Plus size={15} /> Add Product
          </button>
        )}
      </div>

      {showForm && (
        <div className="card p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-text">{editingId ? "Edit Product" : "Add Product"}</h2>
            <button onClick={() => setShowForm(false)} className="text-text-faint hover:text-text"><X size={16} /></button>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField label="Product Name" required><Input value={form.name} onChange={(e) => update("name", e.target.value)} /></FormField>
            <FormField label="Brand"><Input value={form.brand} onChange={(e) => update("brand", e.target.value)} /></FormField>
            <FormField label="Category"><Input value={form.category} onChange={(e) => update("category", e.target.value)} /></FormField>
            <FormField label="Model"><Input value={form.model} onChange={(e) => update("model", e.target.value)} /></FormField>
            <FormField label="SKU" required><Input value={form.sku} onChange={(e) => update("sku", e.target.value)} /></FormField>
            <FormField label="Stock"><Input type="number" value={form.stock} onChange={(e) => update("stock", e.target.value)} /></FormField>
            <FormField label="Original Price"><Input type="number" value={form.originalPrice} onChange={(e) => update("originalPrice", e.target.value)} /></FormField>
            <FormField label="Discount Price"><Input type="number" value={form.discountPrice} onChange={(e) => update("discountPrice", e.target.value)} /></FormField>
          </div>
          <div className="mt-4">
            <FormField label="Description">
              <Textarea rows={3} value={form.description} onChange={(e) => update("description", e.target.value)} />
            </FormField>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSave} className="btn-primary">Save Product</button>
            <button onClick={() => setShowForm(false)} className="btn-ghost border border-border">Cancel</button>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2 bg-surface-2 border border-border rounded-md px-3 h-10 mb-4 max-w-sm">
        <Search size={15} className="text-text-faint shrink-0" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or SKU…" className="bg-transparent text-sm text-text placeholder:text-text-faint outline-none w-full" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={BoxSelect} title="No products found" message="Try a different search term." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead>
              <tr className="border-b border-border-subtle text-left text-xs text-text-faint uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-surface-2 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                        <BoxSelect size={15} className="text-text-faint" strokeWidth={1.2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-text truncate max-w-[220px]">{p.name}</p>
                        <p className="text-xs text-text-faint">{p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-text-muted">{p.sku}</td>
                  <td className="px-4 py-3 font-mono text-text">{formatPrice(p.discountPrice)}</td>
                  <td className="px-4 py-3 text-text-muted">{p.stock}</td>
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) => toggleStatus(p.id, e.target.value)}
                      className={`${statusBadge(p.status)} bg-transparent border-0 outline-none cursor-pointer`}
                    >
                      {statuses.map((s) => <option key={s} value={s} className="bg-surface-2 text-text">{s}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => openEdit(p)} className="text-text-faint hover:text-accent" aria-label="Edit"><Pencil size={14} /></button>
                      <button onClick={() => handleDelete(p.id)} className="text-text-faint hover:text-error" aria-label="Delete"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
