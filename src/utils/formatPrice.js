export function formatPrice(amount) {
  if (amount == null) return "";
  return `Rs. ${Number(amount).toLocaleString("en-PK")}`;
}

export function calculateDiscount(originalPrice, discountPrice) {
  if (!originalPrice || !discountPrice || discountPrice >= originalPrice) {
    return { percentage: 0, savings: 0 };
  }
  const savings = originalPrice - discountPrice;
  const percentage = Math.round((savings / originalPrice) * 100);
  return { percentage, savings };
}
