/* NexTR Fiziksel Cihaz Dokunsal Geri Bildirim Motoru (Tik Sesi + Titreşim + Döner Düğme & Sürgü) */
(function (global) {
  "use strict";

  var KEY_PRIMARY = "nx_tactile_cfg";
  var KEY_LEGACY = "sudeloji_tactile_cfg_v1";
  var audioCtx = null;
  var tactileAnalyser = null;
  var sonTikMs = 0;

  function cerezAlanEki() {
    try {
      var h = String((global.location && global.location.hostname) || "").toLowerCase();
      if (h === "nextr.tr" || h.slice(-9) === ".nextr.tr") return "; domain=.nextr.tr";
    } catch (_) {}
    return "";
  }

  function cerezOku(ad) {
    try {
      var parcalar = String(document.cookie || "").split(";");
      var aranan = ad + "=";
      for (var i = 0; i < parcalar.length; i++) {
        var p = parcalar[i].replace(/^\s+/, "");
        if (p.indexOf(aranan) === 0) return decodeURIComponent(p.slice(aranan.length));
      }
    } catch (_) {}
    return null;
  }

  function cerezYaz(ad, deger) {
    try {
      document.cookie = ad + "=" + encodeURIComponent(String(deger)) + cerezAlanEki() + "; path=/; max-age=31536000; SameSite=Lax";
    } catch (_) {}
  }

  function okuAyar() {
    try {
      var ck = cerezOku(KEY_PRIMARY);
      if (ck === "1" || ck === "0") return ck === "1";
      var raw = global.localStorage.getItem(KEY_PRIMARY);
      if (raw) {
        var obj = JSON.parse(raw);
        if (typeof obj.enabled === "boolean") return obj.enabled;
      }
      var leg = global.localStorage.getItem(KEY_LEGACY);
      if (leg) {
        var lobj = JSON.parse(leg);
        if (typeof lobj.clickSound === "boolean") return lobj.clickSound;
      }
    } catch (_) {}
    return true;
  }

  function yazAyar(acik) {
    var val = Boolean(acik);
    try {
      global.localStorage.setItem(KEY_PRIMARY, JSON.stringify({ enabled: val }));
      cerezYaz(KEY_PRIMARY, val ? "1" : "0");
      var leg = {};
      try {
        leg = JSON.parse(global.localStorage.getItem(KEY_LEGACY) || "{}") || {};
      } catch (_) {
        leg = {};
      }
      leg.clickSound = val;
      leg.haptic = val;
      global.localStorage.setItem(KEY_LEGACY, JSON.stringify(leg));
      global.dispatchEvent(new CustomEvent("nx:tactile-changed", { detail: { enabled: val } }));
    } catch (_) {}
    return val;
  }

  function sesBaglamiAl() {
    if (global.NexTRSesMotoru && typeof global.NexTRSesMotoru.getAudioContext === "function") {
      var ortak = global.NexTRSesMotoru.getAudioContext();
      if (ortak) return ortak;
    }
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function hedefCikisAl(ctx) {
    if (global.NexTRSesMotoru && typeof global.NexTRSesMotoru.getAnalyser === "function") {
      var ma = global.NexTRSesMotoru.getAnalyser();
      if (ma) return ma;
    }
    if (!tactileAnalyser && ctx && typeof ctx.createAnalyser === "function") {
      try {
        tactileAnalyser = ctx.createAnalyser();
        tactileAnalyser.fftSize = 512;
        tactileAnalyser.connect(ctx.destination);
        if (global.NexTRKonusanCizgi && typeof global.NexTRKonusanCizgi.setAnalyser === "function") {
          global.NexTRKonusanCizgi.setAnalyser(tactileAnalyser);
        }
      } catch (_) {
        tactileAnalyser = null;
      }
    }
    return tactileAnalyser || ctx.destination;
  }

  function titresimVer(ms) {
    if (!okuAyar()) return false;
    try {
      if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
        return Boolean(navigator.vibrate(ms || 10));
      }
    } catch (_) {}
    return false;
  }

  /* Mekanik potansiyometre / kademe anahtarı tik sesi ve titreşimi üretir */
  function tick(yon, siddet) {
    if (!okuAyar()) return;
    var simdi = (global.performance && global.performance.now) ? global.performance.now() : Date.now();
    if (simdi - sonTikMs < 26) return;
    sonTikMs = simdi;

    var guc = Number(siddet) || 1;
    titresimVer(guc > 1 ? 15 : 9);

    var ctx = sesBaglamiAl();
    if (!ctx) return;
    try {
      var hedef = hedefCikisAl(ctx);
      var now = ctx.currentTime;
      var sesVol = Math.min(0.28, 0.14 * guc);

      // 1) Çok kısa mekanik darbe gürültüsü
      var len = Math.max(48, Math.floor(ctx.sampleRate * 0.005));
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var ch = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 7.5);
      }
      var noise = ctx.createBufferSource();
      noise.buffer = buf;
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = yon > 0 ? 4400 : yon < 0 ? 3200 : 3800;
      bp.Q.value = 2.2;
      var ng = ctx.createGain();
      ng.gain.setValueAtTime(sesVol, now);
      ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.011);
      noise.connect(bp).connect(ng).connect(hedef);
      noise.start(now);

      // 2) Çift bantlı net tik tınısı (artışta hafif tiz, azalışta tok)
      var freqs = yon > 0 ? [1850, 4100] : yon < 0 ? [1350, 2900] : [1600, 3500];
      freqs.forEach(function (f, idx) {
        var o = ctx.createOscillator();
        var g = ctx.createGain();
        var dur = idx === 0 ? 0.015 : 0.010;
        o.type = "triangle";
        o.frequency.setValueAtTime(f, now);
        o.frequency.exponentialRampToValueAtTime(f * 0.72, now + dur);
        g.gain.setValueAtTime(Math.max(0.0002, sesVol * (idx === 0 ? 0.45 : 0.35)), now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        o.connect(g).connect(hedef);
        o.start(now);
        o.stop(now + dur + 0.002);
      });
    } catch (_) {}
  }

  /* Fiziksel döner düğme + yatay kaydırma barı + ± kademe düğmelerini bağlar */
  function mountKnobSlider(opts) {
    var host = typeof opts.container === "string" ? document.getElementById(opts.container) : opts.container;
    if (!host) return null;

    var min = Number(opts.min !== undefined ? opts.min : 0);
    var max = Number(opts.max !== undefined ? opts.max : 100);
    var step = Number(opts.step || 1);
    var cur = Number(opts.value !== undefined ? opts.value : min);
    var unit = String(opts.unit || "");
    var label = String(opts.label || "Ayar");
    var decimals = Number(opts.decimals || 0);
    var displayFn = typeof opts.displayFn === "function" ? opts.displayFn : null;
    var minLbl = opts.minLabel !== undefined ? String(opts.minLabel) : (min + (unit ? " " + unit : ""));
    var midLbl = opts.midLabel !== undefined ? String(opts.midLabel) : String(Number(((min + max) / 2).toFixed(decimals)));
    var maxLbl = opts.maxLabel !== undefined ? String(opts.maxLabel) : (max + (unit ? " " + unit : ""));
    var inputId = opts.inputId || ("nx_rng_" + Math.random().toString(36).slice(2, 7));

    function snap(v) {
      var clamped = Math.max(min, Math.min(max, Number(v)));
      var snapped = Math.round((clamped - min) / step) * step + min;
      snapped = Math.max(min, Math.min(max, snapped));
      return Number(snapped.toFixed(decimals));
    }
    cur = snap(cur);

    function etiketMetni(v) {
      return displayFn ? String(displayFn(v)) : (Number(v).toFixed(decimals) + (unit ? " " + unit : ""));
    }

    host.innerHTML =
      '<div class="nx-knob-wrap">' +
        '<div class="nx-knob" tabindex="0" role="slider" aria-label="' + label + '" aria-valuemin="' + min + '" aria-valuemax="' + max + '" aria-valuenow="' + cur + '">' +
          '<span class="nx-knob-ring" aria-hidden="true"></span>' +
          '<div class="nx-knob-rotor"><span class="nx-knob-mark"></span></div>' +
        '</div>' +
        '<span class="nx-knob-lbl">' + (opts.knobLabel || "KADRAN") + '</span>' +
      '</div>' +
      '<div class="nx-fader-wrap">' +
        '<div class="nx-fader-head">' +
          '<span>' + label + '</span>' +
          '<span class="nx-fader-val" id="' + inputId + '_lbl">' + etiketMetni(cur) + '</span>' +
        '</div>' +
        '<div class="nx-fader-ctrl">' +
          '<button type="button" class="nx-step-btn" data-dir="-1" aria-label="Azalt">−</button>' +
          '<input class="nx-fader" id="' + inputId + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + cur + '">' +
          '<button type="button" class="nx-step-btn" data-dir="1" aria-label="Artır">+</button>' +
        '</div>' +
        '<div class="nx-fader-ticks"><span>' + minLbl + '</span><span>' + midLbl + '</span><span>' + maxLbl + '</span></div>' +
      '</div>';

    var knobEl = host.querySelector(".nx-knob");
    var rotorEl = host.querySelector(".nx-knob-rotor");
    var rangeEl = host.querySelector(".nx-fader");
    var valLbl = host.querySelector("#" + inputId + "_lbl");
    var btnMinus = host.querySelector('[data-dir="-1"]');
    var btnPlus = host.querySelector('[data-dir="1"]');

    function gorselGuncelle(val) {
      var oran = (max === min) ? 0 : (val - min) / (max - min);
      var aci = -135 + oran * 270;
      rotorEl.style.transform = "rotate(" + aci.toFixed(1) + "deg)";
      rangeEl.value = String(val);
      knobEl.setAttribute("aria-valuenow", String(val));
      valLbl.textContent = etiketMetni(val);
    }
    gorselGuncelle(cur);

    function degerDegistir(yeniVal, sessiz) {
      var n = snap(yeniVal);
      if (n === cur) return;
      var yon = n > cur ? 1 : -1;
      cur = n;
      gorselGuncelle(cur);
      if (!sessiz) tick(yon, 1);
      if (typeof opts.onChange === "function") opts.onChange(cur, yon);
    }

    // Sürgü değişimi (adım başına tik)
    rangeEl.addEventListener("input", function () {
      degerDegistir(Number(rangeEl.value), false);
    });

    // İnce kademe (- / +) butonları
    btnMinus.addEventListener("click", function () { degerDegistir(cur - step, false); });
    btnPlus.addEventListener("click", function () { degerDegistir(cur + step, false); });

    // Döner düğme pointer sürükleme
    var surukleniyor = false;
    var basY = 0;
    var basX = 0;
    var basVal = cur;
    var pikselAdim = Math.max(3, Math.min(10, 220 / Math.max(1, (max - min) / step)));

    knobEl.addEventListener("pointerdown", function (e) {
      e.preventDefault();
      surukleniyor = true;
      basY = e.clientY;
      basX = e.clientX;
      basVal = cur;
      knobEl.classList.add("is-turning");
      try { knobEl.setPointerCapture(e.pointerId); } catch (_) {}
      knobEl.focus({ preventScroll: true });
    });

    knobEl.addEventListener("pointermove", function (e) {
      if (!surukleniyor) return;
      var deltaPx = (basY - e.clientY) + (e.clientX - basX) * 0.65;
      var adimFark = Math.round(deltaPx / pikselAdim);
      degerDegistir(basVal + adimFark * step, false);
    });

    function bitirSurukleme() {
      surukleniyor = false;
      knobEl.classList.remove("is-turning");
    }
    knobEl.addEventListener("pointerup", bitirSurukleme);
    knobEl.addEventListener("pointercancel", bitirSurukleme);

    // Fare tekerleği ve klavye okları
    knobEl.addEventListener("wheel", function (e) {
      e.preventDefault();
      var yon = e.deltaY < 0 ? 1 : -1;
      degerDegistir(cur + yon * step, false);
    }, { passive: false });

    knobEl.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" || e.key === "ArrowRight") { e.preventDefault(); degerDegistir(cur + step, false); }
      else if (e.key === "ArrowDown" || e.key === "ArrowLeft") { e.preventDefault(); degerDegistir(cur - step, false); }
    });

    return {
      getValue: function () { return cur; },
      setValue: function (v, sessiz) {
        var n = snap(v);
        cur = n;
        gorselGuncelle(cur);
        if (!sessiz && typeof opts.onChange === "function") opts.onChange(cur, 0);
      },
      inputEl: rangeEl
    };
  }

  /* Ayarlar sayfasındaki Tik onay kutusunu bağlar */
  function bindSettingsCheckbox(checkboxId, testBtnId) {
    var chk = document.getElementById(checkboxId);
    var btn = testBtnId ? document.getElementById(testBtnId) : null;
    if (chk) {
      chk.checked = okuAyar();
      chk.addEventListener("change", function () {
        yazAyar(chk.checked);
        if (chk.checked) tick(1, 1.3);
      });
    }
    if (btn) {
      btn.addEventListener("click", function () {
        if (!okuAyar() && chk) {
          chk.checked = true;
          yazAyar(true);
        }
        tick(1, 1.2);
        global.setTimeout(function () { tick(1, 1.2); }, 95);
        global.setTimeout(function () { tick(-1, 1.2); }, 190);
      });
    }
  }

  function bindSettingsToggle(toggleBtnId, testBtnId) {
    var tBtn = document.getElementById(toggleBtnId);
    var testBtn = testBtnId ? document.getElementById(testBtnId) : null;
    function sync(aktif) {
      if (!tBtn) return;
      tBtn.classList.toggle("is-active", Boolean(aktif));
      tBtn.setAttribute("aria-pressed", aktif ? "true" : "false");
    }
    if (tBtn) {
      sync(okuAyar());
      tBtn.addEventListener("click", function () {
        var yeni = !okuAyar();
        yazAyar(yeni);
        sync(yeni);
        if (yeni) tick(1, 1.3);
      });
    }
    if (testBtn) {
      testBtn.addEventListener("click", function () {
        if (!okuAyar()) {
          yazAyar(true);
          sync(true);
        }
        tick(1, 1.2);
        global.setTimeout(function () { tick(1, 1.2); }, 95);
        global.setTimeout(function () { tick(-1, 1.2); }, 190);
      });
    }
  }

  /* Frekans butonu tarzı ayar seçici ve toggle butonları */
  function initOptionGroups() {
    var groups = document.querySelectorAll("[data-nx-opt-group='1']");
    for (var i = 0; i < groups.length; i++) {
      (function (grp) {
        if (grp.getAttribute("data-nx-opt-init") === "1") return;
        grp.setAttribute("data-nx-opt-init", "1");
        var btns = grp.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
        if (!btns.length) return;

        var parentBox = grp.closest(".nx-ac-ctrl-kutu");
        var lblEl = parentBox ? parentBox.querySelector("[data-opt-lbl]") : null;

        var curVal = btns[0].getAttribute("data-value");
        for (var j = 0; j < btns.length; j++) {
          if (btns[j].classList.contains("is-active") || btns[j].getAttribute("data-selected") === "1") {
            curVal = btns[j].getAttribute("data-value");
            break;
          }
        }

        function gorselSec(val) {
          var sVal = String(val == null ? "" : val);
          var eslesenTxt = "";
          for (var k = 0; k < btns.length; k++) {
            var bVal = btns[k].getAttribute("data-value");
            var aktif = (bVal === sVal);
            btns[k].classList.toggle("is-active", aktif);
            btns[k].setAttribute("aria-pressed", aktif ? "true" : "false");
            if (aktif) {
              curVal = bVal;
              eslesenTxt = btns[k].getAttribute("data-label") || btns[k].getAttribute("title") || btns[k].textContent.trim();
            }
          }
          if (lblEl && eslesenTxt) lblEl.textContent = eslesenTxt;
        }

        gorselSec(curVal);

        try {
          Object.defineProperty(grp, "value", {
            configurable: true,
            get: function () { return curVal; },
            set: function (nv) { gorselSec(nv); }
          });
        } catch (_) {}

        for (var m = 0; m < btns.length; m++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              var nv = btn.getAttribute("data-value");
              gorselSec(nv);
              tick(0, 0.85);
              grp.dispatchEvent(new Event("change", { bubbles: true }));
            });
          })(btns[m]);
        }
      })(groups[i]);
    }

    var toggles = document.querySelectorAll("[data-nx-toggle-for]");
    for (var t = 0; t < toggles.length; t++) {
      (function (btn) {
        if (btn.getAttribute("data-nx-tgl-init") === "1") return;
        btn.setAttribute("data-nx-tgl-init", "1");
        var targetId = btn.getAttribute("data-nx-toggle-for");
        var chk = targetId ? document.getElementById(targetId) : null;
        if (!chk) return;
        function sync() {
          btn.classList.toggle("is-active", Boolean(chk.checked));
          btn.setAttribute("aria-pressed", chk.checked ? "true" : "false");
        }
        sync();
        chk.addEventListener("change", sync);
        btn.addEventListener("click", function () {
          chk.checked = !chk.checked;
          sync();
          tick(0, 0.85);
          chk.dispatchEvent(new Event("change", { bubbles: true }));
        });
      })(toggles[t]);
    }
  }

  /* Tüm 20 Cihazda Canlı Dış Ortam Gürültüsü (Ortam SPL · dB SPL) Şeridi */
  function initOrtamSplBar() {
    var lcd = document.querySelector(".nx-lcd");
    if (!lcd || document.getElementById("nxOrtamSplBar")) return;

    var bar = document.createElement("div");
    bar.id = "nxOrtamSplBar";
    bar.className = "nx-spl-strip";
    bar.innerHTML =
      '<button type="button" class="nx-spl-btn" id="nxOrtamSplBtn" title="Canlı Dış Ortam Gürültüsü (dB SPL) Aç/Kapat" aria-pressed="false">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/></svg>' +
        '<span>Ortam SPL</span>' +
      '</button>' +
      '<div class="nx-spl-track" id="nxOrtamSplTrack" aria-hidden="true"><div class="nx-spl-fill" id="nxOrtamSplFill"></div></div>' +
      '<span class="nx-spl-val" id="nxOrtamSplVal">Kapalı</span>';
    lcd.appendChild(bar);

    var btn = document.getElementById("nxOrtamSplBtn");
    var fill = document.getElementById("nxOrtamSplFill");
    var valEl = document.getElementById("nxOrtamSplVal");

    var splStream = null;
    var splCtx = null;
    var splRaf = 0;

    function kalibOfsetOku() {
      try {
        var r = JSON.parse(global.localStorage.getItem("nx_ses_ayarlar") || "{}");
        var v = Number(r.kalibOfsetDb);
        return isFinite(v) ? v : 0;
      } catch (_) { return 0; }
    }

    function splDurdur(etiket, oturumuKoru) {
      if (splRaf) { cancelAnimationFrame(splRaf); splRaf = 0; }
      if (splStream) {
        try { splStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        splStream = null;
      }
      if (splCtx) {
        try { splCtx.close(); } catch (_) {}
        splCtx = null;
      }
      if (global.NexTRUstBar) {
        if (typeof global.NexTRUstBar.setSplAnalyser === "function") global.NexTRUstBar.setSplAnalyser(null);
        if (typeof global.NexTRUstBar.setSplDb === "function") global.NexTRUstBar.setSplDb(null);
      }
      if (!oturumuKoru) {
        try { global.sessionStorage.removeItem("nx_spl_oturum_aktif"); } catch (_) {}
      }
      if (btn) {
        btn.classList.remove("is-active");
        btn.setAttribute("aria-pressed", "false");
      }
      if (fill) { fill.style.width = "0%"; fill.style.backgroundColor = ""; }
      if (valEl) valEl.textContent = etiket || "Kapalı";
    }

    function splBaslat() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (valEl) valEl.textContent = "Mikrofon yok";
        return;
      }
      if (valEl) valEl.textContent = "Açılıyor...";
      navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
      }).then(function (stream) {
        splStream = stream;
        var AC = global.AudioContext || global.webkitAudioContext;
        if (!AC) { splDurdur("Audio API yok"); return; }
        splCtx = new AC();
        if (splCtx.state === "suspended") { try { splCtx.resume(); } catch (_) {} }
        var src = splCtx.createMediaStreamSource(stream);
        var an = splCtx.createAnalyser();
        an.fftSize = 1024;
        src.connect(an);
        var sessiz = splCtx.createGain();
        sessiz.gain.value = 0;
        an.connect(sessiz);
        sessiz.connect(splCtx.destination);
        try { global.sessionStorage.setItem("nx_spl_oturum_aktif", "1"); } catch (_) {}
        if (global.NexTRUstBar && typeof global.NexTRUstBar.setSplAnalyser === "function") {
          global.NexTRUstBar.setSplAnalyser(an);
          an.__nxBagli = true;
        }
        var buf = new Float32Array(an.fftSize);
        if (btn) {
          btn.classList.add("is-active");
          btn.setAttribute("aria-pressed", "true");
        }
        function olc() {
          if (!splStream) return;
          an.getFloatTimeDomainData(buf);
          var sum = 0;
          for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
          var rms = Math.sqrt(sum / buf.length);
          var dbRaw = rms > 1e-6 ? (20 * Math.log10(rms) + 94 + kalibOfsetOku()) : 20;
          var dbSpl = Math.max(20, Math.min(95, dbRaw));
          var pct = Math.max(0, Math.min(100, ((dbSpl - 20) / 75) * 100));
          var durumTxt = "Uygun";
          var renk = "#0d9488";
          if (dbSpl > 45) {
            durumTxt = "Gürültülü";
            renk = "#dc2626";
          } else if (dbSpl >= 35) {
            durumTxt = "Dikkat";
            renk = "#d97706";
          }
          if (fill) {
            fill.style.width = pct.toFixed(1) + "%";
            fill.style.backgroundColor = renk;
          }
          if (valEl) valEl.textContent = dbSpl.toFixed(1) + " dB SPL · " + durumTxt;
          if (global.NexTRUstBar) {
            if (!an.__nxBagli && typeof global.NexTRUstBar.setSplAnalyser === "function") {
              global.NexTRUstBar.setSplAnalyser(an);
              an.__nxBagli = true;
            }
            if (typeof global.NexTRUstBar.setSplDb === "function") {
              global.NexTRUstBar.setSplDb(dbSpl);
            }
          }
          splRaf = requestAnimationFrame(olc);
        }
        olc();
      }).catch(function () {
        splDurdur("İzin yok");
      });
    }

    if (btn) {
      btn.addEventListener("click", function () {
        if (global.NexTRUstBar && typeof global.NexTRUstBar.splVuAyarla === "function") {
          global.NexTRUstBar.splVuAyarla(!global.NexTRUstBar.splVuAcikMi());
          return;
        }
        if (splStream) splDurdur("Kapalı", false);
        else splBaslat();
      });
    }
    function merkeziSenkronla() {
      if (btn && global.NexTRUstBar && typeof global.NexTRUstBar.splVuAcikMi === "function") {
        var acik = global.NexTRUstBar.splVuAcikMi();
        btn.classList.toggle("is-active", acik);
        btn.setAttribute("aria-pressed", acik ? "true" : "false");
        if (acik && valEl && valEl.textContent === "Kapalı") valEl.textContent = "Açılıyor...";
      }
    }
    merkeziSenkronla();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", merkeziSenkronla);
    }
    global.addEventListener("nx-spl-olcum", function (ev) {
      var d = ev && ev.detail ? ev.detail : null;
      if (!d) return;
      if (btn) {
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");
      }
      if (fill) {
        fill.style.width = Number(d.pct || 0).toFixed(1) + "%";
        fill.style.backgroundColor = d.renk || "#0d9488";
      }
      if (valEl) valEl.textContent = Number(d.dbSpl || 20).toFixed(1) + " dB SPL · " + (d.durumTxt || "Uygun");
    });
    global.addEventListener("nx-spl-durum-degisti", function (ev) {
      var d = ev && ev.detail ? ev.detail : null;
      if (!d) return;
      var aktifMi = Boolean(d.aktif && d.canli);
      if (btn) {
        btn.classList.toggle("is-active", Boolean(d.aktif));
        btn.setAttribute("aria-pressed", d.aktif ? "true" : "false");
      }
      if (!aktifMi) {
        if (fill) { fill.style.width = "0%"; fill.style.backgroundColor = ""; }
        if (valEl) valEl.textContent = d.etiket || "Kapalı";
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { initOptionGroups(); initOrtamSplBar(); });
  } else {
    initOptionGroups();
    initOrtamSplBar();
  }

  /* Sayfa içi dokunsal düğmelere (chip, kademe, data-tick, aksiyon/ayar butonları) otomatik tik bağla */
  document.addEventListener("pointerdown", function (e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    var el = e.target && e.target.closest ? e.target.closest(".nx-chip-btn, .nx-gs-trigger, .nx-gs-opt, .nx-dev-act-btn, .nx-ac-freq-btn, [data-tick='1']") : null;
    if (el && !el.hasAttribute("data-no-tick")) {
      tick(0, 0.9);
      return;
    }
    var uyaranBtn = e.target && e.target.closest ? e.target.closest("[data-no-tick='1'], .nx-ton-btn") : null;
    if (uyaranBtn) {
      titresimVer(12);
    }
  }, { passive: true });

  global.NexTRTactile = {
    isEnabled: okuAyar,
    setEnabled: yazAyar,
    tick: tick,
    vibrate: titresimVer,
    mountKnobSlider: mountKnobSlider,
    bindSettingsCheckbox: bindSettingsCheckbox,
    bindSettingsToggle: bindSettingsToggle,
    initOptionGroups: initOptionGroups,
    initOrtamSplBar: initOrtamSplBar
  };
})(window);
