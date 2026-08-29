import { useMemo } from "react";
import { RotateCcw } from "lucide-react";
import { formatPrice } from "../../utils/formatPrice";

// Builds filter option sets from whatever products are in scope (a category,
// a brand, or the full catalog) — so filters change automatically per
// category instead of being hardcoded per page.
function useFilterOptions(scopedProducts) {
  return useMemo(() => {
    const brandCounts = {};
    let minPrice = Infinity;
    let maxPrice = 0;
    const specGroups = {}; // { "Ports": Set("24× Gigabit", ...) }

    scopedProducts.forEach((p) => {
      brandCounts[p.brand] = (brandCounts[p.brand] || 0) + 1;
      minPrice = Math.min(minPrice, p.discountPrice);
      maxPrice = Math.max(maxPrice, p.discountPrice);
      Object.entries(p.specifications || {}).forEach(([key, value]) => {
        if (!specGroups[key]) specGroups[key] = new Set();
        specGroups[key].add(value);
      });
    });

    return {
      brands: Object.entries(brandCounts).sort((a, b) => b[1] - a[1]),
      minPrice: minPrice === Infinity ? 0 : minPrice,
      maxPrice: maxPrice || 0,
      specGroups: Object.entries(specGroups).map(([key, set]) => [key, Array.from(set)]),
    };
  }, [scopedProducts]);
}

export const defaultFilters = {
  brands: [],
  inStockOnly: false,
  minRating: 0,
  priceMax: null,
  specs: {},
};

export function applyFilters(products, filters) {
  return products.filter((p) => {
    if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
    if (filters.inStockOnly && p.stock === 0) return false;
    if (filters.minRating && p.rating < filters.minRating) return false;
    if (filters.priceMax != null && p.discountPrice > filters.priceMax) return false;
    for (const [key, values] of Object.entries(filters.specs)) {
      if (values.length && !values.includes(p.specifications?.[key])) return false;
    }
    return true;
  });
}

export default function ProductFilters({ scopedProducts, filters, onChange }) {
  const { brands, minPrice, maxPrice, specGroups } = useFilterOptions(scopedProducts);

  function toggleBrand(brand) {
    const set = new Set(filters.brands);
    set.has(brand) ? set.delete(brand) : set.add(brand);
    onChange({ ...filters, brands: Array.from(set) });
  }

  function toggleSpec(key, value) {
    const current = new Set(filters.specs[key] || []);
    current.has(value) ? current.delete(value) : current.add(value);
    onChange({ ...filters, specs: { ...filters.specs, [key]: Array.from(current) } });
  }

  const hasActiveFilters =
    filters.brands.length > 0 ||
    filters.inStockOnly ||
    filters.minRating > 0 ||
    filters.priceMax != null ||
    Object.values(filters.specs).some((v) => v.length > 0);

  return (
    <aside className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">Filters</h3>
        {hasActiveFilters && (
          <button
            onClick={() => onChange(defaultFilters)}
            className="flex items-center gap-1 text-xs text-text-faint hover:text-accent transition-colors"
          >
            <RotateCcw size={12} /> Reset
          </button>
        )}
      </div>

      {/* Availability */}
      <div className="pb-5 border-b border-border-subtle">
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onChange({ ...filters, inStockOnly: e.target.checked })}
            className="w-4 h-4 rounded accent-accent bg-surface-2 border-border"
          />
          <span className="text-sm text-text-muted">In Stock Only</span>
        </label>
      </div>

      {/* Price */}
      {maxPrice > minPrice && (
        <div className="pb-5 border-b border-border-subtle">
          <p className="text-xs font-semibold text-text mb-3 uppercase tracking-wide">Price</p>
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            value={filters.priceMax ?? maxPrice}
            onChange={(e) => onChange({ ...filters, priceMax: Number(e.target.value) })}
            className="w-full accent-accent"
          />
          <div className="flex items-center justify-between text-xs text-text-faint font-mono mt-1.5">
            <span>{formatPrice(minPrice)}</span>
            <span className="text-text">{formatPrice(filters.priceMax ?? maxPrice)}</span>
          </div>
        </div>
      )}

      {/* Rating */}
      <div className="pb-5 border-b border-border-subtle">
        <p className="text-xs font-semibold text-text mb-3 uppercase tracking-wide">Rating</p>
        <div className="flex flex-col gap-2">
          {[4, 3, 2].map((r) => (
            <label key={r} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={filters.minRating === r}
                onChange={() => onChange({ ...filters, minRating: filters.minRating === r ? 0 : r })}
                className="w-4 h-4 accent-accent bg-surface-2 border-border"
              />
              <span className="text-sm text-text-muted">{r}★ &amp; above</span>
            </label>
          ))}
        </div>
      </div>

      {/* Brand */}
      {brands.length > 0 && (
        <div className="pb-5 border-b border-border-subtle">
          <p className="text-xs font-semibold text-text mb-3 uppercase tracking-wide">Brand</p>
          <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
            {brands.map(([brand, count]) => (
              <label key={brand} className="flex items-center justify-between gap-2 cursor-pointer group">
                <span className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={filters.brands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="w-4 h-4 rounded accent-accent bg-surface-2 border-border"
                  />
                  <span className="text-sm text-text-muted group-hover:text-text transition-colors">{brand}</span>
                </span>
                <span className="text-xs text-text-faint font-mono">{count}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Dynamic technical spec filters — changes per category */}
      {specGroups.map(([key, values]) => (
        <div key={key} className="pb-5 border-b border-border-subtle last:border-b-0">
          <p className="text-xs font-semibold text-text mb-3 uppercase tracking-wide">{key}</p>
          <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-1">
            {values.map((value) => (
              <label key={value} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={(filters.specs[key] || []).includes(value)}
                  onChange={() => toggleSpec(key, value)}
                  className="w-4 h-4 rounded accent-accent bg-surface-2 border-border"
                />
                <span className="text-sm text-text-muted">{value}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
}
