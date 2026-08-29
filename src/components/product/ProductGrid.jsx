import ProductCard from "./ProductCard";
import { PackageSearch } from "lucide-react";

export default function ProductGrid({ products, view = "grid" }) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-20">
        <PackageSearch size={36} className="text-text-faint mb-4" strokeWidth={1.3} />
        <p className="text-sm font-medium text-text mb-1">No products match your filters</p>
        <p className="text-xs text-text-muted">Try clearing a few filters or broadening your search.</p>
      </div>
    );
  }

  if (view === "list") {
    return (
      <div className="flex flex-col gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} view="list" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} index={i + 1} />
      ))}
    </div>
  );
}