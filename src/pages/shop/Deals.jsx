import ProductListing from "../products/ProductListing";
import { getHotDeals } from "../../data/products";

export default function Deals() {
  return (
    <ProductListing
      title="Hot Deals"
      subtitle="The steepest discounts across the catalog right now."
      breadcrumbs={[{ label: "Deals" }]}
      baseProducts={getHotDeals()}
    />
  );
}
