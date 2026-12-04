export const SITE_URL = "https://fabianaresstel.is-a.dev";

export const WHATSAPP_NUMBER = "15555555555"; // placeholder, I'll replace it

// About section photo. Set to "/images/fabiana.jpg" once the photo is in public/images.
// While null, a round "F" placeholder is shown instead.
export const profilePhoto = null;

// Contact section placeholders: REPLACE THESE BEFORE LAUNCH.
export const contactEmail = "hello@example.com";
export const instagramHandle = "yourhandle"; // without the @

// Builds a WhatsApp link like https://wa.me/NUMBER?text=ENCODED_MESSAGE
export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
