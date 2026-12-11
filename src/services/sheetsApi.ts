/**
 * Cliente de comunicación con Google Apps Script (backend de Sheets).
 * Implementación completa en la Etapa 7, junto con el script del lado del servidor
 * en /apps-script/Code.gs.
 *
 * Nota técnica (riesgo detectado en Etapa 0): Apps Script no maneja preflight CORS
 * con headers custom, por eso el POST se hace con `content-type: text/plain` para
 * que el navegador no dispare un preflight OPTIONS.
 */

// URL del deployment de Apps Script (termina en /exec). No es un secreto.
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzkeXJ7d7yyZ4bHn5rmjRaeuXsx5Typ1JON59gJizxo4cKK8JOCywi9V0ymALN53pDYPQ/exec";

export interface RsvpPayload {
  fullName: string;
  attending: boolean;
  paysCard: boolean;
  amount: number;
  canPay: "Si" | "No" | null;
  accompanied: boolean;
  companions: string;
  diet: string;
  dietDetails: string;
  comments: string;
}

export interface RsvpResponse {
  success: boolean;
  message: string;
}

export async function submitRsvp(payload: RsvpPayload): Promise<RsvpResponse> {
  if (!APPS_SCRIPT_URL) {
    throw new Error("APPS_SCRIPT_URL no configurada todavía.");
  }

  const response = await fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status}`);
  }

  return response.json();
}
