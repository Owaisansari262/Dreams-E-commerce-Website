import { ShieldCheck, Truck, Headset, Boxes } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Stack from "./Stack";
import CurvedInput from "./CurvedInput";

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

export default function WhyChooseUsNewsletter() {
  return (
    <section className="py-16 sm:py-20 bg-[#F3EFE9] border-y border-border-subtle">
      <Container>
        <SectionHeading
          eyebrow="Why Dreams Network"
          title="Built for how businesses actually buy"
          titleClassName="font-vacation font-normal"
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: draggable feature card stack */}
          <div className="flex justify-center">
            <div style={{ width: 380, height: 300 }}>
              <Stack
                randomRotation
                sensitivity={150}
                sendToBackOnClick
                cards={points.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="card w-full h-full flex flex-col justify-center gap-4 rounded-2xl border border-border bg-surface-2 p-6 shadow-card"
                  >
                    <div className="w-10 h-10 rounded-md bg-accent-dim flex items-center justify-center text-accent">
                      <Icon size={19} />
                    </div>
                    <h3 className="text-sm font-semibold text-text mb-1.5">{title}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">{desc}</p>
                  </div>
                ))}
              />
            </div>
          </div>

          {/* Right: newsletter signup */}
          <div className="card p-8 sm:p-12 flex flex-col items-center text-center">
            <p className="label-eyebrow mb-3">Stay Updated</p>
            <h2 className="font-vacation font-normal text-2xl sm:text-3xl text-text tracking-tight mb-3">
              Deals, new arrivals & buying guides
            </h2>
            <p className="text-text-muted text-sm mb-8">
              One email a week. No spam — unsubscribe anytime.
            </p>
            <CurvedInput
              theme="light"
              bend={22}
              width="100%"
              height={54}
              cornerRadius={10}
              showIcon={false}
              placeholder="you@company.com"
              buttonText="Subscribe"
              backgroundColor="#ffffff"
              textColor="#141416"
              placeholderColor="#8A8F98"
              borderColor="#E4E4E7"
              buttonColor="#1E3A5F"
              buttonTextColor="#ffffff"
              shadowSize="none"
              className="max-w-md"
              onSubmit={(email) => {
                // TODO: wire up to the real newsletter subscription endpoint
                console.log("Subscribe:", email);
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}