// Mock reviews queue for seller moderation (separate from the
// auto-generated product-page review copy in data/reviews.js).
export const moderationReviews = [
  {
    id: "rev-m1",
    productId: "p-001",
    customer: "Bilal Hussain",
    rating: 5,
    title: "Rock solid for our office",
    comment: "Running 24 ports fully loaded with PoE cameras, zero issues in 3 months.",
    date: "2026-08-06",
    status: "Pending",
  },
  {
    id: "rev-m2",
    productId: "p-003",
    customer: "Zaman Traders",
    rating: 4,
    title: "Great coverage, pricey",
    comment: "Coverage is excellent for the warehouse floor, a bit expensive per unit for bulk deployment.",
    date: "2026-08-07",
    status: "Pending",
  },
  {
    id: "rev-m3",
    productId: "p-002",
    customer: "Sana Malik",
    rating: 2,
    title: "Had connectivity drops",
    comment: "Kept disconnecting every few hours until I updated the firmware manually.",
    date: "2026-08-04",
    status: "Approved",
  },
];
