import ProductListing from "./ProductListing";
import { products } from "../../data/products";

export default function Products() {
  return (
    <ProductListing
      title="All Products"
      subtitle="Networking, wireless, fiber, security and communication equipment."
      breadcrumbs={[{ label: "Products" }]}
      baseProducts={products}
    />
  );
}
