// Central navigation config — drives Header, MegaMenu, MobileNavbar, Footer.
// Editing this file changes the site nav everywhere it's used.

export const productMegaMenu = [
  {
    id: "networking",
    label: "Networking",
    slug: "networking",
    items: [
      { label: "Routers", slug: "routers" },
      { label: "Switches", slug: "switches" },
      { label: "Hubs", slug: "hubs" },
      { label: "Access Points", slug: "access-points" },
      { label: "Firewalls", slug: "firewalls" },
      { label: "Gateways", slug: "gateways" },
      { label: "Network Controllers", slug: "network-controllers" },
      { label: "Network Accessories", slug: "network-accessories" },
    ],
  },
  {
    id: "wireless",
    label: "Wireless",
    slug: "wireless",
    items: [
      { label: "Indoor WiFi", slug: "indoor-wifi" },
      { label: "Outdoor WiFi", slug: "outdoor-wifi" },
      { label: "PTP", slug: "ptp" },
      { label: "PMP", slug: "pmp" },
      { label: "Wireless CPE", slug: "wireless-cpe" },
      { label: "Antennas", slug: "antennas" },
    ],
  },
  {
    id: "fiber",
    label: "Fiber",
    slug: "fiber",
    items: [
      { label: "OLT", slug: "olt" },
      { label: "ONU", slug: "onu" },
      { label: "SFP", slug: "sfp" },
      { label: "SFP+", slug: "sfp-plus" },
      { label: "Fiber Accessories", slug: "fiber-accessories" },
    ],
  },
  {
    id: "communication",
    label: "Communication",
    slug: "communication",
    items: [
      { label: "IP Phones", slug: "ip-phones" },
      { label: "VoIP", slug: "voip" },
      { label: "PBX", slug: "pbx" },
      { label: "Gateways", slug: "voip-gateways" },
    ],
  },
  {
    id: "security",
    label: "Security",
    slug: "security",
    items: [
      { label: "CCTV", slug: "cctv" },
      { label: "NVR", slug: "nvr" },
      { label: "Cameras", slug: "cameras" },
      { label: "Access Control", slug: "access-control" },
    ],
  },
  {
    id: "accessories",
    label: "Accessories",
    slug: "accessories",
    items: [
      { label: "Ethernet Cables", slug: "ethernet-cables" },
      { label: "Patch Cords", slug: "patch-cords" },
      { label: "PoE Injectors", slug: "poe-injectors" },
      { label: "Power Supplies", slug: "power-supplies" },
      { label: "Rack Mounts", slug: "rack-mounts" },
      { label: "Adapters", slug: "adapters" },
    ],
  },
];

export const businessMenu = [
  { label: "Become a Partner", to: "/business/become-partner" },
  { label: "Partner Login", to: "/business/partner-login" },
  { label: "Bulk Orders", to: "/business/bulk-order" },
  { label: "Request a Quote", to: "/business/request-quote" },
  { label: "Corporate Sales", to: "/business/corporate-sales" },
];

export const supportMenu = [
  { label: "Technical Support", to: "/support" },
  { label: "Warranty", to: "/support/warranty" },
  { label: "RMA", to: "/support/rma" },
  { label: "FAQs", to: "/support/faqs" },
  { label: "Contact", to: "/support/contact" },
];

export const resourcesMenu = [
  { label: "Blog", to: "/resources/blog" },
  { label: "Buying Guides", to: "/resources/buying-guides" },
  { label: "Product Guides", to: "/resources/product-guides" },
  { label: "Downloads", to: "/resources/downloads" },
  { label: "Case Studies", to: "/resources/case-studies" },
  { label: "Events", to: "/resources/events" },
];

export const headerPrimaryLinks = [
  { label: "Products", type: "mega", key: "products" },
  { label: "Solutions", to: "/solutions" },
  { label: "Brands", to: "/brands" },
  { label: "Deals", to: "/deals" },
  { label: "Business", type: "dropdown", items: businessMenu },
  { label: "Support", type: "dropdown", items: supportMenu },
  { label: "Resources", type: "dropdown", items: resourcesMenu },
];

export const footerColumns = [
  {
    title: "Products",
    links: productMegaMenu.map((c) => ({ label: c.label, to: `/categories/${c.slug}` })),
  },
  {
    title: "Business",
    links: businessMenu,
  },
  {
    title: "Support",
    links: supportMenu,
  },
  {
    title: "Resources",
    links: resourcesMenu,
  },
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/support/contact" },
      { label: "Blog", to: "/resources/blog" },
    ],
  },
];

export const legalLinks = [
  { label: "Privacy Policy", to: "/legal/privacy-policy" },
  { label: "Terms & Conditions", to: "/legal/terms" },
  { label: "Return Policy", to: "/legal/return-policy" },
  { label: "Refund Policy", to: "/legal/refund-policy" },
  { label: "Shipping Policy", to: "/legal/shipping-policy" },
  { label: "Warranty Policy", to: "/legal/warranty-policy" },
];
