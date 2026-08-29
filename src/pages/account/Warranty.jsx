import { Link } from "react-router-dom";
import { ShieldCheck, BoxSelect } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { warrantyRecords } from "../../data/support";
import { products } from "../../data/products";

export default function Warranty() {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-text tracking-tight mb-5">Warranty</h1>

      {warrantyRecords.length === 0 ? (
        <EmptyState icon={ShieldCheck} title="No warranty records" message="Warranty coverage will appear here after your first purchase." />
      ) : (
        <div className="space-y-4">
          {warrantyRecords.map((record) => {
            const product = products.find((p) => p.id === record.productId);
            return (
              <div key={record.id} className="card p-5 flex flex-col sm:flex-row gap-4 sm:items-center">
                <div className="w-14 h-14 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                  <BoxSelect size={22} className="text-text-faint" strokeWidth={1.2} />
                </div>
                <div className="flex-1 min-w-0">
                  <Link to={product ? `/products/${product.brandSlug}/${product.slug}` : "#"} className="text-sm font-medium text-text hover:text-accent transition-colors">
                    {product?.name}
                  </Link>
                  <p className="text-xs text-text-faint mt-1 font-mono">Serial: {record.serialNumber}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-text-muted">
                    <span>Purchased: {record.purchaseDate}</span>
                    <span>Coverage: {record.warrantyPeriod}</span>
                    <span>Expires: {record.expiresOn}</span>
                  </div>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
                  <span className={record.status === "Active" ? "badge-success" : "badge-muted"}>{record.status}</span>
                  <Link to="/account/support" className="btn-secondary text-xs py-1.5 px-3">
                    Create Warranty Claim
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
