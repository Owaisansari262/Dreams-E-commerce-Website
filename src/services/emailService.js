// Email notification service — FRONTEND PLACEHOLDER ONLY.
// No SMTP credentials or provider API keys ever live here.
// In production this calls a backend endpoint, e.g.:
//   POST /api/notifications/email  { type, to, payload }
// and the backend performs the actual send via its email provider.

export async function sendOrderConfirmationEmail({ to, order }) {
  // eslint-disable-next-line no-console
  console.info("[emailService] would POST /api/notifications/email", {
    type: "order_confirmation",
    to,
    orderId: order.id,
  });
  return { queued: true };
}
