import { useParams, Link } from "react-router-dom";
import { ChevronRight, BoxSelect, MapPin, CreditCard, RotateCcw, LifeBuoy } from "lucide-react";
import { getOrderById } from "../../data/orders";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import OrderTrackingTimeline from "../../components/account/OrderTrackingTimeline";
import NotFound from "../NotFound";

export default function OrderDetails() {
  const { orderId } = useParams();
  const order = getOrderById(orderId);

  if (!order) return <NotFound />;

  const lineItems = order.items.map((it) => ({
    ...it,
    product: products.find((p) => p.id === it.productId),
  }));
  const subtotal = order.items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const total = subtotal + order.shipping + order.tax;

  return (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <Link to="/account/orders" className="flex items-center gap-1 text-xs text-text-faint hover:text-accent mb-2">
            <ChevronRight size={12} className="rotate-180" /> Back to Orders
          </Link>
          <h1 className="text-2xl font-semibold text-text tracking-tight">Order {order.id}</h1>
          <p className="text-sm text-text-faint mt-1">Placed on {order.date}</p>
        </div>
        <span className={order.status === "Delivered" ? "badge-success" : order.status === "Shipped" ? "badge-warning" : "badge-muted"}>
          {order.status}
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-text mb-4">Items</h2>
            <div className="divide-y divide-border-subtle">
              {lineItems.map((it) => (
                <div key={it.productId} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                  <div className="w-14 h-14 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                    <BoxSelect size={20} className="text-text-faint" strokeWidth={1.2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link to={it.product ? `/products/${it.product.brandSlug}/${it.product.slug}` : "#"} className="text-sm text-text hover:text-accent transition-colors">
                      {it.product?.name || "Product"}
                    </Link>
                    <p className="text-xs text-text-faint mt-0.5">Qty: {it.quantity} × {formatPrice(it.price)}</p>
                  </div>
                  <span className="font-mono text-sm text-text shrink-0">{formatPrice(it.price * it.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="h-px bg-border-subtle my-4" />
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-text-muted">
                <span>Subtotal</span>
                <span className="font-mono text-text">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>Shipping</span>
                <span className="font-mono text-text">{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-text pt-2 border-t border-border-subtle mt-2">
                <span>Grand Total</span>
                <span className="font-mono">{formatPrice(total)}</span>
              </div>
            </div>
          </div>

          <div className="card p-5">
            <h2 className="text-sm font-semibold text-text mb-4">Order Tracking</h2>
            <OrderTrackingTimeline timeline={order.timeline} />
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-text mb-3 flex items-center gap-2"><MapPin size={15} className="text-accent" /> Delivery Address</h2>
            <p className="text-sm text-text-muted leading-relaxed">
              {order.address.label && <span className="text-text font-medium block mb-0.5">{order.address.label}</span>}
              {order.address.line1}<br />
              {order.address.city}, {order.address.province} {order.address.postalCode}
            </p>
          </div>

          <div className="card p-5">
            <h2 className="text-sm font-semibold text-text mb-3 flex items-center gap-2"><CreditCard size={15} className="text-accent" /> Payment</h2>
            <p className="text-sm text-text-muted">{order.paymentMethod}</p>
          </div>

          <div className="card p-5 space-y-2.5">
            <Link to="/account/support" className="btn-secondary w-full">
              <LifeBuoy size={15} /> Get Help with this Order
            </Link>
            {order.status === "Delivered" && (
              <button className="btn-ghost w-full border border-border">
                <RotateCcw size={15} /> Return / Refund
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
