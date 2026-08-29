// Lightweight mock reviews, parametrized by product so copy still reads
// naturally instead of generic lorem-ipsum filler. Swap for a real
// reviewService once the backend is connected.

const REVIEWER_POOL = [
  "Ahmed Raza", "Sana Malik", "Bilal Sheikh", "Hina Farooq", "Usman Tariq",
  "Ayesha Khan", "Zeeshan Iqbal", "Mahnoor Aslam", "Fahad Qureshi", "Rabia Nasir",
];

function pick(arr, seed) {
  return arr[seed % arr.length];
}

export function getReviewsForProduct(product) {
  const base = Math.round(product.rating);
  const templates = [
    {
      title: "Solid choice for the price",
      comment: `Been running the ${product.name} for about two months now, no drops or overheating even with continuous load. Setup was straightforward.`,
      ratingOffset: 0,
    },
    {
      title: "Does exactly what it's meant to",
      comment: `Matched the spec sheet — ${product.quickSpecs?.[0]?.toLowerCase() || "performance"} was exactly as advertised. Would order again for our next site.`,
      ratingOffset: 0,
    },
    {
      title: "Good, minor setup hiccup",
      comment: `Performance is great once configured. Documentation could be a bit clearer for first-time setup, but support helped us get it running quickly.`,
      ratingOffset: -1,
    },
  ];

  return templates.map((t, i) => ({
    id: `${product.id}-rev-${i}`,
    name: pick(REVIEWER_POOL, product.id.charCodeAt(2) + i),
    rating: Math.max(3, Math.min(5, base + t.ratingOffset)),
    title: t.title,
    comment: t.comment,
    verified: true,
    date: ["2 weeks ago", "1 month ago", "3 months ago"][i],
  }));
}

export function getFaqsForProduct(product) {
  return [
    {
      q: `Does the ${product.name} come with a warranty?`,
      a: `Yes — it ships with a ${product.warranty} manufacturer warranty, handled directly through our RMA process.`,
    },
    {
      q: "Can I buy this in bulk for a project?",
      a: "Yes. Select a larger quantity on this page and you'll see the option to request bulk pricing, or submit an RFQ from the Business menu for a formal quote.",
    },
    {
      q: "Is installation support available?",
      a: "Our technical support team can help with configuration guidance before and after purchase — reach out from the Support Center.",
    },
  ];
}
