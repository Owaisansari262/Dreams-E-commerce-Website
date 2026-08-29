import { Link } from "react-router-dom";
import { Plus, ShoppingCart, BoxSelect } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

export default function CompleteSetup({ mainProduct, addOns }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  if (!addOns.length) return null;
  const bundle = [mainProduct, ...addOns];
  const total = bundle.reduce((sum, p) => sum + p.discountPrice, 0);

  function handleAddBundle() {
    bundle.forEach((p) => addToCart(p, 1));
    showToast("Complete setup added to cart.", { type: "success" });
  }

  return (
    <div className="card p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-text mb-1">Complete Your Setup</h2>
      <p className="text-sm text-text-muted mb-5">Frequently paired with this product to get a fully working deployment.</p>

      <div className="flex flex-wrap items-center gap-3">
        {bundle.map((p, i) => (
          <div key={p.id} className="flex items-center gap-3">
            {i > 0 && <Plus size={16} className="text-text-faint shrink-0" />}
            <Link to={`/products/${p.brandSlug}/${p.slug}`} className="flex flex-col items-center gap-1.5 w-24 text-center">
              <div className="w-16 h-16 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                <BoxSelect size={24} className="text-text-faint" strokeWidth={1.2} />
              </div>
              <span className="text-xs text-text-muted line-clamp-2 leading-tight">{p.name}</span>
            </Link>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-4 mt-6 pt-5 border-t border-border-subtle">
        <div>
          <p className="text-xs text-text-faint">Bundle total</p>
          <p className="font-mono text-lg font-semibold text-text">{formatPrice(total)}</p>
        </div>
        <button onClick={handleAddBundle} className="btn-primary">
          <ShoppingCart size={16} /> Add Complete Setup to Cart
        </button>
      </div>
    </div>
  );
}
