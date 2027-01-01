// Set NEXT_PUBLIC_WHATSAPP_NUMBER (country code + number, digits only) once the business number is confirmed.
// Until then WhatsApp opens with the message ready and the visitor picks the recipient.
const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
const message = "Hi Zenvorax Technologies! I'd like to discuss a potential project with your team.";

export const WHATSAPP_URL = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
export const LINKEDIN_URL = "https://www.linkedin.com/company/zenvorax-technologies";
export const NAV = [
  { id: "services", label: "Services" },
  { id: "approach", label: "Approach" },
  { id: "contact", label: "Contact" },
] as const;
