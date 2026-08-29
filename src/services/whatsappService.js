// WhatsApp notification service — FRONTEND PLACEHOLDER ONLY.
// No WhatsApp Business API tokens/secrets ever live here.
// In production this calls a backend endpoint, e.g.:
//   POST /api/notifications/whatsapp  { type, to, payload }
// and the backend performs the actual send via the WhatsApp Business API.

export async function sendOrderWhatsAppNotification({ to, order }) {
  // eslint-disable-next-line no-console
  console.info("[whatsappService] would POST /api/notifications/whatsapp", {
    type: "order_placed",
    to,
    orderId: order.id,
  });
  return { queued: true };
}
