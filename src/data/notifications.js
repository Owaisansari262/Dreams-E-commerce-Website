// Mock customer notifications. Shape mirrors the future
// GET /api/notifications response.

export const customerNotifications = [
  {
    id: "n-1",
    type: "order_shipped",
    title: "Order Shipped",
    message: "Your order DN-10312 has shipped and is on its way.",
    time: "2026-08-06 10:30 AM",
    read: false,
    orderId: "DN-10312",
  },
  {
    id: "n-2",
    type: "order_confirmed",
    title: "Order Confirmed",
    message: "Order DN-10398 has been confirmed and is being processed.",
    time: "2026-08-09 12:40 PM",
    read: false,
    orderId: "DN-10398",
  },
  {
    id: "n-3",
    type: "price_drop",
    title: "Price Drop Alert",
    message: "A product on your wishlist just dropped in price.",
    time: "2026-08-08 09:15 AM",
    read: true,
  },
  {
    id: "n-4",
    type: "delivered",
    title: "Order Delivered",
    message: "Order DN-10245 was delivered successfully.",
    time: "2026-08-01 03:35 PM",
    read: true,
    orderId: "DN-10245",
  },
  {
    id: "n-5",
    type: "promotion",
    title: "New Ubiquiti Products",
    message: "New Ubiquiti networking products are now available.",
    time: "2026-07-30 11:00 AM",
    read: true,
  },
];
