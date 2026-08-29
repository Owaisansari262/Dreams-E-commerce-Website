import { useState } from "react";
import { ChevronDown, BoxSelect, Package } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { orders as seedOrders } from "../../data/orders";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import { useToast } from "../../context/ToastContext";

const statuses = ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled", "Returned", "Refunded"];
const filters = ["All", ...statuses];

function statusCls(status) {
  if (status === "Delivered") return "badge-success";
  if (["Cancelled", "Returned"].includes(status)) return "badge-error";
  if (["Shipped", "Processing", "Confirmed"].includes(status)) return "badge-warning";
  return "badge-muted";
}

export default function SellerOrders() {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(seedOrders);
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  function updateStatus(id, status) {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    showToast(`Order ${id} marked as ${status}.`, { type: "success" });
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Orders</h1>
      <p className="text-sm text-text-muted mb-5">{orders.length} total orders</p>

      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              filter === f ? "bg-accent text-bg" : "bg-surface-2 text-text-muted hover:text-text border border-border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={Package} title="No orders here" message="Try a different filter." />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {filtered.map((order) => {
            const expanded = expandedId === order.id;
            const total = order.items.reduce((s, it) => s + it.price * it.quantity, 0) + order.shipping + order.tax;
            return (
              <div key={order.id}>
                <button onClick={() => setExpandedId(expanded ? null : order.id)} className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-surface-2 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text font-medium">{order.id}</p>
                    <p className="text-xs text-text-faint mt-0.5">{order.date} · {order.paymentMethod}</p>
                  </div>
                  <span className="font-mono text-sm text-text hidden sm:block">{formatPrice(total)}</span>
                  <span className={statusCls(order.status)}>{order.status}</span>
                  <ChevronDown size={16} className={`text-text-faint transition-transform shrink-0 ${expanded ? "rotate-180" : ""}`} />
                </button>
                {expanded && (
                  <div className="px-5 pb-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <p className="text-xs font-semibold text-text-faint uppercase tracking-wide mb-2">Items</p>
                        <div className="space-y-2">
                          {order.items.map((it) => {
                            const p = products.find((prod) => prod.id === it.productId);
                            return (
                              <div key={it.productId} className="flex items-center gap-2.5 text-sm">
                                <BoxSelect size={15} className="text-text-faint shrink-0" />
                                <span className="text-text-muted flex-1 truncate">{p?.name}</span>
                                <span className="font-mono text-text-faint">× {it.quantity}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-text-faint uppercase tracking-wide mb-2">Delivery Address</p>
                        <p className="text-sm text-text-muted leading-relaxed">
                          {order.address.line1}<br />{order.address.city}, {order.address.province}
                        </p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center gap-2">
                      <span className="text-xs text-text-faint">Update status:</span>
                      <select
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="h-8 px-2.5 rounded-md bg-surface-2 border border-border text-xs text-text outline-none"
                      >
                        {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
