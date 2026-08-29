// Mock support tickets & warranty records for the demo account.

export const supportTickets = [
  {
    id: "TCK-3391",
    subject: "Router not getting WAN IP after firmware update",
    category: "Technical Support",
    orderId: "DN-10398",
    product: "hEX S Gigabit Router",
    status: "In Progress",
    createdAt: "2026-08-09 04:30 PM",
    messages: [
      { from: "customer", text: "After updating RouterOS the WAN port shows no IP. Tried rebooting twice.", date: "2026-08-09 04:30 PM" },
      { from: "support", text: "Thanks for reaching out — can you confirm if DHCP client is enabled on ether1?", date: "2026-08-09 05:12 PM" },
    ],
  },
  {
    id: "TCK-3287",
    subject: "Warranty claim for defective PoE switch port",
    category: "Warranty",
    orderId: "DN-10245",
    product: "UniFi Switch 24 PoE",
    status: "Resolved",
    createdAt: "2026-07-15 11:00 AM",
    messages: [
      { from: "customer", text: "Port 14 stopped supplying PoE, camera keeps dropping.", date: "2026-07-15 11:00 AM" },
      { from: "support", text: "Replacement unit dispatched under warranty, tracking shared via email.", date: "2026-07-16 09:45 AM" },
    ],
  },
];

export const ticketCategories = ["Technical Support", "Warranty", "RMA", "Billing", "General"];

export const warrantyRecords = [
  {
    id: "WR-0091",
    productId: "p-001",
    serialNumber: "UBQ24PX-88213",
    purchaseDate: "2026-07-28",
    warrantyPeriod: "1 Year",
    expiresOn: "2027-07-28",
    status: "Active",
    orderId: "DN-10245",
  },
  {
    id: "WR-0122",
    productId: "p-003",
    serialNumber: "U6LR-40021",
    purchaseDate: "2026-08-04",
    warrantyPeriod: "1 Year",
    expiresOn: "2027-08-04",
    status: "Active",
    orderId: "DN-10312",
  },
];
