/**
 * Módulo: navbar
 * Menú móvil, estado activo y cierre al navegar / hacer clic fuera.
 */
export function initNavbar() {
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('#nav-menu');
  if (!burger || !menu) return;

  const open = (isOpen) => {
    menu.classList.toggle('is-open', isOpen);
    burger.classList.toggle('is-open', isOpen);
    burger.setAttribute('aria-expanded', String(isOpen));
    burger.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  };

  burger.addEventListener('click', () => open(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => open(false)));
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target) && !burger.contains(event.target)) open(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') open(false);
  });
}
