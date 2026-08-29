import { useState } from "react";
import { RotateCcw, BoxSelect } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { returnRequests as seedReturns, returnStatusFlow } from "../../data/returns";
import { products } from "../../data/products";
import { useToast } from "../../context/ToastContext";

function statusCls(status) {
  if (status === "Refunded") return "badge-success";
  if (status === "Rejected") return "badge-error";
  if (status === "Pending Review") return "badge-warning";
  return "badge-muted";
}

export default function SellerReturns() {
  const { showToast } = useToast();
  const [returns, setReturns] = useState(seedReturns);

  function updateStatus(id, status) {
    setReturns((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    showToast(`Return ${id} updated to ${status}.`, { type: "success" });
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Return Requests</h1>
      <p className="text-sm text-text-muted mb-5">{returns.length} return requests</p>

      {returns.length === 0 ? (
        <EmptyState icon={RotateCcw} title="No return requests" message="Customer return requests will show up here." />
      ) : (
        <div className="space-y-4">
          {returns.map((r) => {
            const product = products.find((p) => p.id === r.productId);
            return (
              <div key={r.id} className="card p-5">
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-11 h-11 shrink-0 rounded-md bg-surface-3 border border-border flex items-center justify-center">
                      <BoxSelect size={18} className="text-text-faint" strokeWidth={1.2} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text">{r.id} — {product?.name}</p>
                      <p className="text-xs text-text-faint mt-0.5">Order {r.orderId} · {r.customer} · Qty {r.quantity}</p>
                      <p className="text-xs text-text-muted mt-1.5"><span className="text-text">{r.reason}:</span> {r.description}</p>
                    </div>
                  </div>
                  <span className={statusCls(r.status)}>{r.status}</span>
                </div>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border-subtle">
                  <span className="text-xs text-text-faint">Update status:</span>
                  <select
                    value={r.status}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                    className="h-8 px-2.5 rounded-md bg-surface-2 border border-border text-xs text-text outline-none"
                  >
                    {returnStatusFlow.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
