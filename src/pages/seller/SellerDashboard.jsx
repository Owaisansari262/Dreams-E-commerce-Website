import { Link } from "react-router-dom";
import {
  DollarSign, ShoppingBag, Clock, CheckCircle2, Package, AlertTriangle,
  Users, FileText, RotateCcw, ChevronRight, BoxSelect,
} from "lucide-react";
import KpiCard from "../../components/seller/KpiCard";
import BarChart from "../../components/seller/BarChart";
import HorizontalBarList from "../../components/seller/HorizontalBarList";
import { orders } from "../../data/orders";
import { products } from "../../data/products";
import { customers } from "../../data/customers";
import { rfqs } from "../../data/business";
import { returnRequests } from "../../data/returns";
import { formatPrice } from "../../utils/formatPrice";

const salesByDay = [
  { label: "Mon", value: 184000 },
  { label: "Tue", value: 226000 },
  { label: "Wed", value: 198000 },
  { label: "Thu", value: 265000 },
  { label: "Fri", value: 312000 },
  { label: "Sat", value: 289000 },
  { label: "Sun", value: 241000 },
];

export default function SellerDashboard() {
  const totalSales = orders.reduce((sum, o) => sum + o.items.reduce((s, it) => s + it.price * it.quantity, 0), 0);
  const pendingOrders = orders.filter((o) => !["Delivered", "Cancelled"].includes(o.status)).length;
  const completedOrders = orders.filter((o) => o.status === "Delivered").length;
  const lowStockProducts = products.filter((p) => p.stock > 0 && p.stock <= 5).length;
  const pendingRfqs = rfqs.filter((r) => r.status !== "Accepted").length;
  const pendingReturns = returnRequests.filter((r) => r.status === "Pending Review").length;

  const topProducts = [...products]
    .sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount)
    .slice(0, 5)
    .map((p) => ({ label: p.name, value: p.discountPrice * (10 + Math.round(p.rating * 4)) }));

  const revenueByCategory = Object.values(
    products.reduce((acc, p) => {
      const key = p.category || "Other";
      acc[key] = acc[key] || { label: key, value: 0 };
      acc[key].value += p.discountPrice * 6;
      return acc;
    }, {})
  ).slice(0, 6);

  const kpis = [
    { label: "Total Sales", value: formatPrice(totalSales), icon: DollarSign },
    { label: "Today's Sales", value: formatPrice(salesByDay[salesByDay.length - 1].value), icon: DollarSign },
    { label: "Total Orders", value: orders.length, icon: ShoppingBag },
    { label: "Pending Orders", value: pendingOrders, icon: Clock },
    { label: "Completed Orders", value: completedOrders, icon: CheckCircle2 },
    { label: "Total Products", value: products.length, icon: Package },
    { label: "Low Stock Products", value: lowStockProducts, icon: AlertTriangle },
    { label: "Total Customers", value: customers.length, icon: Users },
    { label: "Pending RFQs", value: pendingRfqs, icon: FileText },
    { label: "Pending Returns", value: pendingReturns, icon: RotateCcw },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-text tracking-tight">Overview</h1>
        <p className="text-sm text-text-muted mt-0.5">Sales performance and store health at a glance.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
        {kpis.map((k) => <KpiCard key={k.label} {...k} />)}
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 card p-5">
          <h2 className="text-sm font-semibold text-text mb-5">Sales Over Time (This Week)</h2>
          <BarChart data={salesByDay} formatValue={formatPrice} />
        </div>
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-text mb-5">Top-Selling Products</h2>
          <HorizontalBarList data={topProducts} formatValue={formatPrice} />
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-text mb-5">Revenue by Category</h2>
          <HorizontalBarList data={revenueByCategory} formatValue={formatPrice} />
        </div>

        <div className="card">
          <div className="flex items-center justify-between p-5 pb-0">
            <h2 className="text-sm font-semibold text-text">Recent Orders</h2>
            <Link to="/seller/orders" className="text-xs text-accent hover:underline flex items-center gap-1">
              View all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="divide-y divide-border-subtle mt-3">
            {orders.slice(0, 4).map((o) => {
              const total = o.items.reduce((s, it) => s + it.price * it.quantity, 0);
              return (
                <div key={o.id} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-9 h-9 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                    <BoxSelect size={15} className="text-text-faint" strokeWidth={1.2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text font-medium">{o.id}</p>
                    <p className="text-[11px] text-text-faint">{o.date}</p>
                  </div>
                  <span className="font-mono text-xs text-text">{formatPrice(total)}</span>
                  <span className={o.status === "Delivered" ? "badge-success" : "badge-warning"}>{o.status}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
