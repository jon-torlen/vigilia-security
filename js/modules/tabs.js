/**
 * Módulo: tabs
 * Tabs de "Ventaja", conmutador de facturación y slider de testimonios.
 */
export function initTabs() {
  // --- Tabs de entorno (Oficina / Fábrica) ---
  const tabs = document.querySelectorAll('[data-advantage-tab]');
  const panels = document.querySelectorAll('[data-advantage-panel]');
  if (tabs.length && panels.length) {
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.advantageTab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((panel) => { panel.hidden = panel.dataset.advantagePanel !== key; });
      });
    });
  }

  // --- Conmutador mensual / anual ---
  const billingButtons = document.querySelectorAll('[data-billing]');
  if (billingButtons.length) {
    billingButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const mode = button.dataset.billing;
        billingButtons.forEach((b) => {
          const active = b === button;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        document.querySelectorAll('.plan').forEach((plan) => {
          const price = plan.querySelector('.plan__price strong[data-price-monthly]');
          if (!price) return;
          plan.classList.add('is-switching');
          window.setTimeout(() => {
            price.textContent = mode === 'yearly' ? price.dataset.priceYearly : price.dataset.priceMonthly;
            plan.classList.remove('is-switching');
          }, 220);
        });
      });
    });
  }

  // --- Slider de testimonios ---
  const testimonials = Array.from(document.querySelectorAll('.testimonial'));
  if (testimonials.length > 1) {
    let current = 0;
    const show = (index) => {
      current = (index + testimonials.length) % testimonials.length;
      testimonials.forEach((card, i) => card.classList.toggle('is-active', i === current));
    };
    document.querySelector('[data-testimonial-prev]')?.addEventListener('click', () => show(current - 1));
    document.querySelector('[data-testimonial-next]')?.addEventListener('click', () => show(current + 1));
  }
}
