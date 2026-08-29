// Real networking/telecom brands, used for the Brands page, homepage strip,
// and per-product brand logo everywhere else in the app.
import ubiquitiLogo from "../assets/brandlogo/ubiquiti-logo.png";
import mikrotikLogo from "../assets/brandlogo/mikrotik-logo.png";
import cambiumLogo from "../assets/brandlogo/cambium-logo.png";
import grandstreamLogo from "../assets/brandlogo/grandstream-logo.png";
import yeastarLogo from "../assets/brandlogo/yeastar-logo.png";
import fanvilLogo from "../assets/brandlogo/fanvil-logo.png";
import cudyLogo from "../assets/brandlogo/cudy-logo.png";
import tpLinkLogo from "../assets/brandlogo/tp-link-logo.png";
import totolinkLogo from "../assets/brandlogo/totolink-logo.png";
import hikvisionLogo from "../assets/brandlogo/hikvision-logo.png";

export const brands = [
  { id: "ubiquiti", name: "Ubiquiti", slug: "ubiquiti", productCount: 214, logo: ubiquitiLogo },
  { id: "mikrotik", name: "MikroTik", slug: "mikrotik", productCount: 187, logo: mikrotikLogo },
  { id: "cambium", name: "Cambium Networks", slug: "cambium", productCount: 76, logo: cambiumLogo },
  { id: "grandstream", name: "Grandstream", slug: "grandstream", productCount: 94, logo: grandstreamLogo },
  { id: "yeastar", name: "Yeastar", slug: "yeastar", productCount: 38, logo: yeastarLogo },
  { id: "fanvil", name: "Fanvil", slug: "fanvil", productCount: 52, logo: fanvilLogo },
  { id: "cudy", name: "Cudy", slug: "cudy", productCount: 61, logo: cudyLogo },
  { id: "tp-link", name: "TP-Link", slug: "tp-link", productCount: 245, logo: tpLinkLogo },
  { id: "totolink", name: "TOTOLINK", slug: "totolink", productCount: 44, logo: totolinkLogo },
  { id: "hikvision", name: "Hikvision", slug: "hikvision", productCount: 168, logo: hikvisionLogo },
];

export function getBrandLogo(brandSlug) {
  return brands.find((b) => b.slug === brandSlug)?.logo;
}