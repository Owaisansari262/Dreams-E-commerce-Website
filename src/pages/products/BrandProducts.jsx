import { useParams } from "react-router-dom";
import ProductListing from "./ProductListing";
import { products } from "../../data/products";
import { brands } from "../../data/brands";

export default function BrandProducts() {
  const { slug } = useParams();
  const brand = brands.find((b) => b.slug === slug);
  const scoped = products.filter((p) => p.brandSlug === slug);

  return (
    <ProductListing
      title={brand?.name || "Brand"}
      subtitle={`Browse ${scoped.length} products from ${brand?.name || "this brand"}.`}
      breadcrumbs={[
        { label: "Brands", to: "/brands" },
        { label: brand?.name || "Brand" },
      ]}
      baseProducts={scoped}
    />
  );
}
