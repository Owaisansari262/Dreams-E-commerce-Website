import { useState } from "react";
import { Star, MessageSquare, Check, X, EyeOff } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { moderationReviews as seedReviews } from "../../data/sellerReviews";
import { products } from "../../data/products";
import { useToast } from "../../context/ToastContext";

function statusCls(status) {
  if (status === "Approved") return "badge-success";
  if (status === "Hidden") return "badge-muted";
  return "badge-warning";
}

export default function SellerReviews() {
  const { showToast } = useToast();
  const [reviews, setReviews] = useState(seedReviews);

  function updateStatus(id, status) {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Review ${status.toLowerCase()}.`, { type: "success" });
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Reviews</h1>
      <p className="text-sm text-text-muted mb-5">{reviews.length} reviews to moderate</p>

      {reviews.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No reviews yet" message="Customer reviews will show up here for moderation." />
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => {
            const product = products.find((p) => p.id === r.productId);
            return (
              <div key={r.id} className="card p-5">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={13} className={i < r.rating ? "text-warning fill-warning" : "text-border"} />
                      ))}
                    </div>
                    <p className="text-sm font-medium text-text">{r.title}</p>
                    <p className="text-xs text-text-faint mt-0.5">{r.customer} · {product?.name} · {r.date}</p>
                  </div>
                  <span className={statusCls(r.status)}>{r.status}</span>
                </div>
                <p className="text-sm text-text-muted mb-4">{r.comment}</p>
                {r.status === "Pending" && (
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateStatus(r.id, "Approved")} className="btn-secondary text-xs py-1.5 px-3">
                      <Check size={13} /> Approve
                    </button>
                    <button onClick={() => updateStatus(r.id, "Hidden")} className="btn-ghost text-xs py-1.5 px-3 border border-border">
                      <EyeOff size={13} /> Hide
                    </button>
                    <button onClick={() => updateStatus(r.id, "Rejected")} className="btn-ghost text-xs py-1.5 px-3 border border-border hover:text-error">
                      <X size={13} /> Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
