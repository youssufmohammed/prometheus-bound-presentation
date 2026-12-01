(function () {
  const KEY = "aletheia_display_mode";
  const root = document.documentElement;

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "mode-switch-btn";
  btn.setAttribute("aria-label", "تبديل الوضع النهاري والليلي");
  btn.innerHTML = '<span class="mode-switch-icon">☀️</span><span class="mode-switch-text">Light Mode</span>';

  document.body.appendChild(btn);

  const icon = btn.querySelector(".mode-switch-icon");
  const text = btn.querySelector(".mode-switch-text");

  function setMode(mode) {
    const isLight = mode === "light";
    if (isLight) {
      root.setAttribute("data-mode", "light");
      icon.textContent = "🌙";
      text.textContent = "Night Mode";
    } else {
      root.removeAttribute("data-mode");
      icon.textContent = "☀️";
      text.textContent = "Light Mode";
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
