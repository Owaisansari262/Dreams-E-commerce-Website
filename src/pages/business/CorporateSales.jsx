import { Link } from "react-router-dom";
import { ChevronRight, Phone, Mail, Building2, ShieldCheck, Truck, Headset } from "lucide-react";
import Container from "../../components/common/Container";

const perks = [
  { icon: Building2, title: "Dedicated Account Manager", desc: "A single point of contact for procurement, quotes and support." },
  { icon: ShieldCheck, title: "Extended Warranty Options", desc: "Enterprise-grade warranty and priority RMA handling." },
  { icon: Truck, title: "Project-Based Delivery", desc: "Phased delivery schedules for multi-site rollouts." },
  { icon: Headset, title: "Priority Technical Support", desc: "Faster response times for business-critical deployments." },
];

export default function CorporateSales() {
  return (
    <Container className="py-8 sm:py-10 max-w-3xl">
      <nav className="flex items-center gap-1.5 text-xs text-text-faint mb-6">
        <Link to="/" className="hover:text-accent">Home</Link>
        <ChevronRight size={12} />
        <span className="text-text-muted">Corporate Sales</span>
      </nav>

      <h1 className="text-2xl font-semibold text-text tracking-tight mb-2">Corporate Sales</h1>
      <p className="text-sm text-text-muted mb-8">
        Enterprise, government and large-scale deployments get a dedicated sales process — from network design to phased rollout.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {perks.map((p) => (
          <div key={p.title} className="card p-5">
            <p.icon size={20} className="text-accent mb-3" />
            <p className="text-sm font-semibold text-text mb-1">{p.title}</p>
            <p className="text-xs text-text-faint">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <p className="text-sm font-semibold text-text mb-1">Talk to Corporate Sales</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-5 mt-2 text-sm text-text-muted">
            <span className="flex items-center gap-2"><Phone size={14} className="text-accent" /> 021-111-000-000</span>
            <span className="flex items-center gap-2"><Mail size={14} className="text-accent" /> corporate@dreamsnetwork.pk</span>
          </div>
        </div>
        <Link to="/business/request-quote" className="btn-primary shrink-0">Request a Quote</Link>
      </div>
    </Container>
  );
}
