(function () {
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
        threshold: 0.08,
        rootMargin: "0px 0px -20px 0px"
      }
    );

    elements.forEach(function (el) {
      io.observe(el);
    });

    // ضمان عدم بقاء أي عنصر مخفي لو السكرول سريع
    setTimeout(function () {
      elements.forEach(function (el) {
        el.classList.add("gold-revealed");
      });
    }, 1400);
  }

  // لمسة ضغط خفيفة وسريعة بدون إعادة حساب layout مرهقة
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
      }, 200);
    },
    { passive: true }
  );
})();
