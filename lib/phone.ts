// Validação de telefone brasileiro (WhatsApp) usada no navegador e na rota /api/lead.
// O valor é guardado e enviado só com dígitos (DDD + número, sem o +55).

// DDDs válidos no Brasil (Anatel).
export const VALID_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64, 65, 66, 67, 68, 69,
  71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88, 89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

export const PHONE_MAX_DIGITS = 11;

export function isValidBrPhone(value: unknown): boolean {
  if (typeof value !== "string" || value.length > 20) return false;
  if (!/^\d{10,11}$/.test(value)) return false;
  if (!VALID_DDDS.has(Number(value.slice(0, 2)))) return false;
  if (value.length === 11 && value[2] !== "9") return false;
  return true;
}
