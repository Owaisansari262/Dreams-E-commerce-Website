import { useState } from "react";
import { Plus, LifeBuoy, ChevronDown } from "lucide-react";
import EmptyState from "../../components/common/EmptyState";
import { FormField, Input, Select, Textarea } from "../../components/common/FormField";
import { supportTickets as initialTickets, ticketCategories } from "../../data/support";
import { useToast } from "../../context/ToastContext";
import { isNotEmpty } from "../../utils/validators";

const emptyForm = { subject: "", category: ticketCategories[0], message: "" };
let ticketCounter = 3392;

export default function Support() {
  const { showToast } = useToast();
  const [tickets, setTickets] = useState(initialTickets);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [expandedId, setExpandedId] = useState(null);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit() {
    const next = {};
    if (!isNotEmpty(form.subject)) next.subject = "Subject is required.";
    if (!isNotEmpty(form.message)) next.message = "Please describe your issue.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const ticket = {
      id: `TCK-${ticketCounter++}`,
      subject: form.subject,
      category: form.category,
      status: "Open",
      createdAt: new Date().toLocaleString("en-PK"),
      messages: [{ from: "customer", text: form.message, date: new Date().toLocaleString("en-PK") }],
    };
    setTickets((prev) => [ticket, ...prev]);
    setForm(emptyForm);
    setShowForm(false);
    showToast(`Ticket ${ticket.id} submitted — our team will respond shortly.`, { type: "success" });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-2xl font-semibold text-text tracking-tight">Support Tickets</h1>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary text-sm py-2 px-3.5">
            <Plus size={15} /> New Ticket
          </button>
        )}
      </div>

      {showForm && (
        <div className="card p-5 mb-6">
          <h2 className="text-sm font-semibold text-text mb-4">Create Support Ticket</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-4">
            <FormField label="Subject" required error={errors.subject}>
              <Input value={form.subject} onChange={(e) => update("subject", e.target.value)} invalid={!!errors.subject} placeholder="Brief summary of your issue" />
            </FormField>
            <FormField label="Category" required>
              <Select value={form.category} onChange={(e) => update("category", e.target.value)}>
                {ticketCategories.map((c) => <option key={c} value={c}>{c}</option>)}
              </Select>
            </FormField>
          </div>
          <FormField label="Message" required error={errors.message}>
            <Textarea rows={4} value={form.message} onChange={(e) => update("message", e.target.value)} invalid={!!errors.message} placeholder="Describe your issue in detail…" />
          </FormField>
          <div className="flex gap-3 mt-4">
            <button onClick={handleSubmit} className="btn-primary">Submit Ticket</button>
            <button onClick={() => setShowForm(false)} className="btn-ghost border border-border">Cancel</button>
          </div>
        </div>
      )}

      {tickets.length === 0 ? (
        <EmptyState icon={LifeBuoy} title="No support tickets" message="Need help? Create a ticket and our team will respond." actionLabel="New Ticket" onAction={() => setShowForm(true)} />
      ) : (
        <div className="card divide-y divide-border-subtle">
          {tickets.map((ticket) => {
            const expanded = expandedId === ticket.id;
            return (
              <div key={ticket.id}>
                <button
                  onClick={() => setExpandedId(expanded ? null : ticket.id)}
                  className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-surface-2 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text font-medium">{ticket.subject}</p>
                    <p className="text-xs text-text-faint mt-0.5">{ticket.id} · {ticket.category} · {ticket.createdAt}</p>
                  </div>
                  <span className={ticket.status === "Resolved" || ticket.status === "Closed" ? "badge-success" : "badge-warning"}>{ticket.status}</span>
                  <ChevronDown size={16} className={`text-text-faint transition-transform shrink-0 ${expanded ? "rotate-180" : ""}`} />
                </button>
                {expanded && (
                  <div className="px-5 pb-5 space-y-3">
                    {ticket.messages.map((m, i) => (
                      <div key={i} className={`max-w-md p-3 rounded-md text-sm ${m.from === "customer" ? "bg-surface-3 ml-auto text-text" : "bg-accent-dim/40 text-text"}`}>
                        <p>{m.text}</p>
                        <p className="text-[10px] text-text-faint mt-1.5">{m.date}</p>
                      </div>
                    ))}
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
