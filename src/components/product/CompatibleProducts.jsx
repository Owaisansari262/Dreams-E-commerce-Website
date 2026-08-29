import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

export default function CompatibleProducts({ products }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  if (!products.length) return null;

  function handleAdd(p) {
    addToCart(p, 1);
    showToast(`${p.name} added to cart.`, { type: "success" });
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-text mb-1">You May Also Need</h2>
      <p className="text-sm text-text-muted mb-4">Compatible accessories and add-ons for this product.</p>
      <div className="grid sm:grid-cols-2 gap-3">
        {products.map((p) => (
          <div key={p.id} className="card p-3.5 flex items-center gap-3">
            <div className="w-14 h-14 rounded-md bg-surface-3 flex items-center justify-center shrink-0">
              <PlusCircle size={20} className="text-text-faint" />
            </div>
            <div className="flex-1 min-w-0">
              <Link to={`/products/${p.brandSlug}/${p.slug}`} className="text-sm font-medium text-text hover:text-accent transition-colors truncate block">
                {p.name}
              </Link>
              <p className="font-mono text-xs text-text-muted mt-0.5">{formatPrice(p.discountPrice)}</p>
            </div>
            <button onClick={() => handleAdd(p)} className="btn-secondary text-xs py-1.5 px-2.5 shrink-0">Add</button>
          </div>
        ))}
      </div>
    </div>
  );
}
