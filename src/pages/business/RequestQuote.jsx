import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight, Loader2, CheckCircle2, FileText } from "lucide-react";
import Container from "../../components/common/Container";
import { FormField, Input, Textarea } from "../../components/common/FormField";
import ProductLineItems from "../../components/b2b/ProductLineItems";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { isNotEmpty } from "../../utils/validators";

let rfqCounter = 2245;

export default function RequestQuote() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [projectDetails, setProjectDetails] = useState("");
  const [requiredDate, setRequiredDate] = useState("");
  const [message, setMessage] = useState("");
  const [lines, setLines] = useState([{ productId: "", quantity: 1 }]);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const validLines = lines.filter((l) => l.productId);

  function validate() {
    const next = {};
    if (!isNotEmpty(projectDetails)) next.projectDetails = "Please describe what you're building.";
    if (validLines.length === 0) next.lines = "Add at least one product, or describe it in project details.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isAuthenticated) {
      showToast("Please sign in to submit a quote request.", { type: "info" });
      navigate("/login", { state: { from: "/business/request-quote" } });
      return;
    }
    if (!validate()) return;
    setSubmitting(true);
    window.setTimeout(() => {
      const rfq = { id: `RFQ-${rfqCounter++}`, projectDetails, requiredDate, message, items: validLines };
      setSubmitting(false);
      setResult(rfq);
      showToast(`Quote request ${rfq.id} submitted.`, { type: "success" });
    }, 700);
  }

  if (result) {
    return (
      <Container className="py-16 max-w-lg text-center">
        <CheckCircle2 size={40} className="text-success mx-auto mb-4" />
        <h1 className="text-xl font-semibold text-text mb-2">Quote Request Submitted</h1>
        <p className="text-sm text-text-muted mb-6">
          Reference <span className="font-mono text-text">{result.id}</span> — our sales team will send a formal quotation shortly.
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
        <span className="text-text-muted">Request a Quote</span>
      </nav>

      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-full bg-accent-dim flex items-center justify-center text-accent shrink-0">
          <FileText size={20} />
        </div>
        <h1 className="text-2xl font-semibold text-text tracking-tight">Request a Quote</h1>
      </div>
      <p className="text-sm text-text-muted mb-7">
        For individual products, large quantities, or a complete network solution — tell us what you need.
      </p>

      <form onSubmit={handleSubmit} className="card p-5 sm:p-6 space-y-5">
        <FormField label="Project Details" required error={errors.projectDetails} hint="What are you building? e.g. Branch office rollout, hotel network upgrade">
          <Textarea rows={3} value={projectDetails} onChange={(e) => setProjectDetails(e.target.value)} invalid={!!errors.projectDetails} />
        </FormField>

        <div>
          <p className="text-sm font-medium text-text mb-2.5">Products {errors.lines && <span className="text-error text-xs font-normal">— {errors.lines}</span>}</p>
          <ProductLineItems lines={lines} onChange={setLines} />
        </div>

        <FormField label="Required Date">
          <Input type="date" value={requiredDate} onChange={(e) => setRequiredDate(e.target.value)} />
        </FormField>

        <FormField label="Message" hint="Anything else our sales team should know">
          <Textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
        </FormField>

        <button type="submit" disabled={submitting} className="btn-primary w-full sm:w-auto">
          {submitting ? <><Loader2 size={16} className="animate-spin" /> Submitting…</> : "Submit Quote Request"}
        </button>
      </form>
    </Container>
  );
}
