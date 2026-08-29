import { useSearchParams } from "react-router-dom";
import ProductListing from "../products/ProductListing";
import { products } from "../../data/products";

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const scoped = q
    ? products.filter((p) =>
        [p.name, p.brand, p.model, p.sku, p.category, ...(p.tags || [])]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : [];

  return (
    <ProductListing
      title={q ? `Search results for "${q}"` : "Search"}
      subtitle={q ? `${scoped.length} products matched your search.` : "Enter a search term to find products."}
      breadcrumbs={[{ label: "Search" }]}
      baseProducts={scoped}
    />
  );
}
