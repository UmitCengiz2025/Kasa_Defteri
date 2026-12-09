/* NexTR Çoklu Dil Modülü (nx_ust_bar.js üzerindeki NexTRDil API'sine köprü) */
(function (global) {
  "use strict";
  if (global.NexTRDil) return;
  var ANAHTAR = "nx_dil";
  function oku() {
    try { return global.localStorage.getItem(ANAHTAR) === "en" ? "en" : "tr"; } catch (_) { return "tr"; }
  }
  function uygula(kod) {
    var h = kod === "en" ? "en" : "tr";
    try { global.localStorage.setItem(ANAHTAR, h); } catch (_) {}
    if (document.documentElement) document.documentElement.setAttribute("lang", h);
    return h;
  }
  global.NexTRDil = { oku: oku, uygula: uygula, bagla: function () {} };
})(window);
