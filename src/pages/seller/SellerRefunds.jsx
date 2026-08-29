import { useState } from "react";
import { CircleDollarSign } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { refunds as seedRefunds } from "../../data/returns";
import { formatPrice } from "../../utils/formatPrice";
import { useToast } from "../../context/ToastContext";

const statuses = ["Pending", "Processing", "Completed", "Failed"];

function statusCls(status) {
  if (status === "Completed") return "badge-success";
  if (status === "Failed") return "badge-error";
  return "badge-warning";
}

export default function SellerRefunds() {
  const { showToast } = useToast();
  const [refunds, setRefunds] = useState(seedRefunds);

  function updateStatus(id, status) {
    setRefunds((prev) => prev.map((r) => (r.id === id ? { ...r, status, date: status === "Completed" ? new Date().toISOString().slice(0, 10) : r.date } : r)));
    showToast(`Refund ${id} marked ${status}.`, { type: "success" });
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">Refunds</h1>
      <p className="text-sm text-text-muted mb-5">{refunds.length} refund records</p>

      {refunds.length === 0 ? (
        <EmptyState icon={CircleDollarSign} title="No refunds" message="Refunds tied to approved returns will show up here." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-sm min-w-[680px]">
            <thead>
              <tr className="border-b border-border-subtle text-left text-xs text-text-faint uppercase tracking-wide">
                <th className="px-4 py-3 font-medium">Refund</th>
                <th className="px-4 py-3 font-medium">Order</th>
                <th className="px-4 py-3 font-medium">Customer</th>
                <th className="px-4 py-3 font-medium">Amount</th>
                <th className="px-4 py-3 font-medium">Method</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {refunds.map((r) => (
                <tr key={r.id} className="hover:bg-surface-2 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-text">{r.id}</td>
                  <td className="px-4 py-3 text-text-muted text-xs">{r.orderId}</td>
                  <td className="px-4 py-3 text-text-muted text-xs">{r.customer}</td>
                  <td className="px-4 py-3 font-mono text-text">{formatPrice(r.amount)}</td>
                  <td className="px-4 py-3 text-text-muted text-xs">{r.method}</td>
                  <td className="px-4 py-3">
                    <select
                      value={r.status}
                      onChange={(e) => updateStatus(r.id, e.target.value)}
                      className={`${statusCls(r.status)} bg-transparent border-0 outline-none cursor-pointer`}
                    >
                      {statuses.map((s) => <option key={s} value={s} className="bg-surface-2 text-text">{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
