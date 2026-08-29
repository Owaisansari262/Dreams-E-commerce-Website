import { Link } from "react-router-dom";
import { Home, Building2, Landmark, School, Hotel, Factory, ArrowRight } from "lucide-react";
import Container from "../common/Container";

const types = [
  { label: "Home", icon: Home },
  { label: "Small Office", icon: Building2 },
  { label: "Enterprise", icon: Landmark },
  { label: "School", icon: School },
  { label: "Hotel", icon: Hotel },
  { label: "Factory", icon: Factory },
];

export default function BuildNetworkTeaser() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="card p-6 sm:p-10 grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <p className="label-eyebrow mb-3">Not sure where to start?</p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight mb-3">
              Build Your Network
            </h2>
            <p className="text-text-muted text-sm sm:text-base max-w-lg mb-6">
              Tell us what you're setting up and how many users you have — we'll
              recommend a complete equipment list and estimated budget.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {types.map(({ label, icon: Icon }) => (
                <span
                  key={label}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-surface-3 border border-border text-xs text-text-muted"
                >
                  <Icon size={13} /> {label}
                </span>
              ))}
            </div>
          </div>
          <Link to="/solutions/build-network" className="btn-primary shrink-0 whitespace-nowrap">
            Start Building <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
