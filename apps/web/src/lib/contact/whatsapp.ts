/**
 * wa.me link with a pre-filled message. `number` is the international number in digits only
 * (country code first, no +), as in `brand.contact.whatsapp`.
 */
export function whatsappUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, '');
  if (digits.length < 8) throw new RangeError(`Not a WhatsApp number: "${number}"`);
  const url = `https://wa.me/${digits}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
