let tocLifecycle;
function initializeToc() {
  tocLifecycle?.abort();
  const lifecycle = new AbortController();
  tocLifecycle = lifecycle;
  const listen = (target, type, callback, options = {}) => target?.addEventListener(type, callback, { ...options, signal: lifecycle.signal });

  const desktopBreakpoint = 925;
  const fallbackMastheadHeight = 70;
  const tocContainer = document.querySelector("[data-toc-container]");
  const tocPanel = tocContainer?.querySelector(".toc");
  const tocToggle = tocContainer?.querySelector(".toc__toggle");
  const tocClose = tocContainer?.querySelector(".toc__close");
  const tocBackdrop = tocContainer?.querySelector(".toc__backdrop");

  if (!tocContainer || !tocPanel || !tocToggle) {
    return;
  }

  // A grid sibling reserves actual space; a floating sticky TOC overlaps long posts.
  const academicLayout = tocContainer.closest('.academic-blog');
  if (academicLayout && tocContainer.parentElement !== academicLayout) {
    academicLayout.classList.add('has-toc');
    academicLayout.querySelector(':scope > .page').after(tocContainer);
  }

  const tocLinks = Array.from(tocPanel.querySelectorAll('.toc__menu a[href^="#"]'));
  const tocItems = Array.from(tocPanel.querySelectorAll(".toc__menu li"));
  const tocHeadings = tocLinks
    .map((link) => {
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") {
        return null;
      }

      const id = decodeURIComponent(hash.slice(1));
      return document.getElementById(id);
    })
    .filter(Boolean);

  const closeToc = () => {
    const restoreFocus = tocPanel.contains(document.activeElement);
    tocContainer.classList.remove("is-open");
    tocToggle.setAttribute("aria-expanded", "false");

    if (tocBackdrop) {
      tocBackdrop.hidden = true;
    }
    if (restoreFocus && window.innerWidth < desktopBreakpoint) tocToggle.focus({ preventScroll: true });
  };

  const openToc = () => {
    tocContainer.classList.add("is-open");
    tocToggle.setAttribute("aria-expanded", "true");

    if (tocBackdrop) {
      tocBackdrop.hidden = false;
    }
  };

  const syncTocMetrics = () => {
    const mastheadHeight = document.querySelector(".masthead")?.offsetHeight || fallbackMastheadHeight;
    const pageHeader = document.querySelector(".page__inner-wrap > header");
    const pageContent = document.querySelector(".page__content");
    let alignOffset = 0;

    document.documentElement.style.setProperty("--masthead-height", `${mastheadHeight}px`);
    tocContainer.style.setProperty("--toc-sticky-top", `${mastheadHeight + 24}px`);

    if (pageHeader && pageContent && window.innerWidth >= desktopBreakpoint) {
      const headerTop = pageHeader.getBoundingClientRect().top + window.scrollY;
      const contentTop = pageContent.getBoundingClientRect().top + window.scrollY;
      alignOffset = Math.max(0, contentTop - headerTop);
    }

    tocContainer.style.setProperty("--toc-align-offset", `${alignOffset}px`);

    if (window.innerWidth >= desktopBreakpoint) {
      closeToc();
    }
  };

  let currentActiveLink = null;
  const setActiveTocLink = (activeLink) => {
    if (!activeLink || activeLink === currentActiveLink) {
      return;
    }

    currentActiveLink = activeLink;
    tocItems.forEach((item) => item.classList.remove("active"));
    tocLinks.forEach((link) => link.removeAttribute("aria-current"));
    activeLink.closest("li")?.classList.add("active");
    activeLink.setAttribute("aria-current", "location");
  };

  const syncActiveHeading = () => {
    if (!tocHeadings.length || !tocLinks.length) {
      return;
    }

    const mastheadHeight = document.querySelector(".masthead")?.offsetHeight || fallbackMastheadHeight;
    const activationTop = mastheadHeight + 36;
    let activeHeading = tocHeadings[0];

    tocHeadings.forEach((heading) => {
      if (heading.getBoundingClientRect().top <= activationTop) {
        activeHeading = heading;
      }
    });

    const activeLink = tocLinks.find((link) => link.getAttribute("href") === `#${activeHeading.id}`);
    setActiveTocLink(activeLink);
  };

  let ticking = false;
  const requestActiveHeadingSync = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(() => {
      syncActiveHeading();
      ticking = false;
    });
  };

  syncTocMetrics();
  syncActiveHeading();

  listen(tocToggle, "click", () => {
    if (tocContainer.classList.contains("is-open")) {
      closeToc();
      return;
    }

    openToc();
  });

  listen(tocClose, "click", closeToc);
  listen(tocBackdrop, "click", closeToc);

  tocLinks.forEach((link) => {
    listen(link, "click", (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const hash = link.getAttribute("href");
      const heading = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!heading) return;
      event.preventDefault();
      closeToc();
      // Push the anchor without triggering a second native hash scroll.
      // Keep native history restoration enabled for Back/Forward.
      if (location.hash !== hash) history.pushState(null, "", hash);
      heading.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start"
      });
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    });
  });

  listen(window, "pageshow", () => {
    syncTocMetrics();
    requestActiveHeadingSync();
  });
  listen(window, "popstate", requestActiveHeadingSync);
  listen(window, "hashchange", requestActiveHeadingSync);
  listen(window, "resize", syncTocMetrics);
  listen(window, "orientationchange", syncTocMetrics);
  listen(window, "scroll", requestActiveHeadingSync, { passive: true });

  listen(document, "keydown", (event) => {
    if (event.key === "Escape") {
      closeToc();
    }
  });

}
document.addEventListener('DOMContentLoaded', initializeToc);
document.addEventListener('site:navigated', initializeToc);
