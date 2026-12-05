/**
 * Módulo: modal-quote
 * Modales de cotización y vídeo. Un solo gestor para todos los [data-*open].
 */
export function initModals() {
  const quoteModal = document.getElementById('quote-modal');
  const videoModal = document.getElementById('video-modal');
  let lastFocused = null;

  function open(modal) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.classList.add('modal-open');
    const focusable = modal.querySelector('input, button:not(.modal__close), select, textarea');
    if (focusable) focusable.focus();
  }

  function close(modal) {
    if (!modal || modal.hidden) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    window.setTimeout(() => { modal.hidden = true; }, 250);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function setService(service) {
    if (!service) return;
    const select = document.getElementById('quote-service');
    if (select) {
      const option = Array.from(select.options).find((o) => o.value === service || o.textContent === service);
      if (option) select.value = option.value;
    }
    document.querySelectorAll('[data-service-option]').forEach((option) => {
      option.classList.toggle('is-active', option.dataset.serviceOption === service);
    });
  }

  document.querySelectorAll('[data-service-option]').forEach((option) => {
    option.addEventListener('click', () => setService(option.dataset.serviceOption));
  });

  document.querySelectorAll('[data-quote-open]').forEach((button) => {
    button.addEventListener('click', () => {
      setService(button.dataset.service);
      open(quoteModal);
    });
  });
  document.querySelectorAll('[data-video-open]').forEach((button) => button.addEventListener('click', () => open(videoModal)));
  document.querySelectorAll('[data-modal-close]').forEach((button) => {
    button.addEventListener('click', () => close(button.closest('.modal')));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') [quoteModal, videoModal].forEach(close);
  });

  const form = document.getElementById('quote-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      const success = document.getElementById('quote-success');
      if (success) success.classList.add('is-visible');
      form.querySelector('button[type="submit"]').disabled = true;
    });
    form.addEventListener('input', () => {
      const success = document.getElementById('quote-success');
      if (success) success.classList.remove('is-visible');
    });
  }
}
