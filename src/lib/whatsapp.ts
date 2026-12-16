// Number that receives website enquiries via WhatsApp (country code + number, no "+").
export const ENQUIRY_WHATSAPP = "919930413300";

/** Opens a pre-filled chat with us; false when the browser blocked the new tab. */
export function openWhatsApp(text: string): boolean {
  // The "noopener" feature makes window.open return null even on success, so detach by hand.
  const win = window.open(
    `https://wa.me/${ENQUIRY_WHATSAPP}?text=${encodeURIComponent(text)}`,
    "_blank",
  );
  if (win) win.opener = null;
  return !!win;
}
