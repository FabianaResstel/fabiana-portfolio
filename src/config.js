export const SITE_URL = "https://fabiana-resstel-portfolio.netlify.app";

export const WHATSAPP_NUMBER = "15085233968"; // +1 508 523 3968 (digits only for wa.me links)

// About section photo (600x600, made from the original with sharp, metadata removed).
// Set to null to show the round "F" placeholder instead.
export const profilePhoto = "/images/fabiana.jpg";

// Contact info
export const contactEmail = "codetravelgive@gmail.com";

// Instagram handles (without the @): "/" uses the EN one, "/pt/" the PT one.
export const instagramHandleEn = "codetravelgive";
export const instagramHandlePt = "code_viaje_doe";
export const instagramHandles = { en: instagramHandleEn, pt: instagramHandlePt };

// GitHub profile (only used in the JSON-LD "sameAs" list, not shown on the page).
export const githubProfileUrl = "https://github.com/FabianaResstel";

// Public page of this site's code (shown in the footer).
export const githubRepoUrl = "https://github.com/FabianaResstel/fabiana-portfolio";

// Main contact channel per language: "whatsapp" or "instagram".
// It decides the top-section button, the Contact main button and the sticky bar.
export const primaryContact = { en: "instagram", pt: "whatsapp" };

export function instagramUrl(handle) {
  return `https://www.instagram.com/${handle}/`;
}

// Builds a WhatsApp link like https://wa.me/NUMBER?text=ENCODED_MESSAGE
export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Opens a DM chat in the Instagram app, like https://ig.me/m/HANDLE
export function instagramDmLink(handle) {
  return `https://ig.me/m/${handle}`;
}

// Link for the main contact button of a language.
// For WhatsApp it uses the pre-filled message; Instagram DMs can't pre-fill text, so it's ignored there.
export function primaryContactLink(language, whatsappMessage) {
  return primaryContact[language] === "instagram"
    ? instagramDmLink(instagramHandles[language])
    : whatsappLink(whatsappMessage);
}
