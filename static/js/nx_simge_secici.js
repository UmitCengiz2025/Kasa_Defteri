/* NexTR Hiyerarşik Açık Menü Simge Seçici (Tek Tık Alt İkonlar / Yaprakta Anında Açılış / Kalıcı Durum) */
(function (global) {
  "use strict";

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
    var durumAnahtari = "nx_menu_durum:" + temizYol + ":" + (typeof hostId === "string" ? hostId : "host");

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

    var kayitliDurum = durumOku();

    function seviyeKur(kap, liste, derinlik, ustYol, geriYukle) {
      var serit = document.createElement("div");
      serit.className = "nx-ico-strip" + (derinlik > 0 ? " nx-ico-sub" : "");
      serit.setAttribute("role", "tablist");
      serit.setAttribute("aria-label", ops.etiket || "Modül Simgeleri");

      var sutunSayisi = (derinlik === 0 && ops.sutun)
        ? ops.sutun
        : (liste.length <= 12 ? liste.length : Math.ceil(liste.length / 2));
      serit.style.gridTemplateColumns = "repeat(" + sutunSayisi + ", minmax(0, 1fr))";

      var altKap = document.createElement("div");
      altKap.className = "nx-ico-alt-kap";

      var varsayilanIdx = -1;
      if (derinlik === 0 && typeof ops.onSelect === "function") {
        varsayilanIdx = Number(ops.baslangicIdx || 0);
      } else if (derinlik === 0 && ops.baslangicIdx != null) {
        varsayilanIdx = Number(ops.baslangicIdx);
      } else if (geriYukle && durumSakla) {
        if (kayitliDurum.yol.length > derinlik) {
          varsayilanIdx = eslesenIndeks(liste, kayitliDurum.yol[derinlik]);
        } else if (kayitliDurum.yol.length === derinlik && kayitliDurum.yaprak) {
          varsayilanIdx = eslesenIndeks(liste, kayitliDurum.yaprak);
        }
      }
      if (varsayilanIdx >= liste.length) varsayilanIdx = -1;
      var seciliIdx = varsayilanIdx;

      function acYaprak(oge, idx) {
        if (typeof ops.onSelect === "function") return;
        if (typeof oge.onclickFn === "function") {
          oge.onclickFn(oge, idx);
        } else if (oge.href && oge.href !== "#") {
          location.href = oge.href;
        }
      }

      function sec(idx, kullanici) {
        if (idx < 0 || idx >= liste.length) return;
        seciliIdx = idx;
        var btns = serit.querySelectorAll(".nx-ico-tile");
        for (var i = 0; i < btns.length; i++) {
          var aktif = i === idx;
          btns[i].classList.toggle("is-selected", aktif);
          btns[i].setAttribute("aria-selected", aktif ? "true" : "false");
        }
        var oge = liste[idx];
        var ogeId = ogeKimligi(oge, idx);
        if (kullanici && global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
          global.NexTRTactile.tick(0, 0.8);
        }
        if (kullanici) {
          try {
            global.dispatchEvent(new CustomEvent("nx-simge-secildi", { detail: { oge: oge, idx: idx } }));
          } catch (_) {}
        }
        if (typeof ops.onSelect === "function") {
          ops.onSelect(oge, idx, !!kullanici);
        }

        altKap.innerHTML = "";
        var altListe = Array.isArray(oge.altOgeler) ? oge.altOgeler : [];
        if (altListe.length > 0) {
          var yeniYol = ustYol.concat([ogeId]);
          if (kullanici) durumYaz(yeniYol, "");
          var ust = document.createElement("div");
          ust.className = "nx-ico-sub-head";
          ust.innerHTML =
            "<span>" + htmlKacis(oge.baslik || oge.kisa || "") + "</span>" +
            "<span>" + altListe.length + " Alt Sayfa</span>";
          altKap.appendChild(ust);
          seviyeKur(altKap, altListe, derinlik + 1, yeniYol, !kullanici && geriYukle);
        } else if (kullanici) {
          durumYaz(ustYol, ogeId);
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
          sec(idx, true);
        });
        serit.appendChild(btn);
      });

      serit.addEventListener("keydown", function (ev) {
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
        }
      });

      kap.appendChild(serit);
      kap.appendChild(altKap);

      if (seciliIdx >= 0 && Array.isArray(liste[seciliIdx].altOgeler) && liste[seciliIdx].altOgeler.length > 0) {
        sec(seciliIdx, false);
      }

      return {
        sec: sec,
        aktif: function () { return seciliIdx >= 0 ? liste[seciliIdx] : null; }
      };
    }

    host.innerHTML = "";
    return seviyeKur(host, ogeler, 0, [], true);
  }

  global.NexTRSimgeSecici = { bagla: bagla };
})(window);
