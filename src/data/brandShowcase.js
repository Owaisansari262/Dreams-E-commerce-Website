// Content for the homepage "Brand Showcase" scroll section (BrandShowcase.jsx).
// One object per brand — to add another brand later, just append a new
// entry here with the next `index` string; the component automatically
// lays out however many entries this array contains, no code changes
// needed.
//
// Images reused from the existing product-cutout photography (transparent
// PNGs) so each brand is represented by one of its real products already
// in the catalog.
import udmPro from "../assets/products-cutout/unifi-dream-machine-pro-1.png";
import crs326 from "../assets/products-cutout/mikrotik-crs326-1.png";
import ptp670 from "../assets/products-cutout/cambium-ptp670-2.png";
import gxp2170 from "../assets/products-cutout/grandstream-gxp2170-1.png";

export const brandShowcase = [
  {
    id: "ubiquiti",
    index: "01",
    eyebrow: "Enterprise Networking",
    highlight: "Ubiquiti.",
    titleLine: "Built For Scale.",
    description:
      "From the UniFi Dream Machine Pro to enterprise access points, Ubiquiti powers reliable networks for homes, offices, and campuses — all managed from a single clean dashboard.",
    image: udmPro,
    accent: "#0AA5E0",
    href: "/brands/ubiquiti",
  },
  {
    id: "mikrotik",
    index: "02",
    eyebrow: "Routing & Switching",
    highlight: "MikroTik.",
    titleLine: "Power, Unpriced.",
    description:
      "RouterOS-driven switches and routers built for network engineers who want full control. Carrier-grade routing, Layer 3 switching, and SFP+ uplinks at a fraction of the usual cost.",
    image: crs326,
    accent: "#F59E0B",
    href: "/brands/mikrotik",
  },
  {
    id: "cambium",
    index: "03",
    eyebrow: "Wireless Backhaul",
    highlight: "Cambium.",
    titleLine: "Signal, Uninterrupted.",
    description:
      "Point-to-point radios engineered for outdoor reliability — licensed and unlicensed backhaul links that keep towers, campuses, and remote sites connected over long distances.",
    image: ptp670,
    accent: "#059669",
    href: "/brands/cambium",
  },
  {
    id: "grandstream",
    index: "04",
    eyebrow: "Business Communication",
    highlight: "Grandstream.",
    titleLine: "Every Call, Clear.",
    description:
      "Gigabit IP phones and PoE-ready desk sets built for busy front desks and call centers, with crisp color displays and rock-solid multi-line SIP performance.",
    image: gxp2170,
    accent: "#DC2626",
    href: "/brands/grandstream",
  },
];