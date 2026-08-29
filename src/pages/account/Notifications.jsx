import { useState } from "react";
import { Link } from "react-router-dom";
import { Bell, Package, Truck, Tag, Megaphone, CheckCheck } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { customerNotifications } from "../../data/notifications";

const iconMap = {
  order_shipped: Truck,
  order_confirmed: Package,
  delivered: Package,
  price_drop: Tag,
  promotion: Megaphone,
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(customerNotifications);

  function markAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }
  function markRead(id) {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-semibold text-text tracking-tight">
          Notifications {unreadCount > 0 && <span className="text-accent text-base font-normal">({unreadCount} new)</span>}
        </h1>
        {unreadCount > 0 && (
          <button onClick={markAllRead} className="btn-ghost text-xs py-1.5 px-2.5 border border-border">
            <CheckCheck size={14} /> Mark all as read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" message="Order updates, price drops and promotions will show up here." />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {notifications.map((n) => {
            const Icon = iconMap[n.type] || Bell;
            const content = (
              <div className={`flex items-start gap-3.5 px-5 py-4 transition-colors ${!n.read ? "bg-accent-dim/20" : ""} hover:bg-surface-2`}>
                <div className="w-9 h-9 rounded-full bg-surface-3 border border-border flex items-center justify-center shrink-0">
                  <Icon size={16} className="text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">{n.title}</p>
                  <p className="text-sm text-text-muted mt-0.5">{n.message}</p>
                  <p className="text-[11px] text-text-faint mt-1.5">{n.time}</p>
                </div>
                {!n.read && <span className="w-2 h-2 rounded-full bg-accent shrink-0 mt-1.5" />}
              </div>
            );
            return n.orderId ? (
              <Link key={n.id} to={`/account/orders/${n.orderId}`} onClick={() => markRead(n.id)}>
                {content}
              </Link>
            ) : (
              <button key={n.id} onClick={() => markRead(n.id)} className="w-full text-left">
                {content}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
