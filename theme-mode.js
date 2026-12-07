(function () {
  const KEY = "aletheia_display_mode";
  const root = document.documentElement;

  // حذف أي زر قديم متكرر
  document.querySelectorAll(".mode-switch-btn, #themeToggleBtn").forEach(function (old) {
    old.remove();
  });

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mode-switch-btn";
  btn.setAttribute("aria-label", "تبديل الوضع النهاري والليلي");
  btn.innerHTML =
    '<span class="mode-switch-icon">☀️</span><span class="mode-switch-text">الوضع النهاري</span>';

  // البحث عن عنصر "طباعة / PDF" أياً كان وسمه (button أو a أو div)
  const candidates = Array.from(
    document.querySelectorAll("header button, header a, nav button, nav a, button, a, [role='button']")
  );
  const pdfBtn = candidates.find(function (el) {
    const txt = (el.textContent || "").trim();
    return (txt.includes("PDF") || txt.includes("طباعة")) && txt.length < 30;
  });

  if (pdfBtn && pdfBtn.parentElement) {
    const groupWrapper = document.createElement("div");
    groupWrapper.className = "header-actions-group";
    pdfBtn.parentElement.insertBefore(groupWrapper, pdfBtn);
    groupWrapper.appendChild(pdfBtn);
    groupWrapper.appendChild(btn);
  } else {
    document.body.appendChild(btn);
    btn.classList.add("is-fallback-fixed");
  }

  const icon = btn.querySelector(".mode-switch-icon");
  const text = btn.querySelector(".mode-switch-text");

  function setMode(mode) {
    const isLight = mode === "light";
    if (isLight) {
      root.setAttribute("data-mode", "light");
      icon.textContent = "🌙";
      text.textContent = "الوضع الليلي";
    } else {
      root.removeAttribute("data-mode");
      icon.textContent = "☀️";
      text.textContent = "الوضع النهاري";
    }

    try {
      localStorage.setItem(KEY, isLight ? "light" : "dark");
    } catch (e) {}
  }

  let saved = "dark";
  try {
    saved = localStorage.getItem(KEY) || "dark";
  } catch (e) {}

  setMode(saved);

  btn.addEventListener("click", function () {
    const currentlyLight = root.getAttribute("data-mode") === "light";
    setMode(currentlyLight ? "dark" : "light");
  });
})();
function syncInlineContrasts(isLight) {
    const targets = document.querySelectorAll(
      ".slide, .slide.active, [class*='card'], [class*='box'], section, article, p, span, div"
    );

    targets.forEach(function (el) {
      if (el.closest && el.closest(".mode-switch-btn")) return;

      if (isLight) {
        const bg = window.getComputedStyle(el).backgroundColor;
        // لو الخلفية غامقة جداً أو سوداء، نخليها ورقة دافئة مريحة
        if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
          const rgb = bg.match(/\d+/g);
          if (rgb && rgb.length >= 3) {
            const brightness = (Number(rgb[0]) + Number(rgb[1]) + Number(rgb[2])) / 3;
            if (brightness < 95) {
              el.dataset.prevBg = el.style.backgroundColor || "";
              el.style.backgroundColor = "#f7f3ea";
            }
          }
        }
      } else if (el.dataset.prevBg !== undefined) {
        el.style.backgroundColor = el.dataset.prevBg;
        delete el.dataset.prevBg;
      }
    });
  }
const targets = document.querySelectorAll(
      ".slide, .slide.active, [class*='card'], [class*='box'], section, article"
    );
