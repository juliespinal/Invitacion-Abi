/**
 * Sección: footer — crédito discreto, sin protagonismo.
 */

import { createGithubIcon } from "@/components/icon/brandIcons";

const GITHUB_URL = "https://juliespinal.github.io/contact-me/";

export function renderFooter(container: HTMLElement): void {
  const section = document.createElement("footer");
  section.dataset.section = "footer";
  section.className = "flex items-center justify-center px-6 pb-10 pt-6";
  section.innerHTML = `
    <a
      href="${GITHUB_URL}"
      target="_blank"
      rel="noopener noreferrer"
      class="footer-credit inline-flex items-center gap-2 text-caption"
      style="color: var(--color-muted-foreground); opacity: 0.7;"
    >
      <span>Desarrollado por Julio Espinal</span>
    </a>
  `;
  section.querySelector("a")!.appendChild(createGithubIcon());
  container.appendChild(section);
}
