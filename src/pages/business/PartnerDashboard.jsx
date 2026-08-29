import { Link } from "react-router-dom";
import { ChevronRight, FileText, Package, TrendingUp, Clock, Building2, ShoppingCart } from "lucide-react";
import Container from "../../components/common/Container";
import { useAuth } from "../../context/AuthContext";
import { rfqs, bulkOrders } from "../../data/business";
import { products } from "../../data/products";

export default function PartnerDashboard() {
  const { user } = useAuth();

  if (user?.partnerStatus !== "approved") {
    return (
      <Container className="py-16 max-w-lg text-center">
        <Clock size={36} className="text-accent mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-text mb-2">
          {user?.partnerStatus === "pending" ? "Application Under Review" : "You're not a partner yet"}
        </h1>
        <p className="text-sm text-text-muted mb-6">
          {user?.partnerStatus === "pending"
            ? "We'll unlock your dashboard and business pricing as soon as your application is approved."
            : "Apply to become a partner to access business pricing, RFQs and bulk order tools."}
        </p>
        {user?.partnerStatus !== "pending" && (
          <Link to="/business/become-partner" className="btn-primary">Become a Partner</Link>
        )}
      </Container>
    );
  }

  const stats = [
    { label: "Open RFQs", value: rfqs.filter((r) => r.status !== "Accepted").length, icon: FileText },
    { label: "Bulk Orders", value: bulkOrders.length, icon: Package },
    { label: "Partner Discount", value: "8%", icon: TrendingUp },
  ];

  return (
    <Container className="py-8 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Partner Dashboard</span>
      </nav>

      <div className="flex items-center gap-3 mb-1">
        <div className="w-10 h-10 rounded-full bg-accent-dim flex items-center justify-center text-accent shrink-0">
          <Building2 size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-text tracking-tight">{user.businessName || "Partner Dashboard"}</h1>
          <p className="text-sm text-text-muted flex items-center gap-2">
            Welcome back, {user.name?.split(" ")[0]} <span className="badge-success">Approved Partner</span>
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mt-7 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="card p-4">
            <s.icon size={18} className="text-accent mb-2.5" />
            <p className="text-xl font-semibold font-mono text-text">{s.value}</p>
            <p className="text-xs text-text-faint mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Link to="/business/bulk-order" className="card p-5 hover:border-accent/40 transition-colors">
          <ShoppingCart size={20} className="text-accent mb-3" />
          <p className="text-sm font-semibold text-text mb-1">Place Bulk Order</p>
          <p className="text-xs text-text-faint">Order multiple products in large quantities.</p>
        </Link>
        <Link to="/business/request-quote" className="card p-5 hover:border-accent/40 transition-colors">
          <FileText size={20} className="text-accent mb-3" />
          <p className="text-sm font-semibold text-text mb-1">Request a Quote</p>
          <p className="text-xs text-text-faint">Get pricing for a complete project or setup.</p>
        </Link>
        <Link to="/business/quotes" className="card p-5 hover:border-accent/40 transition-colors">
          <Package size={20} className="text-accent mb-3" />
          <p className="text-sm font-semibold text-text mb-1">My Quotes & Orders</p>
          <p className="text-xs text-text-faint">Track your RFQs and bulk order status.</p>
        </Link>
      </div>

      <div className="card">
        <div className="p-5 pb-0">
          <h2 className="text-sm font-semibold text-text">Recent RFQs</h2>
        </div>
        <div className="divide-y divide-border-subtle mt-3">
          {rfqs.slice(0, 3).map((rfq) => {
            const firstProduct = products.find((p) => p.id === rfq.items[0]?.productId);
            return (
              <Link key={rfq.id} to="/business/quotes" className="flex items-center gap-4 px-5 py-4 hover:bg-surface-2 transition-colors">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">{rfq.id}</p>
                  <p className="text-xs text-text-faint truncate">
                    {firstProduct?.name}{rfq.items.length > 1 ? ` + ${rfq.items.length - 1} more` : ""}
                  </p>
                </div>
                <span className={rfq.status === "Quoted" ? "badge-warning" : "badge-muted"}>{rfq.status}</span>
                <ChevronRight size={16} className="text-text-faint shrink-0" />
              </Link>
            );
          })}
        </div>
      </div>
    </Container>
  );
}
