import { Link } from "react-router-dom";
import { ShoppingCart, ChevronRight } from "lucide-react";
import Container from "../../components/common/Container";
import EmptyState from "../../components/common/EmptyState";
import CartItem from "../../components/cart/CartItem";
import CartSummary from "../../components/cart/CartSummary";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const {
    cartItems,
    savedItems,
    subtotal,
    discount,
    isBulkOrder,
    updateQuantity,
    removeFromCart,
    saveForLater,
    moveToCart,
  } = useCart();

  const isEmpty = cartItems.length === 0;

  return (
    <Container className="py-8 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Shopping Cart</span>
      </nav>

      <h1 className="text-2xl font-semibold text-text tracking-tight mb-6">
        Shopping Cart {!isEmpty && <span className="text-text-faint font-normal text-base">({cartItems.length} item{cartItems.length > 1 ? "s" : ""})</span>}
      </h1>

      {isEmpty && savedItems.length === 0 ? (
        <EmptyState
          icon={ShoppingCart}
          title="Your cart is empty"
          message="Browse our catalog of networking, wireless, fiber and security equipment to get started."
          actionLabel="Explore Products"
          actionTo="/products"
        />
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {!isEmpty ? (
              <div className="card px-5">
                {cartItems.map((entry) => (
                  <CartItem
                    key={entry.product.id}
                    entry={entry}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeFromCart}
                    onSaveForLater={saveForLater}
                    onMoveToCart={moveToCart}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={ShoppingCart}
                title="No items in cart"
                message="You have items saved for later below."
                actionLabel="Explore Products"
                actionTo="/products"
              />
            )}

            {savedItems.length > 0 && (
              <div>
                <h2 className="text-sm font-semibold text-text mb-3">Saved for Later ({savedItems.length})</h2>
                <div className="card px-5">
                  {savedItems.map((entry) => (
                    <CartItem
                      key={entry.product.id}
                      entry={entry}
                      onUpdateQuantity={updateQuantity}
                      onRemove={removeFromCart}
                      onSaveForLater={saveForLater}
                      onMoveToCart={moveToCart}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <CartSummary
                subtotal={subtotal}
                discount={discount}
                isBulkOrder={isBulkOrder}
                disabled={isEmpty}
              />
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}
