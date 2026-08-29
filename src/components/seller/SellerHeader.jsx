import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, Bell, Search, ExternalLink } from "lucide-react";
import { adminNotifications } from "../../data/adminNotifications";

export default function SellerHeader({ onMenuClick, title }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const unread = adminNotifications.filter((n) => !n.read).length;

  return (
    <header className="h-16 border-b border-border bg-surface flex items-center gap-3 px-4 sm:px-6 shrink-0 sticky top-0 z-30">
      <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-text-muted hover:text-text" aria-label="Open menu">
        <Menu size={20} />
      </button>

      <h1 className="text-sm font-semibold text-text hidden sm:block">{title}</h1>

      <div className="flex-1 max-w-md ml-auto hidden md:flex items-center gap-2 bg-surface-2 border border-border rounded-md px-3 h-9">
        <Search size={15} className="text-text-faint shrink-0" />
        <input
          placeholder="Search orders, products, customers…"
          className="bg-transparent text-sm text-text placeholder:text-text-faint outline-none w-full"
        />
      </div>

      <div className="flex items-center gap-1 ml-auto md:ml-0">
        <Link to="/" target="_blank" className="p-2 text-text-muted hover:text-text transition-colors hidden sm:block" title="View Storefront">
          <ExternalLink size={18} />
        </Link>
        <div className="relative">
          <button onClick={() => setNotifOpen((v) => !v)} className="relative p-2 text-text-muted hover:text-text transition-colors" aria-label="Notifications">
            <Bell size={18} />
            {unread > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-accent text-bg text-[9px] font-bold flex items-center justify-center">
                {unread}
              </span>
            )}
          </button>
          {notifOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 card p-0 overflow-hidden shadow-raised z-40">
              <div className="px-4 py-3 border-b border-border-subtle flex items-center justify-between">
                <span className="text-sm font-semibold text-text">Notifications</span>
                <Link to="/seller/notifications" onClick={() => setNotifOpen(false)} className="text-xs text-accent hover:underline">View all</Link>
              </div>
              <div className="max-h-80 overflow-y-auto divide-y divide-border-subtle">
                {adminNotifications.slice(0, 5).map((n) => (
                  <div key={n.id} className={`px-4 py-3 ${!n.read ? "bg-accent-dim/20" : ""}`}>
                    <p className="text-xs font-medium text-text">{n.title}</p>
                    <p className="text-xs text-text-muted mt-0.5">{n.message}</p>
                    <p className="text-[10px] text-text-faint mt-1">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
