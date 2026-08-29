import { Link } from "react-router-dom";
import { Heart, ShoppingCart, X, ArrowRight } from "lucide-react";
import Container from "../../components/common/Container";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { formatPrice } from "../../utils/formatPrice";

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  function handleAddToCart(p) {
    addToCart(p, 1);
    showToast(`${p.name} added to cart.`, { type: "success" });
  }

  if (items.length === 0) {
    return (
      <Container className="py-20 sm:py-28 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-accent-dim flex items-center justify-center text-accent mb-6">
          <Heart size={24} />
        </div>
        <h1 className="text-xl font-semibold text-text mb-2">Your wishlist is empty</h1>
        <p className="text-sm text-text-muted max-w-sm mb-7">
          Tap the heart icon on any product to save it here for later.
        </p>
        <Link to="/products" className="btn-primary">
          Browse Products <ArrowRight size={16} />
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-10">
      <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mb-1">Wishlist</h1>
      <p className="text-sm text-text-muted mb-7">{items.length} saved products</p>

      <div className="flex flex-col gap-3">
        {items.map((p) => (
          <div key={p.id} className="card p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-md bg-surface-3 shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="font-mono text-[11px] text-text-faint uppercase">{p.brand}</span>
              <Link to={`/products/${p.brandSlug}/${p.slug}`} className="block text-sm font-medium text-text hover:text-accent transition-colors truncate">
                {p.name}
              </Link>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-sm font-semibold text-text">{formatPrice(p.discountPrice)}</span>
                <span className={p.stock === 0 ? "badge-error" : "badge-success"}>
                  {p.stock === 0 ? "Out of Stock" : "In Stock"}
                </span>
              </div>
            </div>
            <button disabled={p.stock === 0} onClick={() => handleAddToCart(p)} className="btn-primary text-xs py-2 px-3 shrink-0">
              <ShoppingCart size={14} /> Add to Cart
            </button>
            <button
              onClick={() => removeFromWishlist(p.id)}
              className="p-2 text-text-faint hover:text-error transition-colors shrink-0"
              aria-label="Remove from wishlist"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </Container>
  );
}
