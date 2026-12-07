export const SITE_URL = "https://fabianaresstel.is-a.dev";

export const WHATSAPP_NUMBER = "15555555555"; // placeholder: REPLACE BEFORE LAUNCH

// About section photo. Set to "/images/fabiana.jpg" once the photo is in public/images.
// While null, a round "F" placeholder is shown instead.
export const profilePhoto = null;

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

export function instagramUrl(handle) {
  return `https://www.instagram.com/${handle}/`;
}

// Builds a WhatsApp link like https://wa.me/NUMBER?text=ENCODED_MESSAGE
export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
