/**
 * Tema claro/oscuro. El valor vive en <html data-theme="..."> y se recuerda en localStorage.
 * El script en línea de BaseLayout lo aplica antes de pintar; aquí está la lógica para cambiarlo.
 */
export type Theme = 'light' | 'dark';

export const THEME_KEY = 'tienda-tema';
export const DEFAULT_THEME: Theme = 'dark';

/** Color de la barra del navegador en el móvil para cada tema (igual a --bg). */
export const THEME_COLOR: Record<Theme, string> = {
  dark: '#050608',
  light: '#f5f5f7',
};

export function isTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function getTheme(): Theme {
  const current = document.documentElement.dataset.theme;
  return isTheme(current) ? current : DEFAULT_THEME;
}

let fadeTimer: number | undefined;

/**
 * Aplica el tema en la página y en la barra del navegador, y lo guarda.
 * Con `animate`, los colores de toda la página se funden durante ~0,25 s.
 */
export function setTheme(theme: Theme, { animate = false } = {}): void {
  const root = document.documentElement;
  if (animate) {
    root.classList.add('theme-changing');
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => root.classList.remove('theme-changing'), 300);
  }
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* sin almacenamiento disponible: el tema cambia solo en esta visita */
  }
}
