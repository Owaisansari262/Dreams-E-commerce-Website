import { useState, useMemo, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { SlidersHorizontal, Grid2x2, List, X, ChevronRight } from "lucide-react";
import Container from "../../components/common/Container";
import Pagination from "../../components/common/Pagination";
import ProductFilters, { defaultFilters, applyFilters } from "../../components/product/ProductFilters";
import ProductSort from "../../components/product/ProductSort";
import ProductGrid from "../../components/product/ProductGrid";

const PAGE_SIZE = 9;

function sortProducts(products, sort) {
  const list = [...products];
  switch (sort) {
    case "newest":
      return list.reverse();
    case "popular":
      return list.sort((a, b) => b.reviewCount - a.reviewCount);
    case "price-asc":
      return list.sort((a, b) => a.discountPrice - b.discountPrice);
    case "price-desc":
      return list.sort((a, b) => b.discountPrice - a.discountPrice);
    case "rating":
      return list.sort((a, b) => b.rating - a.rating);
    case "discount":
      return list.sort(
        (a, b) =>
          (b.originalPrice - b.discountPrice) / b.originalPrice -
          (a.originalPrice - a.discountPrice) / a.originalPrice
      );
    default:
      return list;
  }
}

export default function ProductListing({ title, subtitle, breadcrumbs = [], baseProducts }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get("sort") || "relevance";
  const page = Number(searchParams.get("page") || 1);

  const [filters, setFilters] = useState(defaultFilters);
  const [view, setView] = useState("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset filters/page whenever the underlying product scope changes
  // (e.g. navigating from one category to another).
  useEffect(() => {
    setFilters(defaultFilters);
    setSearchParams((prev) => {
      prev.delete("page");
      return prev;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseProducts]);

  const filtered = useMemo(() => applyFilters(baseProducts, filters), [baseProducts, filters]);
  const sorted = useMemo(() => sortProducts(filtered, sort), [filtered, sort]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = sorted.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  function updateParam(key, value) {
    setSearchParams((prev) => {
      if (value == null || value === "") prev.delete(key);
      else prev.set(key, value);
      return prev;
    });
  }

  return (
    <Container className="py-8 sm:py-10">
      {breadcrumbs.length > 0 && (
        <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-4 flex-wrap">
          <Link to="/" className="hover:text-accent">Home</Link>
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight size={12} />
              {b.to ? (
                <Link to={b.to} className="hover:text-accent">{b.label}</Link>
              ) : (
                <span className="text-text-muted">{b.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}

      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-text-muted mt-1.5">{subtitle}</p>}
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        {/* Desktop filters */}
        <div className="hidden lg:block">
          <ProductFilters scopedProducts={baseProducts} filters={filters} onChange={setFilters} />
        </div>

        <div>
          <div className="flex items-center justify-between gap-3 mb-5 flex-wrap">
            <p className="text-sm text-text-muted">
              <span className="text-text font-medium font-mono">{sorted.length}</span> products found
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setMobileFiltersOpen(true)}
                className="lg:hidden btn-secondary text-xs py-2"
              >
                <SlidersHorizontal size={14} /> Filters
              </button>
              <ProductSort value={sort} onChange={(v) => updateParam("sort", v === "relevance" ? null : v)} />
              <div className="hidden sm:flex items-center rounded-md border border-border overflow-hidden">
                <button
                  onClick={() => setView("grid")}
                  className={`w-9 h-9 flex items-center justify-center transition-colors ${view === "grid" ? "bg-accent text-bg" : "text-text-muted hover:text-text"}`}
                  aria-label="Grid view"
                >
                  <Grid2x2 size={15} />
                </button>
                <button
                  onClick={() => setView("list")}
                  className={`w-9 h-9 flex items-center justify-center transition-colors ${view === "list" ? "bg-accent text-bg" : "text-text-muted hover:text-text"}`}
                  aria-label="List view"
                >
                  <List size={15} />
                </button>
              </div>
            </div>
          </div>

          <ProductGrid products={paginated} view={view} />
          <Pagination page={currentPage} totalPages={totalPages} onChange={(p) => updateParam("page", p === 1 ? null : p)} />
        </div>
      </div>

      {/* Mobile filters drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-xs bg-bg border-l border-border overflow-y-auto p-5 animate-fade-up">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm font-semibold text-text">Filters</p>
              <button onClick={() => setMobileFiltersOpen(false)} className="text-text-muted hover:text-text">
                <X size={18} />
              </button>
            </div>
            <ProductFilters scopedProducts={baseProducts} filters={filters} onChange={setFilters} />
            <button onClick={() => setMobileFiltersOpen(false)} className="btn-primary w-full mt-6">
              Show {sorted.length} Results
            </button>
          </div>
        </div>
      )}
    </Container>
  );
}
