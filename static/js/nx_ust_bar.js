/* NexTR Evrensel Üst Bar Çekirdek Kabuğu — Modüler Orkestratör (v109) */
(function (global) {
"use strict";
var doc = document, de = doc.documentElement, loc = global.location || {}, ls = null;
try { ls = global.localStorage; } catch (_) {}
function cihazSayfasiMi() {
  try {
    var p = String(loc.pathname || "").toLowerCase();
    if (/\/cihaz\/(?!index\.html|kayitlar|gruplar|vitrin)[^/]+/.test(p)) return true;
    if (doc.body && doc.body.hasAttribute && doc.body.hasAttribute("data-cihaz-slug")) return true;
    if (doc.querySelector && doc.querySelector("[data-chassis-theme], .sud-oled-chassis, .sud-dev-hero, script[src*='sud_physical_device_ref']")) return true;
  } catch (_) {}
  return false;
}
if (!cihazSayfasiMi() && de) de.setAttribute("data-nx-std-layout", "1");
var _ilkAnaSorgu = false;
try { _ilkAnaSorgu = /[?&]ana=1(?:&|$)/.test(String(loc.search || "")); } catch (_) {}
var ROL_KEY = "nx_maestro_rol", OTO_TE_KEY = "nx_oto_tam_ekran", VITRIN_KEY = "nx_vitrin_modu";
var ROLLER = [
{ id: "odyolog", ad: "Odyolog", kisaltma: "ODY" },
{ id: "akademisyen", ad: "Akademisyen", kisaltma: "AKD" },
{ id: "ogrenci", ad: "Öğrenci", kisaltma: "ÖGR" },
{ id: "danisan", ad: "Danışan", kisaltma: "DNŞ" }
];
var ROL_ETIKETLERI = {
admin: "Yönetici", akademi_yoneticisi: "Akademi Yöneticisi", klinik_yoneticisi: "Klinik Yöneticisi",
akademisyen: "Akademisyen", klinisyen: "Klinisyen", ogrenci: "Öğrenci", bireysel_uye: "Üye", uye: "Üye"
};
var IKONLAR = {
geri: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
ileri: '<path d="M5 12h14"/><path d="M12 5l7 7-7 7"/>',
ana: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 10v10h14V10"/>',
tamEkran: '<path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/>',
kucult: '<path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/>',
indir: '<path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 19h16"/>',
yildiz: '<polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/>',
sohbet: '<path d="M4 5h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M7 9h10"/><path d="M7 13h7"/>',
ses: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 6a8.5 8.5 0 0 1 0 12"/>',
mikrofon: '<rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v4"/><path d="M8 21h8"/>',
yardim: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.8 2.1c-.9.5-1.3 1-1.3 1.9v.5"/><circle cx="12" cy="17" r="0.6"/>',
aciklama: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
ayarlar: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3h.1a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8v.1a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>',
ay: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="M4.9 4.9l1.4 1.4"/><path d="M17.7 17.7l1.4 1.4"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="M4.9 19.1l1.4-1.4"/><path d="M17.7 6.3l1.4-1.4"/>',
giris: '<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/>',
cikis: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>',
admin: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
vitrin: '<rect x="3" y="4" width="8" height="7" rx="1.5"/><rect x="13" y="4" width="8" height="7" rx="1.5"/><rect x="3" y="13" width="8" height="7" rx="1.5"/><rect x="13" y="13" width="8" height="7" rx="1.5"/>'
};
var ustTE = false, pwaPrompt = null, _domHazir = doc.readyState !== "loading", _barKuruldu = false, _dilEv = false;
var _qDil = [], _qSes = [], _qHolo = [];
function lsOku(k) { try { return ls.getItem(k); } catch (_) { return null; } }
function lsYaz(k, v) { try { ls.setItem(k, v); } catch (_) {} }
function qs(s, p) { return (p || doc).querySelector(s); }
function qsa(s, p) { return (p || doc).querySelectorAll(s); }
function byId(id) { return doc.getElementById(id); }
function on(t, ev, fn, cap) { if (t) t.addEventListener(ev, fn, cap || false); }
function ga(e, k) { return e.getAttribute(k); }
function sa(e, k, v) { e.setAttribute(k, v); }
function tc(e, c, v) { e.classList.toggle(c, v); }
function mk(t, id, c) { var e = doc.createElement(t); if (id) e.id = id; if (c) e.className = c; return e; }
function hostAdi() { return String(loc.hostname || "").toLowerCase(); }
function fnEv(e) { if (e && e.preventDefault) e.preventDefault(); if (e && e.stopPropagation) e.stopPropagation(); }
function _dil() { return global._nxUbDil || null; }
function _ses() { return global._nxUbSes || null; }
function _holo() { return global._nxUbHolo || null; }
function tic() { var t = global.NexTRTactile; if (t && t.tick) try { t.tick(0, 0.8); } catch (_) {} }
if (!global.__nxUstTamEkranMsgBagli && global.self !== global.top) {
global.__nxUstTamEkranMsgBagli = true;
on(global, "message", function (ev) { if (ev && ev.data && ev.data.tip === "nx-tamekran-durum") { ustTE = Boolean(ev.data.aktif); teBtnGuncelle(); } });
try { global.top.postMessage({ tip: "nx-tamekran-sorgu" }, "*"); } catch (_) {}
}
on(global, "beforeinstallprompt", function (ev) { ev.preventDefault(); pwaPrompt = ev; });
function _fl(q, h) { while (q.length) { var x = q.shift(); try { if (h && typeof h[x.fn] === "function") h[x.fn].apply(h, x.args || []); } catch (_) {} } }
function _onDilReady(m) {
if (m) _fl(_qDil, m);
if (_barKuruldu) { try { dilBagla(); oturumGuncelle(); temaBtnGuncelle(); teBtnGuncelle(); otoSigdir(); } catch (_) {} }
if (!_dilEv) { _dilEv = true; on(global, "nx-dil-degisti", function () { oturumGuncelle(); temaBtnGuncelle(); teBtnGuncelle(); }); }
}
function _onSesReady(m) {
if (m) _fl(_qSes, m);
var sb = byId("nxBarSesBtn"); if (sb) { sb.classList.remove("is-active", "active"); sa(sb, "aria-pressed", _s("ttsAcikMi")() ? "true" : "false"); }
if (_barKuruldu && m && typeof m.boot === "function") try { m.boot(); } catch (_) {}
}
function _onHoloReady(m) {
if (m) while (_qHolo.length) { var x = _qHolo.shift(); try { var h = (m.gyro && typeof m.gyro[x.fn] === "function") ? m.gyro : m; if (typeof h[x.fn] === "function") h[x.fn].apply(h, x.args || []); } catch (_) {} }
if (_domHazir) solUstHoloLogoKur();
if (_barKuruldu) karsilamaEkraniKur();
}
function cerezAlanEki() { var h = hostAdi(); return (h === "nextr.tr" || h.slice(-9) === ".nextr.tr") ? "; domain=.nextr.tr" : ""; }
function cerezOku(ad) {
try { var p = String(doc.cookie || "").split(";"), ar = ad + "="; for (var i = 0; i < p.length; i++) { var s = p[i].replace(/^\s+/, ""); if (s.indexOf(ar) === 0) return decodeURIComponent(s.slice(ar.length)); } } catch (_) {}
return null;
}
function cerezYaz(ad, val) { try { doc.cookie = ad + "=" + encodeURIComponent(String(val)) + cerezAlanEki() + "; path=/; max-age=31536000; SameSite=Lax"; } catch (_) {} }
function htmlKacis(m) { return String(m || "").replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function seciliBtnEtiket(b) { if (!b) return ""; var dl = ga(b, "data-label"); if (dl) return dl; var sp = qs("span:last-child", b); return (sp ? sp.textContent : b.textContent).trim(); }
function ttsSunucuAdresi() {
try { if (global.SudelojiApiKopru && global.SudelojiApiKopru.apiBase) { var k = String(global.SudelojiApiKopru.apiBase() || "").trim(); if (k) return k.replace(/\/+$/, ""); } } catch (_) {}
var oz = String(lsOku("nx_tts_sunucu_url") || lsOku("nx_odyoloji_api_url") || "").trim();
if (oz) return oz.replace(/\/+$/, "");
if (global.SUDELOJI_API_BASE) return String(global.SUDELOJI_API_BASE).trim().replace(/\/+$/, "");
if (global.NEXTR_CONFIG && global.NEXTR_CONFIG.API_BASE_URL) return String(global.NEXTR_CONFIG.API_BASE_URL).trim().replace(/\/+$/, "");
var h = hostAdi(), p = String(loc.port || "");
if ((h === "127.0.0.1" || h === "localhost") && p === "5055") return loc.origin;
if (h === "odyoloji.nextr.tr" || h === "sudeloji.nextr.tr" || h.slice(-10) === ".github.io") return "https://odyoloji-api.nextr.tr";
return "http://127.0.0.1:5055";
}
function fetchZamanAsimli(url, initOpts, ms) {
var ctrl = typeof global.AbortController === "function" ? new global.AbortController() : null;
var tid = ctrl ? global.setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, ms) : null;
var opts = {}; if (initOpts) Object.keys(initOpts).forEach(function (k) { opts[k] = initOpts[k]; });
if (ctrl) opts.signal = ctrl.signal;
return global.fetch(url, opts).then(function (r) { if (tid) global.clearTimeout(tid); return r; }, function (e) { if (tid) global.clearTimeout(tid); throw e; });
}
function vitrinModuAcikMi() { return false; }
function vitrinModuUygula() {
if (de) de.removeAttribute("data-nx-vitrin-mod");
try { ls.removeItem(VITRIN_KEY); } catch (_) {} cerezYaz(VITRIN_KEY, "0");
if (global.NexTRVitrinModu && global.NexTRVitrinModu.kapat) global.NexTRVitrinModu.kapat();
}
function _harici(flag, src, cb) {
if (global[flag]) return; global[flag] = true;
var s = mk("script"); s.src = src; s.async = true;
s.onload = function () { global[flag] = false; if (cb) cb(); };
s.onerror = function () { global[flag] = false; };
doc.head.appendChild(s);
}
function rolKapisiGarantile() {
var rg = global.NexTRRoleGate; if (rg && rg.yenile) { rg.domIzolasyonuUygula(rg.durumAl()); return; }
_harici("__nxRoleGateYukleniyor", "/static/js/role_gate_ui.js?v=20261212v64", function () { try { oturumGuncelle(); } catch (_) {} });
}
function uslupMotoruGarantile() {
var um = global.NexTRUslupMotoru; if (um && um.yukle) { um.yukle().catch(function () {}); return; }
_harici("__nxUslupMotoruYukleniyor", "/static/js/nx_uslup_motoru.js?v=20261212v66", function () { if (global.NexTRUslupMotoru && global.NexTRUslupMotoru.yukle) global.NexTRUslupMotoru.yukle().catch(function () {}); });
}
function dalgaArkaPlaniGarantile() {
try {
if (cihazSayfasiMi()) return;
function bagla() {
var api = global.NexTRGirisDalga; if (!api) return;
if (!byId("nxKarsilamaOverlay") && typeof api.sayfaArkaPlaniKur === "function") api.sayfaArkaPlaniKur();
var host = byId("nxDalgaAyarHost");
if (host && !host.getAttribute("data-nx-dalga-hazir") && typeof api.ayarPaneliBagla === "function") {
host.setAttribute("data-nx-dalga-hazir", "1");
api.ayarPaneliBagla(host);
}
}
if (global.NexTRGirisDalga) { bagla(); return; }
var info = _altModulTabanBul();
var jsTaban = info.taban.replace(/ust_bar\/?$/i, "");
_harici("__nxDalgaMotoruYukleniyor", jsTaban + "nx_giris_dalga_gorsellestirici.js?v=20261255", bagla);
} catch (_) {}
}
function rolBilgisi(id) { for (var i = 0; i < ROLLER.length; i++) if (ROLLER[i].id === id) return ROLLER[i]; return ROLLER[0]; }
function rolOku() { var r = cerezOku(ROL_KEY) || lsOku(ROL_KEY); return r ? rolBilgisi(r).id : "odyolog"; }
function rolAyarla(id) {
var b = rolBilgisi(id); lsYaz(ROL_KEY, b.id); cerezYaz(ROL_KEY, b.id);
qsa(".nx-kc-rol-btn").forEach(function (el) { tc(el, "is-active", ga(el, "data-rol") === b.id); });
var bas = byId("nxSohbetRolBaslik"); if (bas) bas.textContent = "Maestro Odyolog AI · " + b.ad + " Modu";
if (_s("ttsAcikMi")()) _s("seslendir")("Maestro " + b.ad + " modu aktif.");
return b;
}
function _depoAcik(k) { var c = cerezOku(k); return c === "1" ? true : (c === "0" ? false : lsOku(k) === "1"); }
function dilOku() { var d = _dil(); return (d && d.dilOku) ? d.dilOku() : String(cerezOku("nx_dil") || lsOku("nx_dil") || lsOku("sudeloji_lang") || "tr").trim() || "tr"; }
function dilAyarla(k) { var d = _dil(); if (d && d.dilAyarla) return d.dilAyarla(k); _qDil.push({ fn: "dilAyarla", args: [k] }); return k; }
function dilPaketiYukle(k) { var d = _dil(); return (d && d.dilPaketiYukle) ? d.dilPaketiYukle(k) : Promise.resolve(null); }
function sayfayiCevir(h) { var d = _dil(); if (d && d.sayfayiCevir) return d.sayfayiCevir(h); _qDil.push({ fn: "sayfayiCevir", args: [h] }); return false; }
function metinCevir(m, l) { var d = _dil(); return (d && d.metinCevir) ? d.metinCevir(m, l) : m; }
function dilBcp47(k) { var d = _dil(); return (d && d.dilBcp47Bul) ? d.dilBcp47Bul(k) : (String(k || "") === "en" ? "en-US" : "tr-TR"); }
function dilBagla() { var d = _dil(); if (d && d.dilSecicileriBagla) return d.dilSecicileriBagla(); }
function _trCevir(tr) {
var d = _dil(), en = dilOku() === "en";
if (d && d.DIL_SOZLUK && en && d.DIL_SOZLUK[tr]) return d.DIL_SOZLUK[tr];
var y = { "Çıkış": "Sign Out", "Giriş": "Sign In", "Tam Ekran": "Fullscreen", "Küçült": "Exit Full" };
return (en && y[tr]) ? y[tr] : tr;
}
var SES_SPEC = {
ttsAcikMi: ["b", "nx_ai_tts"], ttsAyarla: ["q"], otoYorumAcikMi: ["b", "nx_ai_oto_yorum"], otoYorumAyarla: ["q"],
uslupOku: ["s", "nx_ai_uslup", "samimi"], uslupAyarla: ["q"],
sesKarakterOku: ["v", function () { return { ton: 1, hiz: 1, enerji: 1, sicaklik: 1 }; }], sesKarakterAyarla: ["q"],
barSeviyeBesle: ["q"], sesKaynakOku: ["s", "nx_ai_ses_kaynak", "oto"], sesKaynakAyarla: ["q"],
kimOku: ["s", "nx_ai_kim", "argon_pro"], kimAyarla: ["q"],
kimBilgisi: ["v", function (id) { return { id: id || "argon_pro", ad: "Argon Pro", rol: "Klinik AI" }; }],
tarayiciSesOku: ["s", "nx_ai_tarayici_ses", ""], tarayiciSesAyarla: ["q"], tarayiciSesleriListele: ["v", function () { return []; }],
splVuAcikMi: ["b", "nx_spl_vu_aktif"], splVuAyarla: ["q"], splVuSecicileriBagla: ["n"],
apiAnahtarlariOku: ["v", function () { return {}; }], apiAnahtarlariKaydet: ["q"], apiAnahtarlariTemizle: ["q"],
ekranSesiDestekliMi: ["v", function () { return Boolean(navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia); }],
cikisDinleBaslat: ["p"], cikisDinleDurdur: ["q"], cikisDinleDurum: ["v", function () { return false; }],
setAnalyser: ["q"], setSplAnalyser: ["q"], setSplDb: ["q"], konusuyorMu: ["v", function () { return false; }],
seslendir: ["q"], ttsMetinDogallastir: ["v", function (m) { return String(m || ""); }], ekranYorumla: ["q"],
oscStilOku: ["v", function () { return lsOku("nx_osc_stil") === "vumetre" ? "vumetre" : "cizgi"; }],
oscStilAyarla: ["q"], oscSecicileriBagla: ["n"], mikrofonTetikle: ["q"], argonSesMotoruYukle: ["q"]
};
var _sp = {};
Object.keys(SES_SPEC).forEach(function (fn) {
var s0 = SES_SPEC[fn];
_sp[fn] = function () {
var s = _ses(), a = Array.prototype.slice.call(arguments);
if (s && typeof s[fn] === "function") return s[fn].apply(s, a);
if (s0[0] === "b") return _depoAcik(s0[1]);
if (s0[0] === "s") return cerezOku(s0[1]) || lsOku(s0[1]) || s0[2];
if (s0[0] === "v") return s0[1].apply(null, a);
if (s0[0] === "q" || s0[0] === "p") { _qSes.push({ fn: fn, args: a }); if (s0[0] === "p") return Promise.resolve(false); }
};
});
function _s(fn) { return _sp[fn]; }
function karsilamaEkraniKur(z) { var h = _holo(); if (h && h.karsilamaEkraniKur) return h.karsilamaEkraniKur(z); if (z) _qHolo.push({ fn: "karsilamaEkraniKur", args: [true] }); }
function karMetinGuncelle(d) { var h = _holo(); if (h && h.karsilamaMetniniGuncelle) h.karsilamaMetniniGuncelle(d); }
function solUstHoloLogoKur() { var h = _holo(); if (h && h.solUstHoloLogoKur) h.solUstHoloLogoKur(); }
function aktifTemaOku() {
if (global.NexTRTema && global.NexTRTema.oku) return global.NexTRTema.oku();
return (de && ga(de, "data-theme") === "dark") ? "dark" : "light";
}
function temaDegistir() {
var sn = aktifTemaOku() === "dark" ? "light" : "dark";
if (typeof global.toggleTheme === "function" && byId("statChartCanvas")) global.toggleTheme();
else if (global.NexTRTema && global.NexTRTema.uygula) global.NexTRTema.uygula(sn, true);
else if (de) { sa(de, "data-theme", sn); lsYaz("nx_tema", sn); }
temaBtnGuncelle();
}
function temaBtnGuncelle() {
var btn = byId("nxBarTemaBtn"); if (!btn) return;
var kar = aktifTemaOku() === "dark", en = dilOku() === "en", svg = qs("svg", btn), lbl = qs("span", btn);
if (svg) svg.innerHTML = kar ? IKONLAR.gunes : IKONLAR.ay;
if (lbl) lbl.textContent = kar ? (en ? "Light" : "Aydınlık") : (en ? "Dark" : "Karanlık");
btn.title = kar ? "Aydınlık Temaya Geç" : "Karanlık Temaya Geç"; btn.classList.remove("is-active", "active");
}
function ayarlarAdresi() {
if (global.NX_AYARLAR_URL) return global.NX_AYARLAR_URL;
return (hostAdi().indexOf("kasa.") !== -1 || byId("kasaBarAlt")) ? "ayarlar.html" : "/ayarlar/index.html";
}
function cevirmeSonucu(metin) {
var q = String(metin || "").trim().toLowerCase(), rol = rolBilgisi(rolOku()), k = global.NX_AI_KONTROL || null;
if (!q) return "";
if (q.indexOf("karanl") !== -1 || q.indexOf("koyu") !== -1) { if (aktifTemaOku() !== "dark") temaDegistir(); return "Tema Karanlık görünüme alındı."; }
if (q.indexOf("aydın") !== -1 || q.indexOf("açık tema") !== -1) { if (aktifTemaOku() !== "light") temaDegistir(); return "Tema Aydınlık görünüme alındı."; }
var rk = [["akademisyen", "akademisyen"], ["öğrenci", "ogrenci"], ["ogrenci", "ogrenci"], ["danışan", "danisan"], ["danisan", "danisan"]];
for (var i = 0; i < rk.length; i++) if (q.indexOf(rk[i][0]) !== -1) return "Maestro " + rolAyarla(rk[i][1]).ad + " modu etkinleştirildi.";
if (q.indexOf("odyolog") !== -1 && q.indexOf("mod") !== -1) return "Maestro " + rolAyarla("odyolog").ad + " modu etkinleştirildi.";
if (k && k.komut) { var y = k.komut(q, rol.id); if (y) return y; }
if (q.indexOf("ayar") !== -1) { var u = ayarlarAdresi(); if (u === "#secVault" && global.switchScreen) global.switchScreen("vault"); else loc.href = u; return "Ayarlar sayfasına geçiliyor."; }
if (q.indexOf("kayıt") !== -1 && byId("btnOlcumKaydet")) { byId("btnOlcumKaydet").click(); return "Aktif ölçüm sonucu vaka arşivine kaydedildi."; }
if (q.indexOf("geri") !== -1) { geriGit(); return "Önceki ekrana dönülüyor."; }
if (q.indexOf("ana") !== -1 || q.indexOf("portal") !== -1) { tekilAna(); return "nextr.tr ana sayfasına geçiliyor."; }
var bas = (qs(".nx-a5-brand") || {}).textContent || doc.title, lcd = (byId("lcdDeger") || byId("rehLcdDeger") || {}).textContent || "";
return "Maestro (" + rol.ad + ") · " + bas + (lcd ? " [" + lcd + "]" : "") + ". Komutlar: 'frekans 2000', 'şiddet 40', 'sağ kulak', 'tonu aç', 'tonu kapat', 'eşiği işaretle', 'doğrula', 'ölçümü kaydet'.";
}
function cekmeceSagla() {
var d = byId("nxBarDrawer"); if (d) return d;
var r = byId("nxKonusanCizgiBar") || qs(".nx-a5-bar"); if (!r || !r.parentNode) return null;
d = mk("section", "nxBarDrawer", "nx-tool-drawer"); d.hidden = true; sa(d, "aria-live", "polite");
r.parentNode.insertBefore(d, r.nextSibling); return d;
}
function cekmeceKapat() {
var d = byId("nxBarDrawer"); if (d) d.hidden = true;
["nxBarSohbetBtn", "nxBarYardimBtn", "nxBarAciklamaBtn", "nxBarCikisBtn", "nxBarIndirBtn"].forEach(function (id) { var b = byId(id); if (b) b.classList.remove("is-active"); });
var ub = byId("nxBarKullaniciBlok"); if (ub && !kullaniciSayfasiAktifMi()) { ub.classList.remove("is-active", "active"); sa(ub, "aria-pressed", "false"); }
}
function cekmeceAc(mod, btnId, basHtml, bodyHtml, kapatTxt, ekSag) {
var d = cekmeceSagla(); if (!d) return null;
if (!d.hidden && ga(d, "data-mod") === mod) { cekmeceKapat(); return null; }
cekmeceKapat(); sa(d, "data-mod", mod); d.hidden = false;
d.innerHTML = '<div class="nx-tool-drawer-head">' + basHtml + (ekSag ? '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + ekSag : '') +
'<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">' + htmlKacis(kapatTxt || "Kapat") + '</button>' + (ekSag ? '</div>' : '') + '</div>' + bodyHtml;
on(byId("nxDrawerCloseBtn"), "click", cekmeceKapat); return d;
}
function sohbetAc(baslangic) {
var mevc = byId("nxBarDrawer"); if (mevc && !mevc.hidden && ga(mevc, "data-mod") === "sohbet" && !baslangic) { cekmeceKapat(); return; }
if (mevc) mevc.hidden = true;
var rol = rolBilgisi(rolOku()), ma = ayarlarAdresi() === "/ayarlar/index.html" ? "/ayarlar/maestro/index.html" : ayarlarAdresi();
var rBtns = ROLLER.map(function (r) { return '<button type="button" class="nx-kc-rol-btn' + (r.id === rol.id ? ' is-active' : '') + '" data-rol="' + r.id + '">' + r.ad + '</button>'; }).join("");
var qBtns = [["tonu aç", "Tonu Başlat"], ["tonu kapat", "Tonu Durdur"], ["eşiği işaretle", "Eşiği İşaretle"], ["doğrula", "Doğrula &amp; Öneri"], ["ölçümü kaydet", "Ölçümü Kaydet"]]
.map(function (c) { return '<button type="button" class="nx-a5-btn" data-ai-cmd="' + c[0] + '">' + c[1] + '</button>'; }).join("");
var d = cekmeceAc("sohbet", "nxBarSohbetBtn", '<strong id="nxSohbetRolBaslik">Maestro Odyolog AI · ' + htmlKacis(rol.ad) + ' Modu</strong>',
'<div id="nxBarArgonVisHost"></div><div class="nx-tool-chat-log" id="nxChatLog">Komut yazın, mikrofona basın veya alttaki seçenekleri seçin.</div>' +
'<form class="nx-tool-chat-form" id="nxChatForm"><input type="text" class="nx-a5-input" id="nxChatInput" placeholder="Örn: frekans 2000, şiddet 35, tonu aç, eşiği işaretle, doğrula..." autocomplete="off"><button type="submit" class="nx-a5-btn">Gönder</button></form><div class="nx-quick-row">' + qBtns + '</div>',
"Kapat", '<div class="nx-kc-roles" role="group" aria-label="Maestro Modları">' + rBtns + '</div><a class="nx-a5-btn" href="' + htmlKacis(ma) + '" style="height:26px;font-size:11.5px;text-decoration:none;display:inline-flex;align-items:center;">Maestro &amp; Ses Ayarları</a>');
if (!d) return;
var host = byId("nxBarArgonVisHost");
if (host) _s("argonSesMotoruYukle")(function () {
if (doc.body.contains(host) && global.nxArgonGorsellestiriciBagla) global.nxArgonGorsellestiriciBagla({ container: host, mode: "waveform", height: 84, showControls: true, showStatus: true, autoBindRouter: true });
});
qsa(".nx-kc-rol-btn", d).forEach(function (rb) { on(rb, "click", function () { rolAyarla(ga(rb, "data-rol")); }); });
var inp = byId("nxChatInput"), logEl = byId("nxChatLog");
function gonder(g) {
var s = String(g || "").trim(); if (!s) return;
logEl.innerHTML += '<div><strong>Siz:</strong> ' + htmlKacis(s) + '</div>';
var y = cevirmeSonucu(s); logEl.innerHTML += '<div><strong>Maestro:</strong> ' + htmlKacis(y) + '</div>';
logEl.scrollTop = logEl.scrollHeight; _s("seslendir")(y);
}
qsa("[data-ai-cmd]", d).forEach(function (qb) { on(qb, "click", function () { gonder(ga(qb, "data-ai-cmd")); }); });
on(byId("nxChatForm"), "submit", function (ev) { ev.preventDefault(); var v = inp.value; inp.value = ""; gonder(v); });
if (baslangic) gonder(baslangic); else setTimeout(function () { if (inp) inp.focus(); }, 30);
}
function yardimAc() {
var bas = (qs(".nx-a5-brand") || {}).textContent || "Sayfa", alt = (qs(".nx-a5-subtitle") || {}).textContent || "";
cekmeceAc("yardim", "nxBarYardimBtn", '<strong>Sayfa Rehberi — ' + htmlKacis(bas) + '</strong>',
'<div style="font-size:12.5px;line-height:1.5;">' + (alt ? '<p style="margin:0 0 6px;">' + htmlKacis(alt) + '</p>' : '') +
'<p style="margin:0;">Konuşan Çizgi yalnızca ses/mikrofon aktifken gerçek dalga gösterir; tıklandığında Maestro AI (' + htmlKacis(rolBilgisi(rolOku()).ad) + ') açılır.</p></div>', "Kapat");
}
function sayfaAciklamaHazirla() {
var yol = String(loc.pathname || "/").toLowerCase(), bas = String((qs(".nx-a5-brand, h1") || {}).textContent || doc.title || "Ekran").trim();
var alt = String((qs(".nx-a5-subtitle, .nx-a5-sub") || {}).textContent || "").trim();
var h = [
["/ayarlar/maestro", "Konuşan Maestro AI seslendirme motoru, ses hızı, sağlayıcı API anahtarı ve konuşma üslubunu yönetir."],
["/ayarlar/diller", "Tüm portal, cihaz ve Maestro AI seslendirme metinleri için 24 dil arasında anlık geçiş sağlar."],
["/ayarlar", "Site geneli görünüm teması (Aydınlık, Karanlık, Renkli, Dokulu), konuşan çizgi ve ses/dokunsal ayarları belirler."],
["/kasa", "Gelir, gider, tahsilat ve günlük kasa akışını tek ekranda özetler; lisans ve yedek ekranlarına bağlanır."],
["/mt5", "MetaTrader 5 canlı köprü durumu, AMA H4 (50/400) backtest sonuçları, Spread/Swap kalkanı ve açık pozisyonları sunar."],
["/kripto", "Kripto piyasa taraması ve sinyal takip ekranıdır."], ["/iddaa", "İddaa maç bülteni analizi ve kupon/tahmin akışını yönetir."],
["/tjk", "TJK yarış programı ve istatistik ekranıdır."], ["/esp", "ESP donanım düğümleri, telemetri ve akıllı kontrol modülüdür."],
["/yolar", "YolAR saha ve görsel yönlendirme modülüdür."], ["/whatsapp", "WhatsApp mesaj köprüsü ve otomatik yanıt akışını yönetir."],
["/formul", "Klinik ve akustik formül hesaplamalarını tek ekranda etkileşimli olarak sunar."],
["/cihaz/kayitlar", "Kaydedilen tüm cihaz ölçümlerini vaka bazında listeler, JSON/CSV dışa aktarır ve veritabanı ile eşitler."],
["/vakalar", "Klinik vaka kodlarını ve vaka geçmişini yönetir."], ["/akademi", "Odyoloji eğitim materyalleri ve OSCE değerlendirme senaryolarını içerir."],
["/sozlesme", "KVKK aydınlatma metni ve kullanım sözleşmelerini sunar."], ["/uye", "Üye profilleri, iletişim doğrulama ve rol yetkilerini düzenler."],
["/sistem", "Sistem mimarisi, servis sağlığı ve modül bağlantı durumunu gösterir."]
], det = "";
for (var i = 0; i < h.length; i++) if (yol.indexOf(h[i][0]) !== -1) { det = h[i][1]; break; }
if (!det) det = anaSayfaMi() ? (odyolojiHostMu() ? "Sudeloji Klinik Odyoloji platformunun ana giriş ekranıdır. Klinik cihazlara, eğitim modüllerine ve sistem ayarlarına tek dokunuşla geçilir."
: "nextr.tr dijital ekosisteminin ana ekranıdır. Odyoloji, Kasa, Satış, Projeler, Ayarlar ve Favoriler gruplarına buradan erişilir.") : (alt || "Bu ekran ilgili modülün tüm kontrol, izleme ve işlem araçlarını A5 tek ekran standardında sunar.");
return { baslik: bas, alt: alt, detay: det, adimlar: [
"Ana gruptaki simge kutularına dokunarak ilgili araca veya alt sayfaya geçebilirsiniz; sırayı sürükleyip bırakarak özelleştirebilirsiniz.",
"Üst bardaki Geri ve Ana Sayfa simgeleriyle gezinir, Açıklama simgesiyle bu rehberi her ekranda yeniden açabilirsiniz.",
"Yapılan tema, dil, ses ve ölçüm değişiklikleri otomatik kaydedilir; yerel Python veya tünel köprüsü aktifken saf değerler veritabanına yazılır."
] };
}
function aciklamaAc() {
var cp = byId("paneAciklama"), cb = byId("nxBarAciklamaBtn");
if (cp && global.switchPane) { cekmeceKapat(); var ak = !cp.hidden && cp.classList.contains("is-active"); global.switchPane(ak ? "kontrol" : "aciklama"); if (cb) cb.classList.remove("is-active", "active"); return; }
var info = sayfaAciklamaHazirla();
cekmeceAc("aciklama", "nxBarAciklamaBtn", '<strong>Sayfa Açıklaması — ' + htmlKacis(info.baslik) + '</strong>',
'<div style="font-size:12.5px;line-height:1.52;display:grid;gap:6px;">' + (info.alt ? '<div style="color:var(--nx-muted);">' + htmlKacis(info.alt) + '</div>' : '') +
'<div><strong>Tanım &amp; Amaç:</strong> ' + htmlKacis(info.detay) + '</div><ul style="margin:0;padding-left:18px;color:var(--nx-text-2);">' +
info.adimlar.map(function (a) { return '<li>' + htmlKacis(a) + '</li>'; }).join("") + '</ul></div>', "Kapat");
}
function oturumDurumOku() {
if (global.NexTRRoleGate && global.NexTRRoleGate.durumAl) { var rg = global.NexTRRoleGate.durumAl(); if (rg && rg.authenticated) return rg; }
try { var r = lsOku("nx_auth_me_cache"); if (r) { var p = JSON.parse(r); if (p && p.authenticated) return p; } } catch (_) {}
return { authenticated: false, role: "misafir", full_name: "" };
}
function girisAdresi() {
return "/uyelik/index.html";
}
function uyeSekmeAdresi(s) { var b = girisAdresi(); return b + (b.indexOf("?") !== -1 ? "&" : "?") + "tab=" + encodeURIComponent(s || "giris"); }
function kullaniciSayfasiAktifMi() {
var y = String(loc.pathname || "").toLowerCase();
return /\/(?:uyelik|uye-roller|uye|profil|admin)(?:\/|$)/.test(y) || /\/ayarlar\/profil(?:\/|$)/.test(y);
}
function kullaniciPanelAc() {
var d = oturumDurumOku(), g = Boolean(d && d.authenticated);
var ad = g ? String(d.full_name || d.member_id || "Kullanıcı").trim() : "Misafir Kullanıcı";
var rk = String((d && d.role) || "").toLowerCase();
var rs = g ? (ROL_ETIKETLERI[rk] || (rk && rk !== "misafir" ? rk : "Üye")) : "Oturum Kapalı";
var durumCls = g ? "is-online" : "is-guest";
var hesapHref = girisAdresi();
var profilHref = "/ayarlar/profil/index.html";
var cikisButonHtml = g ? '<button type="button" class="nx-a5-btn" id="nxUsrCikisBtn">Güvenli Çıkış</button>' : '';
var drawer = cekmeceAc("kullanici", "nxBarKullaniciBlok",
'<strong class="' + durumCls + '">' + htmlKacis(ad) + ' · ' + htmlKacis(rs) + '</strong>',
'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px;">' +
'<span>' + (g ? ('Aktif oturum çevrimiçi (<strong>' + htmlKacis(rs) + '</strong>). Hesap ayarlarınıza veya çıkış işlemine buradan ulaşabilirsiniz.') : 'Şu an misafir/deneme modundasınız. Kişisel cihaz ve veriler için giriş yapabilirsiniz.') + '</span>' +
'<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
'<a class="nx-a5-btn nx-a5-btn-primary" href="' + htmlKacis(hesapHref) + '" style="text-decoration:none;display:inline-flex;align-items:center;">' + (g ? 'Hesap &amp; Üyelik' : 'Üye Girişi') + '</a>' +
'<a class="nx-a5-btn" href="' + htmlKacis(profilHref) + '" style="text-decoration:none;display:inline-flex;align-items:center;">Profil</a>' +
cikisButonHtml + '</div></div>', "Kapat");
if (!drawer) {
var usrBtn = byId("nxBarKullaniciBlok");
if (usrBtn) { usrBtn.classList.remove("is-active", "active"); sa(usrBtn, "aria-pressed", "false"); }
return;
}
var ub = byId("nxBarKullaniciBlok"); if (ub) { ub.classList.remove("is-active", "active"); sa(ub, "aria-pressed", "false"); }
var cb = byId("nxUsrCikisBtn"); if (cb) on(cb, "click", function () { cikisAc(); });
}
function oturumGuncelle(dObj) {
var d = (dObj && typeof dObj === "object") ? dObj : oturumDurumOku(), g = Boolean(d && d.authenticated), btn = byId("nxBarOturumBtn");
if (btn) {
var svg = qs("svg", btn), sp = qs("span", btn);
if (svg) svg.innerHTML = g ? IKONLAR.cikis : IKONLAR.giris;
if (sp) sp.textContent = _trCevir(g ? "Çıkış" : "Giriş");
btn.title = g ? "Güvenli Oturum Çıkışı" : "Üye / Hesap Girişi"; sa(btn, "aria-label", btn.title);
sa(btn, "data-oturum-acik", g ? "1" : "0"); btn.classList.remove("is-active", "active");
if (btn.parentNode && btn.parentNode.lastElementChild !== btn) btn.parentNode.appendChild(btn);
}
var bar = qs(".nx-a5-bar"); if (!bar) return;
var sag = qs(".nx-a5-bar-sag", bar), usr = byId("nxBarKullaniciBlok");
if (usr && usr.tagName !== "BUTTON") { usr.remove(); usr = null; }
if (!usr) {
usr = mk("button", "nxBarKullaniciBlok", "nx-a5-bar-kullanici"); usr.type = "button";
usr.innerHTML = '<span class="nx-usr-meta"><span class="nx-a5-usr-ad"></span><span class="nx-a5-usr-rol"></span></span>';
on(usr, "click", function (ev) { fnEv(ev); tic(); kullaniciPanelAc(); });
if (sag) bar.insertBefore(usr, sag); else bar.appendChild(usr);
} else if (sag && usr.nextElementSibling !== sag) bar.insertBefore(usr, sag);
var ad = g ? String(d.full_name || d.member_id || "Kullanıcı").trim() : "Misafir";
var rk = String((d && d.role) || "").toLowerCase();
var rs = g ? (ROL_ETIKETLERI[rk] || (rk && rk !== "misafir" ? rk : "Üye")) : _trCevir("Hesap / Giriş");
var adEl = qs(".nx-a5-usr-ad", usr), rolEl = qs(".nx-a5-usr-rol", usr);
if (adEl) adEl.textContent = ad;
if (rolEl) rolEl.textContent = rs;
sa(usr, "data-oturum-acik", g ? "1" : "0");
tc(usr, "is-online", g); tc(usr, "is-guest", !g);
usr.classList.remove("is-active", "active");
sa(usr, "aria-pressed", "false");
usr.title = ad + " · " + rs + " (Hesap Paneli)";
usr.hidden = false; usr.style.display = "";
}
function cikisAc() {
var siteAd = odyolojiHostMu() ? "odyoloji.nextr.tr" : "nextr.tr";
var d = cekmeceAc("cikis", "nxBarCikisBtn", '<strong>Güvenli Oturum Çıkışı</strong>',
'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;"><span style="font-size:12.5px;">Aktif oturumunuz sonlandırılacak ve <strong>' + siteAd + '</strong> oturumu kapatılacaktır. Yerel kayıtlı verileriniz korunur.</span><button type="button" class="nx-a5-btn" id="nxOnayCikisBtn">Çıkışı Onayla</button></div>', "İptal");
if (!d) return;
on(byId("nxOnayCikisBtn"), "click", function () {
var p = (global.NexTRRoleGate && global.NexTRRoleGate.cikisYap) ? global.NexTRRoleGate.cikisYap() : Promise.resolve(true);
Promise.resolve(p).finally(function () {
try { ls.removeItem("sud_auth_session_token"); ls.removeItem("nx_auth_me_cache"); ls.removeItem("sudeloji_k1_history_v1"); ls.removeItem("sudeloji_k1_clinician_queue_v1"); sessionStorage.removeItem("sudeloji_admin_pin"); global.sessionStorage.clear(); global.sessionStorage.setItem("nx_manuel_cikis", "1"); } catch (_) {}
cekmeceKapat(); oturumGuncelle({ authenticated: false, role: "misafir", full_name: "" });
});
});
}
function odyolojiHostMu() { var h = hostAdi(); return h === "odyoloji.nextr.tr" || h === "sudeloji.nextr.tr"; }
function anaPortalAdresi() { return "/?ana=1"; }
function kokYolSayfasiMi() { var y = String(loc.pathname || "/"); return y === "/" || /^\/index\.html$/i.test(y); }
function portalKokSayfasiMi() { var h = hostAdi(); return kokYolSayfasiMi() && !odyolojiHostMu() && h !== "kasa.nextr.tr" && h.indexOf("kasa.") !== 0 && !byId("kasaBarAlt"); }
function anaSayfaMi() { return portalKokSayfasiMi(); }
function altSayfaMi() { return !anaSayfaMi(); }
function menuDurumlariniTemizle() { try { for (var i = ls.length - 1; i >= 0; i--) { var k = ls.key(i); if (k && k.indexOf("nx_menu_durum:") === 0) ls.removeItem(k); } } catch (_) {} }
function tekilAna(ev) {
fnEv(ev); menuDurumlariniTemizle();
if (kokYolSayfasiMi() && typeof global.__nxAktifSimgeAna === "function") { global.__nxAktifSimgeAna(); return; }
ustPencereyeGit(anaPortalAdresi());
}
function navGizle(el, gizle) { if (el) { el.hidden = Boolean(gizle); el.style.display = gizle ? "none" : ""; } }
function geriGit() {
if (global.history && global.history.length > 1 && doc.referrer) {
try {
var rh = new URL(doc.referrer).hostname.toLowerCase(), ch = hostAdi();
if (rh === ch) { global.history.back(); return; }
} catch (_) {}
}
ustPencereyeGit(anaPortalAdresi());
}
function ayarAltSayfasiMi() {
var y = String(loc.pathname || "").toLowerCase();
return /\/(?:diller|maestro)\.html$/i.test(y) || (y.indexOf("/ayarlar/") !== -1 && !/\/ayarlar\/(?:index\.html)?$/i.test(y));
}
function ayarUstAdresi() {
var h = hostAdi(), y = String(loc.pathname || "").toLowerCase();
if (h.indexOf("kasa.") !== -1 || byId("kasaBarAlt") || /\/(?:ayarlar|diller|maestro)\.html$/i.test(y)) return "ayarlar.html";
return h.indexOf("odyoloji.") !== -1 ? "/ayarlar/index.html" : "../index.html";
}
function tekilGeri(ev) {
if (typeof global.__nxAktifSimgeGeri === "function") { if (ev && ev.preventDefault) ev.preventDefault(); global.__nxAktifSimgeGeri(); return; }
var pk = byId("paneKontrol"); if (pk && !pk.classList.contains("is-active") && global.switchPane) { if (ev && ev.preventDefault) ev.preventDefault(); global.switchPane("kontrol"); return; }
var pd = byId("paneDetay"), bl = byId("btnListeDon"); if (pd && pd.classList.contains("is-active") && bl) { if (ev && ev.preventDefault) ev.preventDefault(); bl.click(); return; }
if (ayarAltSayfasiMi()) { if (ev && ev.preventDefault) ev.preventDefault(); loc.href = ayarUstAdresi(); return; }
var h = hostAdi(), gk = h === "kasa.nextr.tr" || h.indexOf("kasa.") === 0 || Boolean(byId("kasaBarAlt"));
if (kokYolSayfasiMi() && !gk) { if (ev && ev.preventDefault) ev.preventDefault(); karsilamaEkraniKur(true); return; }
if (ev && ev.currentTarget && ev.currentTarget.tagName === "A") { var hr = String(ga(ev.currentTarget, "href") || "").trim(); if (hr && hr !== "#") return; }
if (ev && ev.preventDefault) ev.preventDefault(); geriGit();
}
function tekilIleri(ev) {
if (typeof global.__nxAktifSimgeIleri === "function") { if (ev && ev.preventDefault) ev.preventDefault(); global.__nxAktifSimgeIleri(); return; }
if (ev && ev.preventDefault) ev.preventDefault();
try { if (global.history && global.history.forward) global.history.forward(); } catch (_) {}
}
function _navElVarMi(nav, tip) {
var l = qsa("a, button", nav);
for (var i = 0; i < l.length; i++) {
var m = String(l[i].textContent || "").trim().toLowerCase(), b = String(l[i].title || ga(l[i], "aria-label") || "").toLowerCase();
if (tip === "geri" && (l[i].id === "nxBarGeriBtn" || ga(l[i], "data-nx-geri") === "1" || m === "geri" || m === "← geri")) return true;
if (tip === "ana" && (m === "ana sayfa" || m === "ana" || m === "home" || b.indexOf("ana sayfa") !== -1 || l[i].id === "nxBarAnaBtn" || ga(l[i], "data-nx-ana") === "1")) return true;
}
return false;
}
function linkNormalizeEt(nav) {
qsa(".nx-ico-geri-bar, .nx-ico-geri-btn, #btnCihazGeri").forEach(function (el) { if (!nav.contains(el)) el.remove(); });
var isAna = anaSayfaMi(), say = { geri: 0, ana: 0 };
var kurallar = [
["geri", "nxBarGeriBtn", "Geri", null, "data-nx-geri", "data-nx-tekil-geri-bagli", tekilGeri, function (a, b, el) { return a === "geri" || a === "← geri" || b.indexOf("geri") !== -1 || el.id === "nxBarGeriBtn" || el.id === "btnCihazGeri" || el.id === "btnKayitGeri" || ga(el, "data-nx-geri") === "1"; }],
["ana", "nxBarAnaBtn", "Ana Sayfa", odyolojiHostMu() ? "Ana Sayfa (odyoloji.nextr.tr)" : "Ana Sayfa (nextr.tr)", "data-nx-ana", "data-nx-tekil-ana-bagli", tekilAna, function (a, b, el) { return a === "ana sayfa" || a === "ana" || a === "home" || b.indexOf("ana sayfa") !== -1 || el.id === "nxBarAnaBtn" || ga(el, "data-nx-ana") === "1"; }]
];
Array.prototype.slice.call(qsa("a, button", nav)).forEach(function (el) {
for (var k = 0; k < el.childNodes.length; k++) {
var n = el.childNodes[k];
if (n.nodeType === 3 && n.textContent.trim()) { var s = mk("span"); s.textContent = n.textContent.trim(); el.replaceChild(s, n); }
}
var sp = qs("span", el), alt = (sp ? sp.textContent : el.textContent || "").trim().toLowerCase(), bas = String(el.title || ga(el, "aria-label") || "").toLowerCase();
for (var i = 0; i < kurallar.length; i++) {
var r = kurallar[i]; if (!r[7](alt, bas, el)) continue;
if (isAna || say[r[0]] > 0) { el.remove(); break; }
say[r[0]]++; el.id = r[1]; sa(el, r[4], "1"); if (sp) sp.textContent = r[2];
if (r[3]) el.title = r[3];
if (r[0] === "ana" && el.tagName === "A") sa(el, "href", anaPortalAdresi());
if (!ga(el, r[5])) { sa(el, r[5], "1"); on(el, "click", r[6]); }
}
});
}
function btnYap(id, etiket, svg, baslik, fn) {
var b = mk("button", id, "nx-a5-nav-link"); b.type = "button"; b.title = baslik; sa(b, "aria-label", baslik);
b.innerHTML = '<svg class="nx-a5-ico" viewBox="0 0 24 24" aria-hidden="true">' + svg + '</svg><span>' + htmlKacis(etiket) + '</span>';
on(b, "click", fn); return b;
}
function kopruRozetKur() {
var footer = qs(".nx-a5-footer"); if (!footer || byId("nxKopruDurumRozeti")) return;
var rozet = mk("button", "nxKopruDurumRozeti"); rozet.type = "button";
rozet.style.cssText = "border:1px solid var(--nx-border);background:var(--nx-surface);color:var(--nx-muted);border-radius:999px;padding:3px 9px;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;";
function gun(bagli, url) {
rozet.textContent = bagli ? "● Python Köprüsü Aktif" : "○ Çevrimdışı Önizleme · Yeniden Dene";
rozet.style.borderColor = bagli ? "var(--nx-accent)" : "var(--nx-border)";
rozet.style.color = bagli ? "var(--nx-text)" : "var(--nx-muted)";
rozet.title = bagli ? ("Bağlı Python/Tünel adresi: " + (url || "")) : "Yerel Python arka ucu bağlantısını yeniden dene";
}
var iD = false, iU = "";
try {
if (global.SudelojiApiKopru && global.SudelojiApiKopru.durum) { var sd = global.SudelojiApiKopru.durum(); iD = Boolean(sd && sd.connected); iU = (sd && sd.url) || ""; }
else if (global.NEXTR_CONFIG) { iD = Boolean(global.NEXTR_CONFIG.CONNECTED); iU = global.NEXTR_CONFIG.ACTIVE_URL || ""; }
} catch (_) {}
gun(iD, iU);
on(rozet, "click", function () {
rozet.textContent = "⏳ Bağlantı yoklanıyor...";
var fn = (global.SudelojiApiKopru && global.SudelojiApiKopru.yenidenBaglan) || (global.NEXTR_CONFIG && global.NEXTR_CONFIG.detectActiveTunnel);
if (typeof fn === "function") Promise.resolve(fn(true)).then(function (r) { gun(Boolean(r && r.connected), r && r.url); }).catch(function () { gun(false, ""); });
});
on(global, "nx-api-durum", function (ev) { var dt = (ev && ev.detail) || {}; gun(Boolean(dt.connected), dt.url || ""); });
footer.appendChild(rozet);
}
function pwaStandaloneMi() { try { return Boolean((global.matchMedia && global.matchMedia("(display-mode: standalone)").matches) || (global.navigator && global.navigator.standalone === true)); } catch (_) { return false; } }
function teTercihOku() { return _depoAcik(OTO_TE_KEY); }
function teAktifMi() { return !!(doc.fullscreenElement || doc.webkitFullscreenElement || ustTE); }
function teBtnGuncelle(z) {
var b = byId("nxBarTamEkranBtn"); if (!b) return;
var ak = typeof z === "boolean" ? z : teAktifMi(), svg = qs("svg", b), lbl = qs("span", b);
if (svg) svg.innerHTML = ak ? IKONLAR.kucult : IKONLAR.tamEkran;
if (lbl) lbl.textContent = _trCevir(ak ? "Küçült" : "Tam Ekran");
b.classList.remove("is-active", "active"); sa(b, "aria-pressed", ak ? "true" : "false"); b.title = ak ? "Tam Ekrandan Çık" : "Tam Ekran Modunu Aç";
}
function teAc() {
if (pwaStandaloneMi() || doc.fullscreenElement || doc.webkitFullscreenElement) return;
try { var r = de.requestFullscreen ? de.requestFullscreen() : (de.webkitRequestFullscreen ? de.webkitRequestFullscreen() : null); if (r && r.catch) r.catch(function () {}); } catch (_) {}
}
function teKapat() {
ustTE = false; var c = false;
try {
if (doc.fullscreenElement && doc.exitFullscreen) { c = true; var r = doc.exitFullscreen(); if (r && r.catch) r.catch(function () {}); }
else if (doc.webkitFullscreenElement && doc.webkitExitFullscreen) { c = true; doc.webkitExitFullscreen(); }
} catch (_) {}
if (!c && global.self !== global.top) try { global.top.postMessage({ tip: "nx-tamekran", aktif: false }, "*"); } catch (_) {}
}
function teUygula(nv) {
var v = nv === "1" ? "1" : "0"; lsYaz(OTO_TE_KEY, v); cerezYaz(OTO_TE_KEY, v);
if (v === "1") teAc(); else teKapat();
teSecSenkronla(); teBtnGuncelle(v === "1"); tic();
}
function teTetikle(ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); if (!pwaStandaloneMi()) teUygula(!teAktifMi() ? "1" : "0"); }
function teSecSenkronla() {
var val = teTercihOku() ? "1" : "0";
qsa("[data-nx-tamekran-secici]").forEach(function (el) {
var k = el.closest && el.closest(".nx-ac-ctrl-kutu"), lbl = k ? qs("[data-opt-lbl]", k) : null, txt = "";
qsa(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]", el).forEach(function (b) {
var es = ga(b, "data-value") === val; tc(b, "is-active", es); tc(b, "is-selected", es); sa(b, "aria-pressed", es ? "true" : "false");
if (es) txt = seciliBtnEtiket(b);
});
if (lbl && txt) lbl.textContent = txt;
});
qsa("[data-nx-tamekran-toggle]").forEach(function (b) { tc(b, "is-active", val === "1"); sa(b, "aria-pressed", val === "1" ? "true" : "false"); });
}
function teSecBagla() {
function bag(sel, flg, fn) {
qsa(sel).forEach(function (el) { if (ga(el, flg) === "1") return; sa(el, flg, "1"); fn(el); });
}
bag("[data-nx-tamekran-secici]", "data-nx-te-bagli", function (el) {
qsa(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]", el).forEach(function (b) {
on(b, "click", function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); teUygula(ga(b, "data-value") === "1" ? "1" : "0"); });
});
});
bag("[data-nx-tamekran-toggle]", "data-nx-te-tbagli", function (b) {
on(b, "click", function (ev) { if (ev && ev.stopPropagation) ev.stopPropagation(); teUygula(teTercihOku() ? "0" : "1"); });
});
teSecSenkronla();
}
function indirTetikle() {
if (pwaPrompt && pwaPrompt.prompt) { try { pwaPrompt.prompt(); pwaPrompt = null; return; } catch (_) {} }
var d = cekmeceAc("indir", "nxBarIndirBtn", '<strong>Uygulama Kurulumu &amp; Ayar Yedeği İndir</strong>',
'<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px;"><span>Masaüstüne uygulama olarak kurmak için tarayıcı adres çubuğundaki <strong>Yükle / Ana Ekrana Ekle</strong> seçeneğini kullanabilir veya favori ve ikon sıralama ayarlarınızı tek tıkla JSON olarak indirebilirsiniz.</span><button type="button" class="nx-a5-btn" id="nxJsonYedekIndirBtn">Favori &amp; Sıra Yedeği İndir (JSON)</button></div>', "Kapat");
if (!d) return;
on(byId("nxJsonYedekIndirBtn"), "click", function () {
var veri = { tarih: new Date().toISOString(), kaynak: loc.origin, favoriler: [], siralar: {} };
try { veri.favoriler = JSON.parse(lsOku("nx_favoriler") || "[]"); } catch (_) {}
try { for (var i = 0; i < ls.length; i++) { var k = ls.key(i); if (k && k.indexOf("nx_ikon_sira:") === 0) veri.siralar[k] = JSON.parse(lsOku(k) || "[]"); } } catch (_) {}
var u = URL.createObjectURL(new Blob([JSON.stringify(veri, null, 2)], { type: "application/json" })), a = mk("a");
a.href = u; a.download = "nextr_arayuz_yedek.json"; doc.body.appendChild(a); a.click(); a.remove();
setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
});
}
function _favOku() { try { var d = JSON.parse(lsOku("nx_favoriler") || "[]"); return Array.isArray(d) ? d : []; } catch (_) { return []; } }
function _uTemiz(u) { return String(u || "").split("#")[0].replace(/\/index\.html$/i, "/"); }
function favAktifMi() {
var api = global.NexTRFavoriler || global.NexTRIkonYonetici; if (api && api.favoriMi) return api.favoriMi(loc.href);
var su = _uTemiz(loc.href), l = _favOku();
for (var i = 0; i < l.length; i++) if (_uTemiz(l[i] && l[i].url) === su) return true;
return false;
}
function favBtnGuncelle() {
var b = byId("nxBarFavBtn"); if (!b) return;
var ak = favAktifMi(); tc(b, "is-fav-active", ak); b.classList.remove("is-active", "active");
sa(b, "aria-pressed", ak ? "true" : "false"); b.title = ak ? "Favorilerden Çıkar (★)" : "Favorilere Ekle (☆)";
}
function favTikla() {
var api = global.NexTRFavoriler || global.NexTRIkonYonetici;
if (api && api.degistir && api.sayfaBilgisiTopla) api.degistir(api.sayfaBilgisiTopla());
else {
var l = _favOku(), su = _uTemiz(loc.href), y = l.filter(function (x) { return _uTemiz(x && x.url) !== su; });
if (y.length === l.length) {
var b = qs(".nx-a5-brand") || qs("h1");
y.unshift({ url: su, baslik: (b && b.textContent.trim()) || doc.title, alt: loc.hostname, svg: IKONLAR.yildiz, viewBox: "0 0 24 24", eklenme: Date.now() });
}
lsYaz("nx_favoriler", JSON.stringify(y.slice(0, 60)));
try { global.dispatchEvent(new CustomEvent("nx-favoriler-degisti", { detail: { liste: y } })); } catch (_) {}
}
tic(); favBtnGuncelle();
}
function pwaUrlCevir(hedef) {
return String(hedef || "").trim();
}
function ustPencereyeGit(hedef) {
var u = String(hedef || "").trim() || anaPortalAdresi();
if (global.self !== global.top) {
try { global.top.postMessage({ tip: "nx-git", url: u }, "*"); } catch (_) {}
try { if (global.top.location && global.top.location.origin === loc.origin) global.top.location.href = u; } catch (_) {}
return;
}
loc.href = u;
}
function _ustTemaBildir() {
if (global.self === global.top) return;
try { global.top.postMessage({ tip: "nx-tema", tema: aktifTemaOku() }, "*"); global.top.postMessage({ tip: "nx-baslik", baslik: doc.title || "" }, "*"); } catch (_) {}
}
function _sonrakiEkle(nav, ref, el) {
if (ref && ref.nextSibling) nav.insertBefore(el, ref.nextSibling); else if (ref) nav.appendChild(el);
else if (nav.firstChild) nav.insertBefore(el, nav.firstChild); else nav.appendChild(el);
}
var S_G = "#nxBarGeriBtn, [data-nx-geri='1']", S_I = "#nxBarIleriBtn, [data-nx-ileri='1']", S_A = "#nxBarAnaBtn, [data-nx-ana='1']";
function _navSiraKoru(nav) {
var g = qs(S_G, nav); if (g && nav.firstChild && g !== nav.firstChild) nav.insertBefore(g, nav.firstChild);
var il = qs(S_I, nav); if (g && il && il.previousElementSibling !== g) nav.insertBefore(il, g.nextSibling);
return { g: g, il: il };
}
function kur() {
if (!cihazSayfasiMi() && de) sa(de, "data-nx-std-layout", "1");
_domHazir = true; solUstHoloLogoKur();
var nav = qs(".nx-a5-bar-sag");
if (!nav || ga(nav, "data-nx-bar-hazir") === "1") return;
sa(nav, "data-nx-bar-hazir", "1"); _barKuruldu = true;
linkNormalizeEt(nav);
var isAna = anaSayfaMi(), tamBar = isAna || (odyolojiHostMu() && kokYolSayfasiMi()), pwa = pwaStandaloneMi();
if (!_navElVarMi(nav, "geri")) { var gb = btnYap("nxBarGeriBtn", "Geri", IKONLAR.geri, "Bir Önceki Ekrana Dön", tekilGeri); sa(gb, "data-nx-geri", "1"); if (nav.firstChild) nav.insertBefore(gb, nav.firstChild); else nav.appendChild(gb); }
var sira = _navSiraKoru(nav), tg = sira.g, ti = sira.il; navGizle(tg, false);
if (!ti) { ti = btnYap("nxBarIleriBtn", "İleri", IKONLAR.ileri, "Bir Sonraki Ekrana İlerle", tekilIleri); sa(ti, "data-nx-ileri", "1"); _sonrakiEkle(nav, tg, ti); }
navGizle(ti, false);
if (!_navElVarMi(nav, "ana")) { var ab = btnYap("nxBarAnaBtn", "Ana Sayfa", IKONLAR.ana, odyolojiHostMu() ? "Ana Sayfa (odyoloji.nextr.tr)" : "Ana Sayfa (nextr.tr)", tekilAna); sa(ab, "data-nx-ana", "1"); _sonrakiEkle(nav, ti || tg, ab); }
var ta = qs(S_A, nav);
if (ta) navGizle(ta, isAna ? !(typeof global.__nxAktifSimgeAna === "function") : false);
if (!global.__nxSimgeDerinlikDinleyici) {
global.__nxSimgeDerinlikDinleyici = true;
on(global, "nx-simge-derinlik", function (ev) {
var n = qs(".nx-a5-bar-sag"); if (!n) return;
navGizle(qs(S_G, n), false); navGizle(qs(S_I, n), false);
navGizle(qs(S_A, n), portalKokSayfasiMi() ? !(((ev && ev.detail && Number(ev.detail.derinlik)) || 0) > 0) : false);
});
}
if (!pwa && tamBar) {
var teb = btnYap("nxBarTamEkranBtn", "Tam Ekran", IKONLAR.tamEkran, "Tam Ekran Aç / Kapat", teTetikle);
var inb = btnYap("nxBarIndirBtn", "İndir", IKONLAR.indir, "Uygulamayı Kur / Ayarları İndir", indirTetikle);
_sonrakiEkle(nav, qs(S_A, nav) || ti || tg, inb); nav.insertBefore(teb, inb);
on(doc, "fullscreenchange", function () { teBtnGuncelle(); });
on(doc, "webkitfullscreenchange", function () { teBtnGuncelle(); });
teBtnGuncelle();
}
if (altSayfaMi()) { nav.appendChild(btnYap("nxBarFavBtn", "Favori", IKONLAR.yildiz, "Favorilere Ekle (☆)", favTikla)); favBtnGuncelle(); on(global, "nx-favoriler-degisti", favBtnGuncelle); }
if (!global._nxOtoTamEkranDinleyici && !pwa) {
global._nxOtoTamEkranDinleyici = true;
on(doc, "click", function (ev) {
if (pwaStandaloneMi()) return;
var t = ev.target && ev.target.closest ? ev.target : null;
if (!t || t.closest("#nxBarTamEkranBtn, #nxDrawerCloseBtn, .nx-fav-del, [data-nx-tamekran-secici], [data-nx-tamekran-toggle], .nx-ico-geri-btn," + S_A + "," + S_G + "," + S_I)) return;
var ab = t.closest("a, button");
if (ab) {
var txt = String(ab.textContent || "").trim().toLowerCase();
if (txt === "ana sayfa" || txt === "home" || txt === "geri" || txt === "← geri" || txt === "ileri") return;
if (ab.tagName === "A") { var hr = String(ga(ab, "href") || "").trim(); if (hr && hr !== "#" && hr.indexOf("javascript:") !== 0) return; }
}
if (teTercihOku()) teAc();
});
}
var sesBtn = btnYap("nxBarSesBtn", "Ses", IKONLAR.ses, "AI Hoparlör (Sesli Okuma Aç/Kapat)", function () { _s("ttsAyarla")(!_s("ttsAcikMi")()); });
sa(sesBtn, "aria-pressed", _s("ttsAcikMi")() ? "true" : "false");
var ackBtn = btnYap("nxBarAciklamaBtn", "Açıklama", IKONLAR.aciklama, "Sayfa / Cihaz Açıklaması", aciklamaAc);
nav.appendChild(sesBtn);
if (tamBar) {
var adminBtn = btnYap("nxAdminBtn", "Admin", IKONLAR.admin, "Yönetim Konsolu (Admin)", function () { ustPencereyeGit("/admin/index.html"); });
sa(adminBtn, "data-admin-only", "1"); adminBtn.hidden = true; adminBtn.style.display = "none";
var otrBtn = btnYap("nxBarOturumBtn", "Giriş", IKONLAR.giris, "Üye / Hesap Girişi", function () { var d = oturumDurumOku(); if (d && d.authenticated) cikisAc(); else ustPencereyeGit(girisAdresi()); });
sa(otrBtn, "data-nx-oturum", "1");
var ayarBtn = btnYap("nxBarAyarBtn", "Ayarlar", IKONLAR.ayarlar, "Ayarlar & Tema", function () { var u = ayarlarAdresi(); if (u === "#secVault" && global.switchScreen) global.switchScreen("vault"); else loc.href = u; });
[
btnYap("nxBarMikBtn", "Mik", IKONLAR.mikrofon, "AI Mikrofon (Sesli Komut)", _s("mikrofonTetikle")),
btnYap("nxBarYardimBtn", "Yardım", IKONLAR.yardim, "Sayfa Yardımı (?)", yardimAc), ackBtn,
ayarBtn,
adminBtn, otrBtn
].forEach(function (el) { nav.appendChild(el); });
} else nav.appendChild(ackBtn);
_navSiraKoru(nav); oturumGuncelle(); rolKapisiGarantile(); karsilamaEkraniKur(); dalgaArkaPlaniGarantile(); uslupMotoruGarantile(); vitrinModuUygula();
if (!global.__nxOturumDinleyici) { global.__nxOturumDinleyici = true; on(global, "nx-role-guncellendi", function (ev) { oturumGuncelle(ev && ev.detail); karMetinGuncelle(ev && ev.detail); }); }
if (!global.__nxGlobalAyarSyncBagli) {
global.__nxGlobalAyarSyncBagli = true;
on(global, "storage", function (ev) {
if (!ev || !ev.key) return;
if (ev.key === "nx_uslup_cfg" || ev.key === "nx_ai_rol" || ev.key === "nx_ai_uslup") { rolKapisiGarantile(); uslupMotoruGarantile(); }
if (ev.key === "nx_auth_me_cache" || ev.key === "sud_auth_session_token") oturumGuncelle();
});
}
kopruRozetKur(); temaBtnGuncelle(); dilBagla(); teSecBagla();
if (_ses() && _ses().boot) _ses().boot();
on(global, "nx-tema-degisti", function () { temaBtnGuncelle(); _ustTemaBildir(); });
_ustTemaBildir();
if (!global.__nxPwaKabukLinkDinleyici) {
global.__nxPwaKabukLinkDinleyici = true;
on(doc, "click", function (ev) {
var t = ev.target && ev.target.closest ? ev.target : null, link = t && t.closest("a[href]"); if (!link || !ga(link, "href")) return;
var hr = String(ga(link, "href") || "").trim(), ana = ga(link, "data-nx-ana") === "1" || /^https?:\/\/(?:nextr\.tr|odyoloji\.nextr\.tr|sudeloji\.nextr\.tr)\/?(?:index\.html)?$/i.test(hr);
if ((global.self !== global.top && ana) || (ana && ga(link, "data-nx-ana") === "1")) { fnEv(ev); tekilAna(); return; }
var cev = pwaUrlCevir(link.href); if (cev !== link.href) { fnEv(ev); loc.href = cev; }
}, true);
}
if ("serviceWorker" in navigator && loc.protocol === "https:") navigator.serviceWorker.register("/sw.js").catch(function () {});
otoSigdir();
if (!global.__nxOtoSigdirBagli) {
global.__nxOtoSigdirBagli = true;
var z = null, tk = function () { if (z) clearTimeout(z); z = setTimeout(otoSigdir, 90); };
["resize", "orientationchange", "nx-ekran-degisti"].forEach(function (e) { on(global, e, tk); });
}
}
function otoSigdir() {
try {
if (ga(de, "data-nx-std-layout") === "1") {
  var w0 = qs(".nx-a5-wrap") || doc.body;
  if (w0) w0.style.zoom = "";
  return;
}
var w = qs(".nx-a5-wrap") || doc.body; if (!w || ga(de, "data-nx-no-autofit") === "1") return;
w.style.zoom = ""; var ih = global.innerHeight || de.clientHeight || 0; if (ih < 420) return;
var sh = de.scrollHeight || w.scrollHeight || 0, t = sh - ih;
if (t >= 2 && t <= 175) w.style.zoom = Math.max(0.84, Math.min(0.995, (ih - 6) / sh)).toFixed(3);
} catch (_) {}
}
global._nxUbCore = {
ilkAnaSorgu: _ilkAnaSorgu, IKONLAR: IKONLAR, ROL_ETIKETLERI: ROL_ETIKETLERI, cerezOku: cerezOku, cerezYaz: cerezYaz,
htmlKacis: htmlKacis, seciliBtnEtiket: seciliBtnEtiket, ttsSunucuAdresi: ttsSunucuAdresi, fetchZamanAsimli: fetchZamanAsimli,
aktifTemaOku: aktifTemaOku, temaButonunuGuncelle: temaBtnGuncelle, rolBilgisi: rolBilgisi, rolOku: rolOku, rolAyarla: rolAyarla,
sohbetAc: sohbetAc, kokYolSayfasiMi: kokYolSayfasiMi, menuDurumlariniTemizle: menuDurumlariniTemizle, odyolojiHostMu: odyolojiHostMu,
oturumDurumOku: oturumDurumOku, ustPencereyeGit: ustPencereyeGit, uyeSekmeAdresi: uyeSekmeAdresi,
anaPortalAdresi: anaPortalAdresi, tekilAna: tekilAna,
_onDilReady: _onDilReady, _onSesReady: _onSesReady, _onHoloReady: _onHoloReady
};
function _altModulTabanBul() {
var taban = "/static/js/ust_bar/", sorgu = "";
try {
var el = doc.currentScript;
if (!el || !el.getAttribute || String(ga(el, "src") || "").indexOf("nx_ust_bar.js") === -1) {
var scs = doc.scripts || [];
for (var i = 0; i < scs.length; i++) if (String((scs[i].getAttribute && ga(scs[i], "src")) || "").indexOf("nx_ust_bar.js") !== -1) { el = scs[i]; break; }
}
if (el) {
var raw = String(ga(el, "src") || ""), qi = raw.indexOf("?");
if (qi !== -1) { sorgu = raw.slice(qi); raw = raw.slice(0, qi); }
taban = raw.replace(/nx_ust_bar\.js$/i, "ust_bar/"); if (taban.indexOf("ust_bar/") === -1) taban = "/static/js/ust_bar/";
}
} catch (_) {}
return { taban: taban, sorgu: sorgu };
}
function _altModulleriSiraliYukle() {
if (global.__nxUbAltModYuklendi) return; global.__nxUbAltModYuklendi = true;
var info = _altModulTabanBul(), q = [
{ t: _dil, f: "nx_ub_dil.js", r: _onDilReady }, { t: _ses, f: "nx_ub_ses_tts.js", r: _onSesReady }, { t: _holo, f: "nx_ub_holo_gyro.js", r: _onHoloReady }
];
function next(i) {
if (i >= q.length) return;
var k = q[i], ex = k.t(); if (ex) { k.r(ex); next(i + 1); return; }
var sc = mk("script"); sc.src = info.taban + k.f + info.sorgu; sc.async = false;
sc.onload = function () { next(i + 1); }; sc.onerror = function () { next(i + 1); };
(doc.head || de).appendChild(sc);
}
next(0);
}
if (!global.NexTRHoloGyro) {
global.NexTRHoloGyro = {
durum: function () { return _holo() ? _holo().gyro.durum() : { px: 50, py: 50, hue: 180, nx: 0, ny: 0, kaynak: "varsayilan", gyroDestekli: typeof global.DeviceOrientationEvent !== "undefined", gyroAktif: false, izinGerekli: false }; },
baslat: function () { if (_holo()) return _holo().gyro.baslat(); _qHolo.push({ fn: "baslat", args: [] }); },
dinle: function (cb) { if (_holo()) return _holo().gyro.dinle(cb); _qHolo.push({ fn: "dinle", args: [cb] }); },
izinIste: function () { if (_holo()) return _holo().gyro.izinIste(); _qHolo.push({ fn: "izinIste", args: [] }); return Promise.resolve(false); },
sifirla: function () { if (_holo()) return _holo().gyro.sifirla(); _qHolo.push({ fn: "sifirla", args: [] }); }
};
}
var ub = {
kur: kur, sohbetAc: sohbetAc, yardimAc: yardimAc, aciklamaAc: aciklamaAc, temaDegistir: temaDegistir,
dilOku: dilOku, dilAyarla: dilAyarla, dilPaketiYukle: dilPaketiYukle, sayfayiCevir: sayfayiCevir,
metinCevir: metinCevir, bcp47Bul: dilBcp47, dilSecicileriBagla: dilBagla,
pwaStandaloneMi: pwaStandaloneMi, tamEkranAyarSecicileriBagla: teSecBagla,
rolOku: rolOku, rolAyarla: rolAyarla, pwaUrlCevir: pwaUrlCevir, ustPencereyeGit: ustPencereyeGit,
vitrinModuAcikMi: vitrinModuAcikMi, vitrinModuUygula: vitrinModuUygula, otomatikEkranaSigdir: otoSigdir
};
Object.keys(SES_SPEC).forEach(function (k) { if (k !== "mikrofonTetikle" && k !== "argonSesMotoruYukle" && k !== "setAnalyser") ub[k] = _s(k); });
ub.metinDogallastir = _s("ttsMetinDogallastir");
global.NexTRUstBar = ub;
if (!global.NexTRDil) global.NexTRDil = { oku: dilOku, uygula: dilAyarla, dilPaketiYukle: dilPaketiYukle, sayfayiCevir: sayfayiCevir, metinCevir: metinCevir, bcp47Bul: dilBcp47, bagla: dilBagla };
if (!global.NexTRKonusanCizgi) global.NexTRKonusanCizgi = {
setAnalyser: _s("setAnalyser"), setSplAnalyser: _s("setSplAnalyser"), setSplDb: _s("setSplDb"), setDalga: function () {}, setMesaj: function () {},
rolOku: rolOku, rolAyarla: rolAyarla, seslendir: _s("seslendir"), konusuyorMu: _s("konusuyorMu"),
oscStilOku: _s("oscStilOku"), oscStilAyarla: _s("oscStilAyarla"), oscSecicileriBagla: _s("oscSecicileriBagla")
};
if (doc.readyState === "loading") on(doc, "DOMContentLoaded", kur); else kur();
_altModulleriSiraliYukle();
})(window);

