// Mock B2B data (RFQs, bulk order requests, quotes) for the demo partner
// account. Shapes mirror future GET/POST /api/business/* endpoints.

export const businessTypes = [
  "ISP / Telecom",
  "System Integrator",
  "IT Reseller",
  "Corporate / Enterprise",
  "Government",
  "Educational Institution",
  "Hospitality",
  "Other",
];

export const purchaseVolumes = [
  "Under Rs. 500,000 / year",
  "Rs. 500,000 – 2,000,000 / year",
  "Rs. 2,000,000 – 10,000,000 / year",
  "Above Rs. 10,000,000 / year",
];

export const rfqs = [
  {
    id: "RFQ-2201",
    submittedAt: "2026-08-05 03:20 PM",
    projectDetails: "Branch office rollout — 3 locations, need routing + switching + WiFi.",
    requiredDate: "2026-09-01",
    status: "Quoted",
    items: [
      { productId: "p-002", quantity: 6 },
      { productId: "p-001", quantity: 3 },
      { productId: "p-003", quantity: 15 },
    ],
    quote: { total: 1240000, validUntil: "2026-08-20", notes: "10% off list price for full-quantity order, delivery in 2 weeks." },
  },
  {
    id: "RFQ-2244",
    submittedAt: "2026-08-08 11:05 AM",
    projectDetails: "CCTV + network upgrade for a small hotel, 40 rooms.",
    requiredDate: "2026-09-15",
    status: "Pending Review",
    items: [{ productId: "p-011", quantity: 20 }],
    quote: null,
  },
];

export const bulkOrders = [
  {
    id: "BO-1180",
    submittedAt: "2026-08-06 09:40 AM",
    company: "ABC Technologies",
    requiredDate: "2026-08-25",
    status: "Confirmed",
    items: [
      { productId: "p-001", quantity: 50 },
      { productId: "p-003", quantity: 100 },
    ],
  },
];

export function getRfqById(id) {
  return rfqs.find((r) => r.id === id);
}
