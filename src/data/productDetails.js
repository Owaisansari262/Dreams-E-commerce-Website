// Extra detail-page-only fields, keyed by product id, merged onto the base
// catalog in data/products.js. Kept separate so the lighter product list
// (used by cards/filters) doesn't carry this weight everywhere.

export const productDetails = {
  "p-001": {
    description:
      "The UniFi Switch 24 PoE is a fully managed Layer 2 switch built for growing office and campus deployments. With 24 Gigabit PoE+ ports and 2 SFP uplinks, it powers access points, IP phones and cameras directly off the switch while staying centrally manageable from the UniFi Network Controller.",
    features: [
      "24× Gigabit RJ45 ports, all PoE+ capable",
      "2× SFP ports for fiber uplinks",
      "95W total PoE power budget",
      "Fanless, silent operation",
      "Centralized management via UniFi Network app",
      "Rack-mountable 1U chassis",
    ],
    whatsInBox: ["UniFi Switch 24 PoE", "Power cable", "Rack mounting ears", "Quick start guide"],
    compatibleProductIds: ["p-006", "p-011"],
    relatedProductIds: ["p-009", "p-014", "p-012"],
  },
  "p-002": {
    description:
      "The hEX S is a compact five-port Gigabit router built on RouterOS, giving small offices and branch sites enterprise-grade routing, VPN and firewall capability without enterprise pricing. An SFP port adds a fiber uplink option for FTTH deployments.",
    features: [
      "5× Gigabit Ethernet ports",
      "1× SFP port for fiber WAN",
      "Full RouterOS feature set — firewall, VPN, QoS",
      "Hardware encryption for fast VPN throughput",
      "USB port for 4G/LTE failover modem",
    ],
    whatsInBox: ["hEX S router", "Power adapter", "Wall mount kit"],
    compatibleProductIds: ["p-006"],
    relatedProductIds: ["p-009", "p-012", "p-003"],
  },
  "p-003": {
    description:
      "The UniFi 6 Long-Range access point delivers WiFi 6 speeds with extended range, built for offices and homes that need reliable coverage across multiple rooms or floors. PoE powered for a single-cable install.",
    features: [
      "WiFi 6 (802.11ax) — faster, more efficient in dense environments",
      "Dual-band 2.4GHz + 5GHz",
      "Supports 300+ concurrent client devices",
      "Powered over Ethernet (802.3at)",
      "Ceiling or wall mountable",
    ],
    whatsInBox: ["UniFi 6 LR access point", "Mounting bracket", "Screws & anchors"],
    compatibleProductIds: ["p-001", "p-011"],
    relatedProductIds: ["p-012", "p-001", "p-009"],
  },
  "p-004": {
    description:
      "The Cambium PTP 670 is a licensed/unlicensed point-to-point backhaul radio for connecting sites over long distances at high throughput — ideal for ISPs and enterprises linking buildings or towers.",
    features: [
      "Up to 450 Mbps aggregate throughput",
      "Range up to 200 km depending on frequency and line of sight",
      "Adaptive modulation for link resilience",
      "Carrier-grade reliability for ISP backhaul",
    ],
    whatsInBox: ["PTP 670 ODU (pair)", "Mounting hardware", "PoE injector"],
    compatibleProductIds: [],
    relatedProductIds: ["p-008", "p-003"],
  },
  "p-005": {
    description:
      "The Grandstream GXP2170 is a 12-line enterprise IP phone for busy desks — receptionists, support teams and executives — with a large color display and Gigabit ports for pass-through networking.",
    features: [
      "12 SIP account lines",
      "4.3\" 480×272 color LCD",
      "Dual Gigabit Ethernet ports with PoE",
      "HD voice audio",
      "Built-in Bluetooth",
    ],
    whatsInBox: ["GXP2170 phone", "Handset", "Stand", "Ethernet cable"],
    compatibleProductIds: ["p-013"],
    relatedProductIds: ["p-010", "p-013"],
  },
  "p-006": {
    description:
      "A multi-mode 10G SFP+ transceiver for short-range fiber links between switches, servers and other SFP+ equipped devices — lifetime warranty backed.",
    features: ["10 Gbps line rate", "Multi-mode fiber, LC duplex connector", "Up to 300m reach", "Hot-swappable"],
    whatsInBox: ["SFP+ transceiver module"],
    compatibleProductIds: ["p-001", "p-009"],
    relatedProductIds: ["p-009", "p-001"],
  },
  "p-007": {
    description:
      "An 8-channel NVR for small-to-medium CCTV deployments, supporting up to 8MP cameras with H.265+ compression to cut storage needs in half compared to standard H.265.",
    features: ["8 camera channels", "Up to 8MP resolution support", "2× SATA bays, up to 16TB", "H.265+ compression", "Remote viewing via app"],
    whatsInBox: ["NVR unit", "Mouse", "Power adapter", "Quick start guide"],
    compatibleProductIds: [],
    relatedProductIds: [],
  },
  "p-008": {
    description:
      "A rugged outdoor CPE for last-mile wireless links, delivering AC1200 speeds over distances up to 5km with a passive PoE-powered design built for rooftop and pole mounting.",
    features: ["802.11ac AC1200 speeds", "Outdoor IP65-rated enclosure", "Up to 5km point-to-point range", "Passive 24V PoE powered"],
    whatsInBox: ["Outdoor CPE unit", "PoE injector", "Pole mount bracket"],
    compatibleProductIds: ["p-004"],
    relatedProductIds: ["p-004"],
  },
  "p-009": {
    description:
      "The CRS326 is a Layer 3 capable managed switch with 24 Gigabit ports and dual SFP+ uplinks, running RouterOS or SwitchOS for teams that need granular control over VLANs, routing and QoS.",
    features: ["24× Gigabit ports", "2× SFP+ 10G uplinks", "Layer 3 routing capable", "Runs RouterOS or SwitchOS", "Rack-mountable"],
    whatsInBox: ["CRS326 switch", "Power cable", "Rack ears"],
    compatibleProductIds: ["p-006", "p-002"],
    relatedProductIds: ["p-001", "p-014", "p-002"],
  },
  "p-010": {
    description:
      "The Fanvil X303 is a mid-range enterprise IP phone offering 6 SIP lines, HD voice and PoE power — a solid fit for standard office desks.",
    features: ["6 SIP account lines", "2.8\" color LCD", "PoE powered (802.3af)", "HD voice audio"],
    whatsInBox: ["X303 phone", "Handset", "Stand", "Ethernet cable"],
    compatibleProductIds: ["p-013"],
    relatedProductIds: ["p-005", "p-013"],
  },
  "p-011": {
    description:
      "A Gigabit PoE injector for powering a single PoE device — access point, camera or IP phone — from a non-PoE switch port.",
    features: ["Supports 802.3af/at", "10/100/1000 Mbps passthrough", "15.4W output", "Compact desktop/wall design"],
    whatsInBox: ["PoE injector", "Power cable"],
    compatibleProductIds: ["p-003", "p-001"],
    relatedProductIds: ["p-001", "p-003"],
  },
  "p-012": {
    description:
      "The UniFi Dream Machine Pro is an all-in-one security gateway, 8-port switch and network controller — the core of a self-hosted UniFi network with built-in threat detection.",
    features: [
      "10G SFP+ WAN port for high-speed internet",
      "Built-in 8-port Gigabit switch",
      "IDS/IPS threat detection",
      "Runs the UniFi Network Controller natively",
      "3.5\" HDD bay for local video storage",
    ],
    whatsInBox: ["UDM-Pro unit", "Rack ears", "Power cable"],
    compatibleProductIds: ["p-001", "p-003"],
    relatedProductIds: ["p-001", "p-003", "p-009"],
  },
  "p-013": {
    description:
      "The Yeastar S20 is a compact IP PBX for small businesses, supporting up to 20 users and 8 concurrent calls across PSTN and VoIP trunks.",
    features: ["Up to 20 users", "8 concurrent calls", "PSTN and VoIP trunk support", "Built-in auto attendant"],
    whatsInBox: ["S20 PBX unit", "Power adapter"],
    compatibleProductIds: ["p-005", "p-010"],
    relatedProductIds: ["p-005", "p-010"],
  },
  "p-014": {
    description:
      "An 8-port Gigabit web-smart switch with PoE+ across all ports and a 62W power budget — a practical fit for small deployments needing a handful of PoE devices.",
    features: ["8× Gigabit ports, all PoE+", "62W total PoE budget", "Web-smart management", "Desktop or rack-mountable"],
    whatsInBox: ["TL-SG2008P switch", "Power cable", "Rack ears"],
    compatibleProductIds: ["p-006", "p-011"],
    relatedProductIds: ["p-001", "p-009"],
  },
};

export function getProductDetails(id) {
  return (
    productDetails[id] || {
      description: "Detailed description coming soon.",
      features: [],
      whatsInBox: [],
      compatibleProductIds: [],
      relatedProductIds: [],
    }
  );
}
