import { Link } from "react-router-dom";
import { Scale, X, ArrowRight } from "lucide-react";
import Container from "../../components/common/Container";
import { useCompare } from "../../context/CompareContext";
import { formatPrice, calculateDiscount } from "../../utils/formatPrice";

export default function Compare() {
  const { items, removeFromCompare, clearCompare } = useCompare();

  if (items.length === 0) {
    return (
      <Container className="py-20 sm:py-28 flex flex-col items-center text-center">
        <div className="w-14 h-14 rounded-full bg-accent-dim flex items-center justify-center text-accent mb-6">
          <Scale size={24} />
        </div>
        <h1 className="text-xl font-semibold text-text mb-2">Nothing to compare yet</h1>
        <p className="text-sm text-text-muted max-w-sm mb-7">
          Tap the scale icon on up to 4 products to compare their specs side by side.
        </p>
        <Link to="/products" className="btn-primary">
          Browse Products <ArrowRight size={16} />
        </Link>
      </Container>
    );
  }

  // Union of all spec keys across selected products, so the table adapts
  // to whatever category the person is comparing (switches vs routers etc).
  const specKeys = Array.from(
    new Set(items.flatMap((p) => Object.keys(p.specifications || {})))
  );

  const rows = [
    { label: "Brand", get: (p) => p.brand },
    { label: "Model", get: (p) => p.model },
    { label: "Price", get: (p) => formatPrice(p.discountPrice) },
    {
      label: "Discount",
      get: (p) => {
        const { percentage } = calculateDiscount(p.originalPrice, p.discountPrice);
        return percentage > 0 ? `${percentage}% off` : "—";
      },
    },
    { label: "Rating", get: (p) => `${p.rating} (${p.reviewCount})` },
    { label: "Warranty", get: (p) => p.warranty },
    { label: "Stock", get: (p) => (p.stock === 0 ? "Out of Stock" : `${p.stock} available`) },
    ...specKeys.map((key) => ({ label: key, get: (p) => p.specifications?.[key] || "—" })),
  ];

  function rowDiffers(row) {
    const values = items.map((p) => row.get(p));
    return new Set(values).size > 1;
  }

  return (
    <Container className="py-8 sm:py-10">
      <div className="flex items-center justify-between gap-4 mb-7 flex-wrap">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">Compare Products</h1>
          <p className="text-sm text-text-muted mt-1">Differences are highlighted below.</p>
        </div>
        <button onClick={clearCompare} className="btn-ghost text-xs">
          Clear All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[640px]">
          <thead>
            <tr>
              <th className="text-left text-xs text-text-faint font-medium p-3 w-40 sticky left-0 bg-bg">Spec</th>
              {items.map((p) => (
                <th key={p.id} className="p-3 text-left align-top min-w-[200px]">
                  <div className="card p-3 relative">
                    <button
                      onClick={() => removeFromCompare(p.id)}
                      className="absolute top-2 right-2 text-text-faint hover:text-error"
                      aria-label="Remove from compare"
                    >
                      <X size={14} />
                    </button>
                    <div className="w-full h-20 bg-surface-3 rounded-md mb-2.5" />
                    <Link to={`/products/${p.brandSlug}/${p.slug}`} className="text-sm font-medium text-text hover:text-accent transition-colors line-clamp-2">
                      {p.name}
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className={rowDiffers(row) ? "bg-accent-dim/40" : ""}>
                <td className="p-3 text-xs font-medium text-text-muted sticky left-0 bg-bg">{row.label}</td>
                {items.map((p) => (
                  <td key={p.id} className="p-3 text-sm text-text font-mono border-t border-border-subtle">
                    {row.get(p)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Container>
  );
}
