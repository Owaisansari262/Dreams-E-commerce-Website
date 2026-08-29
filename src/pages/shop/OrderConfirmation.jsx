import { useParams, useLocation, Link } from "react-router-dom";
import { CheckCircle2, Mail, MessageCircle, FileText } from "lucide-react";
import Container from "../../components/common/Container";
import OrderTrackingTimeline from "../../components/account/OrderTrackingTimeline";
import { formatPrice } from "../../utils/formatPrice";

export default function OrderConfirmation() {
  const { orderId } = useParams();
  const location = useLocation();
  const order = location.state?.order;

  return (
    <Container className="py-12 sm:py-16 max-w-2xl">
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-full bg-success/10 border border-success/30 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={30} className="text-success" />
        </div>
        <h1 className="text-2xl font-semibold text-text tracking-tight mb-2">Order Placed Successfully</h1>
        <p className="text-sm text-text-muted">
          Your order <span className="font-mono text-text">{orderId}</span> has been confirmed.
        </p>
      </div>

      <div className="card p-5 mb-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Mail size={18} className="text-accent shrink-0" />
          <p className="text-sm text-text-muted">Confirmation email queued{order?.customer?.email ? ` to ${order.customer.email}` : ""}</p>
        </div>
        <div className="flex items-center gap-3">
          <MessageCircle size={18} className="text-accent shrink-0" />
          <p className="text-sm text-text-muted">WhatsApp update queued{order?.customer?.phone ? ` to ${order.customer.phone}` : ""}</p>
        </div>
      </div>

      {order && (
        <div className="card p-5 mb-6">
          <h2 className="text-sm font-semibold text-text mb-4">Order Summary</h2>
          <div className="space-y-2 text-sm mb-4">
            <div className="flex items-center justify-between text-text-muted">
              <span>Subtotal</span>
              <span className="font-mono text-text">{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex items-center justify-between text-success">
                <span>Discount</span>
                <span className="font-mono">-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-text-muted">
              <span>Shipping</span>
              <span className="font-mono text-text">{order.shipping === 0 ? "Free" : formatPrice(order.shipping)}</span>
            </div>
          </div>
          <div className="h-px bg-border-subtle mb-4" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-text">Total Paid</span>
            <span className="font-mono text-lg font-semibold text-text">{formatPrice(order.total)}</span>
          </div>
        </div>
      )}

      <div className="card p-5 mb-8">
        <h2 className="text-sm font-semibold text-text mb-4">Order Tracking</h2>
        <OrderTrackingTimeline timeline={order?.timeline} />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/account/orders" className="btn-primary flex-1">
          <FileText size={16} /> View My Orders
        </Link>
        <Link to="/products" className="btn-secondary flex-1">
          Continue Shopping
        </Link>
      </div>
    </Container>
  );
}
