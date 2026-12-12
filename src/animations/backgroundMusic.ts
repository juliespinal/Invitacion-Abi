/**
 * Música de fondo: loop con fade-in/fade-out (también en el empalme del loop),
 * y botón fijo a la derecha para mutear/desmutear con fade suave.
 *
 * Autoplay: los navegadores exigen un gesto del usuario. `primeBackgroundMusic`
 * se llama de forma síncrona dentro del submit del código (gesto válido) y
 * "desbloquea" el elemento; `startBackgroundMusic` lo arranca luego, ya validado.
 */

import { gsap } from "gsap";

const FADE_SECONDS = 2.5;
const MAX_VOLUME = 0.6;

let audio: HTMLAudioElement | null = null;
let started = false;
let paused = false; // pausa por pestaña oculta
const master = { gain: 1 }; // 1 = sonando, 0 = muteado

function getAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio(`${import.meta.env.BASE_URL}music/background.mp3`);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
  }
  return audio;
}

/** Llamar síncronamente desde un gesto del usuario (click/submit). */
export function primeBackgroundMusic(): void {
  const a = getAudio();
  a.muted = true;
  a.play()
    .then(() => {
      if (!started) {
        a.pause();
        a.currentTime = 0;
      }
      a.muted = false;
    })
    .catch(() => {});
}

function applyVolume(): void {
  if (!audio || !started) return;
  const { currentTime: t, duration } = audio;
  let envelope = 1;
  if (isFinite(duration) && duration > FADE_SECONDS * 2) {
    envelope = Math.min(1, t / FADE_SECONDS, (duration - t) / FADE_SECONDS);
  } else {
    envelope = Math.min(1, t / FADE_SECONDS);
  }
  audio.volume = Math.max(0, Math.min(1, envelope)) * MAX_VOLUME * master.gain;
}

export function startBackgroundMusic(): void {
  const a = getAudio();
  started = true;
  a.muted = false;
  a.currentTime = 0;
  a.volume = 0;
  a.play().catch((err) => console.warn("[music] no se pudo reproducir:", err));
  gsap.ticker.add(applyVolume);

  document.addEventListener("visibilitychange", () => {
    if (!audio) return;
    if (document.hidden) {
      paused = !audio.paused;
      audio.pause();
    } else if (paused) {
      audio.play().catch(() => {});
      paused = false;
    }
  });
}

function setMuted(muted: boolean, onDone?: () => void): void {
  if (muted === false && audio) audio.muted = false;
  gsap.to(master, {
    gain: muted ? 0 : 1,
    duration: 0.6,
    ease: "power2.out",
    onComplete: () => {
      if (audio) audio.muted = muted;
      onDone?.();
    },
  });
}

const WAVES_SVG = `
<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" stroke="none"/>
  <path class="music-wave music-wave-1" d="M15 9.5a3.5 3.5 0 0 1 0 5"/>
  <path class="music-wave music-wave-2" d="M17.5 7a7 7 0 0 1 0 10"/>
  <path class="music-wave music-wave-3" d="M20 4.5a10.5 10.5 0 0 1 0 15"/>
  <path class="music-slash" d="M16 9.5l5 5M21 9.5l-5 5"/>
</svg>`;

/** Crea el botón fijo (derecha) y lo agrega al body con un fade-in. */
export function mountMusicToggle(): void {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "music-toggle is-playing";
  button.setAttribute("aria-label", "Silenciar música");
  button.setAttribute("aria-pressed", "false");
  button.innerHTML = WAVES_SVG;
  button.style.opacity = "0";
  document.body.appendChild(button);

  gsap.to(button, { opacity: 1, duration: 0.8, delay: 0.5, ease: "power2.out" });

  let muted = false;
  button.addEventListener("click", () => {
    muted = !muted;
    button.classList.toggle("is-playing", !muted);
    button.classList.toggle("is-muted", muted);
    button.setAttribute("aria-pressed", String(muted));
    button.setAttribute("aria-label", muted ? "Activar música" : "Silenciar música");
    setMuted(muted);
  });
}
