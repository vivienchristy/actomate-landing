// Business WhatsApp (Malaysia: +6018 707 8770)
export const WHATSAPP_NUMBER = "60187078770";
export const WHATSAPP_MESSAGE =
  "Hi Actomate, I'd like to know more about your Excel training.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE,
)}`;

// Formspree delivers submissions to Raymond.goh@actomate.ai (configured in the
// Formspree dashboard). Provide the real form ID via NEXT_PUBLIC_FORMSPREE_ID.
export const FORMSPREE_FORM_ID =
  process.env.NEXT_PUBLIC_FORMSPREE_ID ?? "your-form-id";
export const FORMSPREE_ENDPOINT = `https://formspree.io/f/${FORMSPREE_FORM_ID}`;
export const LEAD_EMAIL = "Raymond.goh@actomate.ai";
