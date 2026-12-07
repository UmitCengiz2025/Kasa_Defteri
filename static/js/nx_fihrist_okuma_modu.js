/* NexTR — 0xCF Fihrist / Okuma Modu Geçiş Denetleyicisi */
(function (global) {
  "use strict";
  var STORE_KEY = "nx_fihrist_okuma_modu";
  var ICON_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22z"/>' +
    '<path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22z"/>' +
    '</svg>';

  function isEnabled() {
    try { return localStorage.getItem(STORE_KEY) === "1"; } catch (e) { return false; }
  }

  function applyReadingMode(on) {
    var aktif = !!on;
    if (aktif) document.documentElement.setAttribute("data-reading-mode", "1");
    else document.documentElement.removeAttribute("data-reading-mode");
    try { localStorage.setItem(STORE_KEY, aktif ? "1" : "0"); } catch (e) {}
    document.querySelectorAll("[data-nx-fihrist-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", aktif ? "true" : "false");
      btn.classList.toggle("active", aktif);
    });
    try {
      global.dispatchEvent(new CustomEvent("nx:reading-mode-changed", { detail: { enabled: aktif } }));
    } catch (e) {}
  }

  function toggleReadingMode() {
    applyReadingMode(!document.documentElement.hasAttribute("data-reading-mode"));
  }

  function findThemeButton() {
    var selectors = [
      "[data-theme-toggle]", "#themeToggle", "#btnTheme", "#temaBtn",
      "button[onclick*='theme' i]", "button[onclick*='tema' i]",
      "button[aria-label*='tema' i]", "button[title*='tema' i]",
      "button[aria-label*='theme' i]", "button[title*='theme' i]"
    ];
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      if (el) return el;
    }
    var btns = document.querySelectorAll("header button, nav button, .topbar button, .hdr button");
    for (var j = 0; j < btns.length; j++) {
      var t = (btns[j].textContent || "").toLowerCase();
      if (t.indexOf("aydınlık") !== -1 || t.indexOf("karanlık") !== -1 || t.indexOf("tema") !== -1) {
        return btns[j];
      }
    }
    return null;
  }

  function mountButton() {
    applyReadingMode(isEnabled());
    if (document.querySelector("[data-nx-fihrist-toggle]")) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nx-fihrist-btn";
    btn.setAttribute("data-nx-fihrist-toggle", "1");
    btn.setAttribute("aria-pressed", isEnabled() ? "true" : "false");
    btn.title = "Fihrist / Okuma Modu";
    btn.innerHTML = ICON_SVG + "<span>Fihrist</span>";
    btn.addEventListener("click", toggleReadingMode);
    var themeBtn = findThemeButton();
    if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.insertBefore(btn, themeBtn.nextSibling);
    } else {
      var host = document.querySelector("header, nav, .topbar, .hdr");
      if (host) host.appendChild(btn);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountButton);
  } else {
    mountButton();
  }
  global.NxFihristModu = { apply: applyReadingMode, toggle: toggleReadingMode, isEnabled: isEnabled };
})(window);
