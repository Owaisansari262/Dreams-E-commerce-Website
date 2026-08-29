// Partner pricing tier — architecture supports multiple future tiers
// (Retail, Dealer, Silver, Gold, Platinum, Custom) but only a single
// flat "Partner" discount is wired up in this frontend-only phase.
export const PARTNER_DISCOUNT_RATE = 0.08; // 8% below retail discount price

export function getPartnerPrice(product) {
  return Math.round(product.discountPrice * (1 - PARTNER_DISCOUNT_RATE));
}
