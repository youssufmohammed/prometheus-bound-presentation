(function () {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealSelector = [
    ".hero-card",
    ".info-card",
    ".card",
    ".quiz-card",
    ".content-card",
    ".team-box",
    ".credits-card",
    "[class*='-card']"
  ].join(", ");

  const elements = Array.from(document.querySelectorAll(revealSelector));

  if (prefersReducedMotion) {
    elements.forEach(function (el) {
      el.classList.add("gold-revealed");
    });
    return;
  }

  if ("IntersectionObserver" in window && elements.length > 0) {
    elements.forEach(function (el) {
      el.classList.add("gold-reveal-ready");
    });

    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("gold-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.06,
        rootMargin: "0px 0px -16px 0px"
      }
    );

    elements.forEach(function (el) {
      io.observe(el);
    });

    setTimeout(function () {
      elements.forEach(function (el) {
        el.classList.add("gold-revealed");
      });
    }, 1200);
  }

  let activeTapEl = null;
  let tapTimeout = null;

  document.addEventListener(
    "click",
    function (e) {
      const target = e.target.closest(
        "button, a, .btn, .nav-btn, .tab-btn, .team-box, .hero-card, .info-card, .card"
      );
      if (!target) return;

      if (activeTapEl) {
        activeTapEl.classList.remove("gold-press-feedback");
      }

      target.classList.add("gold-press-feedback");
      activeTapEl = target;

      clearTimeout(tapTimeout);
      tapTimeout = setTimeout(function () {
        target.classList.remove("gold-press-feedback");
        if (activeTapEl === target) activeTapEl = null;
      }, 170);
    },
    { passive: true }
  );
})();
