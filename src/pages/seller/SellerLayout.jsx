import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import SellerSidebar from "../../components/seller/SellerSidebar";
import SellerHeader from "../../components/seller/SellerHeader";

const titles = {
  "/seller": "Dashboard",
  "/seller/products": "Products",
  "/seller/inventory": "Inventory",
  "/seller/orders": "Orders",
  "/seller/customers": "Customers",
  "/seller/rfqs": "RFQs & Bulk Orders",
  "/seller/returns": "Return Requests",
  "/seller/refunds": "Refunds",
  "/seller/reviews": "Reviews",
  "/seller/notifications": "Notifications",
  "/seller/analytics": "Analytics",
  "/seller/settings": "Settings",
};

export default function SellerLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const title = titles[location.pathname] || "Seller Console";

  return (
    <div className="min-h-screen bg-bg flex">
      <SellerSidebar className="hidden lg:flex w-64 shrink-0" />

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85%]">
            <SellerSidebar className="flex w-full h-full" />
            <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-3 p-2 text-text-muted" aria-label="Close menu">
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <SellerHeader onMenuClick={() => setMobileOpen(true)} title={title} />
        <main className="flex-1 p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
