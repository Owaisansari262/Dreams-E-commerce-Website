import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Package, MapPin, FileText, ShieldCheck,
  LifeBuoy, Bell, User, Heart, Scale, LogOut, Building2,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/account", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/account/orders", label: "My Orders", icon: Package },
  { to: "/account/addresses", label: "Addresses", icon: MapPin },
  { to: "/account/invoices", label: "Invoices", icon: FileText },
  { to: "/account/warranty", label: "Warranty", icon: ShieldCheck },
  { to: "/account/support", label: "Support Tickets", icon: LifeBuoy },
  { to: "/account/notifications", label: "Notifications", icon: Bell },
  { to: "/account/profile", label: "Profile", icon: User },
  { to: "/wishlist", label: "Wishlist", icon: Heart },
  { to: "/compare", label: "Compare", icon: Scale },
];

export default function AccountSidebar() {
  const { user, logout } = useAuth();

  return (
    <div className="card p-4 lg:sticky lg:top-24">
      <div className="flex items-center gap-3 px-2 py-2 mb-2">
        <div className="w-10 h-10 rounded-full bg-accent-dim text-accent flex items-center justify-center font-semibold shrink-0">
          {user?.name?.[0]?.toUpperCase() || "U"}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-text truncate">{user?.name}</p>
          <p className="text-xs text-text-faint truncate">{user?.email}</p>
        </div>
      </div>
      <div className="h-px bg-border-subtle my-2" />
      <nav className="space-y-0.5">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive ? "bg-surface-3 text-accent" : "text-text-muted hover:text-text hover:bg-surface-2"
              }`
            }
          >
            <link.icon size={16} /> {link.label}
          </NavLink>
        ))}
        {user?.partnerStatus === "approved" && (
          <NavLink
            to="/business/partner-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
                isActive ? "bg-surface-3 text-accent" : "text-text-muted hover:text-text hover:bg-surface-2"
              }`
            }
          >
            <Building2 size={16} /> Partner Dashboard
          </NavLink>
        )}
      </nav>
      <div className="h-px bg-border-subtle my-2" />
      <button onClick={logout} className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-text-muted hover:text-error hover:bg-surface-2 transition-colors w-full">
        <LogOut size={16} /> Logout
      </button>
    </div>
  );
}
