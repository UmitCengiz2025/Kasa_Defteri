/* NexTR Ortak Tekil Tema Yöneticisi (Yalnızca Ayarlar Sayfasından Kontrol Edilir) */
(function (global) {
  "use strict";

  var ANAHTAR = "nx_tema";
  var ESKI_KASA_ANAHTARI = "kasa_v2_theme";
  var GECERLI_TEMALAR = ["light", "dark", "renkli", "dokulu"];
  var ETIKETLER = {
    light: "Aydınlık",
    dark: "Karanlık",
    renkli: "Renkli",
    dokulu: "Dokulu"
  };

  function cerezAlanEki() {
    try {
      var h = String((global.location && global.location.hostname) || "").toLowerCase();
      if (h === "nextr.tr" || h.slice(-9) === ".nextr.tr") {
        return "; domain=.nextr.tr";
      }
    } catch (_) {}
    return "";
  }

  function cerezOku(ad) {
    try {
      var parcalar = String(document.cookie || "").split(";");
      var aranan = ad + "=";
      for (var i = 0; i < parcalar.length; i++) {
        var p = parcalar[i].replace(/^\s+/, "");
        if (p.indexOf(aranan) === 0) {
          return decodeURIComponent(p.slice(aranan.length));
        }
      }
    } catch (_) {}
    return null;
  }

  function cerezYaz(ad, deger) {
    try {
      document.cookie = ad + "=" + encodeURIComponent(String(deger)) + cerezAlanEki() + "; path=/; max-age=31536000; SameSite=Lax";
    } catch (_) {}
  }

  function gecerliMi(tema) {
    return GECERLI_TEMALAR.indexOf(tema) !== -1;
  }

  function oku() {
    var kayit = null;
    try {
      var ck = cerezOku(ANAHTAR);
      if (gecerliMi(ck)) {
        kayit = ck;
        if (global.localStorage.getItem(ANAHTAR) !== ck) {
          global.localStorage.setItem(ANAHTAR, ck);
          global.localStorage.setItem(ESKI_KASA_ANAHTARI, ck);
        }
      } else {
        kayit = global.localStorage.getItem(ANAHTAR);
        if (!gecerliMi(kayit)) {
          var eski = global.localStorage.getItem(ESKI_KASA_ANAHTARI);
          if (gecerliMi(eski)) {
            kayit = eski;
            global.localStorage.setItem(ANAHTAR, kayit);
          }
        }
        if (gecerliMi(kayit)) cerezYaz(ANAHTAR, kayit);
      }
    } catch (_) {}
    if (!gecerliMi(kayit)) {
      kayit = "light";
    }
    return kayit;
  }

  function uygula(tema, kaydet) {
    var hedef = gecerliMi(tema) ? tema : "light";
    var renk = hedef === "dark" ? "#0f1115" : (hedef === "renkli" ? "#f3f7fc" : (hedef === "dokulu" ? "#f2f0ea" : "#ffffff"));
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
      cerezYaz(ANAHTAR, hedef);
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

  function gorselOku() {
    var fontOlcek = 100;
    var yuksekKontrast = false;
    var hareketNormal = true;
    try {
      var rf = cerezOku("nx_gorsel_font_olcek");
      if (rf == null || rf === "") rf = global.localStorage.getItem("nx_gorsel_font_olcek");
      if (rf == null || rf === "") rf = global.localStorage.getItem("sudeloji_font_scale_v1");
      var nf = Number(rf);
      if (isFinite(nf) && nf >= 90 && nf <= 115) fontOlcek = nf;

      var rk = cerezOku("nx_gorsel_kontrast");
      if (rk == null || rk === "") rk = global.localStorage.getItem("nx_gorsel_kontrast");
      if (rk == null || rk === "") rk = global.localStorage.getItem("sudeloji_high_contrast_v1");
      yuksekKontrast = (rk === "1" || rk === "true");

      var rh = cerezOku("nx_gorsel_hareket");
      if (rh == null || rh === "") rh = global.localStorage.getItem("nx_gorsel_hareket");
      if (rh == null || rh === "") rh = global.localStorage.getItem("sudeloji_card_motion_v1");
      hareketNormal = !(rh === "0" || rh === "false");
    } catch (_) {}
    return { fontOlcek: fontOlcek, yuksekKontrast: yuksekKontrast, hareketNormal: hareketNormal };
  }

  function gorselUygula(ayar, kaydet) {
    var mevcut = gorselOku();
    var hedef = {
      fontOlcek: mevcut.fontOlcek,
      yuksekKontrast: mevcut.yuksekKontrast,
      hareketNormal: mevcut.hareketNormal
    };
    if (ayar && typeof ayar === "object") {
      if (ayar.fontOlcek !== undefined) {
        var nf = Number(ayar.fontOlcek);
        if (isFinite(nf)) hedef.fontOlcek = Math.max(90, Math.min(115, nf));
      }
      if (ayar.yuksekKontrast !== undefined) hedef.yuksekKontrast = Boolean(ayar.yuksekKontrast);
      if (ayar.hareketNormal !== undefined) hedef.hareketNormal = Boolean(ayar.hareketNormal);
      if (kaydet !== false) {
        try {
          global.localStorage.setItem("nx_gorsel_font_olcek", String(hedef.fontOlcek));
          global.localStorage.setItem("sudeloji_font_scale_v1", String(hedef.fontOlcek));
          global.localStorage.setItem("nx_gorsel_kontrast", hedef.yuksekKontrast ? "1" : "0");
          global.localStorage.setItem("sudeloji_high_contrast_v1", hedef.yuksekKontrast ? "1" : "0");
          global.localStorage.setItem("nx_gorsel_hareket", hedef.hareketNormal ? "1" : "0");
          global.localStorage.setItem("sudeloji_card_motion_v1", hedef.hareketNormal ? "1" : "0");
        } catch (_) {}
        cerezYaz("nx_gorsel_font_olcek", String(hedef.fontOlcek));
        cerezYaz("nx_gorsel_kontrast", hedef.yuksekKontrast ? "1" : "0");
        cerezYaz("nx_gorsel_hareket", hedef.hareketNormal ? "1" : "0");
      }
    }
    var root = document.documentElement;
    if (root) {
      root.style.fontSize = (hedef.fontOlcek === 100) ? "" : (hedef.fontOlcek + "%");
      if (hedef.yuksekKontrast) root.setAttribute("data-contrast", "high");
      else root.removeAttribute("data-contrast");
      if (!hedef.hareketNormal) root.setAttribute("data-motion", "reduced");
      else root.removeAttribute("data-motion");
    }
    try {
      global.dispatchEvent(new CustomEvent("nx-gorsel-degisti", { detail: hedef }));
    } catch (_) {}
    return hedef;
  }

  // Sayfa yüklenirken flaşsız ilk uygulama
  uygula(oku(), false);
  gorselUygula(null, false);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bagla);
  } else {
    bagla();
  }

  global.addEventListener("storage", function (ev) {
    if (!ev) return;
    if (ev.key === ANAHTAR && gecerliMi(ev.newValue)) {
      uygula(ev.newValue, false);
    }
    if (ev.key === "nx_gorsel_font_olcek" || ev.key === "nx_gorsel_kontrast" || ev.key === "nx_gorsel_hareket") {
      gorselUygula(null, false);
    }
  });

  global.NexTRTema = {
    anahtar: ANAHTAR,
    temalar: GECERLI_TEMALAR.slice(),
    etiketler: ETIKETLER,
    oku: oku,
    uygula: uygula,
    bagla: bagla,
    gorselOku: gorselOku,
    gorselUygula: gorselUygula
  };
})(window);
