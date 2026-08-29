import { useState } from "react";
import { Search, Users } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { customers } from "../../data/customers";
import { formatPrice } from "../../utils/formatPrice";

export default function SellerCustomers() {
  const [query, setQuery] = useState("");
  const filtered = customers.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.email.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Customers</h1>
      <p className="text-sm text-text-muted mb-5">{customers.length} customers</p>

      <div className="flex items-center gap-2 bg-surface-2 border border-border rounded-md px-3 h-10 mb-4 max-w-sm">
        <Search size={15} className="text-text-faint shrink-0" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or email…" className="bg-transparent text-sm text-text placeholder:text-text-faint outline-none w-full" />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Users} title="No customers found" message="Try a different search term." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm min-w-[760px]">
            <thead>
              <tr className="border-b border-border-subtle text-left text-xs text-text-faint uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Contact</th>
                <th className="px-4 py-3 font-medium">Type</th>
                <th className="px-4 py-3 font-medium">Orders</th>
                <th className="px-4 py-3 font-medium">Total Spent</th>
                <th className="px-4 py-3 font-medium">Last Order</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {filtered.map((c) => (
                <tr key={c.id} className="hover:bg-surface-2 transition-colors">
                  <td className="px-4 py-3 text-text">{c.name}</td>
                  <td className="px-4 py-3 text-text-muted text-xs">{c.email}<br />{c.phone}</td>
                  <td className="px-4 py-3">
                    <span className={c.type === "Partner" ? "badge-warning" : c.type === "Business Customer" ? "badge-muted" : "badge-success"}>{c.type}</span>
                  </td>
                  <td className="px-4 py-3 font-mono text-text-muted">{c.totalOrders}</td>
                  <td className="px-4 py-3 font-mono text-text">{formatPrice(c.totalSpent)}</td>
                  <td className="px-4 py-3 text-text-muted text-xs">{c.lastOrder}</td>
                  <td className="px-4 py-3"><span className={c.status === "Active" ? "badge-success" : "badge-muted"}>{c.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
