/* NexTR — 0xCF NexTR Proje Fihristi / Rehberi */
(function (global) {
  "use strict";
  var ICON_SVG =
    '<svg viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22z"/>' +
    '<path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5A2.5 2.5 0 0 1 22 22z"/>' +
    "</svg>";
  var CLOSE_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var _hn = String((global.location && global.location.hostname) || "").toLowerCase();
  var _odyMi = _hn === "odyoloji.nextr.tr" || _hn === "sudeloji.nextr.tr";
  var CANLI_PROJELER = _odyMi ? [
    { name: "Sudeloji · Odyoloji Platformu", url: "/index.html", desc: "Medikal odyoloji simülasyon, 27 klinik cihaz konsolu ve akademik eğitim." },
    { name: "Sudeloji · Cihaz Vitrini (27)", url: "/vitrin/index.html", desc: "27 klinik odyoloji cihazının 2.5D/3D OLED konsol vitrini." },
    { name: "Sudeloji · Klinik Cihazlar (K2)", url: "/cihaz/index.html", desc: "AC40 odyometri, ABR, OAE, timpanometri, REM-FIT ve vestibüler modüller." },
    { name: "Sudeloji · Akademi & OSCE (K5)", url: "/akademi/index.html", desc: "Öğrenci arşivi, QR eşleştirme ve akademik değerlendirme merkezi." },
    { name: "Sudeloji · Üyelik & Sözleşmeler", url: "/uyelik/index.html", desc: "Üyelik, doğrulama ve KVKK sözleşme merkezi." },
    { name: "Sudeloji · Site Ayarları", url: "/ayarlar/index.html", desc: "Tema, ses, dalga arka planı ve cihaz ayarları." }
  ] : [
    { name: "NexTR Ana Portal", url: "/index.html", desc: "NexTR dijital çözüm merkezi, modül vitrini ve merkezi komuta kapısı." },
    { name: "MT5 Ticaret Motoru", url: "/mt5/index.html", desc: "33 varlık 4H matris, WFO/Backtest ve Spread/Swap kalkanı." },
    { name: "İddaa & TJK Analitik", url: "/iddaa/index.html", desc: "Dixon-Coles, Bayes konsensüs ve kupon takip ekranları." },
    { name: "Merkezi Rehber & Gruplar", url: "/rehber/index.html", desc: "İzole rehber, CSV/Excel aktarımı ve mesaj grupları." },
    { name: "Üyelik & Sözleşmeler", url: "/uyelik/index.html", desc: "Üyelik, doğrulama ve KVKK sözleşme merkezi." },
    { name: "Site Ayarları", url: "/ayarlar/index.html", desc: "Tema, ses, dalga arka planı ve dokunsal ayarlar." }
  ];
  var YEREL_SERVISLER = _odyMi ? [
    { name: "Sudeloji Yerel Sunucu", url: "http://127.0.0.1:5055", desc: "Sudeloji yerel Flask geliştirme ve klinik test sunucusu." }
  ] : [
    { name: "NexTR Yerel Komuta Merkezi", url: "http://127.0.0.1:5000", desc: "Ana Flask sunucusu, portföy, kasa ve ticaret/analitik motorları." }
  ];
  function esc(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function isCurrent(url) {
    try {
      var u = new URL(url);
      return u.origin === global.location.origin && (u.pathname === "/" || global.location.pathname.indexOf(u.pathname) === 0);
    } catch (e) { return false; }
  }
  function renderRows(items) {
    return items.map(function (it) {
      var aktif = isCurrent(it.url);
      var kisaUrl = it.url.replace(/^https?:\/\//, "");
      return '<a class="nx-fihrist-row" href="' + esc(it.url) + '" target="_blank" rel="noopener noreferrer">' +
        '<div><div class="nx-fihrist-name">' + esc(it.name) + (aktif ? ' <span class="nx-fihrist-tag">Aktif</span>' : "") + "</div>" +
        '<div class="nx-fihrist-desc">' + esc(it.desc) + "</div></div>" +
        '<span class="nx-fihrist-url">' + esc(kisaUrl) + "</span></a>";
    }).join("");
  }
  function ensureModal() {
    var bd = document.getElementById("nxFihristBackdrop");
    if (bd) return bd;
    bd = document.createElement("div");
    bd.id = "nxFihristBackdrop";
    bd.className = "nx-fihrist-backdrop";
    bd.setAttribute("role", "dialog");
    bd.setAttribute("aria-modal", "true");
    bd.setAttribute("aria-label", "NexTR Proje Fihristi");
    bd.innerHTML =
      '<div class="nx-fihrist-dialog"><div class="nx-fihrist-head">' +
      '<div><h3 class="nx-fihrist-title">NexTR Proje Fihristi</h3>' +
      '<p class="nx-fihrist-sub">Aktif GitHub Pages, web portalları ve yerel komuta servisleri</p></div>' +
      '<button type="button" class="nx-fihrist-close" id="nxFihristCloseBtn" aria-label="Kapat">' + CLOSE_SVG + "</button></div>" +
      '<div class="nx-fihrist-grp">Yayınlanmış Web &amp; GitHub Pages Projeleri</div><div class="nx-fihrist-list">' + renderRows(CANLI_PROJELER) + "</div>" +
      '<div class="nx-fihrist-grp">Yerel Geliştirme / Komuta Servisleri</div><div class="nx-fihrist-list">' + renderRows(YEREL_SERVISLER) + "</div></div>";
    bd.addEventListener("click", function (ev) { if (ev.target === bd) close(); });
    document.body.appendChild(bd);
    document.getElementById("nxFihristCloseBtn").addEventListener("click", close);
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && bd.classList.contains("is-open")) close(); });
    return bd;
  }
  function syncButtons(openState) {
    document.querySelectorAll("[data-nx-fihrist-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-expanded", openState ? "true" : "false");
      btn.classList.toggle("active", openState);
    });
  }
  function open() { ensureModal().classList.add("is-open"); syncButtons(true); }
  function close() { var bd = document.getElementById("nxFihristBackdrop"); if (bd) bd.classList.remove("is-open"); syncButtons(false); }
  function toggle() { var bd = document.getElementById("nxFihristBackdrop"); if (bd && bd.classList.contains("is-open")) close(); else open(); }
  function findThemeButton() {
    var selectors = ["[data-theme-toggle]", "#themeToggle", "#btnTheme", "#temaBtn", "button[onclick*='theme' i]", "button[onclick*='tema' i]", "button[aria-label*='tema' i]", "button[title*='tema' i]"];
    for (var i = 0; i < selectors.length; i++) { var el = document.querySelector(selectors[i]); if (el) return el; }
    var btns = document.querySelectorAll("header button, nav button, .topbar button, .hdr button");
    for (var j = 0; j < btns.length; j++) { var t = (btns[j].textContent || "").toLowerCase(); if (t.indexOf("aydınlık") !== -1 || t.indexOf("karanlık") !== -1 || t.indexOf("tema") !== -1) return btns[j]; }
    return null;
  }
  function mountButton() {
    try { document.documentElement.removeAttribute("data-reading-mode"); } catch (e) {}
    if (document.querySelector("[data-nx-fihrist-toggle]")) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "nx-fihrist-btn"; btn.setAttribute("data-nx-fihrist-toggle", "1");
    btn.setAttribute("aria-expanded", "false"); btn.title = "NexTR Proje Fihristi / Rehberi";
    btn.innerHTML = ICON_SVG + "<span>Fihrist</span>"; btn.addEventListener("click", toggle);
    var tb = findThemeButton();
    if (tb && tb.parentNode) tb.parentNode.insertBefore(btn, tb.nextSibling);
    else { var host = document.querySelector("header, nav, .topbar, .hdr"); if (host) host.appendChild(btn); }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountButton); else mountButton();
  global.NxFihristModu = { open: open, close: close, toggle: toggle };
})(window);
