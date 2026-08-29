// Mock order history for the demo account (demo@dreamsnetwork.pk).
// Shape mirrors the future GET /api/orders response.

export const orderStatusFlow = [
  "Order Placed",
  "Order Confirmed",
  "Payment Confirmed",
  "Processing",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export const orders = [
  {
    id: "DN-10245",
    date: "2026-07-28",
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
    address: {
      label: "Home",
      line1: "House 12, Street 4, DHA Phase 6",
      city: "Karachi",
      province: "Sindh",
      postalCode: "75500",
    },
    items: [
      { productId: "p-001", quantity: 1, price: 104999 },
      { productId: "p-013", quantity: 2, price: 3299 },
    ],
    shipping: 0,
    tax: 0,
    timeline: [
      { stage: "Order Placed", date: "2026-07-28 10:14 AM", done: true },
      { stage: "Order Confirmed", date: "2026-07-28 11:02 AM", done: true },
      { stage: "Payment Confirmed", date: "2026-07-28 11:02 AM", done: true },
      { stage: "Processing", date: "2026-07-29 09:20 AM", done: true },
      { stage: "Shipped", date: "2026-07-30 02:40 PM", done: true },
      { stage: "Out for Delivery", date: "2026-08-01 08:10 AM", done: true },
      { stage: "Delivered", date: "2026-08-01 03:35 PM", done: true },
    ],
  },
  {
    id: "DN-10312",
    date: "2026-08-04",
    status: "Shipped",
    paymentMethod: "Bank Transfer",
    address: {
      label: "Home",
      line1: "House 12, Street 4, DHA Phase 6",
      city: "Karachi",
      province: "Sindh",
      postalCode: "75500",
    },
    items: [
      { productId: "p-003", quantity: 3, price: 37500 },
      { productId: "p-011", quantity: 1, price: 8999 },
    ],
    shipping: 0,
    tax: 0,
    timeline: [
      { stage: "Order Placed", date: "2026-08-04 04:22 PM", done: true },
      { stage: "Order Confirmed", date: "2026-08-04 05:10 PM", done: true },
      { stage: "Payment Confirmed", date: "2026-08-05 09:00 AM", done: true },
      { stage: "Processing", date: "2026-08-05 01:15 PM", done: true },
      { stage: "Shipped", date: "2026-08-06 10:30 AM", done: true },
      { stage: "Out for Delivery", date: null, done: false },
      { stage: "Delivered", date: null, done: false },
    ],
  },
  {
    id: "DN-10398",
    date: "2026-08-09",
    status: "Processing",
    paymentMethod: "Cash on Delivery",
    address: {
      label: "Home",
      line1: "House 12, Street 4, DHA Phase 6",
      city: "Karachi",
      province: "Sindh",
      postalCode: "75500",
    },
    items: [{ productId: "p-002", quantity: 1, price: 18999 }],
    shipping: 350,
    tax: 0,
    timeline: [
      { stage: "Order Placed", date: "2026-08-09 12:05 PM", done: true },
      { stage: "Order Confirmed", date: "2026-08-09 12:40 PM", done: true },
      { stage: "Payment Confirmed", date: "2026-08-09 12:40 PM", done: true },
      { stage: "Processing", date: "2026-08-09 03:00 PM", done: true },
      { stage: "Shipped", date: null, done: false },
      { stage: "Out for Delivery", date: null, done: false },
      { stage: "Delivered", date: null, done: false },
    ],
  },
];

export function getOrderById(id) {
  return orders.find((o) => o.id === id);
}
