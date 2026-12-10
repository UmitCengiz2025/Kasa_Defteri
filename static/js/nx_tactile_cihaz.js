/* NexTR Fiziksel Cihaz Dokunsal Geri Bildirim Motoru (Tik Sesi + Titreşim + Döner Düğme & Sürgü) */
(function (global) {
  "use strict";

  var KEY_PRIMARY = "nx_tactile_cfg";
  var KEY_LEGACY = "sudeloji_tactile_cfg_v1";
  var audioCtx = null;
  var tactileAnalyser = null;
  var sonTikMs = 0;

  function okuAyar() {
    try {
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

  /* Frekans butonu tarzı ayar seçici ve toggle butonları */
  function initOptionGroups() {
    var groups = document.querySelectorAll("[data-nx-opt-group='1']");
    for (var i = 0; i < groups.length; i++) {
      (function (grp) {
        if (grp.getAttribute("data-nx-opt-init") === "1") return;
        grp.setAttribute("data-nx-opt-init", "1");
        var btns = grp.querySelectorAll(".nx-ac-freq-btn[data-value]");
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
              eslesenTxt = btns[k].textContent.trim();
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initOptionGroups);
  } else {
    initOptionGroups();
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
    initOptionGroups: initOptionGroups
  };
})(window);
