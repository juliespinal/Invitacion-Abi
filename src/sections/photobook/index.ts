/**
 * Sección: Book de fotos — carrusel horizontal infinito.
 *
 * Sin pin: la página sigue scrolleando en vertical con normalidad y las
 * fotos se pasan con swipe/drag horizontal (touch-action: pan-y deja el
 * scroll vertical al navegador). Loop infinito: cada slide se posiciona por
 * su distancia circular a la posición actual `pos`, así que no hay "final".
 * Placeholders en /img/abi/ — se cambian editando PHOTOBOOK_ITEMS.
 */

import { gsap } from "gsap";

interface PhotobookItem {
  src: string;
  caption: string;
}

const PHOTOBOOK_ITEMS: PhotobookItem[] = [
  { src: "abi_1.jpg", caption: "" },
  { src: "abi_2.jpg", caption: "" },
  { src: "abi_3.jpg", caption: "" },
  { src: "abi_4.jpg", caption: "" },
];

export function renderPhotobook(container: HTMLElement): void {
  const section = document.createElement("section");
  section.dataset.section = "photobook";
  section.className = "relative flex flex-col items-center overflow-hidden py-10";

  const base = import.meta.env.BASE_URL;
  const n = PHOTOBOOK_ITEMS.length;

  section.innerHTML = `
    <div class="photobook-hint pointer-events-none flex flex-col items-center gap-1 px-6 text-center" style="color: var(--color-primary);" aria-hidden="true">
      <span class="text-body font-semibold tracking-wide">Deslizá hacia la izquierda o la derecha para pasar las imágenes</span>
      <span class="photobook-hint-arrows flex items-center gap-3 text-h2">
        <i class="ph ph-caret-double-left"></i><i class="ph ph-caret-double-right"></i>
      </span>
    </div>

    <div class="photobook-stage relative mt-5 w-full select-none" style="height: 80svh; touch-action: pan-y;" role="group" aria-roledescription="carrusel" aria-label="Fotos de Abi">
      ${PHOTOBOOK_ITEMS.map(
        (item, index) => `
        <figure class="photobook-slide absolute left-1/2 top-0 h-full overflow-hidden will-change-transform"
          style="width: min(80vw, 440px); margin-left: calc(min(80vw, 440px) / -2); border-radius: 28px; box-shadow: var(--shadow-lg);"
          data-index="${index}">
          <img src="${base}img/abi/${item.src}" alt="" draggable="false" class="h-full w-full object-cover pointer-events-none" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#1A1030]/50 via-transparent to-transparent"></div>
          ${item.caption ? `<figcaption class="absolute bottom-6 left-0 right-0 px-6 text-center text-h2" style="color:#fff;">${item.caption}</figcaption>` : ""}
        </figure>`,
      ).join("")}
    </div>

    <div class="photobook-progress mt-5 flex justify-center gap-2" aria-hidden="true">
      ${PHOTOBOOK_ITEMS.map(
        (_, i) => `<span class="photobook-dot h-1.5 w-1.5 rounded-full" style="background: var(--color-primary); opacity: ${i === 0 ? 1 : 0.3}; transition: opacity .3s;"></span>`,
      ).join("")}
    </div>
  `;

  container.appendChild(section);

  const stage = section.querySelector<HTMLElement>(".photobook-stage")!;
  const slides = Array.from(section.querySelectorAll<HTMLElement>(".photobook-slide"));
  const dots = Array.from(section.querySelectorAll<HTMLElement>(".photobook-dot"));

  const state = { pos: 0 };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function slideWidth(): number {
    return slides[0].offsetWidth;
  }

  function render(): void {
    const step = slideWidth() * 1.04; // pequeño gap entre fotos
    slides.forEach((slide, i) => {
      // distancia circular normalizada a [-n/2, n/2)
      let d = (((i - state.pos) % n) + n) % n;
      if (d >= n / 2) d -= n;
      const abs = Math.min(Math.abs(d), 1.5);
      slide.style.transform = `translate3d(${d * step}px,0,0) scale(${1 - abs * 0.07})`;
      slide.style.opacity = String(Math.max(0, 1 - Math.max(0, abs - 1) * 2));
      slide.style.zIndex = String(Math.round(10 - Math.abs(d) * 2));
    });
    const active = ((Math.round(state.pos) % n) + n) % n;
    dots.forEach((dot, i) => (dot.style.opacity = i === active ? "1" : "0.3"));
  }

  function goTo(target: number): void {
    gsap.killTweensOf(state);
    if (reduced) {
      state.pos = target;
      render();
      return;
    }
    gsap.to(state, { pos: target, duration: 0.7, ease: "power3.out", onUpdate: render });
  }

  // --- drag horizontal (touch + mouse); el vertical queda al navegador ---
  let dragging = false;
  let startX = 0;
  let startPos = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0; // px/ms

  stage.addEventListener("pointerdown", (e) => {
    dragging = true;
    startX = lastX = e.clientX;
    lastT = e.timeStamp;
    startPos = state.pos;
    velocity = 0;
    gsap.killTweensOf(state);
    stage.setPointerCapture?.(e.pointerId);
  });

  stage.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dt = Math.max(1, e.timeStamp - lastT);
    velocity = (e.clientX - lastX) / dt;
    lastX = e.clientX;
    lastT = e.timeStamp;
    state.pos = startPos - (e.clientX - startX) / (slideWidth() * 1.04);
    render();
  });

  function endDrag(): void {
    if (!dragging) return;
    dragging = false;
    // la inercia suma hasta ~1 foto extra según la velocidad del gesto
    const projected = state.pos - Math.max(-1, Math.min(1, velocity * 0.6));
    goTo(Math.round(projected));
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  // teclado (accesibilidad / desktop)
  stage.tabIndex = 0;
  stage.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") goTo(Math.round(state.pos) + 1);
    if (e.key === "ArrowLeft") goTo(Math.round(state.pos) - 1);
  });

  window.addEventListener("resize", render);
  render();
}
