import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Loader2, CheckCircle2, Package } from "lucide-react";
import Container from "../../components/common/Container";
import { FormField, Input, Textarea } from "../../components/common/FormField";
import ProductLineItems from "../../components/b2b/ProductLineItems";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { products } from "../../data/products";
import { formatPrice } from "../../utils/formatPrice";
import { isNotEmpty } from "../../utils/validators";

let boCounter = 1181;

export default function BulkOrder() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [company, setCompany] = useState(user?.businessName || "");
  const [requiredDate, setRequiredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState([{ productId: "", quantity: 10 }]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const validLines = lines.filter((l) => l.productId);
  const estimatedTotal = validLines.reduce((sum, l) => {
    const p = products.find((prod) => prod.id === l.productId);
    return sum + (p ? p.discountPrice * l.quantity : 0);
  }, 0);

  function validate() {
    const next = {};
    if (!isNotEmpty(company)) next.company = "Company name is required.";
    if (validLines.length === 0) next.lines = "Add at least one product.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast("Please sign in to submit a bulk order request.", { type: "info" });
      navigate("/login", { state: { from: "/business/bulk-order" } });
      return;
    }
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      const order = { id: `BO-${boCounter++}`, company, requiredDate, notes, items: validLines };
      setSubmitting(false);
      setResult(order);
      showToast(`Bulk order request ${order.id} submitted.`, { type: "success" });
    }, 700);
  }

  if (result) {
    return (
      <Container className="py-16 max-w-lg text-center">
        <CheckCircle2 size={40} className="text-success mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-text mb-2">Bulk Order Request Submitted</h1>
        <p className="text-sm text-text-muted mb-6">
          Reference <span className="font-mono text-text">{result.id}</span> — our sales team will confirm pricing and availability shortly.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/business/quotes" className="btn-primary">View My Requests</Link>
          <Link to="/products" className="btn-ghost border border-border">Continue Shopping</Link>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-8 sm:py-10 max-w-2xl">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Bulk Orders</span>
      </nav>

      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-accent-dim flex items-center justify-center text-accent shrink-0">
          <Package size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Bulk Order Request</h1>
      </div>
      <p className="text-sm text-text-muted mb-7">
        Buying 10, 50, 100+ units? Submit your requirements and our team will confirm the best pricing.
      </p>

      <form onSubmit={handleSubmit} className="card p-5 sm:p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField label="Company Name" required error={errors.company}>
            <Input value={company} onChange={(e) => setCompany(e.target.value)} invalid={!!errors.company} />
          </FormField>
          <FormField label="Required Date" hint="When do you need delivery?">
            <Input type="date" value={requiredDate} onChange={(e) => setRequiredDate(e.target.value)} />
          </FormField>
        </div>

        <div>
          <p className="text-sm font-medium text-text mb-2.5">Products & Quantities {errors.lines && <span className="text-error text-xs font-normal">— {errors.lines}</span>}</p>
          <ProductLineItems lines={lines} onChange={setLines} />
        </div>

        <FormField label="Additional Requirements" hint="Delivery location, installation needs, etc.">
          <Textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
        </FormField>

        {estimatedTotal > 0 && (
          <div className="flex items-center justify-between p-3.5 rounded-md bg-surface-2 border border-border">
            <span className="text-sm text-text-muted">Estimated total (list price)</span>
            <span className="font-mono text-sm font-semibold text-text">{formatPrice(estimatedTotal)}</span>
          </div>
        )}

        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : "Request Bulk Quote"}
        </button>
      </form>
    </Container>
  );
}
