import { ShieldCheck, Truck, Headset, Boxes } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import AccordionGallery from "./AccordionGallery";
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
    <section className="relative py-16 sm:py-20 bg-[#F3EFE9] border-b border-border-subtle">
      {/* Cracked/torn-edge divider at the top of the section — same treatment
          used on BrandShowcase. Colored cream (this section's own bg) rather
          than Testimonials' dark bg — the dark fill left a flat black band
          above the jagged edge instead of blending cleanly. */}
      <svg
        className="absolute top-0 left-0 w-full h-[42px] sm:h-[56px] text-[#F3EFE9] z-20"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,0 L0,18 L70,28 L140,8 L205,24 L270,4 L330,32 L395,14 L460,36 L520,10 L585,26 L645,6 L710,30 L775,16 L840,38 L905,12 L965,28 L1030,4 L1095,32 L1155,14 L1220,26 L1280,8 L1345,30 L1440,16 L1440,0 Z" />
      </svg>

      <Container>
        <SectionHeading
          eyebrow="Why Dreams Network"
          title="Built for how businesses actually buy"
          titleClassName="font-vacation font-normal"
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: accordion feature panels — expand on hover to reveal
              icon + title + description, matching the existing card look */}
          <div className="w-full">
            <AccordionGallery
              items={points.map(({ icon, title, desc }) => ({ icon, title, desc }))}
              defaultIndex={0}
              height={320}
              gap={12}
              radius={16}
              expandRatio={0.46}
              trigger="hover"
            />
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
                console.log("Subscribe:", email);
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}