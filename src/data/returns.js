// Mock returns & refunds for the seller dashboard.
export const returnReasons = [
  "Damaged Product",
  "Defective Product",
  "Wrong Product",
  "Missing Item",
  "Incorrect Product",
  "Other",
];

export const returnRequests = [
  {
    id: "RET-501",
    orderId: "DN-10245",
    productId: "p-013",
    quantity: 1,
    reason: "Defective Product",
    description: "Cable is loose at one end, connection keeps dropping.",
    requestDate: "2026-08-02",
    status: "Refunded",
    customer: "Ahmed Raza",
  },
  {
    id: "RET-512",
    orderId: "DN-10312",
    productId: "p-011",
    quantity: 1,
    reason: "Wrong Product",
    description: "Ordered indoor camera, received outdoor variant.",
    requestDate: "2026-08-07",
    status: "Pending Review",
    customer: "Ahmed Raza",
  },
];

export const refunds = [
  {
    id: "RFD-301",
    returnId: "RET-501",
    orderId: "DN-10245",
    customer: "Ahmed Raza",
    amount: 3299,
    method: "Original Payment Method",
    status: "Completed",
    date: "2026-08-04",
  },
  {
    id: "RFD-312",
    returnId: "RET-512",
    orderId: "DN-10312",
    customer: "Ahmed Raza",
    amount: 8999,
    method: "Bank Transfer",
    status: "Pending",
    date: null,
  },
];

export const returnStatusFlow = [
  "Pending Review",
  "Approved",
  "Rejected",
  "Product Return Pending",
  "Product Received",
  "Refund Processing",
  "Refunded",
];
