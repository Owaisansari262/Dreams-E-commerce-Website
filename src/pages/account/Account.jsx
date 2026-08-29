import { Link } from "react-router-dom";
import { Package, Heart, Scale, ShieldCheck, ChevronRight, BoxSelect } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useWishlist } from "../../context/WishlistContext";
import { useCompare } from "../../context/CompareContext";
import { orders } from "../../data/orders";
import { warrantyRecords } from "../../data/support";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";

export default function Account() {
  const { user } = useAuth();
  const { count: wishlistCount } = useWishlist();
  const { count: compareCount } = useCompare();

  const stats = [
    { label: "Total Orders", value: orders.length, icon: Package, to: "/account/orders" },
    { label: "Wishlist Items", value: wishlistCount, icon: Heart, to: "/wishlist" },
    { label: "Comparing", value: compareCount, icon: Scale, to: "/compare" },
    { label: "Active Warranties", value: warrantyRecords.filter((w) => w.status === "Active").length, icon: ShieldCheck, to: "/account/warranty" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-text tracking-tight mb-1">Welcome back, {user?.name?.split(" ")[0]}</h1>
        <p className="text-sm text-text-muted">Here's what's happening with your account.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="card p-4 hover:border-accent/40 transition-colors">
            <s.icon size={18} className="text-accent mb-2.5" />
            <p className="text-xl font-semibold font-mono text-text">{s.value}</p>
            <p className="text-xs text-text-faint mt-0.5">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between p-5 pb-0">
          <h2 className="text-sm font-semibold text-text">Recent Orders</h2>
          <Link to="/account/orders" className="text-xs text-accent hover:underline flex items-center gap-1">
            View all <ChevronRight size={12} />
          </Link>
        </div>
        <div className="divide-y divide-border-subtle mt-3">
          {orders.slice(0, 3).map((order) => {
            const firstProduct = products.find((p) => p.id === order.items[0]?.productId);
            return (
              <Link key={order.id} to={`/account/orders/${order.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2 transition-colors">
                <div className="w-11 h-11 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                  <BoxSelect size={18} className="text-text-faint" strokeWidth={1.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">{order.id}</p>
                  <p className="text-xs text-text-faint truncate">
                    {firstProduct?.name}{order.items.length > 1 ? ` + ${order.items.length - 1} more` : ""}
                  </p>
                </div>
                <span className="badge-muted shrink-0">{order.status}</span>
                <ChevronRight size={16} className="text-text-faint shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
