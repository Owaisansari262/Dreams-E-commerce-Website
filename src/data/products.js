// Mock product catalog. Shape mirrors the future API response so
// services/productService.js can swap this for a real fetch later.
// Product photography: bundled locally in src/assets/products/ for the
// first few catalog items; the rest still fall back to the categorized
// placeholder in ProductCard/ProductGallery until photos are added.

// Product photography: background-removed cutout PNGs (transparent) live in
// src/assets/products-cutout/ and are used everywhere in the UI so products
// sit cleanly on the Black & White theme. Original studio/lifestyle JPGs are
// kept in src/assets/products/ untouched as a backup source.
import unifiSwitch1 from "../assets/products-cutout/unifi-switch-24-poe-1.png";
import unifiSwitch2 from "../assets/products-cutout/unifi-switch-24-poe-2.png";
import unifiSwitch3 from "../assets/products-cutout/unifi-switch-24-poe-3.png";

import hexRouter1 from "../assets/products-cutout/hex-s-router-1.png";
import hexRouter2 from "../assets/products-cutout/hex-s-router-2.png";
import hexRouter3 from "../assets/products-cutout/hex-s-router-3.png";

import u6lr1 from "../assets/products-cutout/unifi-6-lr-ap-1.png";
import u6lr2 from "../assets/products-cutout/unifi-6-lr-ap-2.png";

import ptp6701 from "../assets/products-cutout/cambium-ptp670-1.png";
import ptp6702 from "../assets/products-cutout/cambium-ptp670-2.png";
import ptp6703 from "../assets/products-cutout/cambium-ptp670-3.png";

import gxp2170_1 from "../assets/products-cutout/grandstream-gxp2170-1.png";
import gxp2170_2 from "../assets/products-cutout/grandstream-gxp2170-2.png";
import gxp2170_3 from "../assets/products-cutout/grandstream-gxp2170-3.png";

import tplinkSfp1 from "../assets/products-cutout/tplink-sfp-module-1.png";
import tplinkSfp2 from "../assets/products-cutout/tplink-sfp-module-2.png";

import hikvisionNvr1 from "../assets/products-cutout/hikvision-nvr-1.png";
import hikvisionNvr2 from "../assets/products-cutout/hikvision-nvr-2.png";
import hikvisionNvr3 from "../assets/products-cutout/hikvision-nvr-3.png";

import cudyCpe1 from "../assets/products-cutout/cudy-outdoor-cpe-1.png";

import crs326_1 from "../assets/products-cutout/mikrotik-crs326-1.png";
import crs326_2 from "../assets/products-cutout/mikrotik-crs326-2.png";
import crs326_3 from "../assets/products-cutout/mikrotik-crs326-3.png";

import fanvilX303_1 from "../assets/products-cutout/fanvil-x303-1.png";
// This lifestyle shot has no clean solid backdrop to cut out; the original
// photo is kept as-is rather than risk a botched cutout.
import fanvilX303_2 from "../assets/products/fanvil-x303-2.jpg";

import udmPro1 from "../assets/products-cutout/unifi-dream-machine-pro-1.png";
import udmPro2 from "../assets/products-cutout/unifi-dream-machine-pro-2.png";
import udmPro3 from "../assets/products-cutout/unifi-dream-machine-pro-3.png";

import yeastarS20_1 from "../assets/products-cutout/yeastar-s20-1.png";
import yeastarS20_2 from "../assets/products-cutout/yeastar-s20-2.png";
import yeastarS20_3 from "../assets/products-cutout/yeastar-s20-3.png";

import tplinkSg2008p1 from "../assets/products-cutout/tplink-sg2008p-1.png";

