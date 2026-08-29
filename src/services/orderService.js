// Order service — talks to mock data today, swaps to real API calls later.
// Real version would call POST /api/orders, GET /api/orders/:id, etc.
import { sendOrderConfirmationEmail } from "./emailService";
import { sendOrderWhatsAppNotification } from "./whatsappService";

let counter = 10400;

export async function placeOrder({ items, customer, address, shippingMethod, paymentMethod, subtotal, discount, shipping, tax }) {
  await new Promise((resolve) => window.setTimeout(resolve, 900));

  const order = {
    id: `DN-${counter++}`,
    date: new Date().toISOString().slice(0, 10),
    status: "Order Placed",
    paymentMethod,
    shippingMethod,
    address,
    customer,
    items: items.map((it) => ({ productId: it.product.id, quantity: it.quantity, price: it.product.discountPrice })),
    subtotal,
    discount,
    shipping,
    tax,
    total: subtotal - discount + shipping + tax,
    timeline: [{ stage: "Order Placed", date: new Date().toLocaleString("en-PK"), done: true }],
  };

  // Fire-and-forget notification placeholders — backend will own the real integrations.
  sendOrderConfirmationEmail({ to: customer.email, order });
  if (customer.phone) sendOrderWhatsAppNotification({ to: customer.phone, order });

  return order;
}
