import { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, Mic, SlidersHorizontal } from "lucide-react";
import { BorderBeam } from "border-beam";
import { products } from "../../data/products";
import BrandLogo from "../common/BrandLogo";
import { useToast } from "../../context/ToastContext";

// Collapses to a circular icon-only button and expands into the full search
// bar on hover (desktop) or tap (touch, since there's no hover to rely on).
// `alwaysExpanded` skips the collapse behavior entirely for contexts where
// the bar is already explicitly opened by the user first, e.g. the mobile
// search row revealed by tapping the header's search icon.
export default function SearchBar({
  className = "",
  autoFocus = false,
  onSubmit,
  alwaysExpanded = false,
}) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false); // suggestions dropdown
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tapped, setTapped] = useState(false); // touch tap-to-open
  const navigate = useNavigate();
  const wrapRef = useRef(null);
  const inputRef = useRef(null);
  const { showToast } = useToast();

  const expanded = alwaysExpanded || hovered || focused || tapped || query.length > 0;
  // Once the bar is already expanded (the common case, e.g. the header search),
  // hovering trims the input a touch further and reveals a couple of quick
  // action icons in the space that opens up, mirroring the reference bar.
  const showQuickActions = expanded && hovered;

  const suggestions = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.model.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setTapped(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setOpen(false);
    setTapped(false);
    onSubmit?.();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  // Collapsed state has no focusable input showing, so a click there should
  // open the bar and hand focus to the input rather than doing nothing.
  function handleCollapsedActivate() {
    if (expanded) return;
    setTapped(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  return (
    <div
      ref={wrapRef}
      className={`relative w-full ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <form onSubmit={handleSubmit} className="relative flex justify-end">
        <BorderBeam size="md" colorVariant="colorful">
        <div
          onClick={handleCollapsedActivate}
          className={`relative flex items-center h-11 bg-surface-2/70 backdrop-blur-md border border-neutral-500/60 shadow-sm overflow-hidden transition-[width,border-radius,background-color] duration-300 ease-out ${
            expanded
              ? "w-full rounded-2xl bg-surface-2/85 border-neutral-500/60"
              : "w-11 rounded-full cursor-pointer hover:bg-surface-2"
          }`}
        >
          <span className="shrink-0 h-11 w-11 flex items-center justify-center text-text-faint">
            <Search size={16} />
          </span>
          <input
            ref={inputRef}
            type="text"
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
            }}
            onFocus={() => {
              setFocused(true);
              setOpen(true);
            }}
            onBlur={() => setFocused(false)}
            placeholder="Search for something..."
            className={`min-w-0 flex-1 bg-transparent outline-none focus:outline-none focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 text-sm text-text placeholder:text-text-muted pr-3 transition-opacity duration-200 ${
              expanded ? "opacity-100 delay-100" : "opacity-0 pointer-events-none"
            }`}
          />

          {/* Quick action icons: hidden by default, slide in and eat into the
              input's width when the bar is hovered, e.g. the 21st.dev reference. */}
          <div
            className={`shrink-0 flex items-center gap-0.5 overflow-hidden transition-[max-width,opacity] duration-300 ease-out ${
              showQuickActions ? "max-w-[80px] opacity-100 mr-1" : "max-w-0 opacity-0 mr-0"
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showToast("Voice search coming soon.", { type: "info" });
              }}
              className="shrink-0 h-8 w-8 flex items-center justify-center rounded-lg text-text-faint hover:text-text hover:bg-surface-3 transition-colors"
              aria-label="Voice search"
              title="Voice search"
            >
              <Mic size={15} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSubmit?.();
                navigate("/products");
              }}
              className="shrink-0 h-8 w-8 flex items-center justify-center rounded-lg text-text-faint hover:text-text hover:bg-surface-3 transition-colors"
              aria-label="Browse filters"
              title="Browse filters"
            >
              <SlidersHorizontal size={15} />
            </button>
          </div>

          {query && expanded && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="shrink-0 mr-3.5 text-text-faint hover:text-text transition-colors"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
        </BorderBeam>
      </form>

      {expanded && open && suggestions.length > 0 && (
        <div className="absolute z-40 mt-2 w-full card overflow-hidden animate-fade-up">
          {suggestions.map((p) => (
            <button
              key={p.id}
              onClick={() => {
                setOpen(false);
                setTapped(false);
                onSubmit?.();
                navigate(`/products/${p.brandSlug}/${p.slug}`);
              }}
              className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-surface-3 transition-colors border-b border-border-subtle last:border-b-0"
            >
              <span className="text-sm text-text truncate">{p.name}</span>
              <BrandLogo slug={p.brandSlug} name={p.brand} className="h-3 shrink-0" />
            </button>
          ))}
          <button
            onClick={handleSubmit}
            className="w-full px-4 py-2.5 text-left text-xs font-medium text-accent hover:bg-surface-3 transition-colors"
          >
            See all results for "{query}"
          </button>
        </div>
      )}
    </div>
  );
}