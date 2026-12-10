/* NexTR 25 Dil Modülü (nx_ust_bar.js üzerindeki NexTRDil API'sine köprü + RTL desteği) */
(function (global) {
  "use strict";
  if (global.NexTRDil && typeof global.NexTRDil.sayfayiCevir === "function") return;
  var ANAHTAR = "nx_dil";
  var SUD_ANAHTAR = "sudeloji_lang";
  var DILLER = ["tr","en","de","fr","es","ar","ru","zh-CN","ja","ko","it","pt","nl","pl","az","fa","uk","el","sv","hi","id","vi","ro","bg","he"];
  var RTL = ["ar","fa","he"];
  function gecerli(k) {
    var s = String(k || "").trim();
    for (var i = 0; i < DILLER.length; i++) {
      if (DILLER[i].toLowerCase() === s.toLowerCase()) return DILLER[i];
    }
    return "tr";
  }
  function oku() {
    if (global.NexTRUstBar && typeof global.NexTRUstBar.dilOku === "function") return global.NexTRUstBar.dilOku();
    try { return gecerli(global.localStorage.getItem(ANAHTAR) || global.localStorage.getItem(SUD_ANAHTAR)); } catch (_) { return "tr"; }
  }
  function uygula(kod) {
    if (global.NexTRUstBar && typeof global.NexTRUstBar.dilAyarla === "function") return global.NexTRUstBar.dilAyarla(kod);
    var h = gecerli(kod);
    try {
      global.localStorage.setItem(ANAHTAR, h);
      global.localStorage.setItem(SUD_ANAHTAR, h);
    } catch (_) {}
    if (document.documentElement) {
      document.documentElement.setAttribute("lang", h);
      document.documentElement.setAttribute("dir", RTL.indexOf(h) !== -1 ? "rtl" : "ltr");
    }
    return h;
  }
  global.NexTRDil = { oku: oku, uygula: uygula, bagla: function () {}, diller: DILLER };
})(window);
