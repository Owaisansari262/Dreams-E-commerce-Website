import { useState } from "react";
import { ChevronDown, BoxSelect, FileText } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { FormField, Input, Textarea } from "../../components/common/FormField";
import { rfqs as seedRfqs, bulkOrders } from "../../data/business";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import { useToast } from "../../context/ToastContext";

const tabs = ["RFQs", "Bulk Orders"];

export default function SellerRFQs() {
  const { showToast } = useToast();
  const [tab, setTab] = useState(tabs[0]);
  const [rfqs, setRfqs] = useState(seedRfqs);
  const [expandedId, setExpandedId] = useState(null);
  const [quoteForm, setQuoteForm] = useState({ total: "", notes: "", validUntil: "" });

  function sendQuote(id) {
    if (!quoteForm.total) {
      showToast("Enter a quoted total before sending.", { type: "error" });
      return;
    }
    setRfqs((prev) =>
      prev.map((r) =>
        r.id === id
          ? { ...r, status: "Quoted", quote: { total: Number(quoteForm.total), notes: quoteForm.notes, validUntil: quoteForm.validUntil || "—" } }
          : r
      )
    );
    showToast(`Quote sent for ${id}.`, { type: "success" });
    setQuoteForm({ total: "", notes: "", validUntil: "" });
  }

  return (
    <div>
      <h1 className="text-xl font-semibold text-text tracking-tight mb-1">RFQs & Bulk Orders</h1>
      <p className="text-sm text-text-muted mb-5">Review business requests and send quotations.</p>

      <div className="flex items-center gap-2 mb-5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              tab === t ? "bg-accent text-bg" : "bg-surface-2 text-text-muted hover:text-text border border-border"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "RFQs" ? (
        rfqs.length === 0 ? (
          <EmptyState icon={FileText} title="No RFQs" message="Business quote requests will show up here." />
        ) : (
          <div className="card divide-y divide-border-subtle">
            {rfqs.map((rfq) => {
              const expanded = expandedId === rfq.id;
              return (
                <div key={rfq.id}>
                  <button onClick={() => setExpandedId(expanded ? null : rfq.id)} className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-surface-2 transition-colors">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-text font-medium">{rfq.id}</p>
                      <p className="text-xs text-text-faint mt-0.5 truncate">{rfq.projectDetails}</p>
                    </div>
                    <span className={rfq.status === "Quoted" ? "badge-warning" : "badge-muted"}>{rfq.status}</span>
                    <ChevronDown size={16} className={`text-text-faint transition-transform shrink-0 ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  {expanded && (
                    <div className="px-5 pb-5">
                      <div className="space-y-2 mb-4">
                        {rfq.items.map((it) => {
                          const p = products.find((prod) => prod.id === it.productId);
                          return (
                            <div key={it.productId} className="flex items-center gap-2.5 text-sm">
                              <BoxSelect size={15} className="text-text-faint shrink-0" />
                              <span className="text-text-muted flex-1">{p?.name}</span>
                              <span className="font-mono text-text-faint">× {it.quantity}</span>
                            </div>
                          );
                        })}
                      </div>

                      {rfq.quote ? (
                        <div className="p-3.5 rounded-md bg-accent-dim/40 border border-accent/30">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-text">Quote Sent</span>
                            <span className="font-mono text-sm font-semibold text-text">{formatPrice(rfq.quote.total)}</span>
                          </div>
                          <p className="text-xs text-text-muted">{rfq.quote.notes}</p>
                        </div>
                      ) : (
                        <div className="grid sm:grid-cols-3 gap-3 items-end">
                          <FormField label="Quoted Total (Rs.)">
                            <Input type="number" value={quoteForm.total} onChange={(e) => setQuoteForm((p) => ({ ...p, total: e.target.value }))} />
                          </FormField>
                          <FormField label="Valid Until">
                            <Input type="date" value={quoteForm.validUntil} onChange={(e) => setQuoteForm((p) => ({ ...p, validUntil: e.target.value }))} />
                          </FormField>
                          <button onClick={() => sendQuote(rfq.id)} className="btn-primary h-11">Send Quote</button>
                          <FormField label="Notes" className="sm:col-span-3">
                            <Textarea rows={2} value={quoteForm.notes} onChange={(e) => setQuoteForm((p) => ({ ...p, notes: e.target.value }))} />
                          </FormField>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : bulkOrders.length === 0 ? (
        <EmptyState icon={FileText} title="No bulk orders" message="Bulk order requests will show up here." />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {bulkOrders.map((order) => (
            <div key={order.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text font-medium">{order.id} — {order.company}</p>
                <p className="text-xs text-text-faint mt-0.5">{order.items.length} line items · Needed by {order.requiredDate}</p>
              </div>
              <span className={order.status === "Confirmed" ? "badge-success" : "badge-muted"}>{order.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
