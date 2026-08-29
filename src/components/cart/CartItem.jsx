import { Link } from "react-router-dom";
import { Trash2, BoxSelect, BookmarkPlus, RotateCcw } from "lucide-react";
import { formatPrice, calculateDiscount } from "../../utils/formatPrice";
import QuantitySelector from "./QuantitySelector";
import { BULK_THRESHOLD } from "../../context/CartContext";

export default function CartItem({ entry, onUpdateQuantity, onRemove, onSaveForLater, onMoveToCart }) {
  const { product, quantity, saved } = entry;
  const { percentage } = calculateDiscount(product.originalPrice, product.discountPrice);
  const href = `/products/${product.brandSlug}/${product.slug}`;
  const lineTotal = product.discountPrice * quantity;
  const isBulk = quantity >= BULK_THRESHOLD;

  return (
    <div className="flex gap-4 py-5 border-b border-border-subtle last:border-b-0">
      <Link to={href} className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
        <BoxSelect size={26} className="text-text-faint" strokeWidth={1.2} />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start gap-3">
        <div className="flex-1 min-w-0">
          <span className="font-mono text-[11px] text-text-faint uppercase tracking-wide">{product.brand}</span>
          <Link to={href} className="block text-sm font-medium text-text hover:text-accent transition-colors mt-0.5">
            {product.name}
          </Link>
          <p className="font-mono text-[11px] text-text-faint mt-1">SKU: {product.sku}</p>

          <div className="flex items-baseline gap-2 mt-1.5">
            <span className="font-mono text-sm font-semibold text-text">{formatPrice(product.discountPrice)}</span>
            {percentage > 0 && (
              <span className="font-mono text-xs text-text-faint line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          {!saved && isBulk && (
            <div className="mt-2 inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-accent-dim border border-accent/30">
              <p className="text-[11px] text-text">Bulk quantity —</p>
              <Link to="/business/request-quote" className="text-[11px] font-semibold text-accent hover:underline">
                Request Bulk Quote
              </Link>
            </div>
          )}

          <div className="flex items-center gap-4 mt-3">
            {!saved ? (
              <button onClick={() => onSaveForLater(product.id)} className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent transition-colors">
                <BookmarkPlus size={13} /> Save for Later
              </button>
            ) : (
              <button onClick={() => onMoveToCart(product.id)} className="flex items-center gap-1.5 text-xs text-text-muted hover:text-accent transition-colors">
                <RotateCcw size={13} /> Move to Cart
              </button>
            )}
            <button onClick={() => onRemove(product.id)} className="flex items-center gap-1.5 text-xs text-text-muted hover:text-error transition-colors">
              <Trash2 size={13} /> Remove
            </button>
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2 shrink-0">
          {!saved && (
            <QuantitySelector quantity={quantity} onChange={(q) => onUpdateQuantity(product.id, q)} max={product.stock} />
          )}
          <span className="font-mono text-sm font-semibold text-text sm:mt-1">{formatPrice(lineTotal)}</span>
        </div>
      </div>
    </div>
  );
}
