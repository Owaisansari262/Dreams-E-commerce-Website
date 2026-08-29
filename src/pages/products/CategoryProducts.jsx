import { useParams } from "react-router-dom";
import ProductListing from "./ProductListing";
import { products } from "../../data/products";
import { categoryGroupMap, categoryLabels } from "../../data/categories";

export default function CategoryProducts() {
  const { category, subcategory } = useParams();
  const label = categoryLabels[category] || category?.replace(/-/g, " ");

  let scoped;
  if (categoryGroupMap[category]) {
    scoped = products.filter((p) => categoryGroupMap[category].includes(p.categorySlug));
  } else {
    scoped = products.filter((p) => p.categorySlug === category);
  }

  // Subcategory (e.g. /categories/networking/routers) narrows further when
  // the slug matches a real product category; otherwise we keep the parent
  // group's results rather than showing a dead end.
  if (subcategory) {
    const narrowed = products.filter((p) => p.categorySlug === subcategory);
    if (narrowed.length > 0) scoped = narrowed;
  }

  const displayLabel = categoryLabels[subcategory] || label;

  return (
    <ProductListing
      title={displayLabel}
      subtitle={`Browse ${scoped.length} products in ${displayLabel}.`}
      breadcrumbs={[
        { label: "Products", to: "/products" },
        { label: displayLabel },
      ]}
      baseProducts={scoped}
    />
  );
}
