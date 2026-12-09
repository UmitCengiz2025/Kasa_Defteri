/* NexTR Grup İçi Kalıcı İkon Sıralama (Drag-Drop / Touch / Klavye) ve Favori Ekranlar Yöneticisi */
(function (global) {
  "use strict";

  var SIRA_ONEK = "nx_ikon_sira:";
  var FAV_ANAHTAR = "nx_favoriler";
  var VARSAYILAN_FAV_SVG = '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/>';

  function htmlKacis(metin) {
    return String(metin == null ? "" : metin).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function svgCerceve(hamSvg, viewBox) {
    var vb = viewBox || "0 0 24 24";
    var ic = String(hamSvg || "").trim();
    if (!ic) ic = VARSAYILAN_FAV_SVG;
    if (ic.indexOf("<svg") === 0) return ic;
    return '<svg viewBox="' + htmlKacis(vb) + '" aria-hidden="true">' + ic + "</svg>";
  }

  /* ---- 1. GRUP İÇİ İKON SIRALAMA ---- */
  function siraOku(grupAnahtari) {
    if (!grupAnahtari) return [];
    try {
      var ham = global.localStorage.getItem(SIRA_ONEK + grupAnahtari);
      if (!ham) return [];
      var d = JSON.parse(ham);
      return Array.isArray(d) ? d.map(String) : [];
    } catch (_) {
      return [];
    }
  }

  function siraKaydet(grupAnahtari, idListesi) {
    if (!grupAnahtari || !Array.isArray(idListesi)) return;
    try {
      global.localStorage.setItem(SIRA_ONEK + grupAnahtari, JSON.stringify(idListesi.map(String)));
    } catch (_) {}
  }

  function siraUygula(grupAnahtari, ogeler, kimlikFn) {
    if (!Array.isArray(ogeler) || ogeler.length <= 1) return Array.isArray(ogeler) ? ogeler.slice() : [];
    var sira = siraOku(grupAnahtari);
    if (!sira.length) return ogeler.slice();

    var harita = {};
    var i;
    for (i = 0; i < ogeler.length; i++) {
      var id = String(typeof kimlikFn === "function" ? kimlikFn(ogeler[i], i) : (ogeler[i].id || i));
      if (!Object.prototype.hasOwnProperty.call(harita, id)) {
        harita[id] = { oge: ogeler[i], alindi: false };
      }
    }

    var sonuc = [];
    for (i = 0; i < sira.length; i++) {
      var sid = String(sira[i]);
      if (Object.prototype.hasOwnProperty.call(harita, sid) && !harita[sid].alindi) {
        harita[sid].alindi = true;
        sonuc.push(harita[sid].oge);
      }
    }
    for (i = 0; i < ogeler.length; i++) {
      var oid = String(typeof kimlikFn === "function" ? kimlikFn(ogeler[i], i) : (ogeler[i].id || i));
      if (Object.prototype.hasOwnProperty.call(harita, oid) && !harita[oid].alindi) {
        harita[oid].alindi = true;
        sonuc.push(harita[oid].oge);
      }
    }
    return sonuc;
  }

  function domSirasiTopla(seritEl) {
    var btns = seritEl.querySelectorAll(".nx-ico-tile");
    var idler = [];
    for (var i = 0; i < btns.length; i++) {
      btns[i].setAttribute("data-idx", String(i));
      idler.push(String(btns[i].getAttribute("data-ico-id") || i));
    }
    return idler;
  }

  function ikiDugmeyiYerDegistir(seritEl, kaynakBtn, hedefBtn, grupAnahtari, degisimCb) {
    if (!kaynakBtn || !hedefBtn || kaynakBtn === hedefBtn) return false;
    var cocuklar = Array.prototype.slice.call(seritEl.querySelectorAll(".nx-ico-tile"));
    var kIdx = cocuklar.indexOf(kaynakBtn);
    var hIdx = cocuklar.indexOf(hedefBtn);
    if (kIdx < 0 || hIdx < 0) return false;

    if (kIdx < hIdx) {
      seritEl.insertBefore(kaynakBtn, hedefBtn.nextSibling);
    } else {
      seritEl.insertBefore(kaynakBtn, hedefBtn);
    }

    var yeniIdler = domSirasiTopla(seritEl);
    siraKaydet(grupAnahtari, yeniIdler);
    if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
      try { global.NexTRTactile.tick(0, 0.7); } catch (_) {}
    }
    if (typeof degisimCb === "function") {
      try { degisimCb(yeniIdler); } catch (_) {}
    }
    return true;
  }

  function baglaSirala(seritEl, grupAnahtari, degisimCb) {
    if (!seritEl || seritEl.getAttribute("data-nx-sira-hazir") === "1") return;
    seritEl.setAttribute("data-nx-sira-hazir", "1");

    var suruklenen = null;
    var uzerindeki = null;
    var dokunmatikTimer = null;
    var dokunmatikAktif = false;
    var basX = 0;
    var basY = 0;
    var sonSuruklemeZamani = 0;

    function vurguTemizle() {
      if (uzerindeki) uzerindeki.classList.remove("is-drag-over");
      uzerindeki = null;
      var hepsi = seritEl.querySelectorAll(".nx-ico-tile.is-drag-over, .nx-ico-tile.is-dragging");
      for (var i = 0; i < hepsi.length; i++) {
        hepsi[i].classList.remove("is-drag-over", "is-dragging");
      }
    }

    var dugmeler = seritEl.querySelectorAll(".nx-ico-tile");
    for (var i = 0; i < dugmeler.length; i++) {
      (function (btn) {
        btn.setAttribute("draggable", "true");
        btn.setAttribute("aria-roledescription", "Sıralanabilir ikon (sürükle-bırak veya Alt+Ok)");

        btn.addEventListener("dragstart", function (ev) {
          suruklenen = btn;
          btn.classList.add("is-dragging");
          if (ev.dataTransfer) {
            ev.dataTransfer.effectAllowed = "move";
            try { ev.dataTransfer.setData("text/plain", btn.getAttribute("data-ico-id") || ""); } catch (_) {}
          }
        });

        btn.addEventListener("dragover", function (ev) {
          if (!suruklenen || suruklenen === btn) return;
          ev.preventDefault();
          if (ev.dataTransfer) ev.dataTransfer.dropEffect = "move";
          if (uzerindeki && uzerindeki !== btn) uzerindeki.classList.remove("is-drag-over");
          uzerindeki = btn;
          btn.classList.add("is-drag-over");
        });

        btn.addEventListener("dragleave", function () {
          btn.classList.remove("is-drag-over");
        });

        btn.addEventListener("drop", function (ev) {
          if (!suruklenen || suruklenen === btn) return;
          ev.preventDefault();
          ikiDugmeyiYerDegistir(seritEl, suruklenen, btn, grupAnahtari, degisimCb);
          sonSuruklemeZamani = Date.now();
          vurguTemizle();
          suruklenen = null;
        });

        btn.addEventListener("dragend", function () {
          vurguTemizle();
          suruklenen = null;
        });

        /* Dokunmatik uzun basma ile sürükle-bırak (260ms) */
        btn.addEventListener("touchstart", function (ev) {
          if (!ev.touches || ev.touches.length !== 1) return;
          basX = ev.touches[0].clientX;
          basY = ev.touches[0].clientY;
          dokunmatikAktif = false;
          if (dokunmatikTimer) clearTimeout(dokunmatikTimer);
          dokunmatikTimer = setTimeout(function () {
            dokunmatikAktif = true;
            suruklenen = btn;
            btn.classList.add("is-dragging");
            if (global.navigator && typeof global.navigator.vibrate === "function") {
              try { global.navigator.vibrate(14); } catch (_) {}
            }
          }, 260);
        }, { passive: true });

        btn.addEventListener("touchmove", function (ev) {
          if (!ev.touches || ev.touches.length !== 1) return;
          var dx = Math.abs(ev.touches[0].clientX - basX);
          var dy = Math.abs(ev.touches[0].clientY - basY);
          if (!dokunmatikAktif && (dx > 8 || dy > 8)) {
            if (dokunmatikTimer) { clearTimeout(dokunmatikTimer); dokunmatikTimer = null; }
            return;
          }
          if (!dokunmatikAktif || !suruklenen) return;
          ev.preventDefault();
          var el = document.elementFromPoint(ev.touches[0].clientX, ev.touches[0].clientY);
          var hedef = el && typeof el.closest === "function" ? el.closest(".nx-ico-tile") : null;
          if (hedef && seritEl.contains(hedef) && hedef !== suruklenen) {
            if (uzerindeki && uzerindeki !== hedef) uzerindeki.classList.remove("is-drag-over");
            uzerindeki = hedef;
            hedef.classList.add("is-drag-over");
          }
        }, { passive: false });

        btn.addEventListener("touchend", function () {
          if (dokunmatikTimer) { clearTimeout(dokunmatikTimer); dokunmatikTimer = null; }
          if (dokunmatikAktif && suruklenen && uzerindeki && uzerindeki !== suruklenen) {
            ikiDugmeyiYerDegistir(seritEl, suruklenen, uzerindeki, grupAnahtari, degisimCb);
            sonSuruklemeZamani = Date.now();
          }
          dokunmatikAktif = false;
          suruklenen = null;
          vurguTemizle();
        });

        btn.addEventListener("click", function (ev) {
          if (Date.now() - sonSuruklemeZamani < 180) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
          }
        }, true);
      })(dugmeler[i]);
    }

    /* Klavye desteği: Alt+Sol/Sağ veya Shift+Sol/Sağ ile ikon taşıma */
    seritEl.addEventListener("keydown", function (ev) {
      if (!(ev.altKey || ev.shiftKey)) return;
      if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
      var aktif = document.activeElement && typeof document.activeElement.closest === "function"
        ? document.activeElement.closest(".nx-ico-tile")
        : null;
      if (!aktif || !seritEl.contains(aktif)) return;

      ev.preventDefault();
      ev.stopPropagation();
      var dugmeDizisi = Array.prototype.slice.call(seritEl.querySelectorAll(".nx-ico-tile"));
      var pos = dugmeDizisi.indexOf(aktif);
      if (pos < 0) return;
      var hedefPos = ev.key === "ArrowLeft" ? pos - 1 : pos + 1;
      if (hedefPos < 0 || hedefPos >= dugmeDizisi.length) return;
      ikiDugmeyiYerDegistir(seritEl, aktif, dugmeDizisi[hedefPos], grupAnahtari, degisimCb);
      aktif.focus();
    });
  }

  /* ---- 2. FAVORİLER YÖNETİMİ (localStorage['nx_favoriler']) ---- */
  function normalizeUrl(url) {
    try {
      var u = new URL(String(url || global.location.href), global.location.href);
      u.hash = "";
      if (/\/index\.html$/i.test(u.pathname)) {
        u.pathname = u.pathname.replace(/index\.html$/i, "");
      }
      return u.toString();
    } catch (_) {
      return String(url || "").split("#")[0];
    }
  }

  function favorilerOku() {
    try {
      var ham = global.localStorage.getItem(FAV_ANAHTAR);
      if (!ham) return [];
      var d = JSON.parse(ham);
      return Array.isArray(d) ? d.filter(function (x) { return x && x.url; }) : [];
    } catch (_) {
      return [];
    }
  }

  function favorilerKaydet(liste) {
    var temiz = Array.isArray(liste) ? liste.slice(0, 60) : [];
    try {
      global.localStorage.setItem(FAV_ANAHTAR, JSON.stringify(temiz));
    } catch (_) {}
    try {
      global.dispatchEvent(new CustomEvent("nx-favoriler-degisti", { detail: { liste: temiz } }));
    } catch (_) {}
    return temiz;
  }

  function favoriMi(url) {
    var hedef = normalizeUrl(url);
    var liste = favorilerOku();
    for (var i = 0; i < liste.length; i++) {
      if (normalizeUrl(liste[i].url) === hedef) return true;
    }
    return false;
  }

  function favoriSil(url) {
    var hedef = normalizeUrl(url);
    var mevcut = favorilerOku();
    var kalan = mevcut.filter(function (x) { return normalizeUrl(x.url) !== hedef; });
    favorilerKaydet(kalan);
    return kalan;
  }

  function favoriDegistir(kayit) {
    var hedef = normalizeUrl(kayit && kayit.url);
    var mevcut = favorilerOku();
    var bulundu = false;
    var kalan = [];
    for (var i = 0; i < mevcut.length; i++) {
      if (normalizeUrl(mevcut[i].url) === hedef) {
        bulundu = true;
      } else {
        kalan.push(mevcut[i]);
      }
    }
    if (bulundu) {
      favorilerKaydet(kalan);
      return false;
    }
    kalan.unshift({
      url: hedef,
      baslik: String((kayit && kayit.baslik) || document.title || hedef),
      alt: String((kayit && kayit.alt) || ""),
      svg: String((kayit && kayit.svg) || VARSAYILAN_FAV_SVG),
      viewBox: String((kayit && kayit.viewBox) || "0 0 24 24"),
      eklenme: Date.now()
    });
    favorilerKaydet(kalan);
    return true;
  }

  function sayfaBilgisiTopla() {
    var brandEl = document.querySelector(".nx-a5-brand") || document.querySelector("h1");
    var altEl = document.querySelector(".nx-a5-subtitle");
    var ikonEl = document.querySelector(".nx-a5-dev-ico") || document.querySelector(".nx-a5-sec-head svg");
    var svg = VARSAYILAN_FAV_SVG;
    var viewBox = "0 0 24 24";
    if (ikonEl) {
      var ic = ikonEl.innerHTML.trim();
      if (ic) svg = ic;
      var vb = ikonEl.getAttribute("viewBox");
      if (vb) viewBox = vb;
    }
    var baslik = brandEl && brandEl.textContent.trim()
      ? brandEl.textContent.trim()
      : String(document.title || "Sayfa").split("·")[0].trim();
    var alt = altEl && altEl.textContent.trim() ? altEl.textContent.trim() : global.location.hostname;
    return {
      url: normalizeUrl(global.location.href),
      baslik: baslik,
      alt: alt,
      svg: svg,
      viewBox: viewBox
    };
  }

  function favoriListesiCiz(kapEl) {
    if (!kapEl) return;
    var liste = favorilerOku();
    if (!liste.length) {
      kapEl.innerHTML =
        '<div class="nx-fav-empty">Henüz favori ekran eklenmedi. Herhangi bir alt sayfa veya cihazda sağ üstteki yıldız (☆) simgesine tıklayın.</div>';
      return;
    }

    var gosterilen = liste.slice(0, 20);
    var html = '<div class="nx-a5-list" role="list" aria-label="Favori Ekranlar">';
    for (var i = 0; i < gosterilen.length; i++) {
      var f = gosterilen[i];
      var kısaYol = f.alt ? f.alt : String(f.url || "").replace(/^https?:\/\//i, "");
      html +=
        '<div class="nx-a5-row nx-fav-row" role="listitem">' +
          '<a class="nx-fav-link" href="' + htmlKacis(f.url) + '">' +
            '<span class="nx-ico-box" style="flex-shrink:0;">' + svgCerceve(f.svg, f.viewBox) + "</span>" +
            '<div style="min-width:0;">' +
              '<div class="nx-a5-row-title">' + htmlKacis(f.baslik) + "</div>" +
              '<div class="nx-a5-row-sub">' + htmlKacis(kısaYol) + "</div>" +
            "</div>" +
          "</a>" +
          '<button type="button" class="nx-fav-del" data-fav-del="' + htmlKacis(f.url) + '" title="Favorilerden çıkar" aria-label="Favorilerden çıkar">×</button>' +
        "</div>";
    }
    html += "</div>";
    kapEl.innerHTML = html;

    var silBtns = kapEl.querySelectorAll("[data-fav-del]");
    for (var j = 0; j < silBtns.length; j++) {
      silBtns[j].addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        var u = this.getAttribute("data-fav-del");
        favoriSil(u);
        favoriListesiCiz(kapEl);
      });
    }
  }

  var api = {
    siraOku: siraOku,
    siraKaydet: siraKaydet,
    siraUygula: siraUygula,
    baglaSirala: baglaSirala,
    oku: favorilerOku,
    kaydet: favorilerKaydet,
    favoriMi: favoriMi,
    sil: favoriSil,
    degistir: favoriDegistir,
    sayfaBilgisiTopla: sayfaBilgisiTopla,
    favoriListesiCiz: favoriListesiCiz,
    normalizeUrl: normalizeUrl
  };

  global.NexTRIkonYonetici = api;
  global.NexTRFavoriler = api;
})(window);
