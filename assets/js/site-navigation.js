// Progressive navigation for the shared academic shell. Native links remain
// the fallback for downloads, external URLs, and pages with custom scripts.
const pages = new Map();
const parser = new DOMParser();
let currentKey = location.pathname + location.search;
let navigationId = 0;
const keyOf = url => url.pathname + url.search;
const candidate = link => link && !link.download && !link.target &&
  link.matches('#site-nav a[href], .blog-card__link') &&
  new URL(link.href).origin === location.origin;

function getPage(url) {
  const key = keyOf(url);
  if (!pages.has(key)) {
    const request = fetch(key, { credentials: 'same-origin' }).then(response => {
      if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) throw new Error('Not an HTML page');
      return response.text();
    }).catch(error => { pages.delete(key); throw error; });
    pages.set(key, request);
    if (pages.size > 12) pages.delete(pages.keys().next().value);
  }
  return pages.get(key);
}
function rememberPosition() {
  history.replaceState({ ...history.state, softScrollY: window.scrollY }, '', location.href);
}
async function navigate(url, { pop = false, y = 0 } = {}) {
  const id = ++navigationId;
  document.documentElement.classList.add('is-navigating');
  try {
    const html = await getPage(url);
    if (id !== navigationId) return;
    const next = parser.parseFromString(html, 'text/html');
    const oldShell = document.querySelector('.academic-home');
    const newShell = next.querySelector('.academic-home');
    // Special post renderers retain the standard full-page lifecycle.
    if (!oldShell || !newShell || newShell.querySelector('script, .language-mermaid, .language-plotly') ||
        next.querySelector('#MathJax-script')) throw new Error('Native navigation required');
    if (!pop) {
      rememberPosition();
      history.pushState({ softScrollY: 0 }, '', url.href);
    }
    // Retain the actual profile node and the rest of the page chrome.
    const profile = oldShell.querySelector(':scope > .home-profile');
    const newProfile = newShell.querySelector(':scope > .home-profile');
    if (profile && newProfile) {
      // Preserve the destination's profile markup when retaining the sidebar.
      const name = profile.querySelector('.author__name');
      const newName = newProfile.querySelector('.author__name');
      if (name && newName && name.tagName !== newName.tagName) name.replaceWith(newName);
      newProfile.replaceWith(profile);
    }
    document.body.className = next.body.className;
    oldShell.replaceWith(newShell);
    document.title = next.title;
    // Keep page-specific metadata in sync with the displayed article.
    for (const selector of ['link[rel="canonical"]', 'meta[name="description"]', 'meta[property^="og:"]', 'meta[name^="twitter:"]', 'script[type="application/ld+json"]']) {
      document.head.querySelectorAll(selector).forEach(node => node.remove());
      next.head.querySelectorAll(selector).forEach(node => document.head.appendChild(node.cloneNode(true)));
    }
    currentKey = keyOf(url);
    document.querySelectorAll('#site-nav a[href]').forEach(link => {
      const target = new URL(link.href);
      const active = !document.body.classList.contains('academic-home-page') && target.pathname.endsWith('/year-archive/');
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.dispatchEvent(new Event('site:navigated'));
    const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!pop && target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
    else window.scrollTo({ top: pop ? y : 0, behavior: 'instant' });
    const focusTarget = newShell.querySelector('.home-content, .page, .archive');
    focusTarget?.setAttribute('tabindex', '-1');
    focusTarget?.focus({ preventScroll: true });
    window.dispatchEvent(new Event('scroll'));
  } catch {
    if (id === navigationId) location.assign(url.href);
  } finally {
    if (id === navigationId) document.documentElement.classList.remove('is-navigating');
  }
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !candidate(link)) return;
  const url = new URL(link.href);
  if (keyOf(url) === currentKey) return;
  event.preventDefault();
  // Close the compact navigation before replacing content.
  const menu = document.querySelector('#site-nav .hidden-links');
  if (menu && !menu.classList.contains('hidden')) document.querySelector('#site-nav > button')?.click();
  navigate(url);
});
for (const eventName of ['pointerover', 'focusin']) {
  document.addEventListener(eventName, event => {
    const link = event.target.closest('a[href]');
    if (!candidate(link) || navigator.connection?.saveData) return;
    const url = new URL(link.href);
    if (keyOf(url) !== currentKey) getPage(url).catch(() => {});
  }, { passive: true });
}
window.addEventListener('popstate', event => {
  if (location.pathname + location.search !== currentKey) {
    navigate(new URL(location.href), { pop: true, y: event.state?.softScrollY || 0 });
  } else {
    // A Back action may cancel an in-flight fetch without replacing the shell.
    navigationId++;
    document.documentElement.classList.remove('is-navigating');
  }
});
