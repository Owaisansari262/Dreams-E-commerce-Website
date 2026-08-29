// Shop-by-category data used on the homepage and /categories pages.
// Maps a mega-menu GROUP slug (e.g. "networking") to the actual
// product.categorySlug values that belong to it. Top-level category
// links (Routers, Switches, Wireless...) match product.categorySlug
// directly and don't need an entry here.
export const categoryGroupMap = {
  networking: ["routers", "switches", "access-points", "firewalls"],
};

export const categoryLabels = {
  routers: "Routers",
  switches: "Switches",
  "access-points": "Access Points",
  firewalls: "Firewalls",
  wireless: "Wireless",
  fiber: "Fiber",
  "ip-phones": "IP Phones",
  security: "Security",
  accessories: "Accessories",
  communication: "Communication",
  networking: "Networking",
};

export const shopByCategory = [
  { id: "routers", name: "Routers", slug: "routers", productCount: 84, icon: "Router" },
  { id: "switches", name: "Switches", slug: "switches", productCount: 132, icon: "Network" },
  { id: "access-points", name: "Access Points", slug: "access-points", productCount: 97, icon: "Wifi" },
  { id: "firewalls", name: "Firewalls", slug: "firewalls", productCount: 41, icon: "ShieldCheck" },
  { id: "wireless", name: "Wireless", slug: "wireless", productCount: 63, icon: "RadioTower" },
  { id: "fiber", name: "Fiber", slug: "fiber", productCount: 58, icon: "Cable" },
  { id: "ip-phones", name: "IP Phones", slug: "ip-phones", productCount: 29, icon: "Phone" },
  { id: "security", name: "Security", slug: "security", productCount: 74, icon: "Camera" },
  { id: "accessories", name: "Accessories", slug: "accessories", productCount: 156, icon: "Plug" },
];
