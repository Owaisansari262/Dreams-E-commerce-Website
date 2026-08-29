import { Link } from "react-router-dom";
import { FileText, Download } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { orders } from "../../data/orders";
import { formatPrice } from "../../utils/formatPrice";

export default function Invoices() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-text tracking-tight mb-5">Invoices</h1>

      {orders.length === 0 ? (
        <EmptyState icon={FileText} title="No invoices yet" message="Invoices are generated automatically once an order is placed." />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {orders.map((order) => {
            const total = order.items.reduce((sum, it) => sum + it.price * it.quantity, 0) + order.shipping + order.tax;
            return (
              <div key={order.id} className="flex items-center gap-4 px-5 py-4">
                <div className="w-10 h-10 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                  <FileText size={16} className="text-text-faint" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text font-medium">Invoice — {order.id}</p>
                  <p className="text-xs text-text-faint">{order.date}</p>
                </div>
                <span className="font-mono text-sm text-text hidden sm:block">{formatPrice(total)}</span>
                <Link to={`/account/orders/${order.id}`} className="text-xs text-accent hover:underline hidden sm:block">View Order</Link>
                <button className="btn-ghost text-xs py-1.5 px-2.5 border border-border" title="Download available once backend PDF generation is connected">
                  <Download size={13} /> PDF
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
