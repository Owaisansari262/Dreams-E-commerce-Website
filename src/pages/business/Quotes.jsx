import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, FileText, BoxSelect, ChevronDown } from "lucide-react";
import Container from "../../components/common/Container";
import EmptyState from "../../components/common/EmptyState";
import { rfqs, bulkOrders } from "../../data/business";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";

const tabs = ["Quote Requests", "Bulk Orders"];

export default function Quotes() {
  const [tab, setTab] = useState(tabs[0]);
  const [expandedId, setExpandedId] = useState(null);

  return (
    <Container className="py-8 sm:py-10">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Quotes & Orders</span>
      </nav>

      <h1 className="text-2xl font-semibold text-text tracking-tight mb-5">My Quotes & Bulk Orders</h1>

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

      {tab === "Quote Requests" ? (
        rfqs.length === 0 ? (
          <EmptyState icon={FileText} title="No quote requests yet" message="Request a quote for your next project." actionLabel="Request a Quote" actionTo="/business/request-quote" />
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
                    <span className={rfq.status === "Quoted" ? "badge-warning" : rfq.status === "Accepted" ? "badge-success" : "badge-muted"}>{rfq.status}</span>
                    <ChevronDown size={16} className={`text-text-faint transition-transform shrink-0 ${expanded ? "rotate-180" : ""}`} />
                  </button>
                  {expanded && (
                    <div className="px-5 pb-5">
                      <div className="space-y-2 mb-4">
                        {rfq.items.map((it) => {
                          const p = products.find((prod) => prod.id === it.productId);
                          return (
                            <div key={it.productId} className="flex items-center gap-3 text-sm">
                              <BoxSelect size={16} className="text-text-faint shrink-0" />
                              <span className="text-text-muted flex-1">{p?.name}</span>
                              <span className="font-mono text-text-faint">× {it.quantity}</span>
                            </div>
                          );
                        })}
                      </div>
                      {rfq.quote ? (
                        <div className="p-3.5 rounded-md bg-accent-dim/40 border border-accent/30">
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-sm font-medium text-text">Quoted Total</span>
                            <span className="font-mono text-sm font-semibold text-text">{formatPrice(rfq.quote.total)}</span>
                          </div>
                          <p className="text-xs text-text-muted">{rfq.quote.notes}</p>
                          <p className="text-[11px] text-text-faint mt-1.5">Valid until {rfq.quote.validUntil}</p>
                        </div>
                      ) : (
                        <p className="text-xs text-text-faint">Our sales team is preparing your quotation.</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )
      ) : bulkOrders.length === 0 ? (
        <EmptyState icon={FileText} title="No bulk orders yet" message="Submit a bulk order request to get started." actionLabel="Bulk Order Request" actionTo="/business/bulk-order" />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {bulkOrders.map((order) => (
            <div key={order.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text font-medium">{order.id} — {order.company}</p>
                <p className="text-xs text-text-faint mt-0.5">
                  {order.items.length} product line{order.items.length > 1 ? "s" : ""} · Needed by {order.requiredDate}
                </p>
              </div>
              <span className={order.status === "Confirmed" ? "badge-success" : "badge-muted"}>{order.status}</span>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
}
