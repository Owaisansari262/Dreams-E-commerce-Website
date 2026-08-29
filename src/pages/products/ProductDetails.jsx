import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Star, ShieldCheck, ShoppingCart, Zap, FileText, Heart, Scale,
  ChevronRight, Package, Download, Truck, Building2,
} from "lucide-react";
import Container from "../../components/common/Container";
import ProductGallery from "../../components/product/ProductGallery";
import ProductSpecs from "../../components/product/ProductSpecs";
import ProductFeatures from "../../components/product/ProductFeatures";
import ProductReviews from "../../components/product/ProductReviews";
import ProductFAQ from "../../components/product/ProductFAQ";
import RelatedProducts from "../../components/product/RelatedProducts";
import CompatibleProducts from "../../components/product/CompatibleProducts";
import CompleteSetup from "../../components/product/CompleteSetup";
import QuantitySelector from "../../components/cart/QuantitySelector";
import { products } from "../../data/products";
import { getProductDetails } from "../../data/productDetails";
import { getReviewsForProduct, getFaqsForProduct } from "../../data/reviews";
import { formatPrice, calculateDiscount } from "../../utils/formatPrice";
import { useWishlist } from "../../context/WishlistContext";
import { useCompare } from "../../context/CompareContext";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";
import { useAuthModal } from "../../context/AuthModalContext";
import { getPartnerPrice } from "../../utils/partnerPricing";
import BrandLogo from "../../components/common/BrandLogo";
import NotFound from "../NotFound";

const BULK_THRESHOLD = 10;

