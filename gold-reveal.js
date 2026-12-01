* Non-destructive reveal, stagger observer & Light/Dark theme toggle — zero modifications to app state */
(function () {
  /* ------------------------------------------------------------------------
     1. Light / Dark Theme Toggle (Attic Marble <-> Obsidian Void)
     ------------------------------------------------------------------------ */
  const THEME_STORAGE_KEY = 'prometheus-theme';
  const SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
  const MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function applyTheme(theme, btn) {
    const isLight = theme === 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#f6f1e7' : '#08080a');
    }
    if (btn) {
      btn.setAttribute('aria-pressed', String(isLight));
      btn.setAttribute('title', isLight ? 'التبديل إلى الوضع الداكن' : 'التبديل إلى الوضع الفاتح');
      btn.innerHTML = isLight
        ? MOON_ICON + '<span>الوضع الداكن</span>'
        : SUN_ICON + '<span>الوضع الفاتح</span>';
    }
  }

  function mountThemeToggle() {
    const initialTheme = getInitialTheme();
    const actions = document.querySelector('.topbar-actions');
    let toggleBtn = document.getElementById('btnThemeToggle');

    if (actions && !toggleBtn) {
      toggleBtn = document.createElement('button');
      toggleBtn.id = 'btnThemeToggle';
      toggleBtn.className = 'icon-btn theme-toggle-btn';
      toggleBtn.type = 'button';
      actions.insertBefore(toggleBtn, actions.firstChild);

      toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
        const next = current === 'light' ? 'dark' : 'light';
        applyTheme(next, toggleBtn);
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (_) {}
      });
    }

    applyTheme(initialTheme, toggleBtn);
  }

  mountThemeToggle();

  /* ------------------------------------------------------------------------
     2. Non-destructive Stagger & Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const appContainer = document.getElementById('appContainer');
  if (!appContainer) return;

  let revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 120px 0px' }
  );

  function enhanceRenderedView() {
    // Stagger cards cleanly inside slide stage (capped at first 6 cards)
    const stageCards = appContainer.querySelectorAll('.slide-stage .info-card, .slide-stage .stat-box, .slide-stage .plot-step');
    stageCards.forEach((card, idx) => {
      if (idx < 6) {
        card.style.setProperty('--gold-delay', `${idx * 65}ms`);
        card.classList.add('gold-stagger');
      }
    });

    // Scroll reveal for reading-mode sections (keep team cards immediately visible)
    document.querySelectorAll('.reading-section').forEach((el) => {
      if (!el.hasAttribute('data-gold-reveal')) {
        el.setAttribute('data-gold-reveal', '');
        revealObserver.observe(el);
      }
    });
  }

  // Run initially and whenever #appContainer re-renders
  enhanceRenderedView();

  const domObserver = new MutationObserver(() => {
    enhanceRenderedView();
  });

  domObserver.observe(appContainer, { childList: true });
})();
