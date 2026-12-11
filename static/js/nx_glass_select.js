/* NexTR Glassmorphism Açılır Menü Yöneticisi — Geriye Dönük Tam Uyumlu */
(function (global) {
  "use strict";
  if (global.__nxGlassSelectYuklendi) return;
  global.__nxGlassSelectYuklendi = true;

  var CARET_SVG =
    '<svg class="nx-gs-caret" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M6 9l6 6 6-6"/></svg>';

  var tumMenuler = [];

  function hepsiniKapat(haric) {
    for (var i = 0; i < tumMenuler.length; i++) {
      var el = tumMenuler[i];
      if (el && el !== haric) {
        el.classList.remove("is-open");
        var tr = el.querySelector(":scope > .nx-gs-trigger");
        if (tr) tr.setAttribute("aria-expanded", "false");
      }
    }
  }

  function optionListesiOku(el) {
    var menu = el.querySelector(":scope > .nx-gs-menu");
    var btns = menu ? Array.prototype.slice.call(menu.querySelectorAll(".nx-gs-opt")) : [];
    btns.item = function (idx) { return btns[idx] || null; };
    return btns;
  }

  function secenekButonYap(val, text, selected) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "nx-gs-opt" + (selected ? " is-selected" : "");
    b.setAttribute("role", "option");
    b.setAttribute("data-value", String(val != null ? val : text || ""));
    if (selected) b.setAttribute("data-selected", "1");
    b.textContent = String(text != null ? text : val || "");
    return b;
  }

  function guncelleGorunum(el) {
    var opts = optionListesiOku(el);
    var lbl = el.querySelector(":scope > .nx-gs-trigger > .nx-gs-label");
    var hidden = el.querySelector(':scope > input[type="hidden"]');
    var secili = null;
    for (var i = 0; i < opts.length; i++) {
      if (opts[i].classList.contains("is-selected") || opts[i].getAttribute("data-selected") === "1") {
        secili = opts[i];
        break;
      }
    }
    if (!secili && opts.length > 0) {
      secili = opts[0];
      secili.classList.add("is-selected");
      secili.setAttribute("data-selected", "1");
    }
    if (lbl) lbl.textContent = secili ? secili.textContent : "Seçiniz";
    if (hidden) hidden.value = secili ? (secili.getAttribute("data-value") || "") : "";
    el.setAttribute("data-value", secili ? (secili.getAttribute("data-value") || "") : "");
  }

  function tetikleDegisim(el) {
    var ev = new Event("change", { bubbles: true });
    el.dispatchEvent(ev);
    var code = el.getAttribute("data-onchange");
    if (code) {
      try {
        (new Function("event", code)).call(el, ev);
      } catch (e) {}
    }
  }

  function secimYap(el, hedefOpt, kullaniciTetigi) {
    var opts = optionListesiOku(el);
    for (var i = 0; i < opts.length; i++) {
      var aktif = opts[i] === hedefOpt;
      opts[i].classList.toggle("is-selected", aktif);
      if (aktif) opts[i].setAttribute("data-selected", "1");
      else opts[i].removeAttribute("data-selected");
      opts[i].setAttribute("aria-selected", aktif ? "true" : "false");
    }
    guncelleGorunum(el);
    if (kullaniciTetigi) {
      el.classList.remove("is-open");
      var tr = el.querySelector(":scope > .nx-gs-trigger");
      if (tr) tr.setAttribute("aria-expanded", "false");
      tetikleDegisim(el);
    }
  }

  function optionHtmlToButtons(menu, htmlStr) {
    menu.innerHTML = "";
    var tmp = document.createElement("div");
    tmp.innerHTML = String(htmlStr || "").replace(/<option\b/gi, "<div data-nx-tmp-opt='1'").replace(/<\/option>/gi, "</div>");
    var items = tmp.querySelectorAll("[data-nx-tmp-opt='1']");
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var val = it.hasAttribute("value") ? it.getAttribute("value") : it.textContent.trim();
      var sel = it.hasAttribute("selected") || it.getAttribute("data-selected") === "1";
      menu.appendChild(secenekButonYap(val, it.textContent.trim(), sel));
    }
  }

  function enhance(el) {
    if (!el || el.getAttribute("data-nx-gs-hazir") === "1") return;
    el.setAttribute("data-nx-gs-hazir", "1");
    if (tumMenuler.indexOf(el) === -1) tumMenuler.push(el);

    var hamOpts = [];
    var eskiMenu = el.querySelector(":scope > .nx-gs-menu");
    if (eskiMenu) {
      hamOpts = Array.prototype.slice.call(eskiMenu.querySelectorAll(":scope > .nx-gs-opt"));
    } else {
      hamOpts = Array.prototype.slice.call(el.querySelectorAll(":scope > .nx-gs-opt"));
    }
    if (!hamOpts.length) {
      var hamOptions = el.querySelectorAll("option");
      for (var ho = 0; ho < hamOptions.length; ho++) {
        var oNode = hamOptions[ho];
        var oVal = oNode.hasAttribute("value") ? oNode.getAttribute("value") : oNode.textContent.trim();
        var oSel = oNode.hasAttribute("selected") || oNode.getAttribute("data-selected") === "1";
        hamOpts.push(secenekButonYap(oVal, oNode.textContent.trim(), oSel));
      }
    }
    var baslangicDegeri = el.getAttribute("data-value");
    var seciliVarMi = hamOpts.some(function (o) {
      return o.classList.contains("is-selected") || o.getAttribute("data-selected") === "1";
    });
    if (!seciliVarMi && baslangicDegeri !== null && baslangicDegeri !== "") {
      for (var dv = 0; dv < hamOpts.length; dv++) {
        var dvAttr = hamOpts[dv].getAttribute("data-value") || hamOpts[dv].getAttribute("value") || "";
        if (dvAttr === baslangicDegeri) {
          hamOpts[dv].classList.add("is-selected");
          hamOpts[dv].setAttribute("data-selected", "1");
          break;
        }
      }
    }
    var nameAttr = el.getAttribute("data-name") || el.getAttribute("name") || "";

    var menu = document.createElement("div");
    menu.className = "nx-gs-menu";
    menu.setAttribute("role", "listbox");

    for (var i = 0; i < hamOpts.length; i++) {
      var opt = hamOpts[i];
      if (!opt.hasAttribute("data-value") && opt.hasAttribute("value")) {
        opt.setAttribute("data-value", opt.getAttribute("value"));
      }
      if (opt.getAttribute("data-selected") === "1") {
        opt.classList.add("is-selected");
      }
      opt.setAttribute("role", "option");
      menu.appendChild(opt);
    }

    var trig = document.createElement("button");
    trig.type = "button";
    trig.className = "nx-gs-trigger";
    trig.setAttribute("aria-haspopup", "listbox");
    trig.setAttribute("aria-expanded", "false");
    trig.innerHTML = '<span class="nx-gs-label">Seçiniz</span>' + CARET_SVG;

    el.innerHTML = "";
    if (nameAttr) {
      var hidden = document.createElement("input");
      hidden.type = "hidden";
      hidden.name = nameAttr;
      el.appendChild(hidden);
    }
    el.appendChild(trig);
    el.appendChild(menu);

    function optPropTanimla(btn) {
      if (btn.__nxOptHazir) return;
      btn.__nxOptHazir = true;
      Object.defineProperty(btn, "value", {
        configurable: true,
        get: function () { return btn.getAttribute("data-value") || ""; },
        set: function (v) { btn.setAttribute("data-value", String(v != null ? v : "")); guncelleGorunum(el); }
      });
      Object.defineProperty(btn, "text", {
        configurable: true,
        get: function () { return btn.textContent || ""; },
        set: function (v) { btn.textContent = String(v != null ? v : ""); guncelleGorunum(el); }
      });
      Object.defineProperty(btn, "selected", {
        configurable: true,
        get: function () { return btn.classList.contains("is-selected"); },
        set: function (v) { if (v) secimYap(el, btn, false); else btn.classList.remove("is-selected"); }
      });
    }

    optionListesiOku(el).forEach(optPropTanimla);
    guncelleGorunum(el);

    trig.addEventListener("click", function (ev) {
      ev.stopPropagation();
      var acik = el.classList.contains("is-open");
      hepsiniKapat(acik ? null : el);
      el.classList.toggle("is-open", !acik);
      trig.setAttribute("aria-expanded", !acik ? "true" : "false");
    });

    menu.addEventListener("click", function (ev) {
      var b = ev.target.closest(".nx-gs-opt");
      if (!b) return;
      ev.stopPropagation();
      secimYap(el, b, true);
    });

    // Mevcut JS kodlari ile %100 uyumlu value / selectedIndex / options / innerHTML / appendChild arayuzu
    Object.defineProperty(el, "value", {
      configurable: true,
      get: function () {
        var opts = optionListesiOku(el);
        for (var j = 0; j < opts.length; j++) {
          if (opts[j].classList.contains("is-selected")) return opts[j].getAttribute("data-value") || "";
        }
        return opts.length ? (opts[0].getAttribute("data-value") || "") : "";
      },
      set: function (v) {
        var hedef = String(v != null ? v : "");
        var opts = optionListesiOku(el);
        for (var j = 0; j < opts.length; j++) {
          if ((opts[j].getAttribute("data-value") || "") === hedef || opts[j].textContent === hedef) {
            secimYap(el, opts[j], false);
            return;
          }
        }
      }
    });

    Object.defineProperty(el, "selectedIndex", {
      configurable: true,
      get: function () {
        var opts = optionListesiOku(el);
        for (var j = 0; j < opts.length; j++) {
          if (opts[j].classList.contains("is-selected")) return j;
        }
        return opts.length ? 0 : -1;
      },
      set: function (idx) {
        var opts = optionListesiOku(el);
        var i = Number(idx);
        if (i >= 0 && i < opts.length) secimYap(el, opts[i], false);
      }
    });

    Object.defineProperty(el, "options", {
      configurable: true,
      get: function () {
        var opts = optionListesiOku(el);
        opts.forEach(optPropTanimla);
        return opts;
      }
    });

    Object.defineProperty(el, "selectedOptions", {
      configurable: true,
      get: function () {
        var opts = optionListesiOku(el);
        opts.forEach(optPropTanimla);
        return opts.filter(function (o) { return o.classList.contains("is-selected"); });
      }
    });

    Object.defineProperty(el, "length", {
      configurable: true,
      get: function () { return optionListesiOku(el).length; }
    });

    el.add = function (node) {
      if (!node) return;
      var b = secenekButonYap(node.value || node.getAttribute?.("data-value") || node.textContent, node.text || node.textContent, !!node.selected);
      optPropTanimla(b);
      menu.appendChild(b);
      guncelleGorunum(el);
    };

    var origAppend = Element.prototype.appendChild;
    el.appendChild = function (node) {
      if (node && node.tagName && node.tagName.toLowerCase() === "option") {
        el.add(node);
        return node;
      }
      if (node && node.classList && node.classList.contains("nx-gs-opt")) {
        optPropTanimla(node);
        menu.appendChild(node);
        guncelleGorunum(el);
        return node;
      }
      return origAppend.call(el, node);
    };

    Object.defineProperty(el, "innerHTML", {
      configurable: true,
      get: function () { return menu.innerHTML; },
      set: function (htmlStr) {
        optionHtmlToButtons(menu, htmlStr);
        optionListesiOku(el).forEach(optPropTanimla);
        guncelleGorunum(el);
      }
    });
  }

  document.addEventListener("click", function () { hepsiniKapat(null); });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") hepsiniKapat(null); });

  function init() {
    document.querySelectorAll("[data-nx-select], .nx-glass-select").forEach(enhance);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
  if (typeof MutationObserver === "function" && document.documentElement) {
    new MutationObserver(function () { init(); }).observe(document.documentElement, { childList: true, subtree: true });
  }
  global.NxGlassSelect = { init: init, enhance: enhance };
})(window);
