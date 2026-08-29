import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";

export default function CartSummary({
  subtotal,
  discount,
  shipping = 0,
  tax = 0,
  isBulkOrder,
  checkoutTo = "/checkout",
  checkoutLabel = "Proceed to Checkout",
  disabled,
}) {
  const total = subtotal + shipping + tax;
  const { isAuthenticated } = useAuth();
  const { openLoginModal } = useAuthModal();

  function handleCheckoutClick(e) {
    if (disabled) return;
    if (!isAuthenticated) {
      e.preventDefault();
      openLoginModal({ redirectTo: checkoutTo });
    }
  }

  return (
    <div className="card p-5">
      <h2 className="text-sm font-semibold text-text mb-4">Order Summary</h2>
      <div className="space-y-2.5 text-sm">
        <div className="flex items-center justify-between text-text-muted">
          <span>Subtotal</span>
          <span className="font-mono text-text">{formatPrice(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex items-center justify-between text-success">
            <span>Discount</span>
            <span className="font-mono">-{formatPrice(discount)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-text-muted">
          <span>Shipping</span>
          <span className="font-mono text-text">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
        </div>
        {tax > 0 && (
          <div className="flex items-center justify-between text-text-muted">
            <span>Tax</span>
            <span className="font-mono text-text">{formatPrice(tax)}</span>
          </div>
        )}
      </div>

      <div className="h-px bg-border-subtle my-4" />

      <div className="flex items-center justify-between mb-5">
        <span className="text-sm font-semibold text-text">Grand Total</span>
        <span className="font-mono text-lg font-semibold text-text">{formatPrice(total)}</span>
      </div>

      {isBulkOrder && (
        <div className="mb-4 p-3 rounded-md bg-accent-dim border border-accent/30">
          <p className="text-xs text-text mb-1.5">Your cart qualifies for B2B pricing.</p>
          <Link to="/business/request-quote" className="text-xs font-semibold text-accent hover:underline">
            Request Bulk Quote instead →
          </Link>
        </div>
      )}

      <Link
        to={disabled ? "#" : checkoutTo}
        aria-disabled={disabled}
        onClick={handleCheckoutClick}
        className={`btn-primary w-full ${disabled ? "opacity-40 pointer-events-none" : ""}`}
      >
        {checkoutLabel}
      </Link>
      <Link to="/products" className="btn-ghost w-full mt-2 border border-border">
        Continue Shopping
      </Link>

      <div className="flex items-center gap-2 mt-4 text-xs text-text-faint">
        <ShieldCheck size={14} className="text-accent shrink-0" />
        Secure checkout · 1 Year Warranty on all products
      </div>
    </div>
  );
}
