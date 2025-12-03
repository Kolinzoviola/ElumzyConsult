export const WHATSAPP_NUMBER = "2348126826085";

export function getWhatsAppLink(message?: string) {
  const text = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function openWhatsApp(message?: string) {
  window.open(getWhatsAppLink(message), "_blank");
}
