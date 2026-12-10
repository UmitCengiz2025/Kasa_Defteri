/* NexTR Tek-Alan Hiyerarşik Simge Seçici (Aynı Alanda Alt Grup Açılışı / Grup Altı Geri İkonu / Sürükle-Bırak / Favoriler) */
(function (global) {
  "use strict";

  var GERI_SVG = '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>';

  function htmlKacis(metin) {
    return String(metin == null ? "" : metin).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function svgCerceve(hamSvg, viewBox) {
    var vb = viewBox || "0 0 24 24";
    var ic = String(hamSvg || "").trim();
    if (ic.indexOf("<svg") === 0) return ic;
    return '<svg viewBox="' + vb + '" aria-hidden="true">' + ic + "</svg>";
  }

  function ogeKimligi(oge, idx) {
    if (oge && oge.id != null && oge.id !== "") return String(oge.id);
    if (oge && oge.kisa) return String(oge.kisa);
    return String(idx);
  }

  function eslesenIndeks(liste, aranan) {
    if (!aranan) return -1;
    for (var i = 0; i < liste.length; i++) {
      if (ogeKimligi(liste[i], i) === String(aranan)) return i;
    }
    return -1;
  }

  function bagla(hostId, ogeler, secenekler) {
    var host = typeof hostId === "string" ? document.getElementById(hostId) : hostId;
    if (!host || !Array.isArray(ogeler) || !ogeler.length) return null;
    var ops = secenekler || {};
    var durumSakla = typeof ops.onSelect !== "function" && ops.durumSakla !== false;
    var temizYol = (location.pathname || "/").replace(/\/index\.html$/i, "/") || "/";
    var hostAdi = typeof hostId === "string" ? hostId : (host.id || "host");
    var durumAnahtari = "nx_menu_durum:" + temizYol + ":" + hostAdi;

    function durumOku() {
      if (!durumSakla) return { yol: [], yaprak: "" };
      try {
        var ham = global.localStorage.getItem(durumAnahtari);
        if (!ham) return { yol: [], yaprak: "" };
        var d = JSON.parse(ham);
        return {
          yol: Array.isArray(d && d.yol) ? d.yol : [],
          yaprak: d && typeof d.yaprak === "string" ? d.yaprak : ""
        };
      } catch (_) {
        return { yol: [], yaprak: "" };
      }
    }

    function durumYaz(yol, yaprak) {
      if (!durumSakla) return;
      try {
        global.localStorage.setItem(durumAnahtari, JSON.stringify({
          yol: Array.isArray(yol) ? yol : [],
          yaprak: yaprak || ""
        }));
      } catch (_) {}
    }

    // Başlangıç yol yığınını doğrula (geçersiz yol varsa köke düş)
    var kayitliDurum = durumOku();
    var yolYigini = [];
    if (durumSakla && Array.isArray(kayitliDurum.yol) && kayitliDurum.yol.length) {
      var tarama = ogeler;
      for (var yi = 0; yi < kayitliDurum.yol.length; yi++) {
        var ix = eslesenIndeks(tarama, kayitliDurum.yol[yi]);
        if (ix < 0) break;
        var o = tarama[ix];
        if (o && (o.tip === "favoriler" || ogeKimligi(o, ix) === "favoriler")) {
          yolYigini.push(ogeKimligi(o, ix));
          break;
        }
        if (o && Array.isArray(o.altOgeler) && o.altOgeler.length > 0) {
          yolYigini.push(ogeKimligi(o, ix));
          tarama = o.altOgeler;
        } else {
          break;
        }
      }
    }

    var seciliIdx = (typeof ops.onSelect === "function") ? Number(ops.baslangicIdx || 0) : -1;
    var aktifListeRef = ogeler;

    function aktifBaglamBul() {
      var liste = ogeler;
      var basliklar = [];
      var favoriOge = null;
      for (var i = 0; i < yolYigini.length; i++) {
        var ix = eslesenIndeks(liste, yolYigini[i]);
        if (ix < 0) {
          yolYigini = yolYigini.slice(0, i);
          break;
        }
        var o = liste[ix];
        basliklar.push(o.baslik || o.kisa || "");
        if (o.tip === "favoriler" || ogeKimligi(o, ix) === "favoriler") {
          favoriOge = o;
          break;
        }
        if (Array.isArray(o.altOgeler) && o.altOgeler.length > 0) {
          liste = o.altOgeler;
        } else {
          yolYigini = yolYigini.slice(0, i);
          break;
        }
      }
      return {
        hamListe: liste,
        basliklar: basliklar,
        favoriOge: favoriOge
      };
    }

    function acYaprak(oge, idx) {
      if (typeof ops.onSelect === "function") return;
      if (typeof oge.onclickFn === "function") {
        oge.onclickFn(oge, idx);
      } else if (oge.href && oge.href !== "#") {
        var hedef = oge.href;
        if (global.NexTRUstBar && typeof global.NexTRUstBar.pwaUrlCevir === "function") {
          hedef = global.NexTRUstBar.pwaUrlCevir(hedef);
        }
        location.href = hedef;
      }
    }

    function geriButonuEkle(kap) {
      var bar = document.createElement("div");
      bar.className = "nx-ico-geri-bar";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nx-ico-geri-btn";
      btn.title = "Bir Üst Gruba Dön";
      btn.setAttribute("aria-label", "Bir Üst Gruba Dön");
      btn.innerHTML =
        '<span class="nx-ico-geri-box">' + svgCerceve(GERI_SVG, "0 0 24 24") + "</span>" +
        "<span>Geri</span>";
      btn.addEventListener("click", function () {
        if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
          try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
        }
        if (yolYigini.length > 0) {
          yolYigini.pop();
          durumYaz(yolYigini, "");
          ciz();
        }
      });
      bar.appendChild(btn);
      kap.appendChild(bar);
    }

    function ciz() {
      var baglam = aktifBaglamBul();
      var derinlik = yolYigini.length;
      host.innerHTML = "";

      if (derinlik > 0) {
        var ust = document.createElement("div");
        ust.className = "nx-ico-sub-head";
        ust.innerHTML = "<span>" + htmlKacis(baglam.basliklar.join(" · ")) + "</span>";
        host.appendChild(ust);
      }

      if (baglam.favoriOge) {
        var listeKap = document.createElement("div");
        listeKap.className = "nx-fav-host";
        host.appendChild(listeKap);

        var favApi = global.NexTRFavoriler || global.NexTRIkonYonetici;
        if (favApi && typeof favApi.favoriListesiCiz === "function") {
          favApi.favoriListesiCiz(listeKap);
        } else {
          listeKap.innerHTML = '<div class="nx-fav-empty">Favori modülü yüklenemedi.</div>';
        }
        geriButonuEkle(host);
        return;
      }

      var yonetici = global.NexTRIkonYonetici || global.NexTRFavoriler || null;
      var grupAnahtari = temizYol + ":" + hostAdi + ":" + (yolYigini.length ? yolYigini.join("/") : "kok");
      var liste = (yonetici && typeof yonetici.siraUygula === "function")
        ? yonetici.siraUygula(grupAnahtari, baglam.hamListe, ogeKimligi)
        : baglam.hamListe.slice();
      aktifListeRef = liste;

      var serit = document.createElement("div");
      serit.className = "nx-ico-strip";
      serit.setAttribute("role", "tablist");
      serit.setAttribute("aria-label", ops.etiket || "Modül Simgeleri");
      serit.setAttribute("data-nx-grup", grupAnahtari);

      var aktifOgeId = "";
      if (typeof ops.onSelect === "function") {
        if (seciliIdx < 0 || seciliIdx >= liste.length) seciliIdx = 0;
        aktifOgeId = ogeKimligi(liste[seciliIdx], seciliIdx);
      } else {
        seciliIdx = -1;
        if (durumSakla && kayitliDurum.yaprak && kayitliDurum.yol.length === derinlik) {
          seciliIdx = eslesenIndeks(liste, kayitliDurum.yaprak);
          if (seciliIdx >= 0) aktifOgeId = ogeKimligi(liste[seciliIdx], seciliIdx);
        }
      }

      function sec(idx, kullanici) {
        if (idx < 0 || idx >= liste.length) return;
        seciliIdx = idx;
        var oge = liste[idx];
        var ogeId = ogeKimligi(oge, idx);
        aktifOgeId = ogeId;

        var btns = serit.querySelectorAll(".nx-ico-tile");
        for (var i = 0; i < btns.length; i++) {
          var aktif = i === idx;
          btns[i].classList.toggle("is-selected", aktif);
          btns[i].setAttribute("aria-selected", aktif ? "true" : "false");
        }

        if (kullanici && global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
          try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
        }
        if (kullanici) {
          try {
            global.dispatchEvent(new CustomEvent("nx-simge-secildi", { detail: { oge: oge, idx: idx } }));
          } catch (_) {}
        }
        if (typeof ops.onSelect === "function") {
          ops.onSelect(oge, idx, !!kullanici);
          return;
        }

        if (!kullanici) return;

        if (oge.tip === "favoriler" || ogeId === "favoriler") {
          yolYigini.push(ogeId);
          durumYaz(yolYigini, "");
          ciz();
          return;
        }

        var altListe = Array.isArray(oge.altOgeler) ? oge.altOgeler : [];
        if (altListe.length > 0) {
          yolYigini.push(ogeId);
          durumYaz(yolYigini, "");
          ciz();
        } else {
          durumYaz(yolYigini, ogeId);
          acYaprak(oge, idx);
        }
      }

      liste.forEach(function (oge, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "nx-ico-tile" + (idx === seciliIdx ? " is-selected" : "");
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", idx === seciliIdx ? "true" : "false");
        btn.title = oge.baslik || oge.kisa || "";
        btn.setAttribute("data-idx", String(idx));
        btn.setAttribute("data-ico-id", ogeKimligi(oge, idx));
        btn.innerHTML =
          '<span class="nx-ico-box">' + svgCerceve(oge.svg, oge.viewBox) + "</span>" +
          "<span>" + htmlKacis(oge.kisa || oge.baslik || "") + "</span>";

        btn.addEventListener("click", function () {
          var guncelIdx = Number(btn.getAttribute("data-idx"));
          sec(isNaN(guncelIdx) ? idx : guncelIdx, true);
        });
        serit.appendChild(btn);
      });

      if (yonetici && typeof yonetici.baglaSirala === "function") {
        yonetici.baglaSirala(serit, grupAnahtari, function (yeniIdler) {
          var yeniListe = [];
          for (var j = 0; j < yeniIdler.length; j++) {
            var es = eslesenIndeks(liste, yeniIdler[j]);
            if (es >= 0) yeniListe.push(liste[es]);
          }
          if (yeniListe.length === liste.length) {
            liste = yeniListe;
            aktifListeRef = liste;
            seciliIdx = aktifOgeId ? eslesenIndeks(liste, aktifOgeId) : -1;
          }
        });
      }

      serit.addEventListener("keydown", function (ev) {
        if (ev.altKey || ev.shiftKey) return;
        if (ev.key === "ArrowRight") {
          ev.preventDefault();
          var sonraki = seciliIdx < 0 ? 0 : (seciliIdx + 1) % liste.length;
          sec(sonraki, false);
        } else if (ev.key === "ArrowLeft") {
          ev.preventDefault();
          var onceki = seciliIdx < 0 ? liste.length - 1 : (seciliIdx - 1 + liste.length) % liste.length;
          sec(onceki, false);
        } else if (ev.key === "Enter" && seciliIdx >= 0) {
          var oge = liste[seciliIdx];
          if (oge) sec(seciliIdx, true);
        } else if (ev.key === "Backspace" && yolYigini.length > 0 && typeof ops.onSelect !== "function") {
          ev.preventDefault();
          yolYigini.pop();
          durumYaz(yolYigini, "");
          ciz();
        }
      });

      host.appendChild(serit);
      if (derinlik > 0) {
        geriButonuEkle(host);
      }
    }

    if (!host._nxFavDinleyiciBagli) {
      host._nxFavDinleyiciBagli = true;
      global.addEventListener("nx-favoriler-degisti", function () {
        var b = aktifBaglamBul();
        if (b.favoriOge) ciz();
      });
    }

    ciz();

    return {
      ciz: ciz,
      geri: function () {
        if (yolYigini.length > 0) {
          yolYigini.pop();
          durumYaz(yolYigini, "");
          ciz();
        }
      },
      aktif: function () { return seciliIdx >= 0 ? aktifListeRef[seciliIdx] : null; }
    };
  }

  global.NexTRSimgeSecici = { bagla: bagla };
})(window);
