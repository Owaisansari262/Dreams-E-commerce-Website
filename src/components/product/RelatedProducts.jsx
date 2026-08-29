import ProductCard from "./ProductCard";

export default function RelatedProducts({ title = "Related Products", products }) {
  if (!products.length) return null;
  return (
    <div>
      <h2 className="text-lg font-semibold text-text mb-4">{title}</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
