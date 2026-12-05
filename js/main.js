/**
 * Punto de entrada de la aplicación.
 * Cada módulo se inicializa de forma aislada: añadir uno nuevo es tan simple
 * como importarlo aquí y añadir su bloque HTML + CSS.
 */
import { initNavbar } from './modules/navbar.js';
import { initAnimations } from './modules/animations.js';
import { initModals } from './modules/modal-quote.js';
import { initTabs } from './modules/tabs.js';

function boot() {
  initNavbar();
  initAnimations();
  initModals();
  initTabs();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
