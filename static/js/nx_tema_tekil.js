/* NexTR Ortak Tekil Tema Yöneticisi (Yalnızca Ayarlar Sayfasından Kontrol Edilir) */
(function (global) {
  "use strict";

  var ANAHTAR = "nx_tema";
  var ESKI_KASA_ANAHTARI = "kasa_v2_theme";
  var GECERLI_TEMALAR = ["light", "dark", "renkli"];
  var ETIKETLER = {
    light: "Aydınlık",
    dark: "Karanlık",
    renkli: "Renkli"
  };

  function gecerliMi(tema) {
    return GECERLI_TEMALAR.indexOf(tema) !== -1;
  }

  function oku() {
    var kayit = null;
    try {
      kayit = global.localStorage.getItem(ANAHTAR);
      if (!gecerliMi(kayit)) {
        var eski = global.localStorage.getItem(ESKI_KASA_ANAHTARI);
        if (gecerliMi(eski)) {
          kayit = eski;
          global.localStorage.setItem(ANAHTAR, kayit);
        }
      }
    } catch (_) {}
    if (!gecerliMi(kayit)) {
      kayit = "light";
    }
    return kayit;
  }

  function uygula(tema, kaydet) {
    var hedef = gecerliMi(tema) ? tema : "light";
    var renk = hedef === "dark" ? "#0f1115" : (hedef === "renkli" ? "#f3f7fc" : "#ffffff");
    if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", hedef);
      document.documentElement.style.colorScheme = (hedef === "dark" ? "dark" : "light");
      if (document.body) {
        document.body.setAttribute("data-theme", hedef);
      }
    }
    try {
      var head = document.head || document.getElementsByTagName("head")[0];
      if (head) {
        var mt = head.querySelector('meta[name="theme-color"]');
        if (!mt) {
          mt = document.createElement("meta");
          mt.setAttribute("name", "theme-color");
          head.appendChild(mt);
        }
        mt.setAttribute("content", renk);
      }
    } catch (_) {}
    if (kaydet !== false) {
      try {
        global.localStorage.setItem(ANAHTAR, hedef);
        global.localStorage.setItem(ESKI_KASA_ANAHTARI, hedef);
      } catch (_) {}
    }
    secicileriSenkronla(hedef);
    try {
      global.dispatchEvent(new CustomEvent("nx-tema-degisti", { detail: { tema: hedef } }));
    } catch (_) {}
    return hedef;
  }

  function secicileriSenkronla(aktifTema) {
    var seciciler = document.querySelectorAll("[data-nx-tema-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      var el = seciciler[i];
      el.setAttribute("data-value", aktifTema);
      try { if (el.value !== aktifTema) el.value = aktifTema; } catch (_) {}
      var kutu = el.closest ? el.closest(".nx-ac-ctrl-kutu") : null;
      var lblEl = kutu ? kutu.querySelector("[data-opt-lbl]") : el.querySelector(":scope > .nx-gs-trigger > .nx-gs-label");
      var seciliMetin = "";
      var butonlar = el.querySelectorAll("[data-tema-deger], .nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value], .nx-gs-opt[data-value]");
      for (var j = 0; j < butonlar.length; j++) {
        var btn = butonlar[j];
        var val = btn.getAttribute("data-tema-deger") || btn.getAttribute("data-value");
        var secili = val === aktifTema;
        btn.setAttribute("aria-pressed", secili ? "true" : "false");
        btn.classList.toggle("aktif", secili);
        btn.classList.toggle("is-active", secili);
        btn.classList.toggle("is-selected", secili);
        if (secili) {
          btn.setAttribute("data-selected", "1");
          seciliMetin = btn.getAttribute("data-label") || (btn.querySelector("span:last-child") ? btn.querySelector("span:last-child").textContent.trim() : btn.textContent.trim());
        } else {
          btn.removeAttribute("data-selected");
        }
      }
      if (lblEl && seciliMetin) lblEl.textContent = seciliMetin;
    }
  }

  function bagla() {
    var seciciler = document.querySelectorAll("[data-nx-tema-secici]");
    var aktif = oku();
    for (var i = 0; i < seciciler.length; i++) {
      (function (el) {
        if (el.dataset.nxTemaBagli === "1") return;
        el.dataset.nxTemaBagli = "1";
        el.addEventListener("change", function (ev) {
          var deger = (ev && ev.detail && ev.detail.value) || el.value || el.getAttribute("data-value");
          if (gecerliMi(deger)) {
            uygula(deger, true);
          }
        });
        var butonlar = el.querySelectorAll("[data-tema-deger], .nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value], .nx-gs-opt[data-value]");
        for (var j = 0; j < butonlar.length; j++) {
          butonlar[j].addEventListener("click", function () {
            var d = this.getAttribute("data-tema-deger") || this.getAttribute("data-value");
            if (gecerliMi(d)) {
              uygula(d, true);
              if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
                try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
              }
            }
          });
        }
      })(seciciler[i]);
    }
    secicileriSenkronla(aktif);
  }

  // Sayfa yüklenirken flaşsız ilk uygulama
  uygula(oku(), false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bagla);
  } else {
    bagla();
  }

  global.addEventListener("storage", function (ev) {
    if (ev && ev.key === ANAHTAR && gecerliMi(ev.newValue)) {
      uygula(ev.newValue, false);
    }
  });

  global.NexTRTema = {
    anahtar: ANAHTAR,
    temalar: GECERLI_TEMALAR.slice(),
    etiketler: ETIKETLER,
    oku: oku,
    uygula: uygula,
    bagla: bagla
  };
})(window);
