import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, BoxSelect, Package } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { orders } from "../../data/orders";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";

const filters = ["All", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function Orders() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div>
      <h1 className="text-2xl font-semibold text-text tracking-tight mb-5">My Orders</h1>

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
        <EmptyState icon={Package} title="No orders here" message="Try a different filter, or start shopping." actionLabel="Explore Products" actionTo="/products" />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {filtered.map((order) => {
            const total = order.items.reduce((sum, it) => sum + it.price * it.quantity, 0) + order.shipping + order.tax;
            const firstProduct = products.find((p) => p.id === order.items[0]?.productId);
            return (
              <Link key={order.id} to={`/account/orders/${order.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2 transition-colors">
                <div className="w-12 h-12 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                  <BoxSelect size={20} className="text-text-faint" strokeWidth={1.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">{order.id}</p>
                  <p className="text-xs text-text-faint truncate">
                    {firstProduct?.name}{order.items.length > 1 ? ` + ${order.items.length - 1} more` : ""} · {order.date}
                  </p>
                </div>
                <span className="font-mono text-sm text-text hidden sm:block shrink-0">{formatPrice(total)}</span>
                <span
                  className={`shrink-0 ${
                    order.status === "Delivered" ? "badge-success" : order.status === "Shipped" ? "badge-warning" : "badge-muted"
                  }`}
                >
                  {order.status}
                </span>
                <ChevronRight size={16} className="text-text-faint shrink-0" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
