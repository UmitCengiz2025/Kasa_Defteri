/* NexTR Simge Grubu Seçici ve Seçili Sade Önizleme Kartı (Eşit Sütunlu, Boş Sütunsuz) */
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

  function bagla(hostId, ogeler, secenekler) {
    var host = typeof hostId === "string" ? document.getElementById(hostId) : hostId;
    if (!host || !Array.isArray(ogeler) || !ogeler.length) return null;
    var ops = secenekler || {};
    var seciliIdx = Number(ops.baslangicIdx || 0);
    if (seciliIdx < 0 || seciliIdx >= ogeler.length) seciliIdx = 0;

    var serit = document.createElement("div");
    serit.className = "nx-ico-strip";
    serit.setAttribute("role", "tablist");
    serit.setAttribute("aria-label", ops.etiket || "Modül Simgeleri");

    // Tek satırda tüm simgeler eşit sütunlara yayılır; sağda boş sütun bırakılmaz
    var sutunSayisi = ops.sutun || (ogeler.length <= 12 ? ogeler.length : Math.ceil(ogeler.length / 2));
    serit.style.gridTemplateColumns = "repeat(" + sutunSayisi + ", minmax(0, 1fr))";

    var kart = document.createElement("a");
    kart.className = "nx-focus-card";
    kart.href = ogeler[seciliIdx].href || "#";

    host.innerHTML = "";
    host.appendChild(serit);
    if (ops.kartGoster !== false) {
      host.appendChild(kart);
    }

    function kartGuncelle(oge) {
      if (!oge || ops.kartGoster === false) return;
      kart.href = oge.href || "#";
      kart.innerHTML =
        '<div class="nx-focus-card-sol">' +
          '<span class="nx-focus-ico">' + svgCerceve(oge.svg, oge.viewBox) + "</span>" +
          '<div style="min-width:0;">' +
            '<div class="nx-focus-title">' + htmlKacis(oge.baslik || oge.kisa) + "</div>" +
            (oge.alt ? '<div class="nx-focus-sub">' + htmlKacis(oge.alt) + "</div>" : "") +
            (oge.aciklama ? '<div class="nx-focus-desc">' + htmlKacis(oge.aciklama) + "</div>" : "") +
          "</div>" +
        "</div>" +
        (oge.rozet ? '<span class="nx-a5-badge">' + htmlKacis(oge.rozet) + "</span>" : "");
    }

    kart.addEventListener("click", function (ev) {
      var oge = ogeler[seciliIdx];
      if (!oge) return;
      if (typeof oge.onclickFn === "function") {
        ev.preventDefault();
        oge.onclickFn(oge, seciliIdx);
      }
    });

    function sec(idx, kullanici) {
      if (idx < 0 || idx >= ogeler.length) return;
      seciliIdx = idx;
      var btns = serit.querySelectorAll(".nx-ico-tile");
      for (var i = 0; i < btns.length; i++) {
        var aktif = i === idx;
        btns[i].classList.toggle("is-selected", aktif);
        btns[i].setAttribute("aria-selected", aktif ? "true" : "false");
      }
      var oge = ogeler[idx];
      kartGuncelle(oge);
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
    }

    ogeler.forEach(function (oge, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "nx-ico-tile" + (idx === seciliIdx ? " is-selected" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", idx === seciliIdx ? "true" : "false");
      btn.title = oge.baslik || oge.kisa || "";
      btn.setAttribute("data-idx", String(idx));
      btn.innerHTML =
        '<span class="nx-ico-box">' + svgCerceve(oge.svg, oge.viewBox) + "</span>" +
        "<span>" + htmlKacis(oge.kisa || oge.baslik || "") + "</span>";

      btn.addEventListener("click", function () {
        sec(idx, true);
        if (ops.tekTikAc && typeof oge.onclickFn === "function") {
          oge.onclickFn(oge, idx);
        }
      });
      btn.addEventListener("dblclick", function () {
        if (typeof oge.onclickFn === "function") {
          oge.onclickFn(oge, idx);
        } else if (oge.href && oge.href !== "#") {
          location.href = oge.href;
        }
      });
      serit.appendChild(btn);
    });

    serit.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        sec((seciliIdx + 1) % ogeler.length, true);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        sec((seciliIdx - 1 + ogeler.length) % ogeler.length, true);
      } else if (ev.key === "Enter") {
        var oge = ogeler[seciliIdx];
        if (oge && typeof oge.onclickFn === "function") oge.onclickFn(oge, seciliIdx);
        else if (oge && oge.href && oge.href !== "#") location.href = oge.href;
      }
    });

    kartGuncelle(ogeler[seciliIdx]);
    return { sec: sec, aktif: function () { return ogeler[seciliIdx]; } };
  }

  global.NexTRSimgeSecici = { bagla: bagla };
})(window);
