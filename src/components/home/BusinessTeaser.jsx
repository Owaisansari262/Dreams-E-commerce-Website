import { Link } from "react-router-dom";
import { ArrowRight, Percent, FileSpreadsheet, Users } from "lucide-react";
import Container from "../common/Container";

const perks = [
  { icon: Percent, text: "Tiered partner pricing" },
  { icon: FileSpreadsheet, text: "Business invoices & statements" },
  { icon: Users, text: "Dedicated account support" },
];

export default function BusinessTeaser() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-lg border border-border bg-gradient-to-br from-surface-2 to-surface-3 p-8 sm:p-12">
          <div className="max-w-2xl">
            <p className="label-eyebrow mb-3">For Resellers, Integrators & Enterprises</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mb-4">
              Partner with Dreams Network
            </h2>
            <p className="text-text-muted text-sm sm:text-base mb-6 max-w-lg">
              Get approved for partner pricing, place bulk orders, and manage
              quotes, invoices and account statements from one dashboard.
            </p>
            <div className="flex flex-wrap gap-4 mb-7">
              {perks.map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-2 text-xs text-text-muted">
                  <Icon size={14} className="text-accent" /> {text}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/business/become-partner" className="btn-primary">
                Become a Partner <ArrowRight size={16} />
              </Link>
              <Link to="/business/bulk-order" className="btn-secondary">
                Place a Bulk Order
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
