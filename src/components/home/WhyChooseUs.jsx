import { ShieldCheck, Truck, Headset, Boxes } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const points = [
  {
    icon: ShieldCheck,
    title: "Genuine & Warrantied",
    desc: "100% authentic products from authorized distribution, with manufacturer-backed warranty on every order.",
  },
  {
    icon: Boxes,
    title: "Retail to Bulk",
    desc: "Buy a single access point or a 500-unit rollout — the same catalog, with tiered pricing for partners.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    desc: "Fast, tracked delivery across Pakistan, with dedicated logistics for large B2B and project orders.",
  },
  {
    icon: Headset,
    title: "Technical Support",
    desc: "Pre-sales configuration guidance and post-sales RMA support from engineers who know the gear.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-20 bg-surface/40 border-y border-border-subtle">
      <Container>
        <SectionHeading eyebrow="Why Dreams Network" title="Built for how businesses actually buy" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {points.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card p-5">
              <div className="w-10 h-10 rounded-md bg-accent-dim flex items-center justify-center text-accent mb-4">
                <Icon size={19} />
              </div>
              <h3 className="text-sm font-semibold text-text mb-1.5">{title}</h3>
              <p className="text-xs text-text-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
