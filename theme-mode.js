(function () {
  const KEY = "aletheia_display_mode";
  const root = document.documentElement;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mode-switch-btn";
  btn.setAttribute("aria-label", "تبديل الوضع النهاري والليلي");
  btn.innerHTML =
    '<span class="mode-switch-icon">☀️</span><span class="mode-switch-text">الوضع النهاري</span>';

  // البحث عن زر طباعة PDF داخل الهيدر ووضع زر الثيم بجانبه مباشرة
  const headerButtons = Array.from(document.querySelectorAll("header button, nav button, button"));
  const pdfBtn = headerButtons.find(function (el) {
    return el.textContent && (el.textContent.includes("PDF") || el.textContent.includes("طباعة"));
  });

  if (pdfBtn && pdfBtn.parentElement) {
    // عمل غلاف مرن يجمع زر PDF وزر الثيم جنباً إلى جنب بانتظام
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
