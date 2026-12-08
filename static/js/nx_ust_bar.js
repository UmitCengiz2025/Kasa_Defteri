/* NexTR Evrensel Üst Bar (9 İkonlu Konuşan Çubuk + Sayfa İçi AI/Yardım/Tema/Çıkış) */
(function (global) {
  "use strict";

  var TTS_ANAHTAR = "nx_ai_tts";
  var KONUSMA_TANIMA = global.SpeechRecognition || global.webkitSpeechRecognition || null;
  var aktifTanima = null;
  var dinliyorMu = false;

  // Her buton kutusu içinde YALNIZCA ince çizgili SVG ikon bulunur; metin daima altındadır.
  var IKONLAR = {
    sohbet: '<path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M7 9h10"/><path d="M7 13h7"/>',
    ses: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
    mikrofon: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
    yardim: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.8 2.1c-.9.5-1.3 1-1.3 1.9v.5"/><circle cx="12" cy="17" r="0.6"/>',
    ayarlar: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
    ay: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',
    cikis: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'
  };

  function htmlKacis(metin) {
    return String(metin || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function ttsAcikMi() {
    try { return global.localStorage.getItem(TTS_ANAHTAR) === "1"; } catch (_) { return false; }
  }

  function ttsAyarla(acik) {
    try { global.localStorage.setItem(TTS_ANAHTAR, acik ? "1" : "0"); } catch (_) {}
    if (!acik && global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
    var btn = document.getElementById("nxBarSesBtn");
    if (btn) btn.classList.toggle("is-active", acik);
  }

  function seslendir(metin) {
    if (!ttsAcikMi() || !global.speechSynthesis || !metin) return;
    try {
      global.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(metin));
      u.lang = "tr-TR";
      u.rate = 1.02;
      global.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function aktifTemaOku() {
    if (global.NexTRTema && typeof global.NexTRTema.oku === "function") {
      return global.NexTRTema.oku();
    }
    var attr = document.documentElement ? document.documentElement.getAttribute("data-theme") : "";
    return attr === "dark" ? "dark" : "light";
  }

  function temaDegistir() {
    var mevcut = aktifTemaOku();
    var sonraki = mevcut === "dark" ? "light" : "dark";
    if (typeof global.toggleTheme === "function" && document.getElementById("statChartCanvas")) {
      global.toggleTheme();
    } else if (global.NexTRTema && typeof global.NexTRTema.uygula === "function") {
      global.NexTRTema.uygula(sonraki, true);
    } else if (document.documentElement) {
      document.documentElement.setAttribute("data-theme", sonraki);
      try { global.localStorage.setItem("nx_tema", sonraki); } catch (_) {}
    }
    temaButonunuGuncelle();
  }

  function temaButonunuGuncelle() {
    var btn = document.getElementById("nxBarTemaBtn");
    if (!btn) return;
    var karanlik = aktifTemaOku() === "dark";
    var svg = btn.querySelector("svg");
    var lbl = btn.querySelector("span");
    if (svg) svg.innerHTML = karanlik ? IKONLAR.gunes : IKONLAR.ay;
    if (lbl) lbl.textContent = karanlik ? "Aydınlık" : "Karanlık";
    btn.title = karanlik ? "Aydınlık Temaya Geç" : "Karanlık Temaya Geç";
    btn.classList.toggle("is-active", karanlik);
  }

  function ayarlarAdresiniBul() {
    if (global.NX_AYARLAR_URL) return global.NX_AYARLAR_URL;
    if (typeof global.switchScreen === "function" && document.getElementById("secVault")) {
      return "#secVault";
    }
    var host = (location.hostname || "").toLowerCase();
    if (host.indexOf("kasa.") !== -1) return "kasa.html#ayarlar";
    return "/ayarlar/index.html";
  }

  function cevirmeSonucu(metin) {
    var q = String(metin || "").trim().toLowerCase();
    if (!q) return "";
    if (q.indexOf("karanl") !== -1 || q.indexOf("koyu") !== -1) {
      if (aktifTemaOku() !== "dark") temaDegistir();
      return "Tema Karanlık görünüme geçirildi.";
    }
    if (q.indexOf("aydın") !== -1 || q.indexOf("açık") !== -1) {
      if (aktifTemaOku() !== "light") temaDegistir();
      return "Tema Aydınlık görünüme geçirildi.";
    }
    if (q.indexOf("ayar") !== -1) {
      var u = ayarlarAdresiniBul();
      if (u === "#secVault" && typeof global.switchScreen === "function") global.switchScreen("vault");
      else location.href = u;
      return "Ayarlar açılıyor.";
    }
    if (q.indexOf("kayıt") !== -1 && typeof global.NX_CIHAZ_SNAPSHOT === "function" && document.getElementById("btnOlcumKaydet")) {
      document.getElementById("btnOlcumKaydet").click();
      return "Aktif ölçüm sonucu kaydedildi.";
    }
    if (q.indexOf("ana") !== -1 || q.indexOf("portal") !== -1) {
      location.href = "https://nextr.tr";
      return "nextr.tr ana portalına geçiliyor.";
    }
    var baslik = (document.querySelector(".nx-a5-brand") || {}).textContent || document.title;
    var ozet = (document.getElementById("lcdMain") || {}).textContent || (document.querySelector(".nx-a5-subtitle") || {}).textContent || "";
    return baslik + (ozet ? " — Aktif durum: " + ozet + "." : " modülü hazır.") + " Komut örnekleri: 'tema karanlık', 'tema aydınlık', 'ölçüm kaydet', 'ayarlar'.";
  }

  function cekmeceSagla() {
    var drw = document.getElementById("nxBarDrawer");
    if (drw) return drw;
    var bar = document.querySelector(".nx-a5-bar");
    if (!bar || !bar.parentNode) return null;
    drw = document.createElement("section");
    drw.id = "nxBarDrawer";
    drw.className = "nx-tool-drawer";
    drw.hidden = true;
    drw.setAttribute("aria-live", "polite");
    bar.parentNode.insertBefore(drw, bar.nextSibling);
    return drw;
  }

  function cekmeceKapat() {
    var drw = document.getElementById("nxBarDrawer");
    if (drw) drw.hidden = true;
    ["nxBarSohbetBtn", "nxBarYardimBtn", "nxBarCikisBtn"].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) b.classList.remove("is-active");
    });
  }

  function sohbetAc(baslangicMetni) {
    var drw = cekmeceSagla();
    if (!drw) return;
    var acik = !drw.hidden && drw.getAttribute("data-mod") === "sohbet" && !baslangicMetni;
    if (acik) { cekmeceKapat(); return; }
    cekmeceKapat();
    drw.setAttribute("data-mod", "sohbet");
    drw.hidden = false;
    var btn = document.getElementById("nxBarSohbetBtn");
    if (btn) btn.classList.add("is-active");

    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>AI Asistan &amp; Komut Satırı</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="padding:3px 9px;font-size:12px;">Kapat</button>' +
      '</div>' +
      '<div class="nx-tool-chat-log" id="nxChatLog">Komut yazın veya mikrofona basın. Örn: "tema karanlık", "ölçüm kaydet", "ayarlar".</div>' +
      '<form class="nx-tool-chat-form" id="nxChatForm">' +
        '<input type="text" class="nx-a5-input" id="nxChatInput" placeholder="Soru veya komut yazın..." autocomplete="off">' +
        '<button type="submit" class="nx-a5-btn nx-a5-btn-primary" style="padding:6px 12px;font-size:12.5px;">Gönder</button>' +
      '</form>';

    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
    var inp = document.getElementById("nxChatInput");
    var logEl = document.getElementById("nxChatLog");

    function gonder(girdi) {
      var soru = String(girdi || "").trim();
      if (!soru) return;
      logEl.innerHTML += '<div><strong>Siz:</strong> ' + htmlKacis(soru) + '</div>';
      var yanit = cevirmeSonucu(soru);
      logEl.innerHTML += '<div><strong>AI:</strong> ' + htmlKacis(yanit) + '</div>';
      logEl.scrollTop = logEl.scrollHeight;
      seslendir(yanit);
    }

    document.getElementById("nxChatForm").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = inp.value;
      inp.value = "";
      gonder(v);
    });

    if (baslangicMetni) gonder(baslangicMetni);
    else setTimeout(function () { inp.focus(); }, 30);
  }

  function yardimAc() {
    var drw = cekmeceSagla();
    if (!drw) return;
    if (!drw.hidden && drw.getAttribute("data-mod") === "yardim") { cekmeceKapat(); return; }
    cekmeceKapat();
    drw.setAttribute("data-mod", "yardim");
    drw.hidden = false;
    var btn = document.getElementById("nxBarYardimBtn");
    if (btn) btn.classList.add("is-active");
    var baslik = (document.querySelector(".nx-a5-brand") || {}).textContent || "Sayfa";
    var alt = (document.querySelector(".nx-a5-subtitle") || {}).textContent || "";
    var temaEtiket = aktifTemaOku() === "dark" ? "Karanlık" : (aktifTemaOku() === "renkli" ? "Renkli" : "Aydınlık");
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Sayfa Rehberi — ' + htmlKacis(baslik) + '</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="padding:3px 9px;font-size:12px;">Kapat</button>' +
      '</div>' +
      '<div style="font-size:12.5px;line-height:1.5;">' +
        (alt ? '<p style="margin:0 0 6px;">' + htmlKacis(alt) + '</p>' : '') +
        '<p style="margin:0;">Üst çubuk: <strong>Geri</strong> önceki ekrana, <strong>Ana Sayfa</strong> nextr.tr portalına döner. <strong>Sohbet/Ses/Mikrofon</strong> sesli veya yazılı komut alır. Aktif Tema: <strong>' + htmlKacis(temaEtiket) + '</strong>.</p>' +
      '</div>';
    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
  }

  function cikisAc() {
    var drw = cekmeceSagla();
    if (!drw) return;
    if (!drw.hidden && drw.getAttribute("data-mod") === "cikis") { cekmeceKapat(); return; }
    cekmeceKapat();
    drw.setAttribute("data-mod", "cikis");
    drw.hidden = false;
    var btn = document.getElementById("nxBarCikisBtn");
    if (btn) btn.classList.add("is-active");
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Güvenli Oturum Çıkışı</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="padding:3px 9px;font-size:12px;">İptal</button>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<span style="font-size:12.5px;">Geçici oturum önbelleği temizlenecek ve <strong>nextr.tr</strong> ana portalına dönülecektir. Yerel kayıtlı verileriniz korunur.</span>' +
        '<button type="button" class="nx-a5-btn nx-a5-btn-primary" id="nxOnayCikisBtn">Çıkışı Onayla</button>' +
      '</div>';
    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
    document.getElementById("nxOnayCikisBtn").addEventListener("click", function () {
      try { global.sessionStorage.clear(); } catch (_) {}
      location.href = "https://nextr.tr";
    });
  }

  function mikrofonTetikle() {
    var btn = document.getElementById("nxBarMikBtn");
    if (!KONUSMA_TANIMA) {
      sohbetAc();
      var logEl = document.getElementById("nxChatLog");
      if (logEl) logEl.innerHTML += '<div><strong>Bilgi:</strong> Bu tarayıcı mikrofonla konuşma tanımayı desteklemiyor; yazılı komut girebilirsiniz.</div>';
      return;
    }
    if (dinliyorMu && aktifTanima) {
      try { aktifTanima.stop(); } catch (_) {}
      dinliyorMu = false;
      if (btn) btn.classList.remove("is-active");
      return;
    }
    try {
      aktifTanima = new KONUSMA_TANIMA();
      aktifTanima.lang = "tr-TR";
      aktifTanima.interimResults = false;
      aktifTanima.maxAlternatives = 1;
      dinliyorMu = true;
      if (btn) btn.classList.add("is-active");
      aktifTanima.onresult = function (ev) {
        var metin = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
        dinliyorMu = false;
        if (btn) btn.classList.remove("is-active");
        if (metin) sohbetAc(metin);
      };
      aktifTanima.onerror = function () {
        dinliyorMu = false;
        if (btn) btn.classList.remove("is-active");
      };
      aktifTanima.onend = function () {
        dinliyorMu = false;
        if (btn) btn.classList.remove("is-active");
      };
      aktifTanima.start();
    } catch (_) {
      dinliyorMu = false;
      if (btn) btn.classList.remove("is-active");
    }
  }

  function mevcutLinkleriNormalizeEt(nav) {
    var linkler = nav.querySelectorAll("a, button");
    for (var i = 0; i < linkler.length; i++) {
      var el = linkler[i];
      for (var k = 0; k < el.childNodes.length; k++) {
        var n = el.childNodes[k];
        if (n.nodeType === 3 && n.textContent.trim()) {
          var s = document.createElement("span");
          s.textContent = n.textContent.trim();
          el.replaceChild(s, n);
        }
      }
      var sp = el.querySelector("span");
      if (sp && sp.textContent.trim() === "Ana Sayfa") {
        el.title = "Ana Sayfa (nextr.tr)";
        sp.textContent = "Ana";
      }
    }
  }

  function butonOlustur(id, etiket, svgIcerik, baslik, clickFn) {
    var b = document.createElement("button");
    b.type = "button";
    b.id = id;
    b.className = "nx-a5-nav-link";
    b.title = baslik;
    b.setAttribute("aria-label", baslik);
    b.innerHTML = '<svg class="nx-a5-ico" viewBox="0 0 24 24" aria-hidden="true">' + svgIcerik + '</svg><span>' + htmlKacis(etiket) + '</span>';
    b.addEventListener("click", clickFn);
    return b;
  }

  function kur() {
    var nav = document.querySelector(".nx-a5-bar-sag");
    if (!nav || nav.getAttribute("data-nx-bar-hazir") === "1") return;
    nav.setAttribute("data-nx-bar-hazir", "1");

    mevcutLinkleriNormalizeEt(nav);

    var sohbetBtn = butonOlustur("nxBarSohbetBtn", "Sohbet", IKONLAR.sohbet, "AI Sohbet ve Komut Çubuğu", function () { sohbetAc(); });
    var sesBtn = butonOlustur("nxBarSesBtn", "Ses", IKONLAR.ses, "AI Hoparlör (Sesli Okuma Aç/Kapat)", function () { ttsAyarla(!ttsAcikMi()); });
    if (ttsAcikMi()) sesBtn.classList.add("is-active");
    var mikBtn = butonOlustur("nxBarMikBtn", "Mik", IKONLAR.mikrofon, "AI Mikrofon (Sesli Komut)", mikrofonTetikle);
    var yardimBtn = butonOlustur("nxBarYardimBtn", "Yardım", IKONLAR.yardim, "Sayfa Yardımı", yardimAc);
    var ayarBtn = butonOlustur("nxBarAyarBtn", "Ayarlar", IKONLAR.ayarlar, "Ayarlar", function () {
      var u = ayarlarAdresiniBul();
      if (u === "#secVault" && typeof global.switchScreen === "function") {
        global.switchScreen("vault");
      } else {
        location.href = u;
      }
    });
    var temaBtn = butonOlustur("nxBarTemaBtn", "Karanlık", IKONLAR.ay, "Tema Değiştir (Varsayılan: Aydınlık)", temaDegistir);
    var cikisBtn = butonOlustur("nxBarCikisBtn", "Çıkış", IKONLAR.cikis, "Güvenli Çıkış", cikisAc);

    nav.appendChild(sohbetBtn);
    nav.appendChild(sesBtn);
    nav.appendChild(mikBtn);
    nav.appendChild(yardimBtn);
    nav.appendChild(ayarBtn);
    nav.appendChild(temaBtn);
    nav.appendChild(cikisBtn);

    temaButonunuGuncelle();
    global.addEventListener("nx-tema-degisti", temaButonunuGuncelle);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", kur);
  } else {
    kur();
  }

  global.NexTRUstBar = {
    kur: kur,
    sohbetAc: sohbetAc,
    yardimAc: yardimAc,
    temaDegistir: temaDegistir,
    seslendir: seslendir
  };
})(window);
