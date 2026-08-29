// Support chat service — mock implementation for now.
// Real version will call something like:
//   POST /api/support/messages  { topic, message, contact, pageUrl }
// and probably open a websocket/polling channel for live agent replies.
// Keeping this as its own module (instead of inline in the widget) means
// swapping in the real API later only touches this one file.

function delay(ms = 700) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export async function sendSupportMessage({ topic, message, contact, pageUrl }) {
  await delay();

  // Frontend-only simulation of an acknowledgment. A real backend would
  // return a ticket id here (and/or push the message to a live agent).
  return {
    success: true,
    ticketId: `SC-${Math.floor(1000 + Math.random() * 9000)}`,
    reply:
      "Thanks for reaching out — our support team will get back to you shortly. You can also track this under Account > Support once you're logged in.",
    topic,
    message,
    contact,
    pageUrl,
  };
}
