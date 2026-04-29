document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');

const closePanelById = (id) => {
  const panel = document.getElementById(id);
  if (!panel) return;
  panel.hidden = true;

  const triggers = Array.from(document.querySelectorAll(`[data-toggle-target="${id}"]`));
  triggers.forEach((trigger) => trigger.setAttribute('aria-expanded', 'false'));
  if (triggers[0]) triggers[0].focus();
};

const getFocusableElements = (container) =>
  Array.from(
    container.querySelectorAll(
      'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  );

document.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-toggle-target]');
  if (trigger) {
    const targetId = trigger.getAttribute('data-toggle-target');
    const panel = document.getElementById(targetId);
    if (!panel) return;

    const expanded = trigger.getAttribute('aria-expanded') === 'true';
    trigger.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
    if (!expanded && panel.hasAttribute('data-focus-trap')) {
      const firstFocusable = getFocusableElements(panel)[0];
      if (firstFocusable) firstFocusable.focus();
    }
    return;
  }

  const openMobileMenu = Array.from(document.querySelectorAll('.header__mobile-nav')).find((menu) => !menu.hidden);
  if (!openMobileMenu) return;
  if (!event.target.closest('.site-header')) closePanelById(openMobileMenu.id);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const openMobileMenu = Array.from(document.querySelectorAll('.header__mobile-nav')).find((menu) => !menu.hidden);
    if (openMobileMenu) closePanelById(openMobileMenu.id);
    document.querySelectorAll('[data-focus-trap]').forEach((panel) => {
      if (!panel.hidden && panel.id) closePanelById(panel.id);
    });
    return;
  }

  if (event.key !== 'Tab') return;
  const openTrap = Array.from(document.querySelectorAll('[data-focus-trap]')).find((node) => !node.hidden);
  if (!openTrap) return;

  const focusables = getFocusableElements(openTrap);
  if (focusables.length === 0) return;

  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (event.shiftKey && active === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && active === last) {
    event.preventDefault();
    first.focus();
  }
});

const predictiveInput = document.querySelector('[data-predictive-search-input]');
const predictiveResults = document.querySelector('[data-predictive-search-results]');

if (predictiveInput && predictiveResults) {
  let timer = null;

  predictiveInput.addEventListener('input', () => {
    const query = predictiveInput.value.trim();
    if (timer) window.clearTimeout(timer);

    if (query.length < 2) {
      predictiveInput.setAttribute('aria-expanded', 'false');
      predictiveResults.hidden = true;
      predictiveResults.innerHTML = '';
      return;
    }

    timer = window.setTimeout(async () => {
      try {
        const response = await fetch(
          `/search/suggest?q=${encodeURIComponent(query)}&resources[type]=product,collection,page&section_id=predictive-search`
        );
        const html = await response.text();
        predictiveResults.innerHTML = html;
        predictiveResults.hidden = false;
        predictiveInput.setAttribute('aria-expanded', 'true');
      } catch (error) {
        predictiveResults.hidden = true;
      }
    }, 220);
  });
}
