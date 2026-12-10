export const CONTACT_EMAIL = "info.growmati@gmail.com";
export const WHATSAPP_NUMBER = "919903506624";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hello growmati, I’d like to get in touch.",
)}`;

export function createMailtoSubmission(subject: string, values: Record<string, unknown>) {
  const body = Object.entries(values)
    .filter(([key, value]) => key !== "website" && value != null && value !== "")
    .map(([key, value]) => `${key.replaceAll("_", " ")}: ${String(value)}`)
    .join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
