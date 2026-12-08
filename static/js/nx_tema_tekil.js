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
    if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", hedef);
      if (document.body) {
        document.body.setAttribute("data-theme", hedef);
      }
    }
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
      if (el.value !== aktifTema) {
        el.value = aktifTema;
      }
      var butonlar = el.querySelectorAll("[data-tema-deger]");
      for (var j = 0; j < butonlar.length; j++) {
        var btn = butonlar[j];
        var secili = btn.getAttribute("data-tema-deger") === aktifTema;
        btn.setAttribute("aria-pressed", secili ? "true" : "false");
        btn.classList.toggle("aktif", secili);
      }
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
          var deger = (ev && ev.detail && ev.detail.value) || el.value;
          if (gecerliMi(deger)) {
            uygula(deger, true);
          }
        });
        var butonlar = el.querySelectorAll("[data-tema-deger]");
        for (var j = 0; j < butonlar.length; j++) {
          butonlar[j].addEventListener("click", function () {
            var d = this.getAttribute("data-tema-deger");
            if (gecerliMi(d)) {
              uygula(d, true);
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