export const products = [
  {
    id: "p-001",
    images: [unifiSwitch1, unifiSwitch2, unifiSwitch3],
    name: "UniFi Switch 24 PoE",
    slug: "unifi-switch-24-poe",
    brand: "Ubiquiti",
    brandSlug: "ubiquiti",
    category: "Switches",
    categorySlug: "switches",
    model: "USW-24-POE",
    sku: "UBQ-USW24POE",
    originalPrice: 118000,
    discountPrice: 104999,
    stock: 18,
    rating: 4.7,
    reviewCount: 132,
    warranty: "1 Year",
    tags: ["poe", "managed", "gigabit"],
    status: "published",
    quickSpecs: ["24 Ports", "Gigabit", "Managed", "PoE+", "2× SFP", "Layer 2", "Warranty: 1 Year"],
    specifications: {
      Ports: "24× Gigabit RJ45",
      Uplinks: "2× SFP",
      "PoE Budget": "95W",
      Management: "Layer 2 Managed",
      Mounting: "Rack / Wall",
    },
  },
  {
    id: "p-002",
    images: [hexRouter1, hexRouter2, hexRouter3],
    name: "hEX S Gigabit Router",
    slug: "hex-s-gigabit-router",
    brand: "MikroTik",
    brandSlug: "mikrotik",
    category: "Routers",
    categorySlug: "routers",
    model: "RB760iGS",
    sku: "MKT-HEXS",
    originalPrice: 22500,
    discountPrice: 18999,
    stock: 42,
    rating: 4.5,
    reviewCount: 89,
    warranty: "1 Year",
    tags: ["router", "sfp", "vpn"],
    status: "published",
    quickSpecs: ["5× Gigabit LAN", "1× SFP", "VPN", "Firewall", "RouterOS", "Warranty: 1 Year"],
    specifications: {
      "WAN Ports": "1",
      "LAN Ports": "5× Gigabit",
      SFP: "1",
      VPN: "IPSec / OpenVPN / WireGuard",
      Throughput: "Up to 900 Mbps",
    },
  },
  {
    id: "p-003",
    images: [u6lr1, u6lr2],
    name: "UniFi 6 Long-Range Access Point",
    slug: "unifi-6-lr-access-point",
    brand: "Ubiquiti",
    brandSlug: "ubiquiti",
    category: "Access Points",
    categorySlug: "access-points",
    model: "U6-LR",
    sku: "UBQ-U6LR",
    originalPrice: 42000,
    discountPrice: 37500,
    stock: 26,
    rating: 4.8,
    reviewCount: 204,
    warranty: "1 Year",
    tags: ["wifi6", "indoor", "poe"],
    status: "published",
    quickSpecs: ["WiFi 6", "Indoor", "2.4/5GHz", "PoE", "300+ Users", "Warranty: 1 Year"],
    specifications: {
      "WiFi Standard": "WiFi 6",
      Bands: "2.4GHz + 5GHz",
      "Concurrent Users": "300+",
      PoE: "802.3at",
      Coverage: "Up to 140 m²",
    },
  },
  {
    id: "p-004",
    images: [ptp6703, ptp6702, ptp6701],
    name: "Cambium PTP 670 Backhaul Radio",
    slug: "cambium-ptp-670",
    brand: "Cambium Networks",
    brandSlug: "cambium",
    category: "Wireless",
    categorySlug: "wireless",
    model: "PTP670",
    sku: "CMB-PTP670",
    originalPrice: 385000,
    discountPrice: 359000,
    stock: 6,
    rating: 4.6,
    reviewCount: 21,
    warranty: "2 Years",
    tags: ["ptp", "backhaul", "outdoor"],
    status: "published",
    quickSpecs: ["PTP", "Outdoor", "Up to 450 Mbps", "Licensed/Unlicensed", "Warranty: 2 Years"],
    specifications: {
      Type: "Point-to-Point",
      Throughput: "Up to 450 Mbps",
      Range: "Up to 200 km",
      Mounting: "Pole / Wall",
    },
  },
  {
    id: "p-005",
    images: [gxp2170_1, gxp2170_2, gxp2170_3],
    name: "Grandstream GXP2170 IP Phone",
    slug: "grandstream-gxp2170",
    brand: "Grandstream",
    brandSlug: "grandstream",
    category: "IP Phones",
    categorySlug: "ip-phones",
    model: "GXP2170",
    sku: "GST-GXP2170",
    originalPrice: 28500,
    discountPrice: 24999,
    stock: 33,
    rating: 4.4,
    reviewCount: 57,
    warranty: "1 Year",
    tags: ["voip", "ip-phone"],
    status: "published",
    quickSpecs: ["12 Lines", "Gigabit", "PoE", "Color LCD", "Warranty: 1 Year"],
    specifications: {
      Lines: "12 SIP Accounts",
      Display: "4.3\" Color LCD",
      PoE: "802.3af",
      Ports: "2× Gigabit",
    },
  },
  {
    id: "p-006",
    images: [tplinkSfp1, tplinkSfp2],
    name: "TP-Link SFP+ 10G Module",
    slug: "tp-link-sfp-plus-10g",
    brand: "TP-Link",
    brandSlug: "tp-link",
    category: "Fiber",
    categorySlug: "fiber",
    model: "TL-SM5310-SR",
    sku: "TPL-SM5310",
    originalPrice: 8500,
    discountPrice: 7200,
    stock: 120,
    rating: 4.3,
    reviewCount: 45,
    warranty: "Lifetime",
    tags: ["sfp+", "fiber", "10g"],
    status: "published",
    quickSpecs: ["10G", "Multi-mode", "LC Connector", "300m Range", "Warranty: Lifetime"],
    specifications: {
      Speed: "10 Gbps",
      "Fiber Type": "Multi-mode",
      Connector: "LC Duplex",
      Range: "Up to 300m",
    },
  },
  {
    id: "p-007",
    images: [hikvisionNvr1, hikvisionNvr2, hikvisionNvr3],
    name: "Hikvision 8-Channel NVR",
    slug: "hikvision-8ch-nvr",
    brand: "Hikvision",
    brandSlug: "hikvision",
    category: "Security",
    categorySlug: "security",
    model: "DS-7608NI-K2",
    sku: "HIK-7608NI",
    originalPrice: 34500,
    discountPrice: 29999,
    stock: 15,
    rating: 4.6,
    reviewCount: 78,
    warranty: "2 Years",
    tags: ["cctv", "nvr"],
    status: "published",
    quickSpecs: ["8 Channels", "4K", "2× SATA", "H.265+", "Warranty: 2 Years"],
    specifications: {
      Channels: "8",
      Resolution: "Up to 8MP",
      Storage: "2× SATA (up to 16TB)",
      Compression: "H.265+",
    },
  },
  {
    id: "p-008",
    images: [cudyCpe1],
    name: "Cudy AC1200 Outdoor CPE",
    slug: "cudy-ac1200-outdoor-cpe",
    brand: "Cudy",
    brandSlug: "cudy",
    category: "Wireless",
    categorySlug: "wireless",
    model: "P-Link 1200",
    sku: "CDY-P1200",
    originalPrice: 12500,
    discountPrice: 9999,
    stock: 54,
    rating: 4.1,
    reviewCount: 33,
    warranty: "1 Year",
    tags: ["cpe", "outdoor"],
    status: "published",
    quickSpecs: ["AC1200", "Outdoor", "PoE", "5km Range", "Warranty: 1 Year"],
    specifications: {
      Standard: "802.11ac",
      Speed: "AC1200",
      Range: "Up to 5 km",
      PoE: "Passive 24V",
    },
  },
  {
    id: "p-009",
    images: [crs326_1, crs326_2, crs326_3],
    name: "MikroTik CRS326 Managed Switch",
    slug: "mikrotik-crs326",
    brand: "MikroTik",
    brandSlug: "mikrotik",
    category: "Switches",
    categorySlug: "switches",
    model: "CRS326-24G-2S+",
    sku: "MKT-CRS326",
    originalPrice: 68500,
    discountPrice: 61999,
    stock: 22,
    rating: 4.7,
    reviewCount: 61,
    warranty: "1 Year",
    tags: ["managed", "sfp+", "layer3"],
    status: "published",
    quickSpecs: ["24 Ports", "Gigabit", "2× SFP+", "Layer 3", "Managed", "Warranty: 1 Year"],
    specifications: {
      Ports: "24× Gigabit",
      Uplinks: "2× SFP+",
      Layer: "Layer 3",
      OS: "RouterOS / SwitchOS",
    },
  },
  {
    id: "p-010",
    images: [fanvilX303_1, fanvilX303_2],
    name: "Fanvil X303 Enterprise IP Phone",
    slug: "fanvil-x303",
    brand: "Fanvil",
    brandSlug: "fanvil",
    category: "IP Phones",
    categorySlug: "ip-phones",
    model: "X303",
    sku: "FNV-X303",
    originalPrice: 16500,
    discountPrice: 13999,
    stock: 40,
    rating: 4.2,
    reviewCount: 19,
    warranty: "1 Year",
    tags: ["voip", "ip-phone"],
    status: "published",
    quickSpecs: ["6 Lines", "PoE", "Gigabit", "HD Voice", "Warranty: 1 Year"],
    specifications: {
      Lines: "6 SIP Accounts",
      PoE: "802.3af",
      Display: "2.8\" Color LCD",
    },
  },
  {
    id: "p-011",
    name: "TOTOLINK Gigabit PoE Injector",
    slug: "totolink-poe-injector",
    brand: "TOTOLINK",
    brandSlug: "totolink",
    category: "Accessories",
    categorySlug: "accessories",
    model: "POE150",
    sku: "TTL-POE150",
    originalPrice: 2200,
    discountPrice: 1650,
    stock: 210,
    rating: 4.0,
    reviewCount: 26,
    warranty: "6 Months",
    tags: ["poe", "injector"],
    status: "published",
    quickSpecs: ["Gigabit", "802.3af/at", "15.4W", "Warranty: 6 Months"],
    specifications: {
      Speed: "10/100/1000 Mbps",
      Standard: "802.3af/at",
      Output: "15.4W",
    },
  },
  {
    id: "p-012",
    images: [udmPro2, udmPro1, udmPro3],
    name: "UniFi Dream Machine Pro",
    slug: "unifi-dream-machine-pro",
    brand: "Ubiquiti",
    brandSlug: "ubiquiti",
    category: "Firewalls",
    categorySlug: "firewalls",
    model: "UDM-Pro",
    sku: "UBQ-UDMPRO",
    originalPrice: 165000,
    discountPrice: 149999,
    stock: 9,
    rating: 4.9,
    reviewCount: 98,
    warranty: "1 Year",
    tags: ["firewall", "gateway", "controller"],
    status: "published",
    quickSpecs: ["10G SFP+ WAN", "IDS/IPS", "8 Port Switch", "Network Controller", "Warranty: 1 Year"],
    specifications: {
      WAN: "1× 10G SFP+, 1× Gigabit",
      "Built-in Switch": "8× Gigabit",
      Security: "IDS / IPS",
      Storage: "3.5\" HDD bay",
    },
  },
  {
    id: "p-013",
    images: [yeastarS20_1, yeastarS20_2, yeastarS20_3],
    name: "Yeastar S20 IP PBX",
    slug: "yeastar-s20-ip-pbx",
    brand: "Yeastar",
    brandSlug: "yeastar",
    category: "Communication",
    categorySlug: "communication",
    model: "S20",
    sku: "YST-S20",
    originalPrice: 58000,
    discountPrice: 52500,
    stock: 12,
    rating: 4.5,
    reviewCount: 24,
    warranty: "2 Years",
    tags: ["pbx", "voip"],
    status: "published",
    quickSpecs: ["20 Users", "8 Concurrent Calls", "PSTN/VoIP", "Warranty: 2 Years"],
    specifications: {
      Users: "Up to 20",
      "Concurrent Calls": "8",
      Trunks: "PSTN + VoIP",
    },
  },
  {
    id: "p-014",
    images: [tplinkSg2008p1],
    name: "TP-Link 8-Port Gigabit Managed Switch",
    slug: "tp-link-8-port-managed-switch",
    brand: "TP-Link",
    brandSlug: "tp-link",
    category: "Switches",
    categorySlug: "switches",
    model: "TL-SG2008P",
    sku: "TPL-SG2008P",
    originalPrice: 21500,
    discountPrice: 17999,
    stock: 3,
    rating: 4.3,
    reviewCount: 41,
    warranty: "1 Year",
    tags: ["poe", "managed", "8-port"],
    status: "published",
    quickSpecs: ["8 Ports", "Gigabit", "PoE+", "Managed", "62W Budget", "Warranty: 1 Year"],
    specifications: {
      Ports: "8× Gigabit",
      "PoE Budget": "62W",
      Management: "Web-Smart",
    },
  },
];

export const getFeaturedProducts = () => products.slice(0, 8);
export const getBestSellers = () =>
  [...products].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 8);
export const getHotDeals = () =>
  [...products]
    .map((p) => ({ ...p, discountPct: Math.round(((p.originalPrice - p.discountPrice) / p.originalPrice) * 100) }))
    .sort((a, b) => b.discountPct - a.discountPct)
    .slice(0, 8);