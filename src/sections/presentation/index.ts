/**
 * Sección: Presentación (Etapa 5a).
 *
 * Inmediatamente después de la card de acceso — transmite que llegó el gran
 * día, con un texto breve personalizado por invitado (CLAUDE.md §9).
 * El texto exacto es un placeholder editorial (confirmado con el cliente
 * como "borrador razonable"); se ajusta editando PRESENTATION_COPY abajo.
 */

import { GUEST_VALIDATED_EVENT, type GuestValidatedDetail } from "@/sections/hero";
import { personalize, firstName } from "@/utils/personalize";
import { applySceneReveal } from "@/animations/sceneTransition";

/**
 * Placeholder editorial — 2 líneas, tono cálido/celebratorio, personalizado
 * con el nombre del invitado. Ajustar el texto en sí es un cambio de una
 * sola línea acá, no toca estructura ni animación.
 */
const PRESENTATION_COPY = {
  eyebrow: "¡Hola! Bienvenidos a la invitación de mis 15.",
  lead: "Soñé con este día que por fin está llegadando y quiero compartirlo con vos, {{name}}.",
  body: "Espero poder tenerte cerca para celebrar juntos y que esta noche sea inolvidable. ¡Gracias por acompañarme en este momento tan especial!",
};

export function renderPresentation(container: HTMLElement): void {
  const section = document.createElement("section");
  section.dataset.section = "presentation";
  section.className =
    "relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-section text-center";

  section.innerHTML = `
    <div class="absolute inset-0" aria-hidden="true">
      <img
        src="${import.meta.env.BASE_URL}img/abi/abi_3.jpg"
        alt=""
        class="h-full w-full object-cover object-[center_25%]"
      />
      <div class="absolute inset-0 bg-[#1a1030]/55"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-[#1a1030]/30 via-transparent to-[#1a1030]/50"></div>
    </div>
    <p class="presentation-eyebrow relative text-small font-medium uppercase tracking-[0.25em]" style="color: #ffffff;">
      ${PRESENTATION_COPY.eyebrow}
    </p>
    <h2 class="presentation-lead relative mt-4 max-w-md text-h1" style="color: #ffffff; text-shadow: 0 2px 18px rgba(26,16,48,0.45);">
      ${PRESENTATION_COPY.lead}
    </h2><br>
    <p class="presentation-body relative mt-6 max-w-sm text-body-sm" style="color: rgba(255,255,255,0.92); text-shadow: 0 1px 12px rgba(26,16,48,0.45);">
      <!-- se completa al validar el invitado -->
    </p>
  `;

  container.appendChild(section);

  const bodyEl = section.querySelector<HTMLParagraphElement>(".presentation-body")!;
  const eyebrowEl = section.querySelector<HTMLParagraphElement>(".presentation-eyebrow")!;
  const leadEl = section.querySelector<HTMLHeadingElement>(".presentation-lead")!;

  window.addEventListener(GUEST_VALIDATED_EVENT, ((event: CustomEvent<GuestValidatedDetail>) => {
    const guest = event.detail.guest;
    leadEl.textContent = personalize(PRESENTATION_COPY.lead, {
      ...guest,
      name: firstName(guest),
    });
    bodyEl.textContent = personalize(PRESENTATION_COPY.body, {
      ...guest,
      name: firstName(guest),
    });
  }) as EventListener);

  applySceneReveal({ section, elements: [eyebrowEl, leadEl, bodyEl] });
}
