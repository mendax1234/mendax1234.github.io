let homeLifecycle;
function initializeHome() {
  homeLifecycle?.abort();
  const lifecycle = new AbortController();
  homeLifecycle = lifecycle;
  const listen = (target, type, callback, options = {}) => target?.addEventListener(type, callback, { ...options, signal: lifecycle.signal });

  const masthead = document.querySelector('.masthead');
  if (masthead) {
    const syncProfileOffset = () => document.documentElement.style.setProperty('--masthead-height', `${masthead.offsetHeight}px`);
    syncProfileOffset();
    const observer = new ResizeObserver(syncProfileOffset);
    observer.observe(masthead);
    lifecycle.signal.addEventListener("abort", () => observer.disconnect(), { once: true });
  }

  document.querySelectorAll('[data-collapsible-list]').forEach((list) => {
    const toggle = document.querySelector(`[aria-controls="${list.id}"]`);
    if (!toggle) return;
    const items = Array.from(list.children);
    const limit = Number(list.dataset.initialLimit) || 5;
    if (items.length <= limit) return;
    let expanded = false;
    let animation;
    const extra = items.slice(limit);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateControl = () => {
      list.classList.toggle('is-collapsed', !expanded);
      toggle.setAttribute('aria-expanded', String(expanded));
      toggle.setAttribute('aria-label', expanded ? `Collapse ${list.dataset.label || 'news'}` : `Expand ${list.dataset.label || 'news'}`);
      extra.forEach(item => { item.inert = !expanded; });
    };
    extra.forEach(item => { item.hidden = true; });
    toggle.hidden = false;
    updateControl();
    listen(toggle, 'click', () => {
      const from = list.getBoundingClientRect().height;
      if (animation) animation.cancel();
      expanded = !expanded;
      updateControl();
      extra.forEach(item => { item.hidden = !expanded; });
      const to = list.getBoundingClientRect().height;
      if (reduceMotion.matches) return;
      // Keep all rows painted while the container reveals or clips them.
      extra.forEach(item => { item.hidden = false; });
      animation = list.animate([
        { height: `${from}px`, overflow: 'hidden' },
        { height: `${to}px`, overflow: 'hidden' }
      ], { duration: expanded ? 280 : 220, easing: 'cubic-bezier(.16,1,.3,1)' });
      animation.onfinish = () => {
        extra.forEach(item => { item.hidden = !expanded; });
        animation = null;
      };
    });
  });

  document.querySelectorAll('[data-entry-filter]').forEach(button => {
    listen(button, 'click', () => {
      const research = document.getElementById(button.getAttribute('aria-controls'));
      if (!research) return;
      const selected = button.dataset.entryFilter === 'selected';
      button.closest('.publication-switch').querySelectorAll('[data-entry-filter]').forEach(control => {
        control.setAttribute('aria-pressed', String(control === button));
      });
      research.querySelectorAll('[data-selected]').forEach(row => {
        row.hidden = selected && row.dataset.selected !== 'true';
      });
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        research.animate([{opacity: .45}, {opacity: 1}], {duration: 180, easing: 'ease-out'});
      }
    });
  });

  const links = Array.from(document.querySelectorAll('#site-nav a')).filter((link) => link.hash && document.getElementById(link.hash.slice(1)));
  links.forEach((link) => listen(link, 'click', () => {
    const menu = document.querySelector('#site-nav .hidden-links');
    const button = document.querySelector('#site-nav > button');
    if (menu && button && !menu.classList.contains('hidden')) button.click();
  }));
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  let pending = false;
  let activeSectionId;
  const update = () => {
    pending = false;
    // Match the homepage's scroll-padding, allowing two pixels for rounding.
    const offset = (document.querySelector('.masthead')?.offsetHeight || 70) + 26;
    let active = sections[0];
    sections.forEach((section) => { if (section.getBoundingClientRect().top <= offset) active = section; });
    if (activeSectionId === active?.id) return;
    activeSectionId = active?.id;
    links.forEach((link) => {
      if (link.hash === `#${active?.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const schedule = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
  listen(window, 'scroll', schedule, { passive: true });
  listen(window, 'resize', schedule);
  update();

}
document.addEventListener('DOMContentLoaded', initializeHome);
document.addEventListener('site:navigated', initializeHome);