export default function ProductDetails() {
  const { brand, slug } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.brandSlug === brand && p.slug === slug);
  const [quantity, setQuantity] = useState(1);

  const { isWishlisted, toggleWishlist } = useWishlist();
  const { isComparing, toggleCompare, count, maxCompare } = useCompare();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { user, isAuthenticated } = useAuth();
  const { openLoginModal } = useAuthModal();

  if (!product) return <NotFound />;

  const details = getProductDetails(product.id);
  const reviews = getReviewsForProduct(product);
  const faqs = getFaqsForProduct(product);
  const { percentage, savings } = calculateDiscount(product.originalPrice, product.discountPrice);

  const compatibleProducts = details.compatibleProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);
  const relatedProducts = details.relatedProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);
  const compareDisabled = !comparing && count >= maxCompare;
  const isBulk = quantity >= BULK_THRESHOLD;

  return (
    <Container className="py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6 flex-wrap">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <Link to={`/categories/${product.categorySlug}`} className="hover:text-accent">{product.category}</Link>
        <ChevronRight size={12} />
        <Link to={`/brands/${product.brandSlug}`} className="hover:text-accent">{product.brand}</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">{product.name}</span>
      </nav>

      {/* Top section */}
      <div className="grid lg:grid-cols-2 gap-10 mb-14">
        <ProductGallery product={product} />

        <div>
          <BrandLogo slug={product.brandSlug} name={product.brand} className="h-5" />
          <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mt-1.5 mb-2">{product.name}</h1>

          <div className="flex items-center gap-3 text-sm mb-4 flex-wrap">
            <a href="#reviews" className="flex items-center gap-1 text-warning hover:underline">
              <Star size={14} fill="currentColor" />
              <span className="font-medium text-text">{product.rating}</span>
              <span className="text-text-faint">({product.reviewCount} reviews)</span>
            </a>
            <span className="text-border">|</span>
            <span className="font-mono text-xs text-text-faint">Model: {product.model}</span>
            <span className="text-border">|</span>
            <span className="font-mono text-xs text-text-faint">SKU: {product.sku}</span>
          </div>

          <div className="flex items-baseline gap-3 mb-1">
            <span className="font-mono text-3xl font-semibold text-text">{formatPrice(product.discountPrice)}</span>
            {percentage > 0 && (
              <span className="font-mono text-lg text-text-faint line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {percentage > 0 && (
            <p className="text-sm text-success mb-4">
              Save {formatPrice(savings)} ({percentage}% off)
            </p>
          )}

          {user?.partnerStatus === "approved" && (
            <div className="flex items-center gap-2 mb-4 p-2.5 rounded-md bg-accent-dim/40 border border-accent/30 w-fit">
              <Building2 size={15} className="text-accent shrink-0" />
              <span className="text-xs text-text-muted">Partner Price</span>
              <span className="font-mono text-sm font-semibold text-accent">{formatPrice(getPartnerPrice(product))}</span>
            </div>
          )}

          <span
            className={
              product.stock === 0 ? "badge-error" : product.stock <= 5 ? "badge-warning" : "badge-success"
            }
          >
            {product.stock === 0 ? "Out of Stock" : product.stock <= 5 ? `Low Stock — ${product.stock} left` : "In Stock"}
          </span>

          <div className="flex items-center gap-2 mt-3 text-sm text-text-muted">
            <ShieldCheck size={16} className="text-accent" /> {product.warranty} Warranty
            <span className="text-border">|</span>
            <Truck size={16} className="text-accent" /> Ships in 2–4 business days
          </div>

          <div className="h-px bg-border-subtle my-6" />

          <p className="text-sm font-medium text-text mb-2.5">Quantity</p>
          <div className="flex items-center gap-3 flex-wrap">
            <QuantitySelector quantity={quantity} onChange={setQuantity} max={product.stock} />
            <span className="text-xs text-text-faint">{product.stock} units available</span>
          </div>

          {isBulk && (
            <div className="mt-3 p-3.5 rounded-md bg-accent-dim border border-accent/30 flex items-center justify-between gap-3 flex-wrap">
              <p className="text-sm text-text">
                Buying in bulk? Get better pricing for orders of {BULK_THRESHOLD}+ units.
              </p>
              <Link to="/business/request-quote" className="btn-primary text-xs py-1.5 px-3 shrink-0">
                Request Bulk Quote
              </Link>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 mt-5">
            <button
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, quantity);
                showToast(`${quantity} × ${product.name} added to cart.`, { type: "success" });
              }}
              className="btn-primary flex-1 min-w-[160px]"
            >
              <ShoppingCart size={16} /> Add to Cart
            </button>
            <button
              disabled={product.stock === 0}
              onClick={() => {
                addToCart(product, quantity);
                if (!isAuthenticated) {
                  openLoginModal({ redirectTo: "/checkout" });
                  return;
                }
                navigate("/checkout");
              }}
              className="btn-secondary flex-1 min-w-[160px]"
            >
              <Zap size={16} /> Buy Now
            </button>
          </div>
          <Link to="/business/request-quote" className="btn-ghost w-full mt-2 border border-border">
            <FileText size={16} /> Request a Quote
          </Link>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => toggleWishlist(product)}
              className={`flex items-center gap-1.5 text-sm transition-colors ${wishlisted ? "text-accent" : "text-text-muted hover:text-accent"}`}
            >
              <Heart size={15} fill={wishlisted ? "currentColor" : "none"} /> {wishlisted ? "Wishlisted" : "Add to Wishlist"}
            </button>
            <button
              onClick={() => !compareDisabled && toggleCompare(product)}
              disabled={compareDisabled}
              className={`flex items-center gap-1.5 text-sm transition-colors disabled:opacity-40 ${comparing ? "text-accent" : "text-text-muted hover:text-accent"}`}
            >
              <Scale size={15} /> {comparing ? "Added to Compare" : "Add to Compare"}
            </button>
          </div>
        </div>
      </div>

      {/* Content sections */}
      <div className="space-y-14 max-w-4xl">
        <section>
          <h2 className="text-lg font-semibold text-text mb-3">Product Overview</h2>
          <p className="text-sm text-text-muted leading-relaxed">{details.description}</p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text mb-3">Technical Specifications</h2>
          <ProductSpecs specifications={product.specifications} />
        </section>

        {details.features.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-text mb-3">Features</h2>
            <ProductFeatures features={details.features} />
          </section>
        )}

        {details.whatsInBox.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold text-text mb-3">What's in the Box</h2>
            <ul className="space-y-2">
              {details.whatsInBox.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-text-muted">
                  <Package size={15} className="text-accent shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="text-lg font-semibold text-text mb-3">Downloads</h2>
          <div className="card divide-y divide-border-subtle overflow-hidden">
            {["Datasheet (PDF)", "User Manual (PDF)", "Configuration Guide (PDF)"].map((doc) => (
              <div key={doc} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="flex items-center gap-2.5 text-sm text-text-muted">
                  <Download size={15} className="text-text-faint" /> {doc}
                </span>
                <span className="text-xs text-text-faint">Available via Support Center</span>
              </div>
            ))}
          </div>
        </section>

        <CompatibleProducts products={compatibleProducts} />

        <CompleteSetup mainProduct={product} addOns={compatibleProducts} />

        <section id="reviews">
          <h2 className="text-lg font-semibold text-text mb-5">Customer Reviews</h2>
          <ProductReviews product={product} reviews={reviews} />
        </section>

        <section>
          <h2 className="text-lg font-semibold text-text mb-3">Frequently Asked Questions</h2>
          <ProductFAQ faqs={faqs} />
        </section>

        <RelatedProducts products={relatedProducts} />
      </div>
    </Container>
  );
}