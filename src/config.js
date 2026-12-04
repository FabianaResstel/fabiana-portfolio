export const SITE_URL = "https://fabianaresstel.is-a.dev";

export const WHATSAPP_NUMBER = "15555555555"; // placeholder, I'll replace it

// Builds a WhatsApp link like https://wa.me/NUMBER?text=ENCODED_MESSAGE
export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
