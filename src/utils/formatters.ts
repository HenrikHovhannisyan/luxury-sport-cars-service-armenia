/**
 * Shared formatting and communication link builders.
 */

/**
 * Normalizes a phone string into a tel: URI.
 */
export function formatTelHref(rawPhone: string): string {
  const cleaned = rawPhone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

/**
 * Formats an Armenian or international phone number cleanly for display.
 */
export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('374') && digits.length === 11) {
    return `+374 ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7, 9)} ${digits.slice(9, 11)}`;
  }
  return phone.trim();
}

/**
 * Builds a WhatsApp deep link with an optional prefilled message.
 */
export function buildWhatsAppUrl(phoneNumber: string, message?: string): string {
  const cleanNumber = phoneNumber.replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${cleanNumber}`;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a Telegram deep link with optional share/text parameter.
 */
export function buildTelegramUrl(username: string, message?: string): string {
  const cleanUser = username.replace(/^@/, '');
  if (!message) {
    return `https://t.me/${cleanUser}`;
  }
  return `https://t.me/${cleanUser}?text=${encodeURIComponent(message)}`;
}
