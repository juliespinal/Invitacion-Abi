/**
 * Códigos de invitados — hardcodeados por decisión de producto (CLAUDE.md §7/§39).
 * Fácil de agregar/modificar: cada clave es el código que el invitado ingresa.
 *
 * Se completa con la lista real de invitados en la Etapa 3 (Sistema de invitación).
 * La propiedad `custom` existe para una implementación futura y NO debe usarse todavía
 * (CLAUDE.md §7).
 */

export interface Guest {
  name: string;
  paysCard: boolean;
  amount: number;
  message: string;
  custom?: unknown;
}

export const guestCodes: Record<string, Guest> = {

  FAMILIA: {
    name: "familia",
    paysCard: true,
    amount: 35000,
    message:
      "Son lo mejor que Dios me dió. Que no falte su abrazo y presencia ese día.",
  },
  AMISTAD: {
    name: "amigos",
    paysCard: true,
    amount: 70000,
    message: "Están en mis mejores y peores momentos. No puedo imaginar este día sin ustedes acompañándome.",
  },
};

export function findGuestByCode(code: string): Guest | undefined {
  const normalized = code.trim().toUpperCase();
  return guestCodes[normalized];
}
