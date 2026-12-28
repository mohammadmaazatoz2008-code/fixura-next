/**
 * UAE phone numbers: mobiles 05X XXX XXXX and landlines 0X XXX XXXX,
 * with or without +971 / 00971 / 971. Returns the number as "+971 50 123 4567", or null.
 */
export function uaePhone(value: string): string | null {
  let d = String(value).replace(/[\s().-]/g, '');
  if (/[^\d+]/.test(d) || d.indexOf('+') > 0) return null;
  if (d.startsWith('+971')) d = d.slice(4);
  else if (d.startsWith('00971')) d = d.slice(5);
  else if (d.startsWith('971') && d.length >= 11) d = d.slice(3);
  else if (d.startsWith('0')) d = d.slice(1);
  else return null;
  if (/^5\d{8}$/.test(d)) return `+971 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`;
  if (/^[234679]\d{7}$/.test(d)) return `+971 ${d[0]} ${d.slice(1, 4)} ${d.slice(4)}`;
  return null;
}

export const PHONE_ERROR = 'Enter a UAE number, e.g. 050 123 4567 or +971 4 123 4567.';
