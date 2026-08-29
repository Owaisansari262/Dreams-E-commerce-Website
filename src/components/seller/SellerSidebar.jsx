import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Package, FolderTree, Tag, ShoppingBag, Boxes,
  Users, Building2, RotateCcw, MessageSquare, Bell, BarChart3,
  Settings, ChevronDown, LogOut, Radio,
} from "lucide-react";
import { useSellerAuth } from "../../context/SellerAuthContext";

const nav = [
  { to: "/seller", label: "Dashboard", icon: LayoutDashboard, end: true },
  {
    label: "Catalog",
    icon: Package,
    children: [
      { to: "/seller/products", label: "Products", icon: Tag },
      { to: "/seller/inventory", label: "Inventory", icon: Boxes },
    ],
  },
  { to: "/seller/orders", label: "Orders", icon: ShoppingBag },
  { to: "/seller/customers", label: "Customers", icon: Users },
  {
    label: "B2B",
    icon: Building2,
    children: [{ to: "/seller/rfqs", label: "RFQs & Bulk Orders", icon: Building2 }],
  },
  {
    label: "Returns",
    icon: RotateCcw,
    children: [
      { to: "/seller/returns", label: "Return Requests", icon: RotateCcw },
      { to: "/seller/refunds", label: "Refunds", icon: RotateCcw },
    ],
  },
  { to: "/seller/reviews", label: "Reviews", icon: MessageSquare },
  { to: "/seller/notifications", label: "Notifications", icon: Bell },
  { to: "/seller/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/seller/settings", label: "Settings", icon: Settings },
];

function linkClasses(isActive) {
  return `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
    isActive ? "bg-accent-dim text-accent" : "text-text-muted hover:text-text hover:bg-surface-3"
  }`;
}

function NavGroup({ group }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button onClick={() => setOpen((v) => !v)} className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-text-faint hover:text-text transition-colors">
        <group.icon size={16} />
        <span className="flex-1 text-left uppercase text-[11px] tracking-wide font-semibold">{group.label}</span>
        <ChevronDown size={13} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="ml-3 pl-3 border-l border-border-subtle space-y-0.5 mt-0.5">
          {group.children.map((c) => (
            <NavLink key={c.to} to={c.to} className={({ isActive }) => linkClasses(isActive)}>
              <c.icon size={15} /> {c.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SellerSidebar({ className = "" }) {
  const { seller, logout } = useSellerAuth();

  return (
    <div className={`flex flex-col h-full bg-surface border-r border-border ${className}`}>
      <div className="flex items-center gap-2.5 px-4 h-16 border-b border-border shrink-0">
        <div className="w-8 h-8 rounded-md bg-accent flex items-center justify-center shrink-0">
          <Radio size={16} className="text-bg" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-text truncate">Dreams Network</p>
          <p className="text-[10px] text-text-faint uppercase tracking-wide">Seller Console</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {nav.map((item) =>
          item.children ? (
            <NavGroup key={item.label} group={item} />
          ) : (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => linkClasses(isActive)}>
              <item.icon size={16} /> {item.label}
            </NavLink>
          )
        )}
      </nav>

      <div className="p-3 border-t border-border shrink-0">
        <div className="flex items-center gap-2.5 px-2 py-2 mb-1">
          <div className="w-8 h-8 rounded-full bg-accent-dim text-accent flex items-center justify-center font-semibold text-xs shrink-0">
            {seller?.name?.[0] || "S"}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-text truncate">{seller?.name}</p>
            <p className="text-[10px] text-text-faint truncate">{seller?.role}</p>
          </div>
        </div>
        <button onClick={logout} className="flex items-center gap-2.5 px-2 py-2 rounded-md text-sm text-text-muted hover:text-error hover:bg-surface-3 transition-colors w-full">
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  );
}
