import { useState } from "react";
import { Bell, ShoppingBag, AlertTriangle, MessageSquare, FileText, RotateCcw, Users, CheckCheck } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { adminNotifications } from "../../data/adminNotifications";

const iconMap = {
  order: ShoppingBag,
  low_stock: AlertTriangle,
  rfq: FileText,
  return: RotateCcw,
  review: MessageSquare,
  customer: Users,
};

export default function SellerNotifications() {
  const [notifications, setNotifications] = useState(adminNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }
  function markRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-semibold text-text tracking-tight">Notifications</h1>
          <p className="text-sm text-text-muted mt-0.5">{unreadCount} unread</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-ghost text-xs py-1.5 px-2.5 border border-border">
            <CheckCheck size={14} /> Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" message="Order, stock, RFQ and review alerts will show up here." />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {notifications.map((n) => {
            const Icon = iconMap[n.type] || Bell;
            return (
              <button key={n.id} onClick={() => markRead(n.id)} className={`w-full flex items-start gap-3.5 px-5 py-4 text-left transition-colors hover:bg-surface-2 ${!n.read ? "bg-accent-dim/20" : ""}`}>
                <div className="w-9 h-9 rounded-full bg-surface-3 border border-border flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">{n.title}</p>
                  <p className="text-sm text-text-muted mt-0.5">{n.message}</p>
                  <p className="text-[11px] text-text-faint mt-1.5">{n.time}</p>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