/* [NX-HOST-BRAND-FIX-V1] */
(function(){
  function _nxHostBrandSync(){
    var h = String((window.location && window.location.hostname) || "").toLowerCase();
    var odyMi = (h === "odyoloji.nextr.tr" || h === "sudeloji.nextr.tr");
    if (!odyMi) {
      var b = document.querySelector(".nx-a5-brand");
      if (b && b.textContent.indexOf("odyoloji.nextr.tr") !== -1) b.textContent = "nextr.tr";
      var wb = document.getElementById("nxWlcBaslik");
      if (wb && wb.textContent.indexOf("Sudeloji") !== -1) wb.textContent = "NexTR Dijital Ekosistem";
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", _nxHostBrandSync);
  else _nxHostBrandSync();
  setTimeout(_nxHostBrandSync, 150);
  setTimeout(_nxHostBrandSync, 600);
})();


;(function(){
  if (window.__nxSesBtnSyncV136) return;
  window.__nxSesBtnSyncV136 = true;
  function syncSesBtn() {
    var b = document.getElementById('nxBarSesBtn');
    if (!b) return;
    var kapali = localStorage.getItem('nx_ses_kapali') === '1' || localStorage.getItem('nx_tts_kapali') === '1';
    b.classList.toggle('is-active', !kapali);
  }
  document.addEventListener('click', function(e) {
    if (e.target && e.target.closest && e.target.closest('#nxBarSesBtn')) setTimeout(syncSesBtn, 60);
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncSesBtn);
  else syncSesBtn();
  setInterval(syncSesBtn, 1500);
})(); /* nx-ses-btn-sync-v136 */








;(function(){
  try {
    var mH = String(location.hash || '').match(/nx_oturum_paketi=([^&]+)/);
    if (mH && mH[1]) {
      var pkt = JSON.parse(decodeURIComponent(mH[1]));
      Object.keys(pkt || {}).forEach(function(k){ try { localStorage.setItem(k, pkt[k]); } catch (_e) {} });
      history.replaceState(null, '', location.pathname + location.search);
    }
    document.addEventListener('click', function(ev){
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a) return;
      try {
        var u = new URL(a.href, location.href);
        if (u.hostname.endsWith('nextr.tr') && u.hostname !== location.hostname) {
          var p = {};
          for (var i = 0; i < localStorage.length; i++) {
            var k = localStorage.key(i);
            if (k && (k.indexOf('nx_') === 0 || k.indexOf('nextr_') === 0)) p[k] = localStorage.getItem(k);
          }
          if (Object.keys(p).length > 0) { u.hash = 'nx_oturum_paketi=' + encodeURIComponent(JSON.stringify(p)); a.href = u.toString(); }
        }
      } catch (_e) {}
    }, true);
  } catch (_eO) {}

  var _bgIkon = ['circuit-board.svg', 'graph-paper.svg', 'bubbles.svg', 'stripes.svg', 'plus.svg', 'diagonal-lines.svg', 'hexagons.svg'];
  function _nxBgDesen() {
    var hv = (Array.isArray(window.SUD_VITRIN_SVG_ARSIV) && window.SUD_VITRIN_SVG_ARSIV.length) ? window.SUD_VITRIN_SVG_ARSIV : _bgIkon;
    var sec = hv[Math.floor(Math.random() * hv.length)] || 'circuit-board.svg';
    document.documentElement.style.setProperty('--nx-bg-svg-url', 'url("/static/img/vitrin_ikonlar/' + encodeURIComponent(sec) + '")');
  }
  function _nxBakim() {
    document.querySelectorAll('.nx-a5-bar img.nx-a5-logo, .nx-a5-bar-sol > img').forEach(function(img){
      if (img.closest('.nx-logo-seal')) return;
      var w = document.createElement('span'); w.className = 'nx-logo-seal';
      var g = document.createElement('span'); g.className = 'nx-logo-seal-glow';
      var s = document.createElement('span'); s.className = 'nx-logo-seal-sweep';
      img.parentNode.insertBefore(w, img); w.appendChild(g); w.appendChild(s); w.appendChild(img);
    });
    document.querySelectorAll('#nxKonusanCizgiBar,#nxKonusanCizgi,.nx-konusan-cizgi').forEach(function(el){
      var t = (el.textContent || '').replace(/[|\s\u00a0]/g, '');
      if (!t) { el.setAttribute('data-nx-konusan-cizgi', 'bos'); el.style.display = 'none'; }
      else { el.removeAttribute('data-nx-konusan-cizgi'); el.style.display = ''; }
    });
    var wc = document.querySelector('#nxKarsilamaOverlay .nx-welcome-card');
    if (wc) {
      wc.style.setProperty('background', 'linear-gradient(165deg, rgba(13, 20, 36, 0.98), rgba(8, 13, 24, 0.99))', 'important');
      wc.style.setProperty('border', '1px solid rgba(212, 175, 55, 0.35)', 'important');
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ _nxBakim(); _nxBgDesen(); });
  else { _nxBakim(); _nxBgDesen(); }
  setInterval(_nxBakim, 700);
  setInterval(_nxBgDesen, 5300);
})();
