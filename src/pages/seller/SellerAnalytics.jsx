import KpiCard from "../../components/seller/KpiCard";
import BarChart from "../../components/seller/BarChart";
import HorizontalBarList from "../../components/seller/HorizontalBarList";
import { orders } from "../../data/orders";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import { TrendingUp, ShoppingBag, Users, Percent } from "lucide-react";

const monthlySales = [
  { label: "Mar", value: 3120000 },
  { label: "Apr", value: 3480000 },
  { label: "May", value: 3050000 },
  { label: "Jun", value: 3860000 },
  { label: "Jul", value: 4210000 },
  { label: "Aug", value: 2680000 },
];

const ordersByStatus = [
  { label: "Delivered", value: orders.filter((o) => o.status === "Delivered").length || 1 },
  { label: "Shipped", value: orders.filter((o) => o.status === "Shipped").length || 1 },
  { label: "Processing", value: orders.filter((o) => o.status === "Processing").length || 1 },
];

const revenueByBrand = Object.values(
  products.reduce((acc, p) => {
    acc[p.brand] = acc[p.brand] || { label: p.brand, value: 0 };
    acc[p.brand].value += p.discountPrice * 8;
    return acc;
  }, {})
).slice(0, 6);

export default function SellerAnalytics() {
  const totalRevenue = monthlySales.reduce((s, m) => s + m.value, 0);
  const avgOrderValue = orders.length
    ? Math.round(orders.reduce((s, o) => s + o.items.reduce((a, it) => a + it.price * it.quantity, 0), 0) / orders.length)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-text tracking-tight">Analytics</h1>
        <p className="text-sm text-text-muted mt-0.5">6-month performance summary.</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <KpiCard label="6-Month Revenue" value={formatPrice(totalRevenue)} icon={TrendingUp} trend="+12.4%" />
        <KpiCard label="Avg. Order Value" value={formatPrice(avgOrderValue)} icon={ShoppingBag} trend="+4.1%" />
        <KpiCard label="Repeat Customers" value="38%" icon={Users} trend="+2.0%" />
        <KpiCard label="Conversion Rate" value="3.2%" icon={Percent} trend="-0.3%" trendPositive={false} />
      </div>

      <div className="card p-5">
        <h2 className="text-sm font-semibold text-text mb-5">Revenue — Last 6 Months</h2>
        <BarChart data={monthlySales} formatValue={formatPrice} height={200} />
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-text mb-5">Revenue by Brand</h2>
          <HorizontalBarList data={revenueByBrand} formatValue={formatPrice} />
        </div>
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-text mb-5">Orders by Status</h2>
          <HorizontalBarList data={ordersByStatus} />
        </div>
      </div>
    </div>
  );
}
