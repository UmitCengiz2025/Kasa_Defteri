/* NexTR Evrensel Üst Bar (9 İkon) + Ortalanmış Gerçek Osiloskop Çizgisi + Maestro AI (4 Mod) */
(function (global) {
  "use strict";

  var TTS_ANAHTAR = "nx_ai_tts";
  var OTO_YORUM_ANAHTAR = "nx_ai_oto_yorum";
  var USLUP_ANAHTAR = "nx_ai_uslup";
  var SES_KAYNAK_ANAHTAR = "nx_ai_ses_kaynak";
  var ROL_ANAHTAR = "nx_maestro_rol";
  var KIM_ANAHTAR = "nx_ai_kim";
  var TARAYICI_SES_ANAHTAR = "nx_ai_tarayici_ses";
  var SPL_VU_ANAHTAR = "nx_spl_vu_aktif";
  var API_KEYS_ANAHTAR = "nx_ai_api_keys";
  var OSC_STIL_ANAHTAR = "nx_osc_stil";
  var DIL_ANAHTAR = "nx_dil";
  var SUD_DIL_ANAHTAR = "sudeloji_lang";
  var GECERLI_DILLER = [
    "tr", "en", "de", "fr", "es", "ar", "ru", "zh-CN", "ja", "ko",
    "it", "pt", "nl", "pl", "az", "fa", "uk", "el", "sv", "hi",
    "id", "vi", "ro", "bg", "he"
  ];
  var RTL_DILLER = ["ar", "fa", "he"];
  var LOCALE_BCP47 = {
    "tr": "tr-TR", "en": "en-US", "de": "de-DE", "fr": "fr-FR", "es": "es-ES",
    "ar": "ar-SA", "ru": "ru-RU", "zh-CN": "zh-CN", "ja": "ja-JP", "ko": "ko-KR",
    "it": "it-IT", "pt": "pt-BR", "nl": "nl-NL", "pl": "pl-PL", "az": "az-AZ",
    "fa": "fa-IR", "uk": "uk-UA", "el": "el-GR", "sv": "sv-SE", "hi": "hi-IN",
    "id": "id-ID", "vi": "vi-VN", "ro": "ro-RO", "bg": "bg-BG", "he": "he-IL"
  };
  var OTO_TAM_EKRAN_ANAHTAR = "nx_oto_tam_ekran";
  var DIL_SOZLUK = {
    "Geri": "Back",
    "Ana": "Home",
    "Ana Sayfa": "Home",
    "Tam Ekran": "Fullscreen",
    "Küçült": "Exit Full",
    "Tam Ekran Modu": "Fullscreen Mode",
    "Kapalı (Bildirimsiz)": "Off (No Prompt)",
    "Açık (Manuel)": "On (Manual)",
    "İndir": "Install",
    "Favori": "Fav",
    "Favoriler": "Favorites",
    "Sohbet": "Chat",
    "Ses": "Voice",
    "Mik": "Mic",
    "Yardım": "Help",
    "Ayarlar": "Settings",
    "Site Ayarları": "Site Settings",
    "Site Ayarları, Tema & Dokunsal Kontrol": "Site Settings, Theme & Tactile Control",
    "Kasa Ayarları": "Ledger Settings",
    "Maestro AI": "Maestro AI",
    "Maestro AI & Ses": "Maestro AI & Voice",
    "Konuşan Maestro AI & Ses Ayarları": "Speaking Maestro AI & Voice Settings",
    "Diller": "Languages",
    "Diller (25 Dil Seçimi)": "Languages (25 Languages)",
    "25 dil bayraklı grup seçimi": "25-language flag group selector",
    "Donanım": "Hardware",
    "İşitsel": "Audio",
    "Üslup": "Style",
    "Görsel": "Visual",
    "Profil": "Profile",
    "Kayıt & Drive": "Save & Drive",
    "KVKK": "Privacy",
    "Karanlık": "Dark",
    "Aydınlık": "Light",
    "Renkli": "Color",
    "Dokulu": "Textured",
    "Açıklama": "Guide",
    "Geri Al": "Undo",
    "Düzenle": "Edit",
    "Sil": "Delete",
    "Projeler": "Projects",
    "Arayüz Teması": "Interface Theme",
    "Görünüm ve Tema": "Appearance & Theme",
    "Konuşan Çizgi": "Voice Meter",
    "Osiloskop": "Oscilloscope",
    "VU-Metre": "VU Meter",
    "Kapalı": "Off",
    "Açık": "On",
    "Çıkış": "Exit",
    "Sıfırla": "Reset",
    "Test": "Test",
    "Kim Konuşuyor": "Who Speaks",
    "Konuşmacı Profili": "Voice Profile",
    "API Anahtarları": "API Keys",
    "Kullanıcı API Anahtarları (Yalnızca Bu Tarayıcıda)": "User API Keys (Browser Only)",
    "Anahtar Sil": "Clear Keys",
    "Çıkış Dinle": "Listen Output",
    "Dinliyor": "Listening",
    "Otomatik": "Automatic",
    "Yerel": "Local",
    "SPL VU-Metre": "SPL VU Meter",
    "Cihaz Sesleri": "Device Voices",
    "Tik Test": "Tick Test",
    "Portal Ayarları, Lokal Adres & Google Drive": "Portal Settings, Local URL & Google Drive",
    "Ayarlar, Tema & Dokunsal Kontrol": "Settings, Theme & Tactile Engine",
    "Arayüz Teması (Varsayılan: Aydınlık)": "UI Theme (Default: Light)",
    "Arayüz Teması (Tüm Sayfalar)": "UI Theme (All Pages)",
    "Görünüm ve Tema (Ayarlar)": "Appearance & Theme (Settings)",
    "Konuşan Çizgi Görünümü": "Voice Wave Style",
    "Dil (TR / EN)": "Language (TR / EN)",
    "Dil / Language": "Language (TR / EN)",
    "Ayarları Kaydet": "Save Settings",
    "Ayarlar Ekranı": "Settings View",
    "Cihaz Ayarları": "Device Settings",
    "Grafik Ekranı": "Chart View",
    "Kontrol Ekranı": "Control Panel",
    "Ölçümü Kaydet": "Save Measurement",
    "Eşiği İşaretle": "Mark Threshold",
    "Temizle": "Clear",
    "Açıklama": "Guide",
    "Kontrol": "Control",
    "İşaretle": "Mark",
    "Yenile": "Reset",
    "Grafik": "Chart",
    "Baz": "Base",
    "Cihaz Tanımı": "Device Definition",
    "Ne Amaçlandığı": "Clinical Purpose",
    "Bu Kontrol ile Ne Nasıl Yapılır": "How to Use This Control",
    "Klinik Açıklama": "Clinical Guide",
    "Klinik Rehber": "Clinical Guide",
    "Python Köprüsü Aktif": "Python Bridge Online",
    "Çevrimdışı Önizleme": "Offline Preview",
    "Sözleşmeler & KVKK": "Agreements & Privacy",
    "Satış & Lisanslama": "Sales & Licensing",
    "Üye & Rol Sayfaları": "Member & Role Profiles",
    "Kasa Defteri": "Cash Ledger",
    "Hesap Hareketleri": "Ledger Entries",
    "İstatistik ve Analiz": "Statistics & Analytics",
    "Ayarlar, Lisans & Google Drive": "Settings, License & Drive"
  };
  var ROLLER = [
    { id: "odyolog", ad: "Odyolog", ipucu: "Klinik ölçüm, rehabilitasyon, maskeleme ve vaka kaydı hazır." },
    { id: "akademisyen", ad: "Akademisyen", ipucu: "Bilimsel protokol doğrulama, ISO standart ve latans analizi." },
    { id: "ogrenci", ad: "Öğrenci", ipucu: "Adım adım eğitim, OSCE rehberi ve neden-sonuç anlatımı." },
    { id: "danisan", ad: "Danışan", ipucu: "Sade, anlaşılır bilgilendirme ve adım adım yönlendirme." },
    { id: "yolar_kopilot", ad: "YolAR Kopilot", ipucu: "Ön ve arka takip mesafesi, göz kapanma ve kabin ses takibi." },
    { id: "finans_sistem", ad: "Finans & Sistem", ipucu: "Kasa defteri, risk oranı ve güvenli sistem mutabakatı." }
  ];
  var KIM_PROFILLER = [
    { id: "oto", ad: "Otomatik", cinsiyet: "oto", pitch: 1.00, pitchTekSes: 1.00, rateCarpan: 1.00, idx: 0, yerel: "auto", openai: "nova", gemini: "Kore", elevenlabs: "21m00Tcm4TlvDq8ikWAM", azureEn: "en-US-JennyNeural", azureTr: "tr-TR-EmelNeural", onizleme: "Merhaba, otomatik ses profili etkin." },
    { id: "emel", ad: "Emel · Kadın", cinsiyet: "kadin", pitch: 1.06, pitchTekSes: 1.20, rateCarpan: 1.02, idx: 0, yerel: "emel_klinik", openai: "nova", gemini: "Kore", elevenlabs: "EXAVITQu4vr4xnSDxMaL", azureEn: "en-US-JennyNeural", azureTr: "tr-TR-EmelNeural", onizleme: "Merhaba, ben Emel. Klinik anlatım için hazırım." },
    { id: "ahmet", ad: "Ahmet · Erkek", cinsiyet: "erkek", pitch: 0.90, pitchTekSes: 0.72, rateCarpan: 0.94, idx: 1, yerel: "ahmet_teknik", openai: "onyx", gemini: "Charon", elevenlabs: "TxGEqnHWrfWFTfGW9XjX", azureEn: "en-US-GuyNeural", azureTr: "tr-TR-AhmetNeural", onizleme: "Merhaba, ben Ahmet. Teknik değerlendirme için hazırım." },
    { id: "abla", ad: "Abla · Rehber", cinsiyet: "kadin", pitch: 1.14, pitchTekSes: 1.32, rateCarpan: 1.06, idx: 2, yerel: "cocuk_abla", openai: "shimmer", gemini: "Aoede", elevenlabs: "MF3mGyEYCl7XYWbV9V6O", azureEn: "en-US-AriaNeural", azureTr: "tr-TR-EmelNeural", onizleme: "Merhaba, ben Abla. Adım adım rehberlik için yanınızdayım." },
    { id: "akademi", ad: "Akademi · Resmi", cinsiyet: "erkek", pitch: 0.92, pitchTekSes: 0.82, rateCarpan: 0.88, idx: 3, yerel: "akademik_resmi", openai: "alloy", gemini: "Puck", elevenlabs: "ErXwobaYiN019PkySvjV", azureEn: "en-US-DavisNeural", azureTr: "tr-TR-AhmetNeural", onizleme: "Merhaba, akademik profil etkin. Protokol doğrulama hazır." }
  ];
  var GECERLI_KAYNAKLAR = ["oto", "openai", "elevenlabs", "gemini", "azure", "yerel"];

  var KONUSMA_TANIMA = global.SpeechRecognition || global.webkitSpeechRecognition || null;
  var aktifTanima = null;
  var dinliyorMu = false;
  var hariciAnalyser = null;
  var mikAnalyser = null;
  var mikStream = null;
  var splAnalyser = null;
  var splDbCanli = null;
  var splDbZaman = 0;
  var evSplStream = null;
  var evSplCtx = null;
  var evSplAnalyser = null;
  var evSplRaf = 0;
  var cikisAnalyser = null;
  var hariciBarRms = 0;
  var hariciBarZaman = 0;

  function sesKarakterOku() {
    if (global.NexTRUslupMotoru && typeof global.NexTRUslupMotoru.ayarOku === "function") {
      return global.NexTRUslupMotoru.ayarOku().karakter;
    }
    var vars = { sicaklik: 55, canlilik: 55, cilve: 20, perde: 0, saglayiciSes: "" };
    try {
      var r = cerezOku("nx_ses_karakter_cfg") || global.localStorage.getItem("nx_ses_karakter_cfg");
      if (r) {
        var p = JSON.parse(r);
        if (p && typeof p === "object") {
          if (p.sicaklik !== undefined) vars.sicaklik = Number(p.sicaklik);
          if (p.canlilik !== undefined) vars.canlilik = Number(p.canlilik);
          if (p.cilve !== undefined) vars.cilve = Number(p.cilve);
          if (p.perde !== undefined) vars.perde = Number(p.perde);
          if (p.saglayiciSes !== undefined) vars.saglayiciSes = String(p.saglayiciSes || "");
        }
      }
    } catch (_) {}
    return vars;
  }

  function sesKarakterAyarla(parca) {
    if (global.NexTRUslupMotoru && typeof global.NexTRUslupMotoru.ayarYaz === "function") {
      return global.NexTRUslupMotoru.ayarYaz(parca).karakter;
    }
    var m = Object.assign(sesKarakterOku(), parca || {});
    try {
      var j = JSON.stringify(m);
      global.localStorage.setItem("nx_ses_karakter_cfg", j);
      cerezYaz("nx_ses_karakter_cfg", j);
    } catch (_) {}
    return m;
  }

  function barSeviyeBesle(rms) {
    var n = Number(rms);
    hariciBarRms = Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0;
    hariciBarZaman = Date.now();
  }
  var cikisStream = null;
  var cikisSource = null;
  var barAudioCtx = null;
  var barTtsAnalyser = null;
  var aktifTtsKaynak = null;
  var ttsIstekNo = 0;
  var ttsSunucuDurumu = null;
  var ttsKontrolZamani = 0;
  var ttsKontrolUrl = "";
  var ttsKontrolPromise = null;
  var oscFloatBuf = new Float32Array(512);
  var oscFreqBuf = new Uint8Array(256);
  var VU_SUTUN = 64;
  var vuDegerler = new Float32Array(VU_SUTUN);
  var vuHedefler = new Float32Array(VU_SUTUN);
  var vuTepeler = new Float32Array(VU_SUTUN);
  var vuMerkezSeviye = 0;
  var vuMerkezTepe = 0;
  var dilPaketleri = {};
  var dilPaketIstekleri = {};
  var dilCeviriOnbellek = {};
  try {
    dilCeviriOnbellek = JSON.parse(global.localStorage.getItem("nx_i18n_cache_v1") || "{}") || {};
  } catch (_) { dilCeviriOnbellek = {}; }
  var origTextMap = typeof WeakMap === "function" ? new WeakMap() : null;
  var origAttrMap = typeof WeakMap === "function" ? new WeakMap() : null;
  var dilGozlemci = null;
  var dilGozlemZaman = null;
  var rafId = null;
  var bekleyenYorum = "";
  var ustTamEkranAktif = false;

  if (!global.__nxUstTamEkranMsgBagli && global.self !== global.top) {
    global.__nxUstTamEkranMsgBagli = true;
    global.addEventListener("message", function (ev) {
      if (ev && ev.data && ev.data.tip === "nx-tamekran-durum") {
        ustTamEkranAktif = Boolean(ev.data.aktif);
        tamEkranButonGuncelle();
      }
    });
    try { global.top.postMessage({ tip: "nx-tamekran-sorgu" }, "*"); } catch (_) {}
  }
  var baslatZamanlayici = null;
  var klikZamanlayici = null;
  var bekleyenPwaPrompt = null;
  global.addEventListener("beforeinstallprompt", function (ev) {
    ev.preventDefault();
    bekleyenPwaPrompt = ev;
  });

  var IKONLAR = {
    geri: '<path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>',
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
    cikis: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/>'
  };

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

  function htmlKacis(metin) {
    return String(metin || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function rolBilgisi(id) {
    for (var i = 0; i < ROLLER.length; i++) {
      if (ROLLER[i].id === id) return ROLLER[i];
    }
    return ROLLER[0];
  }

  function rolOku() {
    try {
      var r = cerezOku(ROL_ANAHTAR) || global.localStorage.getItem(ROL_ANAHTAR);
      if (r) return rolBilgisi(r).id;
    } catch (_) {}
    return "odyolog";
  }

  function rolAyarla(id) {
    var b = rolBilgisi(id);
    try { global.localStorage.setItem(ROL_ANAHTAR, b.id); } catch (_) {}
    cerezYaz(ROL_ANAHTAR, b.id);
    var btns = document.querySelectorAll(".nx-kc-rol-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-active", btns[i].getAttribute("data-rol") === b.id);
    }
    var bas = document.getElementById("nxSohbetRolBaslik");
    if (bas) bas.textContent = "Maestro Odyolog AI · " + b.ad + " Modu";
    if (ttsAcikMi()) seslendir("Maestro " + b.ad + " modu aktif.");
    return b;
  }

  function ttsAcikMi() {
    try {
      var ck = cerezOku(TTS_ANAHTAR);
      if (ck === "1" || ck === "0") return ck === "1";
      return global.localStorage.getItem(TTS_ANAHTAR) === "1";
    } catch (_) { return false; }
  }

  function otoYorumAcikMi() {
    try {
      var ck = cerezOku(OTO_YORUM_ANAHTAR);
      if (ck === "1" || ck === "0") return ck !== "0";
      return global.localStorage.getItem(OTO_YORUM_ANAHTAR) !== "0";
    } catch (_) { return true; }
  }

  function otoYorumAyarla(acik) {
    var val = acik ? "1" : "0";
    try { global.localStorage.setItem(OTO_YORUM_ANAHTAR, val); } catch (_) {}
    cerezYaz(OTO_YORUM_ANAHTAR, val);
    return val === "1";
  }

  function uslupOku() {
    try {
      var u = cerezOku(USLUP_ANAHTAR) || global.localStorage.getItem(USLUP_ANAHTAR);
      if (u === "kisa" || u === "egitici" || u === "rehber") return u;
    } catch (_) {}
    return "rehber";
  }

  function uslupAyarla(u) {
    var val = (u === "kisa" || u === "egitici") ? u : "rehber";
    try { global.localStorage.setItem(USLUP_ANAHTAR, val); } catch (_) {}
    cerezYaz(USLUP_ANAHTAR, val);
    return val;
  }

  function sesKaynakOku() {
    try {
      var k = String(cerezOku(SES_KAYNAK_ANAHTAR) || global.localStorage.getItem(SES_KAYNAK_ANAHTAR) || "oto").toLowerCase();
      return GECERLI_KAYNAKLAR.indexOf(k) !== -1 ? k : "oto";
    } catch (_) {
      return "oto";
    }
  }

  function sesKaynakAyarla(k) {
    var ham = String(k || "oto").toLowerCase();
    var val = GECERLI_KAYNAKLAR.indexOf(ham) !== -1 ? ham : "oto";
    try { global.localStorage.setItem(SES_KAYNAK_ANAHTAR, val); } catch (_) {}
    cerezYaz(SES_KAYNAK_ANAHTAR, val);
    return val;
  }

  function kimBilgisi(id) {
    var aranan = String(id || "oto").toLowerCase();
    for (var i = 0; i < KIM_PROFILLER.length; i++) {
      if (KIM_PROFILLER[i].id === aranan) return KIM_PROFILLER[i];
    }
    return KIM_PROFILLER[0];
  }

  function kimOku() {
    try {
      var k = cerezOku(KIM_ANAHTAR) || global.localStorage.getItem(KIM_ANAHTAR);
      if (k) return kimBilgisi(k).id;
    } catch (_) {}
    return "oto";
  }

  function kimAyarla(id) {
    var kp = kimBilgisi(id);
    try { global.localStorage.setItem(KIM_ANAHTAR, kp.id); } catch (_) {}
    cerezYaz(KIM_ANAHTAR, kp.id);
    return kp.id;
  }

  function tarayiciSesOku() {
    try {
      return String(cerezOku(TARAYICI_SES_ANAHTAR) || global.localStorage.getItem(TARAYICI_SES_ANAHTAR) || "").trim();
    } catch (_) {
      return "";
    }
  }

  function tarayiciSesAyarla(ad) {
    var temiz = String(ad || "").trim();
    try {
      if (temiz) global.localStorage.setItem(TARAYICI_SES_ANAHTAR, temiz);
      else global.localStorage.removeItem(TARAYICI_SES_ANAHTAR);
    } catch (_) {}
    cerezYaz(TARAYICI_SES_ANAHTAR, temiz);
    return temiz;
  }

  function tarayiciSesleriListele(hedefDil) {
    if (!global.speechSynthesis || typeof global.speechSynthesis.getVoices !== "function") return [];
    var sesler = global.speechSynthesis.getVoices() || [];
    if (!sesler.length) return [];
    var bcp = String(dilBcp47Bul(hedefDil || dilOku())).toLowerCase();
    var base = bcp.split("-")[0];
    var cikti = [];
    for (var i = 0; i < sesler.length; i++) {
      var s = sesler[i];
      var l = String(s.lang || "").toLowerCase().replace("_", "-");
      if (l === bcp || l === base || l.indexOf(base + "-") === 0) {
        cikti.push({ name: String(s.name || ""), lang: String(s.lang || ""), localService: Boolean(s.localService), _voice: s });
      }
    }
    return cikti;
  }

  function apiAnahtarlariOku() {
    var bos = { openaiKey: "", elevenlabsKey: "", elevenlabsVoiceId: "", geminiKey: "", azureKey: "", azureRegion: "westeurope" };
    try {
      var ham = global.localStorage.getItem(API_KEYS_ANAHTAR);
      if (!ham) return bos;
      var p = JSON.parse(ham);
      if (!p || typeof p !== "object") return bos;
      return {
        openaiKey: String(p.openaiKey || "").trim(),
        elevenlabsKey: String(p.elevenlabsKey || "").trim(),
        elevenlabsVoiceId: String(p.elevenlabsVoiceId || "").trim(),
        geminiKey: String(p.geminiKey || "").trim(),
        azureKey: String(p.azureKey || "").trim(),
        azureRegion: String(p.azureRegion || "westeurope").trim() || "westeurope"
      };
    } catch (_) {
      return bos;
    }
  }

  function apiAnahtarlariKaydet(parca) {
    var mevcut = apiAnahtarlariOku();
    if (parca && typeof parca === "object") {
      if (parca.openaiKey !== undefined) mevcut.openaiKey = String(parca.openaiKey || "").trim();
      if (parca.elevenlabsKey !== undefined) mevcut.elevenlabsKey = String(parca.elevenlabsKey || "").trim();
      if (parca.elevenlabsVoiceId !== undefined) mevcut.elevenlabsVoiceId = String(parca.elevenlabsVoiceId || "").trim();
      if (parca.geminiKey !== undefined) mevcut.geminiKey = String(parca.geminiKey || "").trim();
      if (parca.azureKey !== undefined) mevcut.azureKey = String(parca.azureKey || "").trim();
      if (parca.azureRegion !== undefined) mevcut.azureRegion = String(parca.azureRegion || "").trim() || "westeurope";
    }
    try {
      /* Güvenlik: Kullanıcı API anahtarları yalnızca yerel tarayıcı localStorage içinde tutulur, asla çereze yazılmaz */
      global.localStorage.setItem(API_KEYS_ANAHTAR, JSON.stringify(mevcut));
    } catch (_) {}
    return mevcut;
  }

  function apiAnahtarlariTemizle() {
    try { global.localStorage.removeItem(API_KEYS_ANAHTAR); } catch (_) {}
    return apiAnahtarlariOku();
  }

  function dilBcp47Bul(kod) {
    var k = dilGecerliKod(kod);
    return LOCALE_BCP47[k] || "tr-TR";
  }

  function dilSesiDetayBul(hedefDil) {
    if (!global.speechSynthesis || typeof global.speechSynthesis.getVoices !== "function") {
      return { voice: null, ozelEslesme: false };
    }
    var sesler = global.speechSynthesis.getVoices() || [];
    if (!sesler.length) return { voice: null, ozelEslesme: false };

    var seciliAd = tarayiciSesOku();
    if (seciliAd) {
      for (var j = 0; j < sesler.length; j++) {
        if (String(sesler[j].name || "") === seciliAd) {
          return { voice: sesler[j], ozelEslesme: true };
        }
      }
    }

    var bcp = String(dilBcp47Bul(hedefDil)).toLowerCase();
    var base = bcp.split("-")[0];
    var uygunSesler = [];
    for (var i = 0; i < sesler.length; i++) {
      var s = sesler[i];
      var l = String(s.lang || "").toLowerCase().replace("_", "-");
      if (l === bcp || l === base || l.indexOf(base + "-") === 0) {
        uygunSesler.push(s);
      }
    }
    if (!uygunSesler.length) return { voice: null, ozelEslesme: false };

    var kim = kimBilgisi(kimOku());
    var kadinRe = /emel|yelda|filiz|seda|aysu|aria|jenny|katja|denise|samantha|victoria|female|woman|kadin|x-ama|x-efu|x-tmc/i;
    var erkekRe = /ahmet|tolga|cem|kerem|guy|daniel|alex|stefan|davis|male|man|erkek|x-mfm|x-cfs/i;
    var cinsRe = kim.cinsiyet === "erkek" ? erkekRe : (kim.cinsiyet === "kadin" ? kadinRe : null);
    var dogalRe = /emel|ahmet|tolga|aria|guy|katja|denise|jenny|google|natural|online|microsoft/i;

    if (cinsRe) {
      var cinsDogal = null;
      var cinsHerhangi = null;
      for (var c = 0; c < uygunSesler.length; c++) {
        var sc = uygunSesler[c];
        var ad = String(sc.name || "");
        if (cinsRe.test(ad)) {
          if (dogalRe.test(ad)) { cinsDogal = sc; break; }
          if (!cinsHerhangi) cinsHerhangi = sc;
        }
      }
      if (cinsDogal || cinsHerhangi) {
        return { voice: cinsDogal || cinsHerhangi, ozelEslesme: true };
      }
    }

    if (uygunSesler.length > 1) {
      var kIdx = (kim.idx || 0) % uygunSesler.length;
      return { voice: uygunSesler[kIdx], ozelEslesme: kim.id !== "oto" };
    }

    return { voice: uygunSesler[0], ozelEslesme: false };
  }

  function dilSesiBul(hedefDil) {
    return dilSesiDetayBul(hedefDil).voice;
  }

  function turkceSesBul(hedefDil) {
    return dilSesiBul(hedefDil);
  }

  function sesAyarOku() {
    var a = { masterVolum: 80, kalibOfsetDb: 0, splLimitDb: 95, ttsHiz: 1.0, ttsVolum: 100 };
    try {
      var ham = global.localStorage.getItem("nx_ses_ayarlar");
      if (ham) {
        var p = JSON.parse(ham);
        if (p && typeof p === "object") {
          if (p.ttsHiz !== undefined) a.ttsHiz = Math.max(0.7, Math.min(1.4, Number(p.ttsHiz)));
          if (p.ttsVolum !== undefined) a.ttsVolum = Math.max(10, Math.min(100, Number(p.ttsVolum)));
        }
      }
    } catch (_) {}
    return a;
  }

  function dilGecerliKod(kod) {
    var s = String(kod || "").trim();
    if (!s) return "tr";
    for (var i = 0; i < GECERLI_DILLER.length; i++) {
      if (GECERLI_DILLER[i].toLowerCase() === s.toLowerCase()) return GECERLI_DILLER[i];
    }
    return "tr";
  }

  function seciliBtnEtiket(btn) {
    if (!btn) return "";
    var dl = btn.getAttribute("data-label");
    if (dl) return dl;
    var sp = btn.querySelector("span:last-child");
    if (sp) return sp.textContent.trim();
    return btn.textContent.trim();
  }

  function dilOku() {
    try {
      var ck = cerezOku(DIL_ANAHTAR);
      if (ck) return dilGecerliKod(ck);
      var v = global.localStorage.getItem(DIL_ANAHTAR) || global.localStorage.getItem(SUD_DIL_ANAHTAR);
      return dilGecerliKod(v);
    } catch (_) {
      return "tr";
    }
  }

  function dilSecicileriSenkronla(aktifDil) {
    var seciciler = document.querySelectorAll("[data-nx-dil-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      var el = seciciler[i];
      el.setAttribute("data-value", aktifDil);
      var kutu = el.closest ? el.closest(".nx-ac-ctrl-kutu") : null;
      var lbl = kutu ? kutu.querySelector("[data-opt-lbl]") : el.querySelector(":scope > .nx-gs-trigger > .nx-gs-label");
      var hidden = el.querySelector(':scope > input[type="hidden"]');
      var opts = el.querySelectorAll(".nx-gs-opt, .nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value], .nx-flag-btn[data-value]");
      var seciliMetin = "";
      for (var j = 0; j < opts.length; j++) {
        var esit = String(opts[j].getAttribute("data-value") || "").toLowerCase() === String(aktifDil).toLowerCase();
        opts[j].classList.toggle("is-selected", esit);
        opts[j].classList.toggle("is-active", esit);
        if (esit) {
          opts[j].setAttribute("data-selected", "1");
          opts[j].setAttribute("aria-selected", "true");
          opts[j].setAttribute("aria-pressed", "true");
          seciliMetin = seciliBtnEtiket(opts[j]);
        } else {
          opts[j].removeAttribute("data-selected");
          opts[j].setAttribute("aria-selected", "false");
          opts[j].setAttribute("aria-pressed", "false");
        }
      }
      if (lbl && seciliMetin) lbl.textContent = seciliMetin;
      if (hidden) hidden.value = aktifDil;
      try { if (el.value !== aktifDil) el.value = aktifDil; } catch (_) {}
    }
  }

  function dilCeviriOnbellekKaydet() {
    try {
      var keys = Object.keys(dilCeviriOnbellek);
      if (keys.length > 1800) {
        var trimmed = {};
        keys.slice(keys.length - 1200).forEach(function (k) { trimmed[k] = dilCeviriOnbellek[k]; });
        dilCeviriOnbellek = trimmed;
      }
      global.localStorage.setItem("nx_i18n_cache_v1", JSON.stringify(dilCeviriOnbellek));
    } catch (_) {}
  }

  function dilPaketiYukle(kod) {
    var k = dilGecerliKod(kod);
    if (dilPaketleri[k]) return Promise.resolve(dilPaketleri[k]);
    if (dilPaketIstekleri[k]) return dilPaketIstekleri[k];

    var adaylar = ["/static/i18n/" + encodeURIComponent(k) + "/pack.json"];
    if (String(location.pathname || "").indexOf("/ayarlar/") !== -1) {
      adaylar.push("../../static/i18n/" + encodeURIComponent(k) + "/pack.json");
    }
    try {
      var apiTaban = ttsSunucuAdresi();
      if (apiTaban) {
        adaylar.push(apiTaban + "/api/i18n/pack/" + encodeURIComponent(k));
      }
    } catch (_) {}

    function dene(idx) {
      if (idx >= adaylar.length || typeof global.fetch !== "function") {
        var bos = { code: k, strings: {}, rtl: RTL_DILLER.indexOf(k) !== -1 };
        dilPaketleri[k] = bos;
        return Promise.resolve(bos);
      }
      return global.fetch(adaylar[idx]).then(function (r) {
        if (!r || !r.ok) throw new Error("pack_http");
        return r.json();
      }).then(function (pk) {
        var hazir = (pk && typeof pk === "object") ? pk : { code: k, strings: {} };
        hazir.strings = hazir.strings || {};
        hazir._normMap = null;
        dilPaketleri[k] = hazir;
        return hazir;
      }).catch(function () {
        return dene(idx + 1);
      });
    }

    dilPaketIstekleri[k] = dene(0).then(function (pk) {
      delete dilPaketIstekleri[k];
      return pk;
    }, function () {
      delete dilPaketIstekleri[k];
      return { code: k, strings: {}, rtl: RTL_DILLER.indexOf(k) !== -1 };
    });
    return dilPaketIstekleri[k];
  }

  function paketStringBul(pk, metin) {
    if (!pk || !pk.strings || !metin) return "";
    var s = pk.strings;
    if (s[metin]) return s[metin];
    if (!pk._normMap) {
      pk._normMap = {};
      var keys = Object.keys(s);
      for (var i = 0; i < keys.length; i++) {
        var nk = String(keys[i]).replace(/\s+/g, " ").trim().toLowerCase();
        if (nk && !pk._normMap[nk]) pk._normMap[nk] = s[keys[i]];
      }
    }
    var nMetin = String(metin).replace(/\s+/g, " ").trim().toLowerCase();
    return pk._normMap[nMetin] || "";
  }

  function ceviriSozluktenBul(pk, metin, lang) {
    var temiz = String(metin || "").replace(/\s+/g, " ").trim();
    if (!temiz || lang === "tr") return temiz;
    if (pk) {
      var ps = paketStringBul(pk, temiz);
      if (ps) return ps;
    }
    if (lang === "en" && DIL_SOZLUK[temiz]) return DIL_SOZLUK[temiz];
    var onb = dilCeviriOnbellek[lang + "::" + temiz];
    if (onb) return onb;
    return "";
  }

  function cevirimIciMetinCevir(metin, lang) {
    var temiz = String(metin || "").replace(/\s+/g, " ").trim();
    if (!temiz || lang === "tr" || typeof global.fetch !== "function") return Promise.resolve(temiz);
    if (typeof navigator !== "undefined" && navigator.onLine === false) return Promise.resolve(temiz);
    var cacheKey = lang + "::" + temiz;
    if (dilCeviriOnbellek[cacheKey]) return Promise.resolve(dilCeviriOnbellek[cacheKey]);
    var ctrl = typeof global.AbortController === "function" ? new global.AbortController() : null;
    var tid = ctrl ? global.setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 2500) : null;
    var url = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=tr&tl=" + encodeURIComponent(lang) + "&dt=t&q=" + encodeURIComponent(temiz.slice(0, 800));
    return global.fetch(url, { signal: ctrl ? ctrl.signal : undefined }).then(function (r) {
      if (tid) global.clearTimeout(tid);
      if (!r || !r.ok) return temiz;
      return r.json();
    }).then(function (gd) {
      if (Array.isArray(gd && gd[0])) {
        var tr = gd[0].map(function (seg) { return Array.isArray(seg) ? (seg[0] || "") : ""; }).join("").trim();
        if (tr && tr !== temiz) {
          dilCeviriOnbellek[cacheKey] = tr;
          dilCeviriOnbellekKaydet();
          return tr;
        }
      }
      return temiz;
    }).catch(function () {
      if (tid) global.clearTimeout(tid);
      return temiz;
    });
  }

  function metinCevir(metin, hedefDil) {
    var lang = dilGecerliKod(hedefDil || dilOku());
    var temiz = String(metin || "").replace(/\s+/g, " ").trim();
    if (!temiz || lang === "tr") return Promise.resolve(temiz);
    return dilPaketiYukle(lang).then(function (pk) {
      var h = ceviriSozluktenBul(pk, temiz, lang);
      if (h) return h;
      return cevirimIciMetinCevir(temiz, lang);
    });
  }

  function cevrilebilirMetinMi(t) {
    var s = String(t || "").replace(/\s+/g, " ").trim();
    if (!s || s.length < 2) return false;
    if (/^[\d\s.,:%+\-–—\/()\[\]{}·•→←★☆✓⏳<>°]+$/.test(s)) return false;
    if (/^(https?:\/\/|VK-\d)/i.test(s)) return false;
    return true;
  }

  function nodeHaricMi(el) {
    if (!el || !el.closest) return false;
    if (el.closest("[data-no-i18n='1'], script, style, code, noscript, svg, canvas, textarea")) return true;
    return false;
  }

  function gozlemciKur() {
    if (dilGozlemci || typeof global.MutationObserver !== "function" || !document.body) return;
    dilGozlemci = new global.MutationObserver(function () {
      if (dilOku() === "tr") return;
      if (dilGozlemZaman) clearTimeout(dilGozlemZaman);
      dilGozlemZaman = setTimeout(function () {
        var k = dilOku();
        if (k !== "tr") sayfayiCevir(k, true);
      }, 150);
    });
    dilGozlemci.observe(document.body, { childList: true, subtree: true });
  }

  function sayfayiCevir(kod, sessizOlay) {
    var lang = dilGecerliKod(kod);
    if (document.documentElement) {
      document.documentElement.setAttribute("lang", lang);
      document.documentElement.setAttribute("dir", RTL_DILLER.indexOf(lang) !== -1 ? "rtl" : "ltr");
    }

    var textNodes = [];
    if (document.body && typeof document.createTreeWalker === "function") {
      var walker = document.createTreeWalker(document.body, 4 /* NodeFilter.SHOW_TEXT */, null, false);
      var node;
      while ((node = walker.nextNode())) {
        var par = node.parentElement;
        if (!par || nodeHaricMi(par)) continue;
        var ham = node.nodeValue || "";
        var temiz = ham.replace(/\s+/g, " ").trim();
        if (!cevrilebilirMetinMi(temiz)) continue;
        if (origTextMap && !origTextMap.has(node)) {
          origTextMap.set(node, ham);
        }
        textNodes.push(node);
      }
    }

    var attrElems = [];
    var attrAdaylar = document.querySelectorAll("[title], [placeholder], [aria-label]");
    for (var ai = 0; ai < attrAdaylar.length; ai++) {
      var ael = attrAdaylar[ai];
      if (nodeHaricMi(ael)) continue;
      if (origAttrMap && !origAttrMap.has(ael)) {
        origAttrMap.set(ael, {
          title: ael.getAttribute("title"),
          placeholder: ael.getAttribute("placeholder"),
          ariaLabel: ael.getAttribute("aria-label")
        });
      }
      attrElems.push(ael);
    }

    if (lang === "tr") {
      for (var ti = 0; ti < textNodes.length; ti++) {
        var tn = textNodes[ti];
        if (origTextMap && origTextMap.has(tn)) tn.nodeValue = origTextMap.get(tn);
      }
      for (var aj = 0; aj < attrElems.length; aj++) {
        var ae = attrElems[aj];
        if (origAttrMap && origAttrMap.has(ae)) {
          var oa = origAttrMap.get(ae);
          if (oa.title !== null) ae.setAttribute("title", oa.title);
          if (oa.placeholder !== null) ae.setAttribute("placeholder", oa.placeholder);
          if (oa.ariaLabel !== null) ae.setAttribute("aria-label", oa.ariaLabel);
        }
      }
      temaButonunuGuncelle();
      if (!sessizOlay) {
        try {
          global.dispatchEvent(new CustomEvent("nx-dil-degisti", { detail: { dil: "tr", rtl: false, durum: "hazir", paketSayi: 0, cevrilenSayi: 0 } }));
        } catch (_) {}
      }
      return Promise.resolve({ dil: "tr", paketSayi: 0, cevrilenSayi: 0 });
    }

    gozlemciKur();

    return dilPaketiYukle(lang).then(function (pk) {
      if (dilOku() !== lang) return null;
      var cevrilenSayi = 0;
      var eksikler = [];
      var eksikHarita = {};

      for (var ti = 0; ti < textNodes.length; ti++) {
        var tn = textNodes[ti];
        var origHam = (origTextMap && origTextMap.has(tn)) ? origTextMap.get(tn) : tn.nodeValue;
        var temiz = String(origHam || "").replace(/\s+/g, " ").trim();
        var ceviri = ceviriSozluktenBul(pk, temiz, lang);
        if (ceviri) {
          var basBos = (origHam.match(/^\s*/) || [""])[0];
          var sonBos = (origHam.match(/\s*$/) || [""])[0];
          tn.nodeValue = basBos + ceviri + sonBos;
          cevrilenSayi++;
        } else if (!eksikHarita[temiz] && eksikler.length < 40) {
          eksikHarita[temiz] = [];
          eksikler.push(temiz);
        }
        if (!ceviri && eksikHarita[temiz]) {
          eksikHarita[temiz].push(tn);
        }
      }

      for (var aj = 0; aj < attrElems.length; aj++) {
        var ae = attrElems[aj];
        var oa = (origAttrMap && origAttrMap.has(ae)) ? origAttrMap.get(ae) : null;
        if (!oa) continue;
        if (oa.title && ceviriSozluktenBul(pk, oa.title, lang)) ae.setAttribute("title", ceviriSozluktenBul(pk, oa.title, lang));
        if (oa.placeholder && ceviriSozluktenBul(pk, oa.placeholder, lang)) ae.setAttribute("placeholder", ceviriSozluktenBul(pk, oa.placeholder, lang));
        if (oa.ariaLabel && ceviriSozluktenBul(pk, oa.ariaLabel, lang)) ae.setAttribute("aria-label", ceviriSozluktenBul(pk, oa.ariaLabel, lang));
      }

      temaButonunuGuncelle();
      var paketSayi = pk && pk.strings ? Object.keys(pk.strings).length : 0;

      if (eksikler.length > 0 && typeof navigator !== "undefined" && navigator.onLine !== false) {
        var backendUrl = "";
        try { backendUrl = ttsSunucuAdresi(); } catch (_) {}
        var backendCeviriPromise = (backendUrl && typeof global.fetch === "function")
          ? fetchZamanAsimli(backendUrl + "/api/translate/batch", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ target_lang: lang, source_lang: "tr", texts: eksikler.slice(0, 80) })
            }, 6500).then(function (r) {
              if (!r || !r.ok) return null;
              return r.json();
            }).then(function (d) {
              if (!d || !d.translations) return false;
              var ceviriler = d.translations;
              for (var bk in ceviriler) {
                if (!Object.prototype.hasOwnProperty.call(ceviriler, bk)) continue;
                var bv = String(ceviriler[bk] || "").trim();
                if (!bv || bv === bk) continue;
                dilCeviriOnbellek[lang + "::" + bk] = bv;
                if (pk && pk.strings) {
                  pk.strings[bk] = bv;
                  pk._normMap = null;
                }
                var hedeflerB = eksikHarita[bk] || [];
                for (var bi = 0; bi < hedeflerB.length; bi++) {
                  if (dilOku() !== lang) break;
                  var bOrig = (origTextMap && origTextMap.has(hedeflerB[bi])) ? origTextMap.get(hedeflerB[bi]) : hedeflerB[bi].nodeValue;
                  var bBas = (bOrig.match(/^\s*/) || [""])[0];
                  var bSon = (bOrig.match(/\s*$/) || [""])[0];
                  hedeflerB[bi].nodeValue = bBas + bv + bSon;
                  cevrilenSayi++;
                }
              }
              dilCeviriOnbellekKaydet();
              return true;
            }).catch(function () { return false; })
          : Promise.resolve(false);

        return backendCeviriPromise.then(function (backendOk) {
          if (backendOk) {
            if (dilOku() === lang && !sessizOlay) {
              try {
                global.dispatchEvent(new CustomEvent("nx-dil-degisti", { detail: { dil: lang, rtl: RTL_DILLER.indexOf(lang) !== -1, durum: "hazir", paketSayi: paketSayi, cevrilenSayi: cevrilenSayi } }));
              } catch (_) {}
            }
            return { dil: lang, paketSayi: paketSayi, cevrilenSayi: cevrilenSayi };
          }
          var gruplar = [];
          for (var gi = 0; gi < eksikler.length; gi += 12) {
            gruplar.push(eksikler.slice(gi, gi + 12));
          }
          return Promise.all(gruplar.map(function (grp) {
            var birlesik = grp.join("\n");
            return cevirimIciMetinCevir(birlesik, lang).then(function (cevBirlesik) {
              var satirlar = String(cevBirlesik || "").split("\n");
              if (satirlar.length === grp.length) {
                for (var k = 0; k < grp.length; k++) {
                  var kSrc = grp[k];
                  var kTr = String(satirlar[k] || "").trim();
                  if (kTr && kTr !== kSrc) {
                    dilCeviriOnbellek[lang + "::" + kSrc] = kTr;
                    var hedefler = eksikHarita[kSrc] || [];
                    for (var hi = 0; hi < hedefler.length; hi++) {
                      if (dilOku() !== lang) break;
                      var hOrig = (origTextMap && origTextMap.has(hedefler[hi])) ? origTextMap.get(hedefler[hi]) : hedefler[hi].nodeValue;
                      var bB = (hOrig.match(/^\s*/) || [""])[0];
                      var sB = (hOrig.match(/\s*$/) || [""])[0];
                      hedefler[hi].nodeValue = bB + kTr + sB;
                      cevrilenSayi++;
                    }
                  }
                }
                dilCeviriOnbellekKaydet();
              }
            });
          })).then(function () {
            if (dilOku() === lang && !sessizOlay) {
              try {
                global.dispatchEvent(new CustomEvent("nx-dil-degisti", { detail: { dil: lang, rtl: RTL_DILLER.indexOf(lang) !== -1, durum: "hazir", paketSayi: paketSayi, cevrilenSayi: cevrilenSayi } }));
              } catch (_) {}
            }
            return { dil: lang, paketSayi: paketSayi, cevrilenSayi: cevrilenSayi };
          });
        });
      }

      if (!sessizOlay) {
        try {
          global.dispatchEvent(new CustomEvent("nx-dil-degisti", { detail: { dil: lang, rtl: RTL_DILLER.indexOf(lang) !== -1, durum: "hazir", paketSayi: paketSayi, cevrilenSayi: cevrilenSayi } }));
        } catch (_) {}
      }
      return { dil: lang, paketSayi: paketSayi, cevrilenSayi: cevrilenSayi };
    });
  }

  function dilCevirSayfayi(kod) {
    return sayfayiCevir(kod, true);
  }

  function dilMenuleriKapat(haric) {
    var seciciler = document.querySelectorAll("[data-nx-dil-secici].is-open");
    for (var i = 0; i < seciciler.length; i++) {
      var s = seciciler[i];
      if (s !== haric) {
        s.classList.remove("is-open");
        var t = s.querySelector(":scope > .nx-gs-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      }
    }
  }

  function dilAyarla(kod) {
    var hedef = dilGecerliKod(kod);
    try {
      global.localStorage.setItem(DIL_ANAHTAR, hedef);
      global.localStorage.setItem(SUD_DIL_ANAHTAR, hedef);
    } catch (_) {}
    cerezYaz(DIL_ANAHTAR, hedef);
    dilSecicileriSenkronla(hedef);
    try {
      global.dispatchEvent(new CustomEvent("nx-dil-yukleniyor", { detail: { dil: hedef, rtl: RTL_DILLER.indexOf(hedef) !== -1 } }));
    } catch (_) {}
    if (global.SudI18nOnline && typeof global.SudI18nOnline.setLang === "function") {
      try { global.SudI18nOnline.setLang(hedef); } catch (_) {}
    }
    sayfayiCevir(hedef, false);
    if (hedef !== "tr" && typeof global.fetch === "function") {
      try {
        var prepBase = ttsSunucuAdresi();
        if (prepBase) {
          fetchZamanAsimli(prepBase + "/api/i18n/prepare-bundle", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ lang: hedef, prewarm_tts: true, background_tts: true, max_tts: 6 })
          }, 5000).catch(function () {});
        }
      } catch (_) {}
    }
    return hedef;
  }

  function dilSecicileriBagla() {
    var aktif = dilOku();
    var seciciler = document.querySelectorAll("[data-nx-dil-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      (function (el) {
        if (el.getAttribute("data-nx-dil-bagli") === "1") return;
        el.setAttribute("data-nx-dil-bagli", "1");
        var trig = el.querySelector(":scope > .nx-gs-trigger");
        var menu = el.querySelector(":scope > .nx-gs-menu");
        if (trig) {
          trig.addEventListener("click", function (ev) {
            ev.stopPropagation();
            var acik = el.classList.contains("is-open");
            dilMenuleriKapat(acik ? null : el);
            el.classList.toggle("is-open", !acik);
            trig.setAttribute("aria-expanded", !acik ? "true" : "false");
          });
        }
        if (menu) {
          menu.addEventListener("click", function (ev) {
            var opt = ev.target && ev.target.closest ? ev.target.closest(".nx-gs-opt") : null;
            if (!opt) return;
            ev.stopPropagation();
            el.classList.remove("is-open");
            if (trig) trig.setAttribute("aria-expanded", "false");
            dilAyarla(opt.getAttribute("data-value") || "tr");
          });
        }
        var freqBtns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value], .nx-flag-btn[data-value]");
        for (var fb = 0; fb < freqBtns.length; fb++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              dilAyarla(btn.getAttribute("data-value") || "tr");
              if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
                try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
              }
            });
          })(freqBtns[fb]);
        }
        el.addEventListener("change", function () {
          var opt = el.querySelector(".nx-gs-opt.is-selected, .nx-ac-freq-btn.is-active, .nx-opt-ico-btn.is-active, .nx-flag-btn.is-active");
          var v = (opt && opt.getAttribute("data-value")) || el.value || el.getAttribute("data-value") || "tr";
          dilAyarla(v);
        });
      })(seciciler[i]);
    }
    if (!global.__nxDilDisTikHazir && seciciler.length > 0) {
      global.__nxDilDisTikHazir = true;
      document.addEventListener("click", function () { dilMenuleriKapat(null); });
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") dilMenuleriKapat(null); });
    }
    dilSecicileriSenkronla(aktif);
    dilCevirSayfayi(aktif);
  }

  /* Gerçek Ses Osiloskobu: Yalnızca aktif AudioContext / Mikrofon AnalyserNode verisini çizer; ses yoksa düz çizgi durur */
  function setAnalyser(node) {
    hariciAnalyser = node || null;
  }

  function setSplAnalyser(node) {
    splAnalyser = node || null;
  }

  function setSplDb(dbVal) {
    if (dbVal === null || dbVal === undefined || !isFinite(Number(dbVal))) {
      splDbCanli = null;
      splDbZaman = 0;
    } else {
      splDbCanli = Number(dbVal);
      splDbZaman = Date.now();
    }
  }

  function barTtsAnalyserAl() {
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!barAudioCtx) barAudioCtx = new AC();
      if (!barTtsAnalyser) {
        barTtsAnalyser = barAudioCtx.createAnalyser();
        barTtsAnalyser.fftSize = 512;
        barTtsAnalyser.smoothingTimeConstant = 0.65;
        barTtsAnalyser.connect(barAudioCtx.destination);
      }
      if (barAudioCtx.state === "suspended") {
        try { barAudioCtx.resume(); } catch (_) {}
      }
      return barTtsAnalyser;
    } catch (_) {
      return null;
    }
  }

  function ttsSunucuAdresi() {
    try {
      if (global.SudelojiApiKopru && typeof global.SudelojiApiKopru.apiBase === "function") {
        var kBase = String(global.SudelojiApiKopru.apiBase() || "").trim();
        if (kBase) return kBase.replace(/\/+$/, "");
      }
    } catch (_) {}
    try {
      var ozel = String(global.localStorage.getItem("nx_tts_sunucu_url") || global.localStorage.getItem("nx_odyoloji_api_url") || "").trim();
      if (ozel) return ozel.replace(/\/+$/, "");
    } catch (_) {}
    try {
      if (global.SUDELOJI_API_BASE) {
        return String(global.SUDELOJI_API_BASE).trim().replace(/\/+$/, "");
      }
      if (global.NEXTR_CONFIG && global.NEXTR_CONFIG.API_BASE_URL) {
        return String(global.NEXTR_CONFIG.API_BASE_URL).trim().replace(/\/+$/, "");
      }
    } catch (_) {}
    try {
      var host = String(global.location.hostname || "").toLowerCase();
      var port = String(global.location.port || "");
      if ((host === "127.0.0.1" || host === "localhost") && port === "5055") {
        return global.location.origin;
      }
      if (host === "odyoloji.nextr.tr" || host === "sudeloji.nextr.tr" || host.slice(-10) === ".github.io") {
        return "https://odyoloji-api.nextr.tr";
      }
    } catch (_) {}
    return "http://127.0.0.1:5055";
  }

  function ttsSunucuHazirMi(ttsBase) {
    if (typeof global.fetch !== "function") return Promise.resolve(false);
    var simdi = Date.now();
    if (ttsKontrolUrl === ttsBase && ttsSunucuDurumu !== null && (simdi - ttsKontrolZamani <= 45000)) {
      return Promise.resolve(ttsSunucuDurumu);
    }
    if (ttsKontrolPromise && ttsKontrolUrl === ttsBase) {
      return ttsKontrolPromise;
    }
    ttsKontrolUrl = ttsBase;
    var ctrl = typeof global.AbortController === "function" ? new global.AbortController() : null;
    var zamanAsimi = ctrl ? global.setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, 900) : null;
    ttsKontrolPromise = global.fetch(ttsBase + "/api/ai/tts/profiles", {
      method: "GET",
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (zamanAsimi) global.clearTimeout(zamanAsimi);
      ttsSunucuDurumu = Boolean(r && r.ok);
      ttsKontrolZamani = Date.now();
      ttsKontrolPromise = null;
      return ttsSunucuDurumu;
    }).catch(function () {
      if (zamanAsimi) global.clearTimeout(zamanAsimi);
      ttsSunucuDurumu = false;
      ttsKontrolZamani = Date.now();
      ttsKontrolPromise = null;
      return false;
    });
    return ttsKontrolPromise;
  }

  function aktifTtsDurdur() {
    ttsIstekNo += 1;
    if (aktifTtsKaynak) {
      try { aktifTtsKaynak.onended = null; } catch (_) {}
      try { aktifTtsKaynak.stop(); } catch (_) {}
      try { aktifTtsKaynak.disconnect(); } catch (_) {}
      aktifTtsKaynak = null;
    }
    if (global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function tekAnalyserTepeOku(an) {
    if (!an || typeof an.getFloatTimeDomainData !== "function") return null;
    var hedefUz = an.fftSize || 512;
    var buf = (an.__nxOscBuf && an.__nxOscBuf.length === hedefUz)
      ? an.__nxOscBuf
      : (an.__nxOscBuf = new Float32Array(hedefUz));
    an.getFloatTimeDomainData(buf);
    var tepe = 0;
    var kareToplam = 0;
    for (var k = 0; k < buf.length; k++) {
      var d = Math.abs(buf[k]);
      if (d > tepe) tepe = d;
      kareToplam += d * d;
    }
    return { analyser: an, tepe: tepe, rms: Math.sqrt(kareToplam / buf.length), buf: buf };
  }

  function enAktifSinyaliOku() {
    var cihazAdaylar = [
      hariciAnalyser,
      (global.NexTRSesMotoru && typeof global.NexTRSesMotoru.getAnalyser === "function")
        ? global.NexTRSesMotoru.getAnalyser()
        : null
    ];
    var cihazSecilen = null;
    var cihazTepe = 0;
    for (var i = 0; i < cihazAdaylar.length; i++) {
      var r = tekAnalyserTepeOku(cihazAdaylar[i]);
      if (r && r.tepe > cihazTepe) {
        cihazTepe = r.tepe;
        cihazSecilen = r;
      }
    }

    var aiAdaylar = [barTtsAnalyser, mikAnalyser, cikisAnalyser, splAnalyser];
    var aiSecilen = null;
    var aiTepe = 0;
    var aiRms = 0;
    for (var j = 0; j < aiAdaylar.length; j++) {
      var ra = tekAnalyserTepeOku(aiAdaylar[j]);
      if (ra && ra.tepe > aiTepe) {
        aiTepe = ra.tepe;
        aiRms = ra.rms;
        aiSecilen = ra;
      }
    }

    if (hariciBarRms > 0.001 && (Date.now() - hariciBarZaman) < 350) {
      aiRms = Math.max(aiRms, hariciBarRms);
      aiTepe = Math.max(aiTepe, hariciBarRms);
    }

    var tepeSapma = Math.max(cihazTepe, aiTepe);
    var secilen = cihazTepe >= aiTepe ? cihazSecilen : aiSecilen;
    if (secilen && secilen.buf) oscFloatBuf = secilen.buf;

    return {
      analyser: secilen ? secilen.analyser : null,
      tepeSapma: tepeSapma,
      cihazAktif: cihazTepe >= 0.00025,
      cihazTepe: cihazTepe,
      cihazBuf: cihazSecilen ? cihazSecilen.buf : null,
      aiAktif: aiTepe >= 0.00025,
      aiTepe: aiTepe,
      aiRms: aiRms
    };
  }

  function yumusakOlcek(x) {
    var a = Math.abs(x);
    if (a === 0) return 0;
    var s = Math.pow(a, 0.45) * 2.8;
    var t = Math.tanh ? Math.tanh(s) : (Math.exp(2 * s) - 1) / (Math.exp(2 * s) + 1);
    return x < 0 ? -t : t;
  }

  function aktifAnalyserBul() {
    var s = enAktifSinyaliOku();
    return s.analyser;
  }

  function oscStilOku() {
    try {
      return global.localStorage.getItem(OSC_STIL_ANAHTAR) === "vumetre" ? "vumetre" : "cizgi";
    } catch (_) {
      return "cizgi";
    }
  }

  function oscSecicileriSenkronla(aktifStil) {
    var seciciler = document.querySelectorAll("[data-nx-osc-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      var el = seciciler[i];
      el.setAttribute("data-value", aktifStil);
      var kutu = el.closest ? el.closest(".nx-ac-ctrl-kutu") : null;
      var lbl = kutu ? kutu.querySelector("[data-opt-lbl]") : el.querySelector(":scope > .nx-gs-trigger > .nx-gs-label");
      var hidden = el.querySelector(':scope > input[type="hidden"]');
      var opts = el.querySelectorAll(".nx-gs-opt, .nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
      var seciliMetin = "";
      for (var j = 0; j < opts.length; j++) {
        var esit = opts[j].getAttribute("data-value") === aktifStil;
        opts[j].classList.toggle("is-selected", esit);
        opts[j].classList.toggle("is-active", esit);
        if (esit) {
          opts[j].setAttribute("data-selected", "1");
          opts[j].setAttribute("aria-selected", "true");
          opts[j].setAttribute("aria-pressed", "true");
          seciliMetin = seciliBtnEtiket(opts[j]);
        } else {
          opts[j].removeAttribute("data-selected");
          opts[j].setAttribute("aria-selected", "false");
          opts[j].setAttribute("aria-pressed", "false");
        }
      }
      if (lbl && seciliMetin) lbl.textContent = seciliMetin;
      if (hidden) hidden.value = aktifStil;
      try { if (el.value !== aktifStil) el.value = aktifStil; } catch (_) {}
    }
  }

  function oscStilAyarla(stil) {
    var hedef = stil === "vumetre" ? "vumetre" : "cizgi";
    try { global.localStorage.setItem(OSC_STIL_ANAHTAR, hedef); } catch (_) {}
    for (var i = 0; i < VU_SUTUN; i++) {
      vuDegerler[i] = 0;
      vuHedefler[i] = 0;
      vuTepeler[i] = 0;
    }
    oscSecicileriSenkronla(hedef);
    try {
      global.dispatchEvent(new CustomEvent("nx-osc-stil-degisti", { detail: { stil: hedef } }));
    } catch (_) {}
    return hedef;
  }

  function oscMenuleriKapat(haric) {
    var seciciler = document.querySelectorAll("[data-nx-osc-secici].is-open");
    for (var i = 0; i < seciciler.length; i++) {
      var s = seciciler[i];
      if (s !== haric) {
        s.classList.remove("is-open");
        var t = s.querySelector(":scope > .nx-gs-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
      }
    }
  }

  function oscSecicileriBagla() {
    var aktif = oscStilOku();
    var seciciler = document.querySelectorAll("[data-nx-osc-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      (function (el) {
        if (el.getAttribute("data-nx-osc-bagli") === "1") return;
        el.setAttribute("data-nx-osc-bagli", "1");
        var trig = el.querySelector(":scope > .nx-gs-trigger");
        var menu = el.querySelector(":scope > .nx-gs-menu");
        if (trig) {
          trig.addEventListener("click", function (ev) {
            ev.stopPropagation();
            var acik = el.classList.contains("is-open");
            oscMenuleriKapat(acik ? null : el);
            el.classList.toggle("is-open", !acik);
            trig.setAttribute("aria-expanded", !acik ? "true" : "false");
          });
        }
        if (menu) {
          menu.addEventListener("click", function (ev) {
            var opt = ev.target && ev.target.closest ? ev.target.closest(".nx-gs-opt") : null;
            if (!opt) return;
            ev.stopPropagation();
            el.classList.remove("is-open");
            if (trig) trig.setAttribute("aria-expanded", "false");
            oscStilAyarla(opt.getAttribute("data-value") || "cizgi");
          });
        }
        var freqBtns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
        for (var fb = 0; fb < freqBtns.length; fb++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              oscStilAyarla(btn.getAttribute("data-value") || "cizgi");
              if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
                try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
              }
            });
          })(freqBtns[fb]);
        }
        el.addEventListener("change", function () {
          var opt = el.querySelector(".nx-gs-opt.is-selected, .nx-ac-freq-btn.is-active, .nx-opt-ico-btn.is-active");
          var v = (opt && opt.getAttribute("data-value")) || el.value || el.getAttribute("data-value") || "cizgi";
          oscStilAyarla(v);
        });
      })(seciciler[i]);
    }
    if (!global.__nxOscDisTikHazir && seciciler.length > 0) {
      global.__nxOscDisTikHazir = true;
      document.addEventListener("click", function () { oscMenuleriKapat(null); });
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") oscMenuleriKapat(null); });
    }
    oscSecicileriSenkronla(aktif);
  }

  function osiloskopDongusu() {
    var c = document.getElementById("nxOscCanvas");
    if (c) {
      var ctx2d = c.getContext("2d");
      var w = c.width;
      var h = c.height;
      var mid = Math.floor(h / 2);
      ctx2d.clearRect(0, 0, w, h);

      var renk = "#1d4ed8";
      var eksenRenk = "#cbd5e1";
      try {
        var cs = getComputedStyle(document.documentElement);
        renk = (cs.getPropertyValue("--nx-accent") || cs.getPropertyValue("--gold") || "#1d4ed8").trim() || "#1d4ed8";
        eksenRenk = (cs.getPropertyValue("--nx-border") || cs.getPropertyValue("--border") || "#cbd5e1").trim() || "#cbd5e1";
      } catch (_) {}

      var sinyali = enAktifSinyaliOku();

      /* Odyoloji cihazı gerçek sinyal üretiyorsa frekans ve genlik için osiloskop dalga çizgisi;
         Konuşan AI veya beklemede ise ortadan sağa ve sola dolan ince renkli VU-metre barı */
      if (sinyali.cihazAktif && sinyali.cihazBuf) {
        var cBuf = sinyali.cihazBuf;
        ctx2d.strokeStyle = renk;
        ctx2d.beginPath();
        var N = cBuf.length;
        var pencere = Math.max(2, Math.floor(N / 2));
        var basIdx = 0;
        for (var z = 1; z < pencere; z++) {
          if (cBuf[z - 1] <= 0 && cBuf[z] > 0) {
            basIdx = z;
            break;
          }
        }
        ctx2d.lineWidth = 1.5;
        for (var i = 0; i < pencere; i++) {
          var x = (i / (pencere - 1)) * w;
          var v = Math.max(-1, Math.min(1, yumusakOlcek(cBuf[basIdx + i])));
          var y = h / 2 - v * (h * 0.45);
          if (i === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      } else {
        var hedefSeviye = 0;
        if (sinyali.aiTepe >= 0.00025) {
          hedefSeviye = Math.min(1, Math.abs(yumusakOlcek(Math.max(sinyali.aiTepe, (sinyali.aiRms || 0) * 1.4))));
        }
        if (splDbCanli !== null && (Date.now() - splDbZaman < 500)) {
          var splNorm = Math.max(0, Math.min(1, (splDbCanli - 24) / 56));
          if (splNorm > hedefSeviye) hedefSeviye = splNorm;
        }

        if (hedefSeviye > 0.01) {
          vuMerkezSeviye += (hedefSeviye - vuMerkezSeviye) * 0.42;
          if (vuMerkezSeviye >= vuMerkezTepe) vuMerkezTepe = vuMerkezSeviye;
          else vuMerkezTepe = Math.max(vuMerkezSeviye, vuMerkezTepe - 0.014);
        } else {
          vuMerkezSeviye *= 0.72;
          vuMerkezTepe *= 0.85;
          if (vuMerkezSeviye < 0.008) vuMerkezSeviye = 0;
          if (vuMerkezTepe < 0.01) vuMerkezTepe = 0;
        }

        var rayH = 6;
        var rayY = Math.floor((h - rayH) / 2);
        var rayPad = 10;
        var rayW = Math.max(40, w - rayPad * 2);
        var merkezX = Math.floor(w / 2);

        // İnce yatay ray
        ctx2d.fillStyle = eksenRenk;
        ctx2d.globalAlpha = 0.35;
        ctx2d.fillRect(rayPad, rayY + 2, rayW, 2);
        ctx2d.globalAlpha = 1;

        if (vuMerkezSeviye > 0.01) {
          var yarimMax = (rayW / 2);
          var yarimDolum = Math.max(2, Math.round(vuMerkezSeviye * yarimMax));
          var grad = ctx2d.createLinearGradient(merkezX - yarimMax, 0, merkezX + yarimMax, 0);
          grad.addColorStop(0.0, "#dc2626");
          grad.addColorStop(0.18, "#d97706");
          grad.addColorStop(0.42, "#0d9488");
          grad.addColorStop(0.50, "#2563eb");
          grad.addColorStop(0.58, "#0d9488");
          grad.addColorStop(0.82, "#d97706");
          grad.addColorStop(1.0, "#dc2626");
          ctx2d.fillStyle = grad;
          ctx2d.fillRect(merkezX - yarimDolum, rayY, yarimDolum * 2, rayH);

          if (vuMerkezTepe > 0.02) {
            var tepeYarim = Math.round(vuMerkezTepe * yarimMax);
            ctx2d.fillStyle = renk;
            ctx2d.fillRect(Math.max(rayPad, merkezX - tepeYarim), rayY - 1, 2, rayH + 2);
            ctx2d.fillRect(Math.min(w - rayPad - 2, merkezX + tepeYarim - 2), rayY - 1, 2, rayH + 2);
          }
        }
        // Ortadaki ince referans işaretçisi
        ctx2d.fillStyle = renk;
        ctx2d.fillRect(merkezX - 1, rayY - 1, 2, rayH + 2);
      }
    }
    rafId = global.requestAnimationFrame(osiloskopDongusu);
  }

  function metinTemizle(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function trKelimeDegistir(metin, desen, yeni, caseSensitive) {
    var flg = caseSensitive ? "g" : "gi";
    var re = new RegExp("(^|[\\s(\\[{\"'.,;:!?/\\-])" + desen + "(?=$|[\\s)\\]}\"'.,;:!?/\\-])", flg);
    return metin.replace(re, "$1" + yeni);
  }

  function ttsMetinDogallastir(metin, dil) {
    var s = metinTemizle(metin);
    if (!s) return "";
    var aktifDil = dil || dilOku();

    /* Ortak ayraç ve sembol sadeleştirme */
    s = s.replace(/\s*[·•]\s*/g, ", ");
    s = s.replace(/\s*[→←|]+\s*/g, ", ");

    if (aktifDil === "en") {
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, "$1 percent");
      s = s.replace(/%\s*(\d+(?:[.,]\d+)?)/g, "$1 percent");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*nHL(?=$|[\s)\].,;:!?/])/gi, "$1 decibels normalized hearing level");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*HL(?=$|[\s)\].,;:!?/])/gi, "$1 decibels hearing level");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SPL(?=$|[\s)\].,;:!?/])/gi, "$1 decibels sound pressure level");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SL(?=$|[\s)\].,;:!?/])/gi, "$1 decibels sensation level");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SNR(?=$|[\s)\].,;:!?/])/gi, "$1 decibels signal to noise ratio");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB(?=$|[\s)\].,;:!?/])/gi, "$1 decibels");
      s = trKelimeDegistir(s, "dB\\s*nHL", "decibels normalized hearing level");
      s = trKelimeDegistir(s, "dB\\s*HL", "decibels hearing level");
      s = trKelimeDegistir(s, "dB\\s*SPL", "decibels sound pressure level");
      s = trKelimeDegistir(s, "dB\\s*SL", "decibels sensation level");
      s = trKelimeDegistir(s, "dB", "decibels");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*kHz(?=$|[\s)\].,;:!?/])/gi, "$1 kilohertz");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*Hz(?=$|[\s)\].,;:!?/])/gi, "$1 hertz");
      s = trKelimeDegistir(s, "kHz", "kilohertz");
      s = trKelimeDegistir(s, "Hz", "hertz");
      s = trKelimeDegistir(s, "daPa", "decapascals");
      s = s.replace(/(\d+(?:[.,]\d+)?)\s*ms(?=$|[\s)\].,;:!?/])/gi, "$1 milliseconds");
      s = trKelimeDegistir(s, "SNR", "signal to noise ratio", true);
      s = trKelimeDegistir(s, "AI", "artificial intelligence", true);
      s = trKelimeDegistir(s, "URL", "web address", true);
      s = s.replace(/\s*,\s*,+/g, ", ").replace(/\s+/g, " ").trim();
      return s;
    }

    /* Türkçe: teknik kartuş / modül ön kodlarını temizle */
    s = s.replace(/(^|\s)[KU]\d{1,2}\s*[-–]\s*\d{2}(?=$|\s)/g, " ");
    s = s.replace(/(^|\s)[KU]\d{1,2}\s*,\s*/g, " ");

    /* Aralıklar ve negatif sayılar */
    s = s.replace(/(-?\d+(?:[.,]\d+)?)\s*\.\.\s*(-?\d+(?:[.,]\d+)?)/g, "$1 ile $2 arası");
    s = s.replace(/(^|[\s(\[{"':,;])\-(\d+(?:[.,]\d+)?)/g, "$1eksi $2");

    /* Yüzdeler */
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*%/g, "yüzde $1");
    s = s.replace(/%\s*(\d+(?:[.,]\d+)?)/g, "yüzde $1");

    /* Kısaltılmış frekanslar (1k, 1.5k, 8k) */
    s = s.replace(/(^|[\s(\[{"':,;])(\d+(?:[.,]\d+)?)k(?=$|[\s)\]}"'.,;:!?/])/gi, "$1$2 kilohertz");

    /* Bileşik ve tekil akustik birimler (sayıya bitişik veya boşluklu) */
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*nHL(?=$|[\s)\].,;:!?/])/gi, "$1 desibel normalleştirilmiş işitme seviyesi");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*HL(?=$|[\s)\].,;:!?/])/gi, "$1 desibel işitme seviyesi");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SPL(?=$|[\s)\].,;:!?/])/gi, "$1 desibel ses basınç seviyesi");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SL(?=$|[\s)\].,;:!?/])/gi, "$1 desibel duyum seviyesi");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB\s*SNR(?=$|[\s)\].,;:!?/])/gi, "$1 desibel sinyal gürültü oranı");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*dB(?=$|[\s)\].,;:!?/])/gi, "$1 desibel");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*kHz(?=$|[\s)\].,;:!?/])/gi, "$1 kilohertz");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*Hz(?=$|[\s)\].,;:!?/])/gi, "$1 hertz");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*daPa(?=$|[\s)\].,;:!?/])/gi, "$1 dekapaskal");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*°\s*\/\s*sn(?=$|[\s)\].,;:!?/])/gi, "$1 derece bölü saniye");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*ms(?=$|[\s)\].,;:!?/])/gi, "$1 milisaniye");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*sn(?=$|[\s)\].,;:!?/])/gi, "$1 saniye");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*mL(?=$|[\s)\].,;:!?/])/gi, "$1 mililitre");
    s = s.replace(/(\d+(?:[.,]\d+)?)\s*mm(?=$|[\s)\].,;:!?/])/gi, "$1 milimetre");

    s = trKelimeDegistir(s, "dB\\s*nHL", "desibel normalleştirilmiş işitme seviyesi");
    s = trKelimeDegistir(s, "dB\\s*HL", "desibel işitme seviyesi");
    s = trKelimeDegistir(s, "dB\\s*SPL", "desibel ses basınç seviyesi");
    s = trKelimeDegistir(s, "dB\\s*SL", "desibel duyum seviyesi");
    s = trKelimeDegistir(s, "dB\\s*SNR", "desibel sinyal gürültü oranı");
    s = trKelimeDegistir(s, "dB", "desibel");
    s = trKelimeDegistir(s, "kHz", "kilohertz");
    s = trKelimeDegistir(s, "Hz", "hertz");
    s = trKelimeDegistir(s, "daPa", "dekapaskal");
    s = trKelimeDegistir(s, "ms", "milisaniye");

    /* Para birimleri ve web adresi */
    s = s.replace(/\$\s*(\d+(?:[.,]\d+)?)/g, "$1 Amerikan doları");
    s = s.replace(/€\s*(\d+(?:[.,]\d+)?)/g, "$1 avro");
    s = s.replace(/₺\s*(\d+(?:[.,]\d+)?)/g, "$1 Türk lirası");
    s = s.replace(/nextr\.tr/gi, "neks te re nokta te re");

    /* Klinik, teknik ve kurumsal kısaltmalar */
    var acilimlar = [
      ["WHO\\s*[-–]?\\s*2021", "Dünya Sağlık Örgütü 2021 sınıflaması", false],
      ["WHO", "Dünya Sağlık Örgütü", true],
      ["AC40", "klinik saf ses odyometresi", false],
      ["REM\\s*[-–]?\\s*FIT", "gerçek kulak ölçüm sistemi", false],
      ["REM", "gerçek kulak ölçümü", true],
      ["REUR", "gerçek kulak desteksiz yanıtı", true],
      ["REAR", "gerçek kulak destekli yanıtı", true],
      ["REIG", "gerçek kulak ekleme kazancı", true],
      ["NAL\\s*[-–]?\\s*NL2", "nonalineer iki hedef formülü", false],
      ["DSL", "istenen duyum seviyesi formülü", true],
      ["SSO", "saf ses ortalaması", true],
      ["PTA4", "dört frekans saf ses ortalaması", false],
      ["PTA", "saf ses ortalaması", true],
      ["ABG", "hava kemik aralığı", true],
      ["IA", "kulaklar arası zayıflama", true],
      ["NR", "yanıt yok", true],
      ["SRT", "konuşmayı alma eşiği", true],
      ["WRS", "kelime tanıma skoru", true],
      ["SDS", "konuşmayı ayırt etme skoru", true],
      ["MCL", "en rahat ses yüksekliği", true],
      ["UCL", "rahatsız edici ses yüksekliği", true],
      ["SNR\\s*[-–]?\\s*50", "yüzde elli konuşma anlama sinyal gürültü oranı", false],
      ["SNR", "sinyal gürültü oranı", true],
      ["DPOAE", "distorsiyon ürünü otoakustik emisyon", false],
      ["TEOAE", "geçici uyarılmış otoakustik emisyon", false],
      ["OAE", "otoakustik emisyon", true],
      ["ASSR", "işitsel kararlı hal yanıtı", true],
      ["ABR", "işitsel beyinsapı yanıtı", true],
      ["SISI", "kısa artış duyarlılık indeksi", true],
      ["ABLB", "alternatif binaural ses yüksekliği dengelemesi", true],
      ["RGDT", "rastgele aralık tespit testi", true],
      ["CAPD", "merkezi işitsel işlemleme", true],
      ["vHIT", "video baş savurma testi", false],
      ["VNG", "videonistagmografi", true],
      ["cVEMP", "servikal vestibüler uyarılmış miyojenik potansiyel", false],
      ["oVEMP", "oküler vestibüler uyarılmış miyojenik potansiyel", false],
      ["VEMP", "vestibüler uyarılmış miyojenik potansiyel", true],
      ["VOR", "vestibülo oküler refleks", true],
      ["VRA", "görsel pekiştirmeli odyometri", true],
      ["BEP", "bireyselleştirilmiş eğitim programı", true],
      ["DSP", "dijital sinyal işleme", true],
      ["OSCE", "yapılandırılmış klinik sınav", true],
      ["KVKK", "Kişisel Verilerin Korunması Kanunu", false],
      ["HES", "donanım kimlik kodu", true],
      ["QR", "karekod", true],
      ["PDF", "belge", true],
      ["CSV", "tablo dosyası", true],
      ["JSON", "veri dosyası", true],
      ["WAV", "ses dosyası", true],
      ["MP3", "ses dosyası", false],
      ["URL", "internet adresi", true],
      ["AI", "yapay zeka", true],
      ["MT5", "MetaTrader beş", false],
      ["TJK", "Türkiye Jokey Kulübü", true],
      ["ESP", "mikrodenetleyici modülü", true],
      ["PWA", "web uygulaması", true],
      ["ISO", "uluslararası standart", true],
      ["USD", "Amerikan doları", true],
      ["EUR", "avro", true],
      ["TL", "Türk lirası", true]
    ];
    for (var i = 0; i < acilimlar.length; i++) {
      s = trKelimeDegistir(s, acilimlar[i][0], acilimlar[i][1], acilimlar[i][2]);
    }

    s = s.replace(/\s*,\s*,+/g, ", ").replace(/\s+([.,;:!?])/g, "$1").replace(/\s+/g, " ").trim();
    return s;
  }

  function tarayiciTtsYedekCal(temiz, o, aktifDil, sesAyar) {
    if (!global.speechSynthesis || !temiz) return false;
    try {
      global.speechSynthesis.resume();
      global.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(temiz);
      u.lang = dilBcp47Bul(aktifDil);
      var kim = kimBilgisi(kimOku());
      var det = dilSesiDetayBul(aktifDil);
      if (det.voice) {
        try { u.voice = det.voice; } catch (_) {}
      }
      var tabanHiz = o.hiz || sesAyar.ttsHiz || 1.0;
      var kar = sesKarakterOku();
      var karHizEk = 1.0 + ((Number(kar.canlilik || 55) - 50) * 0.0022) + ((Number(kar.cilve || 20) - 20) * 0.0012);
      var karPerdeEk = (Number(kar.perde || 0) * 0.014) + ((Number(kar.sicaklik || 55) - 55) * 0.0018) + ((Number(kar.cilve || 20) - 20) * 0.0022);
      if (kar.saglayiciSes === "__kadin_yumusak") karPerdeEk += 0.14;
      else if (kar.saglayiciSes === "__erkek_net") karPerdeEk -= 0.16;
      else if (kar.saglayiciSes === "__canli_rehber") { karHizEk += 0.06; karPerdeEk += 0.10; }
      u.rate = Math.max(0.65, Math.min(1.6, Number(tabanHiz) * (kim.rateCarpan || 1.0) * karHizEk));
      var bazPitch = det.ozelEslesme ? (kim.pitch || 1.0) : (kim.pitchTekSes || 1.0);
      u.pitch = Math.max(0.60, Math.min(1.50, bazPitch + karPerdeEk));
      u.volume = (typeof o.volum === "number")
        ? Math.max(0.1, Math.min(1.0, o.volum))
        : Math.max(0.1, Math.min(1.0, sesAyar.ttsVolum / 100));
      global.__nxSonTtsBilgi = {
        kim: kim.id,
        kimAd: kim.ad,
        sesAd: det.voice ? String(det.voice.name || "") : "Varsayılan",
        pitch: Number(u.pitch.toFixed(2)),
        rate: Number(u.rate.toFixed(2)),
        ozelEslesme: det.ozelEslesme
      };
      var basladi = false;
      u.onstart = function () {
        basladi = true;
        bekleyenYorum = "";
      };
      u.onend = function () {};
      u.onerror = function () {};
      global.speechSynthesis.speak(u);
      if (o.otomatik) {
        baslatZamanlayici = setTimeout(function () {
          if (!basladi && ttsAcikMi()) bekleyenYorum = temiz;
        }, 350);
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function fetchZamanAsimli(url, initOpts, ms) {
    var ctrl = typeof global.AbortController === "function" ? new global.AbortController() : null;
    var tid = ctrl ? global.setTimeout(function () { try { ctrl.abort(); } catch (_) {} }, ms) : null;
    var opts = {};
    if (initOpts) {
      Object.keys(initOpts).forEach(function (k) { opts[k] = initOpts[k]; });
    }
    if (ctrl) opts.signal = ctrl.signal;
    return global.fetch(url, opts).then(function (r) {
      if (tid) global.clearTimeout(tid);
      return r;
    }, function (err) {
      if (tid) global.clearTimeout(tid);
      throw err;
    });
  }

  function sesTamponuOynatVeBaraGonder(buf, rate, vol, istekId, temiz, o) {
    if (!buf || istekId !== ttsIstekNo || !barAudioCtx || !barTtsAnalyser) {
      return Promise.reject(new Error("no_ctx"));
    }
    return barAudioCtx.decodeAudioData(buf).then(function (audioBuf) {
      if (istekId !== ttsIstekNo || !barAudioCtx || !barTtsAnalyser) return false;
      var oynat = function () {
        if (istekId !== ttsIstekNo || !barAudioCtx || !barTtsAnalyser) return;
        if (barAudioCtx.state === "suspended" && o.otomatik && ttsAcikMi()) {
          bekleyenYorum = temiz;
          return;
        }
        var src = barAudioCtx.createBufferSource();
        var gNode = barAudioCtx.createGain();
        src.buffer = audioBuf;
        try { src.playbackRate.value = Math.max(0.5, Math.min(2.0, rate)); } catch (_) {}
        gNode.gain.setValueAtTime(vol, barAudioCtx.currentTime);
        src.connect(gNode);
        gNode.connect(barTtsAnalyser);
        aktifTtsKaynak = src;
        bekleyenYorum = "";
        src.onended = function () {
          if (aktifTtsKaynak === src) {
            try { src.disconnect(); } catch (_) {}
            try { gNode.disconnect(); } catch (_) {}
            aktifTtsKaynak = null;
          }
        };
        src.start(0);
      };
      if (barAudioCtx.state === "suspended" && typeof barAudioCtx.resume === "function") {
        barAudioCtx.resume().then(oynat, oynat);
      } else {
        oynat();
      }
      return true;
    });
  }

  function paketTtsAdresiBul(pk, hamMetin, temiz) {
    if (!pk || !pk.tts) return "";
    var tts = pk.tts;
    var adayAnahtarlar = [hamMetin, temiz];
    for (var i = 0; i < adayAnahtarlar.length; i++) {
      var ak = adayAnahtarlar[i];
      if (ak && tts[ak]) {
        var kayit = tts[ak];
        if (typeof kayit === "string") return kayit;
        if (kayit && kayit.audio_url) return kayit.audio_url;
      }
    }
    var nTemiz = String(temiz || "").replace(/\s+/g, " ").trim().toLowerCase();
    var nHam = String(hamMetin || "").replace(/\s+/g, " ").trim().toLowerCase();
    var keys = Object.keys(tts);
    for (var j = 0; j < keys.length; j++) {
      var k = keys[j];
      var kay = tts[k];
      var nk = String(k || "").replace(/\s+/g, " ").trim().toLowerCase();
      var nt = kay && kay.text ? String(kay.text).replace(/\s+/g, " ").trim().toLowerCase() : "";
      if ((nHam && (nk === nHam || nt === nHam)) || (nTemiz && (nk === nTemiz || nt === nTemiz))) {
        return (typeof kay === "string") ? kay : (kay && kay.audio_url ? kay.audio_url : "");
      }
    }
    return "";
  }

  function statikPaketTtsCal(hamMetin, temiz, o, aktifDil, rate, vol, istekId, sesAyar) {
    return dilPaketiYukle(aktifDil).then(function (pk) {
      if (istekId !== ttsIstekNo) return false;
      var audioUrl = paketTtsAdresiBul(pk, hamMetin, temiz);
      if (!audioUrl) throw new Error("no_pack_audio");
      var url = String(audioUrl);
      if (url.charAt(0) === "/" && String(location.pathname || "").indexOf("/ayarlar/") !== -1) {
        url = "../.." + url;
      }
      return fetchZamanAsimli(url, null, 5000).then(function (r) {
        if (!r || !r.ok) throw new Error("pack_audio_http");
        return r.arrayBuffer();
      }).then(function (buf) {
        return sesTamponuOynatVeBaraGonder(buf, rate, vol, istekId, temiz, o);
      });
    }).catch(function () {
      if (istekId !== ttsIstekNo) return false;
      return tarayiciTtsYedekCal(temiz, o, aktifDil, sesAyar);
    });
  }

  function xmlKacis(metin) {
    return String(metin || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  }

  function base64ToUint8(b64) {
    var ham = global.atob(String(b64 || ""));
    var out = new Uint8Array(ham.length);
    for (var i = 0; i < ham.length; i++) out[i] = ham.charCodeAt(i);
    return out;
  }

  function pcm16ToWavArrayBuffer(pcmBytes, sampleRate) {
    var sr = Number(sampleRate) || 24000;
    var dataLen = pcmBytes.byteLength;
    var wav = new ArrayBuffer(44 + dataLen);
    var dv = new DataView(wav);
    function yaziYaz(off, txt) {
      for (var i = 0; i < txt.length; i++) dv.setUint8(off + i, txt.charCodeAt(i));
    }
    yaziYaz(0, "RIFF");
    dv.setUint32(4, 36 + dataLen, true);
    yaziYaz(8, "WAVE");
    yaziYaz(12, "fmt ");
    dv.setUint32(16, 16, true);
    dv.setUint16(20, 1, true);
    dv.setUint16(22, 1, true);
    dv.setUint32(24, sr, true);
    dv.setUint32(28, sr * 2, true);
    dv.setUint16(32, 2, true);
    dv.setUint16(34, 16, true);
    yaziYaz(36, "data");
    dv.setUint32(40, dataLen, true);
    new Uint8Array(wav, 44).set(pcmBytes);
    return wav;
  }

  function azureTtsSesiSec(aktifDil, profil) {
    var bcp = dilBcp47Bul(aktifDil);
    if (bcp === "tr-TR") return profil.azureTr || "tr-TR-EmelNeural";
    if (bcp === "en-US") return profil.azureEn || "en-US-JennyNeural";
    var k = dilGecerliKod(aktifDil);
    var kadin = profil.cinsiyet !== "erkek";
    var harita = {
      de: kadin ? "de-DE-KatjaNeural" : "de-DE-ConradNeural",
      fr: kadin ? "fr-FR-DeniseNeural" : "fr-FR-HenriNeural",
      es: kadin ? "es-ES-ElviraNeural" : "es-ES-AlvaroNeural",
      ar: kadin ? "ar-SA-ZariyahNeural" : "ar-SA-HamedNeural",
      ru: kadin ? "ru-RU-SvetlanaNeural" : "ru-RU-DmitryNeural",
      "zh-CN": kadin ? "zh-CN-XiaoxiaoNeural" : "zh-CN-YunxiNeural",
      ja: kadin ? "ja-JP-NanamiNeural" : "ja-JP-KeitaNeural",
      ko: kadin ? "ko-KR-SunHiNeural" : "ko-KR-InJoonNeural",
      it: kadin ? "it-IT-ElsaNeural" : "it-IT-DiegoNeural",
      pt: kadin ? "pt-BR-FranciscaNeural" : "pt-BR-AntonioNeural",
      nl: kadin ? "nl-NL-ColetteNeural" : "nl-NL-MaartenNeural",
      pl: kadin ? "pl-PL-ZofiaNeural" : "pl-PL-MarekNeural",
      az: kadin ? "az-AZ-BanuNeural" : "az-AZ-BabekNeural",
      fa: kadin ? "fa-IR-DilaraNeural" : "fa-IR-FaridNeural",
      uk: kadin ? "uk-UA-PolinaNeural" : "uk-UA-OstapNeural",
      el: kadin ? "el-GR-AthinaNeural" : "el-GR-NestorasNeural",
      sv: kadin ? "sv-SE-SofieNeural" : "sv-SE-MattiasNeural",
      hi: kadin ? "hi-IN-SwaraNeural" : "hi-IN-MadhurNeural",
      id: kadin ? "id-ID-GadisNeural" : "id-ID-ArdiNeural",
      vi: kadin ? "vi-VN-HoaiMyNeural" : "vi-VN-NamMinhNeural",
      ro: kadin ? "ro-RO-AlinaNeural" : "ro-RO-EmilNeural",
      bg: kadin ? "bg-BG-KalinaNeural" : "bg-BG-BorislavNeural",
      he: kadin ? "he-IL-HilaNeural" : "he-IL-AvriNeural"
    };
    return harita[k] || (kadin ? "en-US-JennyNeural" : "en-US-GuyNeural");
  }

  function bulutTtsCal(saglayici, temiz, o, aktifDil, rate, vol, istekId) {
    if (typeof global.fetch !== "function" || istekId !== ttsIstekNo) {
      return Promise.reject(new Error("no_fetch"));
    }
    var keys = apiAnahtarlariOku();
    var profil = kimBilgisi(kimOku());
    var kar = sesKarakterOku();
    var talimat = (global.NexTRUslupMotoru && typeof global.NexTRUslupMotoru.talimatOlustur === "function")
      ? global.NexTRUslupMotoru.talimatOlustur("")
      : "";

    if (saglayici === "openai" && keys.openaiKey) {
      var oaiSesler = ["alloy", "ash", "ballad", "coral", "echo", "fable", "nova", "onyx", "sage", "shimmer", "verse"];
      var oaiVoice = (kar.saglayiciSes && oaiSesler.indexOf(kar.saglayiciSes) !== -1) ? kar.saglayiciSes : (profil.openai || "nova");
      var oaiHiz = Math.max(0.5, Math.min(2.0, (Number(rate) || 1.0) * (1 + (kar.canlilik - 55) * 0.0018)));
      return fetchZamanAsimli("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + keys.openaiKey,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "gpt-4o-mini-tts",
          input: temiz,
          voice: oaiVoice,
          instructions: talimat || "Türkçe, doğal, net ve yol gösterici konuş.",
          response_format: "mp3",
          speed: oaiHiz
        })
      }, 12000).then(function (r) {
        if (r && r.ok) return r.arrayBuffer();
        return fetchZamanAsimli("https://api.openai.com/v1/audio/speech", {
          method: "POST",
          headers: {
            "Authorization": "Bearer " + keys.openaiKey,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "tts-1",
            input: temiz,
            voice: oaiVoice === "coral" || oaiVoice === "ballad" ? "nova" : oaiVoice,
            response_format: "mp3",
            speed: oaiHiz
          })
        }, 12000).then(function (r2) {
          if (!r2 || !r2.ok) throw new Error("openai_tts_http");
          return r2.arrayBuffer();
        });
      }).then(function (buf) {
        return sesTamponuOynatVeBaraGonder(buf, 1.0, vol, istekId, temiz, o);
      });
    }

    if (saglayici === "elevenlabs" && keys.elevenlabsKey) {
      var elSesId = (kar.saglayiciSes && /^[A-Za-z0-9]{15,30}$/.test(kar.saglayiciSes)) ? kar.saglayiciSes : "";
      var voiceId = elSesId || keys.elevenlabsVoiceId || profil.elevenlabs || "21m00Tcm4TlvDq8ikWAM";
      var stability = Math.max(0.18, Math.min(0.88, 0.72 - (kar.canlilik * 0.0035) - (kar.cilve * 0.002)));
      var styleVal = Math.max(0.0, Math.min(0.95, (kar.cilve * 0.0055) + (kar.canlilik * 0.0035)));
      return fetchZamanAsimli("https://api.elevenlabs.io/v1/text-to-speech/" + encodeURIComponent(voiceId), {
        method: "POST",
        headers: {
          "xi-api-key": keys.elevenlabsKey,
          "Accept": "audio/mpeg",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          text: temiz,
          model_id: "eleven_multilingual_v2",
          voice_settings: {
            stability: Number(stability.toFixed(2)),
            similarity_boost: Math.max(0.45, Math.min(0.95, Number((0.65 + kar.sicaklik * 0.0025).toFixed(2)))),
            style: Number(styleVal.toFixed(2)),
            use_speaker_boost: true
          }
        })
      }, 12000).then(function (r) {
        if (!r || !r.ok) throw new Error("elevenlabs_tts_http");
        return r.arrayBuffer();
      }).then(function (buf) {
        return sesTamponuOynatVeBaraGonder(buf, rate, vol, istekId, temiz, o);
      });
    }

    if (saglayici === "azure" && keys.azureKey) {
      var region = keys.azureRegion || "westeurope";
      var bcp = dilBcp47Bul(aktifDil);
      var azSes = (kar.saglayiciSes && kar.saglayiciSes.indexOf("Neural") !== -1) ? kar.saglayiciSes : azureTtsSesiSec(aktifDil, profil);
      var azLang = azSes.split("-").slice(0, 2).join("-") || bcp;
      var oranYuzde = Math.round(((Number(rate) || 1.0) - 1.0) * 100 + ((kar.canlilik - 55) * 0.35));
      var prosodyRate = (oranYuzde >= 0 ? "+" : "") + Math.max(-35, Math.min(45, oranYuzde)) + "%";
      var perdeYuzde = Math.round(Number(kar.perde || 0));
      var prosodyPitch = (perdeYuzde >= 0 ? "+" : "") + Math.max(-25, Math.min(25, perdeYuzde)) + "%";
      var icSsml = '<prosody rate="' + prosodyRate + '" pitch="' + prosodyPitch + '">' + xmlKacis(temiz) + "</prosody>";
      var stilSesler = ["en-US-JennyNeural", "en-US-AriaNeural", "en-US-GuyNeural", "en-US-DavisNeural"];
      var expressAcik = stilSesler.indexOf(azSes) !== -1 && (kar.cilve >= 45 || kar.sicaklik >= 65);
      if (expressAcik) {
        var azStyle = kar.cilve >= 55 ? "cheerful" : "friendly";
        var azDeg = Math.max(0.8, Math.min(1.8, 0.9 + (kar.canlilik / 150))).toFixed(2);
        icSsml = '<mstts:express-as style="' + azStyle + '" styledegree="' + azDeg + '">' + icSsml + "</mstts:express-as>";
      }
      var ssml = '<speak version="1.0" xmlns:mstts="http://www.w3.org/2001/mstts" xml:lang="' + azLang + '"><voice xml:lang="' + azLang + '" name="' + azSes + '">' + icSsml + "</voice></speak>";
      return fetchZamanAsimli("https://" + encodeURIComponent(region) + ".tts.speech.microsoft.com/cognitiveservices/v1", {
        method: "POST",
        headers: {
          "Ocp-Apim-Subscription-Key": keys.azureKey,
          "Content-Type": "application/ssml+xml",
          "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3"
        },
        body: ssml
      }, 12000).then(function (r) {
        if (!r || !r.ok) throw new Error("azure_tts_http");
        return r.arrayBuffer();
      }).then(function (buf) {
        return sesTamponuOynatVeBaraGonder(buf, 1.0, vol, istekId, temiz, o);
      });
    }

    if (saglayici === "gemini" && keys.geminiKey) {
      var gemSesler = ["Aoede", "Kore", "Leda", "Zephyr", "Puck", "Charon", "Fenrir", "Orus"];
      var gemVoice = (kar.saglayiciSes && gemSesler.indexOf(kar.saglayiciSes) !== -1) ? kar.saglayiciSes : (profil.gemini || "Kore");
      var gemUrl = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=" + encodeURIComponent(keys.geminiKey);
      return fetchZamanAsimli(gemUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: temiz }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: gemVoice
                }
              }
            }
          }
        })
      }, 15000).then(function (r) {
        if (!r || !r.ok) throw new Error("gemini_tts_http");
        return r.json();
      }).then(function (data) {
        var parca = data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts
          ? data.candidates[0].content.parts[0]
          : null;
        var inl = parca && parca.inlineData ? parca.inlineData : null;
        if (!inl || !inl.data) throw new Error("gemini_no_audio");
        var bytes = base64ToUint8(inl.data);
        var mime = String(inl.mimeType || "").toLowerCase();
        var buf;
        if (mime.indexOf("l16") !== -1 || mime.indexOf("pcm") !== -1) {
          var srMatch = mime.match(/rate=(\d+)/);
          var sr = srMatch ? Number(srMatch[1]) : 24000;
          buf = pcm16ToWavArrayBuffer(bytes, sr);
        } else {
          buf = bytes.buffer;
        }
        return sesTamponuOynatVeBaraGonder(buf, rate, vol, istekId, temiz, o);
      });
    }

    return Promise.reject(new Error("bulut_anahtar_yok"));
  }

  function tercihBulutSaglayiciBul(aktifKaynak, keys) {
    if (aktifKaynak === "openai" && keys.openaiKey) return "openai";
    if (aktifKaynak === "elevenlabs" && keys.elevenlabsKey) return "elevenlabs";
    if (aktifKaynak === "azure" && keys.azureKey) return "azure";
    if (aktifKaynak === "gemini" && keys.geminiKey) return "gemini";
    if (aktifKaynak === "oto") {
      if (keys.openaiKey) return "openai";
      if (keys.elevenlabsKey) return "elevenlabs";
      if (keys.azureKey) return "azure";
      if (keys.geminiKey) return "gemini";
    }
    return "";
  }

  function seslendirHazir(temiz, o, aktifDil, istekId, hamMetin) {
    if (!temiz || istekId !== ttsIstekNo) return false;
    var sesAyar = sesAyarOku();
    var rate = o.hiz || sesAyar.ttsHiz || 1.02;
    var vol = (typeof o.volum === "number")
      ? Math.max(0.1, Math.min(1.0, o.volum))
      : Math.max(0.1, Math.min(1.0, sesAyar.ttsVolum / 100));

    var aktifKaynak = sesKaynakOku();
    if (aktifKaynak === "yerel") {
      return tarayiciTtsYedekCal(temiz, o, aktifDil, sesAyar);
    }

    var ttsBase = ttsSunucuAdresi();
    var an = barTtsAnalyserAl();
    var profil = kimBilgisi(kimOku());
    var yerelProfil = profil.yerel === "auto"
      ? (aktifDil === "en" ? "emel_klinik" : "cocuk_abla")
      : profil.yerel;

    function yerelVeyaStatikCal() {
      if (istekId !== ttsIstekNo) return;
      ttsSunucuHazirMi(ttsBase).then(function (hazir) {
        if (istekId !== ttsIstekNo) return null;
        if (!hazir) {
          if (kimOku() !== "oto" || tarayiciSesOku()) {
            return tarayiciTtsYedekCal(temiz, o, aktifDil, sesAyar);
          }
          return statikPaketTtsCal(hamMetin, temiz, o, aktifDil, rate, vol, istekId, sesAyar);
        }
        var useLangCache = (aktifDil !== "tr") || (kimOku() === "oto");
        var ttsEndpoint = useLangCache ? "/api/ai/tts/speak-lang" : "/api/ai/tts/speak";
        var ttsPayload = useLangCache
          ? { text: temiz, lang: aktifDil, auto_translate: false, persist: true }
          : { text: temiz, voice_profile: yerelProfil, lang: aktifDil, voice_locale: dilBcp47Bul(aktifDil), stage_id: "ust_bar" };
        return fetchZamanAsimli(ttsBase + ttsEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(ttsPayload)
        }, 9000).then(function (resp) {
          if (!resp || !resp.ok) throw new Error("tts_http");
          return resp.json();
        }).then(function (data) {
          if (istekId !== ttsIstekNo) return null;
          if (!data || !data.ready || !data.audio_url) throw new Error("tts_not_ready");
          var audioUrl = String(data.audio_url);
          if (audioUrl.indexOf("http") !== 0) {
            audioUrl = ttsBase + (audioUrl.charAt(0) === "/" ? "" : "/") + audioUrl;
          }
          return fetchZamanAsimli(audioUrl, null, 6000).then(function (r) {
            if (!r || !r.ok) throw new Error("tts_audio_http");
            return r.arrayBuffer();
          });
        }).then(function (buf) {
          return sesTamponuOynatVeBaraGonder(buf, rate, vol, istekId, temiz, o);
        }).catch(function () {
          if (istekId !== ttsIstekNo) return;
          ttsSunucuDurumu = false;
          ttsKontrolZamani = Date.now();
          ttsKontrolUrl = ttsBase;
          statikPaketTtsCal(hamMetin, temiz, o, aktifDil, rate, vol, istekId, sesAyar);
        });
      });
    }

    if (an && barAudioCtx && typeof global.fetch === "function") {
      var bulut = tercihBulutSaglayiciBul(aktifKaynak, apiAnahtarlariOku());
      if (bulut) {
        bulutTtsCal(bulut, temiz, o, aktifDil, rate, vol, istekId).catch(function () {
          yerelVeyaStatikCal();
        });
        return true;
      }
      yerelVeyaStatikCal();
      return true;
    }

    return tarayiciTtsYedekCal(temiz, o, aktifDil, sesAyar);
  }

  function seslendir(metin, ops) {
    var o = ops || {};
    if (!o.zorla && !ttsAcikMi()) return false;
    var ham = metinTemizle(metin);
    if (!ham) return false;
    var aktifDil = dilOku();
    if (baslatZamanlayici) { clearTimeout(baslatZamanlayici); baslatZamanlayici = null; }
    aktifTtsDurdur();
    var istekId = ttsIstekNo;
    if (aktifDil === "tr") {
      return seslendirHazir(ttsMetinDogallastir(ham, "tr"), o, "tr", istekId, ham);
    }
    metinCevir(ham, aktifDil).then(function (cevrilen) {
      if (istekId !== ttsIstekNo) return;
      var hazirMetin = (aktifDil === "en") ? ttsMetinDogallastir(cevrilen, "en") : metinTemizle(cevrilen);
      seslendirHazir(hazirMetin, o, aktifDil, istekId, ham);
    });
    return true;
  }

  function sayfaOzetiTopla(detay) {
    var d = detay || {};
    var aktifDil = dilOku();
    var yol = String((global.location && global.location.pathname) || "").toLowerCase();
    var host = String((global.location && global.location.hostname) || "").toLowerCase();
    var b = rolBilgisi(rolOku());

    if (aktifDil === "en") {
      if (yol.indexOf("/cihaz/ac40") !== -1) {
        return "Pure tone audiometry console is ready. Start at one kilohertz air conduction, present a tone, and mark the threshold once a response is confirmed.";
      }
      return "Screen ready in " + b.ad + " mode. Choose a module icon to proceed or review the controls below.";
    }

    var ozelRehberler = [
      ["/cihaz/ac40", "Saf ses odyometri konsolu hazır. Başlamak için bin hertz hava yolu uyaranı verip eşiği işaretleyin; ardından sıradaki frekanslara geçebilir, gerekirse maskeli iletime dönebilirsiniz."],
      ["/cihaz/konusma", "Konuşma odyometrisi ekranındasınız. Önce eşik arama için konuşmayı alma eşiğiyle başlayıp ardından kelime tanıma skoruna geçmenizi öneririm."],
      ["/cihaz/ling", "Ling altı doğrulama modülü hazır. Alçak, orta ve tiz bant kazancını kontrol etmek için altı konuşma sesini rastgele sırayla sunup yanıtı kaydedebilirsiniz."],
      ["/cihaz/hood", "Hood maskeleme platosu ekranındasınız. Maskesiz eşiği belirledikten sonra şiddeti kademeli artırarak sabit plato genişliğini bulabilirsiniz."],
      ["/cihaz/sisi", "Kısa artış duyarlılık indeksi testi hazır. Test edilecek frekansta eşik üstü sabit tonu başlatıp küçük artışların fark edilme oranını takip edin."],
      ["/cihaz/rgdt", "Rastgele aralık tespit testi ekranındasınız. Çift uyaranlar arasındaki milisaniye boşluğu daraltarak zamansal çözümleme eşiğine ulaşabilirsiniz."],
      ["/cihaz/snr", "Gürültüde konuşma testi hazır. Sabit gürültü altında konuşma seviyesini ayarlayıp anlama eşiğine ulaşınca sonucu kaydedin."],
      ["/cihaz/abr", "İşitsel beyinsapı yanıtı simülasyonu hazır. Uyaran hızını ve polariteyi seçip klik uyaranla dalga latanslarını gözlemleyebilirsiniz."],
      ["/cihaz/oae", "Otoakustik emisyon taraması hazır. Uyaran frekans çiftini seçip dış tüy hücresi yanıtını ve sinyal gürültü oranını kaydedin."],
      ["/cihaz/assr", "İşitsel kararlı hal yanıtı konsolu hazır. Çoklu frekans taşıyıcılarını seçerek tahmini davranışsal eşiği oluşturabilirsiniz."],
      ["/cihaz/tymp", "Timpanometri ve akustik refleks ekranındasınız. Basınç taramasını başlatarak orta kulak tepe basıncını ve kompliyansı ölçün."],
      ["/cihaz/rem", "Gerçek kulak ölçümü modülü hazır. Açık kulak ve cihazlı kazanç eğrilerini ölçerek hedef formülle uyumu değerlendirin."],
      ["/cihaz/vemp", "Vestibüler miyojenik potansiyel ekranındasınız. Uyaran şiddetini ayarlayıp asimetri oranını ölçüm grafiğinden inceleyin."],
      ["/cihaz/vng", "Videonistagmografi ve kalorik test konsolundasınız. Yön ve sıcaklık uyaranını seçerek nistagmus baskınlığını değerlendirin."],
      ["/cihaz/capd", "Merkezi işitsel işlemleme modülü hazır. Dikotik veya örüntü testini seçip kulaklar arası asimetriyi kaydedin."],
      ["/cihaz/vhit", "Video baş savurma testi hazır. Seçili yarım daire kanalı için baş darbesini uygulayıp kazanç değerini kaydedin."],
      ["/cihaz/tinnitus", "Tinnitus eşleme konsolu hazır. Danışanın çınlamasına en yakın frekans ve şiddeti birlikte belirleyip artık baskılama adımına geçebilirsiniz."],
      ["/cihaz/stenger", "Stenger tek taraflı işitme kontrolü hazır. İki kulağa aynı anda farklı şiddette ton vererek yön algısını doğrulayabilirsiniz."],
      ["/cihaz/ablb", "Fowler alternan dengeleme testi hazır. Referans kulaktaki yüksekliği karşı kulakla eşitleyerek rekrütman varlığını kontrol edin."],
      ["/studyo/rehabilitasyon", "Doğal ses rehabilitasyon konsolu hazır. Yukarıdan bir ses kategorisi seçin, uyaran şiddetini belirleyip Çal düğmesiyle başlatın ve danışan yanıtına göre puanlayın."],
      ["/formuller", "Bilimsel formül kataloğundasınız. Arama kutusundan veya kategori düğmelerinden aradığınız formülü filtreleyip açıklamasını inceleyebilirsiniz."],
      ["/ayarlar", "Ayarlar sayfasındasınız. Tema, dil, osiloskop görünümü, ses seviyesi ve yedekleme tercihlerinizi buradan düzenleyip kaydedebilirsiniz."],
      ["/lisans", "Lisans ve aktivasyon ekranındasınız. Donanım kimlik kodunuzu kontrol edip lisans anahtarınızı buradan etkinleştirebilirsiniz."],
      ["/sozlesme", "Sözleşmeler ve veri koruma ekranındasınız. İlgili sekmeyi seçip onay kutusunu işaretleyerek kaydınızı tamamlayabilirsiniz."],
      ["/uye-roller", "Üye ve rol profilleri ekranındasınız. Çalışma biçiminize uygun rol kartını seçerek sistem yönlendirmesini özelleştirebilirsiniz."]
    ];

    for (var i = 0; i < ozelRehberler.length; i++) {
      if (yol.indexOf(ozelRehberler[i][0]) !== -1) {
        return ozelRehberler[i][1];
      }
    }

    if (host.indexOf("kasa.") !== -1 || document.getElementById("kasaBarAlt")) {
      if (yol.indexOf("lisans.html") !== -1) {
        return "Cihaz donanım kimliği ve lisans aktivasyonu ekranındasınız. Gmail ve WhatsApp bilginizi kaydedip tek tık onay talebi oluşturabilir veya aktivasyon koduyla kilidi açabilirsiniz.";
      }
      if (yol.indexOf("yedek.html") !== -1) {
        return "Şifreli yedekleme ekranındasınız. Kişisel Google Drive hesabınıza yedek alabilir veya cihazınıza şifreli dosya indirebilirsiniz.";
      }
      if (yol.indexOf("ayarlar.html") !== -1) {
        return "Kasa ayarları ekranındasınız. Tema, dil, osiloskop görünümü ve ses seviyesini buradan düzenleyebilirsiniz.";
      }
      return "Kasa defteri hazır. Net bakiyeyi inceleyebilir, Yeni İşlem düğmesiyle kayıt ekleyebilir veya alt kartlardan lisans ve yedekleme ekranlarına geçebilirsiniz.";
    }

    if (yol.indexOf("/cihaz/") !== -1) {
      return "Klinik cihaz konsolu hazır. Uyaran parametrelerini ayarlayıp ölçümü başlatın; ardından sonucu grafik ekranından inceleyip vaka koduna kaydedebilirsiniz.";
    }

    var baslik = metinTemizle(d.baslik || (document.querySelector(".nx-a5-brand") || {}).textContent || "Ekran");
    if (global.NexTRUslupMotoru && global.NexTRUslupMotoru.istatistik && global.NexTRUslupMotoru.istatistik().hazir) {
      return global.NexTRUslupMotoru.uret(null, { ekran: baslik, cihaz: baslik, durum: "aktif" });
    }
    var uslup = uslupOku();
    if (uslup === "kisa") {
      return baslik + " ekranı hazır (" + b.ad + ").";
    }
    if (uslup === "egitici") {
      return baslik + " ekranı " + b.ad + " modunda hazır. " + b.ipucu + " Adım adım ilerlemek için ilgili kontrol butonunu seçin.";
    }
    if (baslik.toLowerCase().indexOf("nextr.tr") !== -1) {
      return "Ana portal hazır. Çalışmak istediğiniz proje simgesini seçerek alt modülleri açabilir, ardından istediğiniz ekrana doğrudan geçebilirsiniz.";
    }
    return baslik + " ekranı hazır. Maestro " + b.ad + " modu etkin: " + b.ipucu + " İsterseniz ilgili seçeneğe dokunarak sıradaki adımı başlatabilirsiniz.";
  }

  function ekranYorumla(detay, ops) {
    var o = ops || {};
    if (!o.zorla && !ttsAcikMi()) return false;
    if (!o.zorla && o.otomatik && !otoYorumAcikMi()) return false;
    return seslendir(sayfaOzetiTopla(detay), o);
  }

  function etkilesimYorumOlaylariniBagla() {
    if (global.__nxUstBarDinleyiciHazir) return;
    global.__nxUstBarDinleyiciHazir = true;

    var sonMaskeUyarisi = false;
    var sonKonforUyarisi = false;

    function ilkEtkilesimSesAc() {
      if (barAudioCtx && barAudioCtx.state === "suspended" && typeof barAudioCtx.resume === "function") {
        try { barAudioCtx.resume(); } catch (_) {}
      }
      if (evSplCtx && evSplCtx.state === "suspended" && typeof evSplCtx.resume === "function") {
        try { evSplCtx.resume(); } catch (_) {}
      }
    }
    document.addEventListener("pointerdown", ilkEtkilesimSesAc, { passive: true });
    document.addEventListener("keydown", ilkEtkilesimSesAc, { passive: true });

    global.addEventListener("nx-ekran-degisti", function (ev) {
      if (!ttsAcikMi() || !otoYorumAcikMi()) return;
      ekranYorumla(ev && ev.detail ? ev.detail : null, { otomatik: true });
    });

    var SIMGE_ANLATIM = {
      odyoloji: "İşitme testleri, klinik cihazlar ve doğal ses rehabilitasyonu araçları burada; başlamak istediğiniz bölümü açabilirsiniz.",
      kasa: "Çoklu dövizli gelir gider takibi, dönem analizleri ve şifreli yedekleme araçları hazır.",
      formuller: "Fourier analizleri ve bin sekiz yüz on dokuz bilimsel formül kataloğu tek ekranda incelenebilir.",
      satis: "Lisans paketlerini, sipariş defterini ve mesafeli satış koşullarını buradan yönetebilirsiniz.",
      sistem: "Üye rolleri, sözleşmeler, lisans aktivasyonu ve genel ayarlar bu grupta toplanmıştır.",
      mt5: "Pisagor işlem köprüsü, on üç parite durumu ve risk koruma araçları incelenmeye hazır.",
      kripto: "Kripto piyasa rejimi, hacim takibi ve alarm defteri ekranına buradan geçebilirsiniz.",
      iddaa: "Olasılık kalibrasyonu ve sayfalı kupon defterini incelemek için modülü açabilirsiniz.",
      tjk: "Hipodrom, pist ve yarış analiz skorlama araçları burada.",
      esp: "Kapalı ağdaki donanım düğümlerini ve sensör ölçümlerini bu ekrandan izleyebilirsiniz.",
      yolar: "Çift kamera sürüş desteği ve sesli yol kopilotu ekranı hazır.",
      "whatsapp-ai": "WhatsApp köprü durumu, kurallar ve onaylı yanıt kuyruğunu buradan kontrol edebilirsiniz.",
      whatsapp: "WhatsApp köprü durumu, kurallar ve onaylı yanıt kuyruğunu buradan kontrol edebilirsiniz."
    };

    global.addEventListener("nx-simge-secildi", function (ev) {
      if (!ttsAcikMi() || !otoYorumAcikMi()) return;
      var oge = ev && ev.detail ? ev.detail.oge : null;
      if (!oge) return;
      var kid = String(oge.id || "").toLowerCase();
      var metin = SIMGE_ANLATIM[kid] || metinTemizle(oge.aciklama || oge.baslik || oge.alt || oge.kisa || "");
      if (metin) seslendir(metin);
    });

    document.addEventListener("click", function (ev) {
      if (!ttsAcikMi()) return;
      var t = ev.target;
      if (!t || !t.closest) return;
      if (t.closest("#nxBarSesBtn, #btnTon, #btnTetik, #btnRehCal, #btnRehDurdur")) return;
      if (t.closest(".nx-ico-tile, .nx-ico-detay")) return;

      var rolBtn = t.closest(".nx-kc-rol-btn");
      if (rolBtn) {
        if (klikZamanlayici) clearTimeout(klikZamanlayici);
        klikZamanlayici = setTimeout(function () {
          var b = rolBilgisi(rolOku());
          seslendir("Maestro " + b.ad + " modu etkinleştirildi. " + b.ipucu);
        }, 90);
        return;
      }

      if (t.closest("#nxBarTemaBtn")) {
        if (klikZamanlayici) clearTimeout(klikZamanlayici);
        klikZamanlayici = setTimeout(function () {
          seslendir(aktifTemaOku() === "dark" ? "Karanlık tema etkinleştirildi; düşük ışıklı ortam için göz konforu sağlandı." : "Aydınlık tema etkinleştirildi.");
        }, 90);
        return;
      }

      if (t.closest("#nxBarYardimBtn")) {
        if (klikZamanlayici) clearTimeout(klikZamanlayici);
        klikZamanlayici = setTimeout(function () {
          ekranYorumla(null, { zorla: true });
        }, 90);
        return;
      }

      if (t.closest("#nxBarSohbetBtn, #nxKonusanCizgiBar, #nxBarMikBtn, #nxBarCikisBtn")) {
        if (bekleyenYorum) {
          seslendir(bekleyenYorum);
        } else if (t.closest("#nxKonusanCizgiBar, #nxBarSohbetBtn")) {
          var drw = document.getElementById("nxBarDrawer");
          if (drw && !drw.hidden) seslendir("Maestro " + rolBilgisi(rolOku()).ad + " sohbet paneli açık. Soru veya komutunuzu yazabilirsiniz.");
        }
        return;
      }

      /* Anlamlı klinik ve uygulama eylem butonları — sayı tekrarı yok, sıradaki adımı önerir */
      var btn = t.closest("button");
      if (btn) {
        var bid = btn.id || "";
        if (bid === "btnIsaretle") {
          seslendir("Eşik noktası odyograma eklendi. Şimdi sıradaki test frekansına geçip aynı adımı tekrarlayabilirsiniz.");
          return;
        }
        if (bid === "btnGrafikAc") {
          seslendir("Canlı grafik ekranı açıldı. İşaretlediğiniz eğrileri karşılaştırabilir veya kontrol ekranına dönebilirsiniz.");
          return;
        }
        if (bid === "btnKontrolDon") {
          seslendir("Kontrol paneline dönüldü. Kaldığınız frekanstan uyaran sunmaya devam edebilirsiniz.");
          return;
        }
        if (bid === "btnBazKaydet") {
          seslendir("Başlangıç ölçümü baz katman olarak kaydedildi. Karşılaştırma için Önce Sonra Katmanı seçeneğini açabilirsiniz.");
          return;
        }
        if (bid === "btnTemizle") {
          sonMaskeUyarisi = false;
          sonKonforUyarisi = false;
          seslendir("Grafik temizlendi. Bin hertz hava yolu eşik aramasıyla yeni ölçümü başlatabilirsiniz.");
          return;
        }
        if (bid === "nxOlcumKaydetBtn") {
          seslendir("Ölçüm sonucu vaka koduna kaydedildi. İsterseniz kayıt listesinden inceleyebilir veya dışa aktarabilirsiniz.");
          return;
        }
        if (bid === "btnPortalKaydet" || bid === "btnSudAyarKaydet" || bid === "btnKasaSave") {
          seslendir("Ayarlarınız güvenle kaydedildi.");
          return;
        }
      }

      /* Maskeli iletim seçildiğinde bilgilendirici yönlendirme */
      var opt = t.closest(".nx-gs-opt");
      if (opt) {
        var sel = opt.closest("#acCondSel");
        var val = opt.getAttribute("data-value") || "";
        if (sel && (val === "AC_M" || val === "BC_M")) {
          seslendir("Maskeli iletim yolu seçildi. Plato yöntemine göre sabit aralık yakaladığınızda eşiği işaretleyebilirsiniz.");
        }
        return;
      }

      if (bekleyenYorum) {
        seslendir(bekleyenYorum);
      }
    });

    document.addEventListener("change", function (ev) {
      if (!ttsAcikMi()) return;
      var el = ev.target;
      if (!el) return;
      if (el.type === "checkbox") {
        if (el.id === "chkAcMercek") {
          seslendir(el.checked ? "Pasif akustik mercek takılı durumu açıldı. Kazanımı görmek için baz katmanla karşılaştırmanızı öneririm." : "Pasif akustik mercek katmanı kapatıldı.");
          return;
        }
        if (el.id === "chkAcNr") {
          seslendir(el.checked ? "Yanıt yok durumu işaretlendi; bu frekans duyulmadı olarak kaydedilecek." : "Yanıt yok işareti kaldırıldı.");
          return;
        }
        if (el.id === "chkAcKatman") {
          seslendir(el.checked ? "Önce ve sonra katmanı açıldı; grafik ekranından önceki ölçümle farkı görebilirsiniz." : "Önce ve sonra katmanı kapatıldı.");
          return;
        }
        return;
      }

      if (el.type === "range" && el.closest && el.closest("#acKnobHost, #devKnobHost")) {
        var v = Number(el.value);
        var condOpt = document.querySelector("#acCondSel .nx-gs-opt.is-selected");
        var condVal = condOpt ? (condOpt.getAttribute("data-value") || "AC") : "AC";
        if (v >= 85) {
          if (!sonKonforUyarisi) {
            sonKonforUyarisi = true;
            seslendir("Yüksek şiddet düzeyindesiniz. Danışan konforu ve güvenliği için uyaranı kısa aralıklarla vermenizi öneririm.");
          }
        } else {
          if (v < 80) sonKonforUyarisi = false;
          if (condVal === "AC" && v >= 40) {
            if (!sonMaskeUyarisi) {
              sonMaskeUyarisi = true;
              seslendir("Kulaklar arası zayıflama sınırına gelindi. Çapraz duyumu önlemek için karşı kulağa maskeleme değerlendirmenizi öneririm.");
            }
          } else if (v < 35) {
            sonMaskeUyarisi = false;
          }
        }
      }
    });
  }

  function ttsAyarla(acik) {
    try { global.localStorage.setItem(TTS_ANAHTAR, acik ? "1" : "0"); } catch (_) {}
    cerezYaz(TTS_ANAHTAR, acik ? "1" : "0");
    var btn = document.getElementById("nxBarSesBtn");
    if (btn) btn.classList.toggle("is-active", acik);
    if (!acik) {
      bekleyenYorum = "";
      aktifTtsDurdur();
    } else {
      ekranYorumla(null, { zorla: true });
    }
  }

  function aktifTemaOku() {
    if (global.NexTRTema && typeof global.NexTRTema.oku === "function") return global.NexTRTema.oku();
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
    var en = dilOku() === "en";
    if (svg) svg.innerHTML = karanlik ? IKONLAR.gunes : IKONLAR.ay;
    if (lbl) lbl.textContent = karanlik ? (en ? "Light" : "Aydınlık") : (en ? "Dark" : "Karanlık");
    btn.title = karanlik ? "Aydınlık Temaya Geç" : "Karanlık Temaya Geç";
    btn.classList.toggle("is-active", karanlik);
  }

  function ayarlarAdresiniBul() {
    if (global.NX_AYARLAR_URL) return global.NX_AYARLAR_URL;
    var host = (location.hostname || "").toLowerCase();
    if (host.indexOf("kasa.") !== -1 || document.getElementById("kasaBarAlt")) return "ayarlar.html";
    return "/ayarlar/index.html";
  }

  function cevirmeSonucu(metin) {
    var q = String(metin || "").trim().toLowerCase();
    var rol = rolBilgisi(rolOku());
    var k = global.NX_AI_KONTROL || null;
    if (!q) return "";

    if (q.indexOf("karanl") !== -1 || q.indexOf("koyu") !== -1) {
      if (aktifTemaOku() !== "dark") temaDegistir();
      return "Tema Karanlık görünüme alındı.";
    }
    if (q.indexOf("aydın") !== -1 || q.indexOf("açık tema") !== -1) {
      if (aktifTemaOku() !== "light") temaDegistir();
      return "Tema Aydınlık görünüme alındı.";
    }
    if (q.indexOf("akademisyen") !== -1) { rolAyarla("akademisyen"); return "Maestro Akademisyen modu etkinleştirildi."; }
    if (q.indexOf("öğrenci") !== -1 || q.indexOf("ogrenci") !== -1) { rolAyarla("ogrenci"); return "Maestro Öğrenci modu etkinleştirildi."; }
    if (q.indexOf("danışan") !== -1 || q.indexOf("danisan") !== -1) { rolAyarla("danisan"); return "Maestro Danışan modu etkinleştirildi."; }
    if (q.indexOf("odyolog") !== -1 && q.indexOf("mod") !== -1) { rolAyarla("odyolog"); return "Maestro Odyolog modu etkinleştirildi."; }

    if (k && typeof k.komut === "function") {
      var yanit = k.komut(q, rol.id);
      if (yanit) return yanit;
    }

    if (q.indexOf("ayar") !== -1) {
      var u = ayarlarAdresiniBul();
      if (u === "#secVault" && typeof global.switchScreen === "function") global.switchScreen("vault");
      else location.href = u;
      return "Ayarlar sayfasına geçiliyor.";
    }
    if (q.indexOf("kayıt") !== -1 && document.getElementById("btnOlcumKaydet")) {
      document.getElementById("btnOlcumKaydet").click();
      return "Aktif ölçüm sonucu vaka arşivine kaydedildi.";
    }
    if (q.indexOf("geri") !== -1) {
      geriGit();
      return "Önceki ekrana dönülüyor.";
    }
    if (q.indexOf("ana") !== -1 || q.indexOf("portal") !== -1) {
      tekilAnaCalistir();
      return "nextr.tr ana sayfasına geçiliyor.";
    }

    var baslik = (document.querySelector(".nx-a5-brand") || {}).textContent || document.title;
    var lcd = (document.getElementById("lcdDeger") || document.getElementById("rehLcdDeger") || {}).textContent || "";
    return "Maestro (" + rol.ad + ") · " + baslik + (lcd ? " [" + lcd + "]" : "") +
      ". Komutlar: 'frekans 2000', 'şiddet 40', 'sağ kulak', 'tonu aç', 'tonu kapat', 'eşiği işaretle', 'doğrula', 'ölçümü kaydet'.";
  }

  function cekmeceSagla() {
    var drw = document.getElementById("nxBarDrawer");
    if (drw) return drw;
    var kc = document.getElementById("nxKonusanCizgiBar");
    var referans = kc || document.querySelector(".nx-a5-bar");
    if (!referans || !referans.parentNode) return null;
    drw = document.createElement("section");
    drw.id = "nxBarDrawer";
    drw.className = "nx-tool-drawer";
    drw.hidden = true;
    drw.setAttribute("aria-live", "polite");
    referans.parentNode.insertBefore(drw, referans.nextSibling);
    return drw;
  }

  function cekmeceKapat() {
    var drw = document.getElementById("nxBarDrawer");
    if (drw) drw.hidden = true;
    ["nxBarSohbetBtn", "nxBarYardimBtn", "nxBarAciklamaBtn", "nxBarCikisBtn"].forEach(function (id) {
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

    var rol = rolBilgisi(rolOku());
    var rolButonlari = ROLLER.map(function (r) {
      return '<button type="button" class="nx-kc-rol-btn' + (r.id === rol.id ? ' is-active' : '') + '" data-rol="' + r.id + '">' + r.ad + '</button>';
    }).join("");

    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong id="nxSohbetRolBaslik">Maestro Odyolog AI · ' + htmlKacis(rol.ad) + ' Modu</strong>' +
        '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<div class="nx-kc-roles" role="group" aria-label="Maestro Modları">' + rolButonlari + '</div>' +
          '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">Kapat</button>' +
        '</div>' +
      '</div>' +
      '<div class="nx-tool-chat-log" id="nxChatLog">Komut yazın, mikrofona basın veya alttaki seçenekleri seçin.</div>' +
      '<form class="nx-tool-chat-form" id="nxChatForm">' +
        '<input type="text" class="nx-a5-input" id="nxChatInput" placeholder="Örn: frekans 2000, şiddet 35, tonu aç, eşiği işaretle, doğrula..." autocomplete="off">' +
        '<button type="submit" class="nx-a5-btn">Gönder</button>' +
      '</form>' +
      '<div class="nx-quick-row">' +
        '<button type="button" class="nx-a5-btn" data-ai-cmd="tonu aç">Tonu Başlat</button>' +
        '<button type="button" class="nx-a5-btn" data-ai-cmd="tonu kapat">Tonu Durdur</button>' +
        '<button type="button" class="nx-a5-btn" data-ai-cmd="eşiği işaretle">Eşiği İşaretle</button>' +
        '<button type="button" class="nx-a5-btn" data-ai-cmd="doğrula">Doğrula &amp; Öneri</button>' +
        '<button type="button" class="nx-a5-btn" data-ai-cmd="ölçümü kaydet">Ölçümü Kaydet</button>' +
      '</div>';

    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
    drw.querySelectorAll(".nx-kc-rol-btn").forEach(function (rb) {
      rb.addEventListener("click", function () { rolAyarla(rb.getAttribute("data-rol")); });
    });

    var inp = document.getElementById("nxChatInput");
    var logEl = document.getElementById("nxChatLog");

    function gonder(girdi) {
      var soru = String(girdi || "").trim();
      if (!soru) return;
      logEl.innerHTML += '<div><strong>Siz:</strong> ' + htmlKacis(soru) + '</div>';
      var yanit = cevirmeSonucu(soru);
      logEl.innerHTML += '<div><strong>Maestro:</strong> ' + htmlKacis(yanit) + '</div>';
      logEl.scrollTop = logEl.scrollHeight;
      seslendir(yanit);
    }

    drw.querySelectorAll("[data-ai-cmd]").forEach(function (qb) {
      qb.addEventListener("click", function () { gonder(qb.getAttribute("data-ai-cmd")); });
    });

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
    var rol = rolBilgisi(rolOku());
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Sayfa Rehberi — ' + htmlKacis(baslik) + '</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">Kapat</button>' +
      '</div>' +
      '<div style="font-size:12.5px;line-height:1.5;">' +
        (alt ? '<p style="margin:0 0 6px;">' + htmlKacis(alt) + '</p>' : '') +
        '<p style="margin:0;">Konuşan Çizgi yalnızca ses/mikrofon aktifken gerçek dalga gösterir; tıklandığında Maestro AI (' + htmlKacis(rol.ad) + ') açılır.</p>' +
      '</div>';
    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
  }

  function sayfaAciklamaMetniHazirla() {
    var yol = String((global.location && global.location.pathname) || "/").toLowerCase();
    var baslik = String((document.querySelector(".nx-a5-brand, h1") || {}).textContent || document.title || "Ekran").trim();
    var alt = String((document.querySelector(".nx-a5-subtitle, .nx-a5-sub") || {}).textContent || "").trim();
    var harita = [
      ["/ayarlar/maestro", "Konuşan Maestro AI seslendirme motoru, ses hızı, sağlayıcı API anahtarı ve konuşma üslubunu yönetir."],
      ["/ayarlar/diller", "Tüm portal, cihaz ve Maestro AI seslendirme metinleri için 25 dil arasında anlık geçiş sağlar."],
      ["/ayarlar", "Site geneli görünüm teması (Aydınlık, Karanlık, Renkli, Dokulu), konuşan çizgi ve ses/dokunsal ayarları belirler."],
      ["/kasa", "Gelir, gider, tahsilat ve günlük kasa akışını tek ekranda özetler; lisans ve yedek ekranlarına bağlanır."],
      ["/mt5", "MetaTrader 5 canlı köprü durumu, AMA H4 (50/400) backtest sonuçları, Spread/Swap kalkanı ve açık pozisyonları sunar."],
      ["/kripto", "Kripto piyasa taraması ve sinyal takip ekranıdır."],
      ["/iddaa", "İddaa maç bülteni analizi ve kupon/tahmin akışını yönetir."],
      ["/tjk", "TJK yarış programı ve istatistik ekranıdır."],
      ["/esp", "ESP donanım düğümleri, telemetri ve akıllı kontrol modülüdür."],
      ["/yolar", "YolAR saha ve görsel yönlendirme modülüdür."],
      ["/whatsapp", "WhatsApp mesaj köprüsü ve otomatik yanıt akışını yönetir."],
      ["/formul", "Klinik ve akustik formül hesaplamalarını tek ekranda etkileşimli olarak sunar."],
      ["/cihaz/kayitlar", "Kaydedilen tüm cihaz ölçümlerini vaka bazında listeler, JSON/CSV dışa aktarır ve veritabanı ile eşitler."],
      ["/vakalar", "Klinik vaka kodlarını ve vaka geçmişini yönetir."],
      ["/akademi", "Odyoloji eğitim materyalleri ve OSCE değerlendirme senaryolarını içerir."],
      ["/sozlesme", "KVKK aydınlatma metni ve kullanım sözleşmelerini sunar."],
      ["/uye", "Üye profilleri, iletişim doğrulama ve rol yetkilerini düzenler."],
      ["/sistem", "Sistem mimarisi, servis sağlığı ve modül bağlantı durumunu gösterir."]
    ];
    var detay = "";
    for (var i = 0; i < harita.length; i++) {
      if (yol.indexOf(harita[i][0]) !== -1) {
        detay = harita[i][1];
        break;
      }
    }
    if (!detay) {
      if (anaSayfaMi(document.querySelector(".nx-a5-bar-sag"))) {
        detay = odyolojiHostMu()
          ? "Sudeloji Klinik Odyoloji platformunun ana giriş ekranıdır. Klinik cihazlara, eğitim modüllerine ve sistem ayarlarına tek dokunuşla geçilir."
          : "nextr.tr dijital ekosisteminin ana ekranıdır. Odyoloji, Kasa, Satış, Projeler, Ayarlar ve Favoriler gruplarına buradan erişilir.";
      } else {
        detay = alt || "Bu ekran ilgili modülün tüm kontrol, izleme ve işlem araçlarını A5 tek ekran standardında sunar.";
      }
    }
    var adimlar = [
      "Ana gruptaki simge kutularına dokunarak ilgili araca veya alt sayfaya geçebilirsiniz; sırayı sürükleyip bırakarak özelleştirebilirsiniz.",
      "Üst bardaki Geri ve Ana Sayfa simgeleriyle gezinir, Açıklama simgesiyle bu rehberi her ekranda yeniden açabilirsiniz.",
      "Yapılan tema, dil, ses ve ölçüm değişiklikleri otomatik kaydedilir; yerel Python veya tünel köprüsü aktifken saf değerler veritabanına yazılır."
    ];
    return { baslik: baslik, alt: alt, detay: detay, adimlar: adimlar };
  }

  function aciklamaAc() {
    var cihazAciklama = document.getElementById("paneAciklama");
    var cihazBtn = document.getElementById("nxBarAciklamaBtn");
    if (cihazAciklama && typeof global.switchPane === "function") {
      cekmeceKapat();
      var suAnAcik = !cihazAciklama.hidden && cihazAciklama.classList.contains("is-active");
      global.switchPane(suAnAcik ? "kontrol" : "aciklama");
      if (cihazBtn) cihazBtn.classList.toggle("is-active", !suAnAcik);
      return;
    }
    var drw = cekmeceSagla();
    if (!drw) return;
    if (!drw.hidden && drw.getAttribute("data-mod") === "aciklama") { cekmeceKapat(); return; }
    cekmeceKapat();
    drw.setAttribute("data-mod", "aciklama");
    drw.hidden = false;
    if (cihazBtn) cihazBtn.classList.add("is-active");
    var info = sayfaAciklamaMetniHazirla();
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Sayfa Açıklaması — ' + htmlKacis(info.baslik) + '</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">Kapat</button>' +
      '</div>' +
      '<div style="font-size:12.5px;line-height:1.52;display:grid;gap:6px;">' +
        (info.alt ? '<div style="color:var(--nx-muted);">' + htmlKacis(info.alt) + '</div>' : '') +
        '<div><strong>Tanım &amp; Amaç:</strong> ' + htmlKacis(info.detay) + '</div>' +
        '<ul style="margin:0;padding-left:18px;color:var(--nx-text-2);">' +
          info.adimlar.map(function (a) { return '<li>' + htmlKacis(a) + '</li>'; }).join("") +
        '</ul>' +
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
    var hedefUrl = anaPortalAdresiBul();
    var hedefAd = "nextr.tr ana sayfası";
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Güvenli Oturum Çıkışı</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">İptal</button>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<span style="font-size:12.5px;">Geçici oturum önbelleği temizlenecek ve <strong>' + htmlKacis(hedefAd) + '</strong> ekranına dönülecektir. Yerel kayıtlı verileriniz korunur.</span>' +
        '<button type="button" class="nx-a5-btn" id="nxOnayCikisBtn">Çıkışı Onayla</button>' +
      '</div>';
    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
    document.getElementById("nxOnayCikisBtn").addEventListener("click", function () {
      try { global.sessionStorage.clear(); } catch (_) {}
      ustPencereyeGit(hedefUrl);
    });
  }

  function mikrofonKapat() {
    dinliyorMu = false;
    var btn = document.getElementById("nxBarMikBtn");
    if (btn) btn.classList.remove("is-active");
    if (global.NexTRSesMotoru && typeof global.NexTRSesMotoru.mikrofonKes === "function") {
      global.NexTRSesMotoru.mikrofonKes();
    }
    mikAnalyser = null;
    if (mikStream) {
      try { mikStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
      mikStream = null;
    }
  }

  function ekranSesiDestekliMi() {
    try {
      var ua = String((global.navigator && global.navigator.userAgent) || "");
      if (/Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(ua)) return false;
      if (global.navigator && global.navigator.maxTouchPoints > 1 && /Macintosh|Mac OS/i.test(ua)) return false;
      return Boolean(global.navigator && global.navigator.mediaDevices && typeof global.navigator.mediaDevices.getDisplayMedia === "function");
    } catch (_) {
      return false;
    }
  }

  function cikisDinleDurum() {
    return Boolean(cikisStream && cikisAnalyser);
  }

  function cikisDinleDurdur() {
    if (cikisSource) {
      try { cikisSource.disconnect(); } catch (_) {}
      cikisSource = null;
    }
    if (cikisAnalyser) {
      try { cikisAnalyser.disconnect(); } catch (_) {}
      cikisAnalyser = null;
    }
    if (cikisStream) {
      try { cikisStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
      cikisStream = null;
    }
    try { global.dispatchEvent(new CustomEvent("nx-cikis-dinle-degisti", { detail: { aktif: false } })); } catch (_) {}
    return false;
  }

  function cikisDinleBaslat() {
    if (!ekranSesiDestekliMi()) {
      return Promise.resolve({ ok: false, neden: "mobil_kisit" });
    }
    cikisDinleDurdur();
    return global.navigator.mediaDevices.getDisplayMedia({ audio: true, video: true }).then(function (stream) {
      var videoIzleri = stream.getVideoTracks ? stream.getVideoTracks() : [];
      for (var i = 0; i < videoIzleri.length; i++) {
        try { videoIzleri[i].stop(); } catch (_) {}
        try { stream.removeTrack(videoIzleri[i]); } catch (_) {}
      }
      var sesIzleri = stream.getAudioTracks ? stream.getAudioTracks() : [];
      if (!sesIzleri.length) {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        return { ok: false, neden: "ses_secilmedi" };
      }
      barTtsAnalyserAl();
      if (!barAudioCtx) {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        return { ok: false, neden: "ctx_yok" };
      }
      var sesAkis = new global.MediaStream(sesIzleri);
      cikisStream = sesAkis;
      cikisSource = barAudioCtx.createMediaStreamSource(sesAkis);
      cikisAnalyser = barAudioCtx.createAnalyser();
      cikisAnalyser.fftSize = 512;
      cikisAnalyser.smoothingTimeConstant = 0.65;
      cikisSource.connect(cikisAnalyser);
      for (var j = 0; j < sesIzleri.length; j++) {
        sesIzleri[j].onended = function () { cikisDinleDurdur(); };
      }
      try { global.dispatchEvent(new CustomEvent("nx-cikis-dinle-degisti", { detail: { aktif: true } })); } catch (_) {}
      return { ok: true };
    }).catch(function () {
      cikisDinleDurdur();
      return { ok: false, neden: "izin_reddedildi" };
    });
  }

  function mikrofonTetikle() {
    var btn = document.getElementById("nxBarMikBtn");
    if (dinliyorMu) {
      if (aktifTanima) { try { aktifTanima.stop(); } catch (_) {} }
      mikrofonKapat();
      return;
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
        mikStream = stream;
        if (global.NexTRSesMotoru && typeof global.NexTRSesMotoru.mikrofonBagla === "function") {
          mikAnalyser = global.NexTRSesMotoru.mikrofonBagla(stream);
        }
      }).catch(function () {});
    }

    if (!KONUSMA_TANIMA) {
      sohbetAc();
      var logEl = document.getElementById("nxChatLog");
      if (logEl) logEl.innerHTML += '<div><strong>Bilgi:</strong> Konuşma tanıma desteklenmiyorsa komutları yazabilirsiniz.</div>';
      return;
    }

    try {
      aktifTanima = new KONUSMA_TANIMA();
      aktifTanima.lang = dilBcp47Bul(dilOku());
      aktifTanima.interimResults = false;
      aktifTanima.maxAlternatives = 1;
      dinliyorMu = true;
      if (btn) btn.classList.add("is-active");
      aktifTanima.onresult = function (ev) {
        var metin = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : "";
        mikrofonKapat();
        if (metin) sohbetAc(metin);
      };
      aktifTanima.onerror = mikrofonKapat;
      aktifTanima.onend = mikrofonKapat;
      aktifTanima.start();
    } catch (_) {
      mikrofonKapat();
    }
  }

  function odyolojiHostMu() {
    var host = String((global.location && global.location.hostname) || "").toLowerCase();
    return host === "odyoloji.nextr.tr" || host === "sudeloji.nextr.tr";
  }

  function anaPortalAdresiBul() {
    var host = String((global.location && global.location.hostname) || "").toLowerCase();
    if (host === "nextr.tr" || host.slice(-9) === ".nextr.tr") {
      return "https://nextr.tr/?ana=1";
    }
    return "/?ana=1";
  }

  function kokYolSayfasiMi() {
    var yol = String((global.location && global.location.pathname) || "/");
    return yol === "/" || /^\/index\.html$/i.test(yol);
  }

  function portalKokSayfasiMi() {
    var host = String((global.location && global.location.hostname) || "").toLowerCase();
    if (!kokYolSayfasiMi()) return false;
    if (odyolojiHostMu()) return false;
    if (host === "kasa.nextr.tr" || host.indexOf("kasa.") === 0 || document.getElementById("kasaBarAlt")) return false;
    return true;
  }

  function menuDurumlariniTemizle() {
    try {
      for (var i = global.localStorage.length - 1; i >= 0; i--) {
        var k = global.localStorage.key(i);
        if (k && k.indexOf("nx_menu_durum:") === 0) {
          global.localStorage.removeItem(k);
        }
      }
    } catch (_) {}
  }

  function tekilAnaCalistir(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    if (ev && ev.stopPropagation) ev.stopPropagation();
    menuDurumlariniTemizle();
    if (portalKokSayfasiMi() && typeof global.__nxAktifSimgeAna === "function") {
      global.__nxAktifSimgeAna();
      return;
    }
    ustPencereyeGit(anaPortalAdresiBul());
  }

  function navButonGizle(el, gizle) {
    if (!el) return;
    el.hidden = Boolean(gizle);
    el.style.display = gizle ? "none" : "";
  }

  function geriGit() {
    if (global.history && global.history.length > 1 && document.referrer) {
      try {
        var refHost = new URL(document.referrer).hostname.toLowerCase();
        var curHost = String(global.location.hostname || "").toLowerCase();
        if (odyolojiHostMu()) {
          if (refHost === "odyoloji.nextr.tr" || refHost === "sudeloji.nextr.tr") {
            global.history.back();
            return;
          }
        } else if (refHost === curHost || refHost.indexOf("nextr.tr") !== -1) {
          global.history.back();
          return;
        }
      } catch (_) {}
    }
    if (odyolojiHostMu() && !kokYolSayfasiMi()) {
      ustPencereyeGit("https://odyoloji.nextr.tr/");
      return;
    }
    ustPencereyeGit(anaPortalAdresiBul());
  }

  function anaButonuVarMi(nav) {
    if (!nav) return false;
    var linkler = nav.querySelectorAll("a, button");
    for (var i = 0; i < linkler.length; i++) {
      var metin = String(linkler[i].textContent || "").trim().toLowerCase();
      var baslik = String(linkler[i].title || linkler[i].getAttribute("aria-label") || "").toLowerCase();
      if (metin === "ana sayfa" || metin === "ana" || metin === "home" || baslik.indexOf("ana sayfa") !== -1 || linkler[i].id === "nxBarAnaBtn" || linkler[i].getAttribute("data-nx-ana") === "1") {
        return true;
      }
    }
    return false;
  }

  function ayarSayfasiMi() {
    var yol = String((global.location && global.location.pathname) || "").toLowerCase();
    return yol.indexOf("/ayarlar") !== -1 || /\/(?:ayarlar|diller|maestro)\.html$/i.test(yol);
  }

  function ayarAltSayfasiMi() {
    var yol = String((global.location && global.location.pathname) || "").toLowerCase();
    if (/\/(?:diller|maestro)\.html$/i.test(yol)) return true;
    return yol.indexOf("/ayarlar/") !== -1 && !/\/ayarlar\/(?:index\.html)?$/i.test(yol);
  }

  function ayarUstAdresiBul() {
    var host = String((global.location && global.location.hostname) || "").toLowerCase();
    var yol = String((global.location && global.location.pathname) || "").toLowerCase();
    if (host.indexOf("kasa.") !== -1 || document.getElementById("kasaBarAlt") || /\/(?:ayarlar|diller|maestro)\.html$/i.test(yol)) {
      return "ayarlar.html";
    }
    if (host.indexOf("odyoloji.") !== -1) {
      return "/ayarlar/index.html";
    }
    return "../index.html";
  }

  function geriButonuVarMi(nav) {
    if (!nav) return false;
    var linkler = nav.querySelectorAll("a, button");
    for (var i = 0; i < linkler.length; i++) {
      var metin = String(linkler[i].textContent || "").trim().toLowerCase();
      if (linkler[i].id === "nxBarGeriBtn" || linkler[i].getAttribute("data-nx-geri") === "1" || metin === "geri" || metin === "← geri") {
        return true;
      }
    }
    return false;
  }

  function mevcutLinkleriNormalizeEt(nav) {
    var linkler = Array.prototype.slice.call(nav.querySelectorAll("a, button"));
    var isAna = anaSayfaMi(nav);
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
      var hamMetin = (sp ? sp.textContent : el.textContent || "").trim();
      var altMetin = hamMetin.toLowerCase();
      var baslik = String(el.title || el.getAttribute("aria-label") || "").toLowerCase();
      if (altMetin === "geri" || altMetin === "← geri" || baslik.indexOf("geri") !== -1 || el.id === "nxBarGeriBtn" || el.id === "btnCihazGeri" || el.getAttribute("data-nx-geri") === "1") {
        if (isAna) {
          el.remove();
          continue;
        }
        el.setAttribute("data-nx-geri", "1");
        if (sp) sp.textContent = "Geri";
      }
      if (altMetin === "ana sayfa" || altMetin === "ana" || altMetin === "home" || baslik.indexOf("ana sayfa") !== -1 || el.id === "nxBarAnaBtn" || el.getAttribute("data-nx-ana") === "1") {
        if (isAna) {
          el.remove();
          continue;
        }
        el.id = "nxBarAnaBtn";
        if (sp) sp.textContent = "Ana Sayfa";
        el.title = "Ana Sayfa (nextr.tr)";
        el.setAttribute("data-nx-ana", "1");
        if (el.tagName === "A") el.setAttribute("href", anaPortalAdresiBul());
        if (!el.getAttribute("data-nx-tekil-ana-bagli")) {
          el.setAttribute("data-nx-tekil-ana-bagli", "1");
          el.addEventListener("click", tekilAnaCalistir);
        }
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

  function kopruDurumGostergeKur() {
    var footer = document.querySelector(".nx-a5-footer");
    if (!footer || document.getElementById("nxKopruDurumRozeti")) return;
    var rozet = document.createElement("button");
    rozet.type = "button";
    rozet.id = "nxKopruDurumRozeti";
    rozet.style.cssText = "border:1px solid var(--nx-border);background:var(--nx-surface);color:var(--nx-muted);border-radius:999px;padding:3px 9px;font-size:11px;cursor:pointer;display:inline-flex;align-items:center;gap:5px;";
    function guncelle(bagli, url) {
      rozet.textContent = bagli ? "● Python Köprüsü Aktif" : "○ Çevrimdışı Önizleme · Yeniden Dene";
      rozet.style.borderColor = bagli ? "var(--nx-accent)" : "var(--nx-border)";
      rozet.style.color = bagli ? "var(--nx-text)" : "var(--nx-muted)";
      rozet.title = bagli ? ("Bağlı Python/Tünel adresi: " + (url || "")) : "Yerel Python arka ucu bağlantısını yeniden dene";
    }
    var ilkDurum = false;
    var ilkUrl = "";
    try {
      if (global.SudelojiApiKopru && typeof global.SudelojiApiKopru.durum === "function") {
        var sd = global.SudelojiApiKopru.durum();
        ilkDurum = Boolean(sd && sd.connected);
        ilkUrl = (sd && sd.url) || "";
      } else if (global.NEXTR_CONFIG) {
        ilkDurum = Boolean(global.NEXTR_CONFIG.CONNECTED);
        ilkUrl = global.NEXTR_CONFIG.ACTIVE_URL || "";
      }
    } catch (_) {}
    guncelle(ilkDurum, ilkUrl);
    rozet.addEventListener("click", function () {
      rozet.textContent = "⏳ Bağlantı yoklanıyor...";
      var fn = (global.SudelojiApiKopru && global.SudelojiApiKopru.yenidenBaglan)
        || (global.NEXTR_CONFIG && global.NEXTR_CONFIG.detectActiveTunnel);
      if (typeof fn === "function") {
        Promise.resolve(fn(true)).then(function (res) {
          guncelle(Boolean(res && res.connected), res && res.url);
        }).catch(function () {
          guncelle(false, "");
        });
      }
    });
    global.addEventListener("nx-api-durum", function (ev) {
      var det = (ev && ev.detail) || {};
      guncelle(Boolean(det.connected), det.url || "");
    });
    footer.appendChild(rozet);
  }

  function sabitKonusanCizgiKur() {
    var bar = document.querySelector(".nx-a5-bar");
    if (!bar || !bar.parentNode || document.getElementById("nxKonusanCizgiBar")) return;

    var kc = document.createElement("div");
    kc.id = "nxKonusanCizgiBar";
    kc.className = "nx-konusan-cizgi-bar";
    kc.title = "Gerçek Ses Osiloskobu · Maestro AI için tıklayın";
    kc.setAttribute("role", "button");
    kc.setAttribute("tabindex", "0");
    kc.setAttribute("aria-label", "Gerçek Ses Osiloskobu");
    kc.innerHTML = '<canvas id="nxOscCanvas" class="nx-osc-canvas" width="520" height="22"></canvas>';

    bar.parentNode.insertBefore(kc, bar.nextSibling);
    kc.addEventListener("click", function () { sohbetAc(); });
    kc.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sohbetAc(); } });

    if (!rafId) rafId = global.requestAnimationFrame(osiloskopDongusu);
  }

  function anaSayfaMi(nav) {
    return portalKokSayfasiMi();
  }

  function altSayfaMi(nav) {
    return !anaSayfaMi(nav);
  }

  function pwaStandaloneMi() {
    try {
      if (global.matchMedia && global.matchMedia("(display-mode: standalone)").matches) {
        return true;
      }
      if (global.navigator && global.navigator.standalone === true) return true;
    } catch (_) {}
    return false;
  }

  function tamEkranTercihOku() {
    try {
      var ck = cerezOku(OTO_TAM_EKRAN_ANAHTAR);
      if (ck === "1") return true;
      if (ck === "0") return false;
      return global.localStorage.getItem(OTO_TAM_EKRAN_ANAHTAR) === "1";
    } catch (_) {
      return false;
    }
  }

  function tamEkranTercihYaz(nv) {
    var val = nv === "1" ? "1" : "0";
    try { global.localStorage.setItem(OTO_TAM_EKRAN_ANAHTAR, val); } catch (_) {}
    cerezYaz(OTO_TAM_EKRAN_ANAHTAR, val);
  }

  function tamEkranAktifMi() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement || ustTamEkranAktif);
  }

  function tamEkranButonGuncelle(zorlaAktif) {
    var btn = document.getElementById("nxBarTamEkranBtn");
    if (!btn) return;
    var aktif = typeof zorlaAktif === "boolean" ? zorlaAktif : tamEkranAktifMi();
    var svg = btn.querySelector("svg");
    var lbl = btn.querySelector("span");
    if (svg) svg.innerHTML = aktif ? IKONLAR.kucult : IKONLAR.tamEkran;
    if (lbl) {
      var trEtiket = aktif ? "Küçült" : "Tam Ekran";
      lbl.textContent = (dilOku() === "en" && DIL_SOZLUK[trEtiket]) ? DIL_SOZLUK[trEtiket] : trEtiket;
    }
    btn.classList.toggle("is-active", aktif);
    btn.title = aktif ? "Tam Ekrandan Çık" : "Tam Ekran Modunu Aç";
  }

  function tamEkranAc() {
    if (pwaStandaloneMi()) return;
    if (document.fullscreenElement || document.webkitFullscreenElement) return;
    var docEl = document.documentElement;
    try {
      var res = null;
      if (docEl.requestFullscreen) res = docEl.requestFullscreen();
      else if (docEl.webkitRequestFullscreen) res = docEl.webkitRequestFullscreen();
      if (res && typeof res.catch === "function") res.catch(function () {});
    } catch (_) {}
  }

  function tamEkranKapat() {
    ustTamEkranAktif = false;
    var cikti = false;
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        cikti = true;
        var r1 = document.exitFullscreen();
        if (r1 && typeof r1.catch === "function") r1.catch(function () {});
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        cikti = true;
        document.webkitExitFullscreen();
      }
    } catch (_) {}
    if (!cikti && global.self !== global.top) {
      try { global.top.postMessage({ tip: "nx-tamekran", aktif: false }, "*"); } catch (_) {}
    }
  }

  function tamEkranTetikle(ev) {
    if (ev && typeof ev.stopPropagation === "function") ev.stopPropagation();
    if (pwaStandaloneMi()) return;
    var apiAktif = tamEkranAktifMi();
    var hedef = !apiAktif;
    tamEkranTercihYaz(hedef ? "1" : "0");
    if (hedef) tamEkranAc();
    else tamEkranKapat();
    tamEkranButonGuncelle(hedef);
    tamEkranAyarSecicileriSenkronla();
  }

  function tamEkranAyarSecicileriSenkronla() {
    var seciliVal = tamEkranTercihOku() ? "1" : "0";
    var seciciler = document.querySelectorAll("[data-nx-tamekran-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      var el = seciciler[i];
      var kutu = el.closest ? el.closest(".nx-ac-ctrl-kutu") : null;
      var lbl = kutu ? kutu.querySelector("[data-opt-lbl]") : null;
      var btns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
      var seciliTxt = "";
      for (var j = 0; j < btns.length; j++) {
        var esit = btns[j].getAttribute("data-value") === seciliVal;
        btns[j].classList.toggle("is-active", esit);
        btns[j].classList.toggle("is-selected", esit);
        btns[j].setAttribute("aria-pressed", esit ? "true" : "false");
        if (esit) seciliTxt = seciliBtnEtiket(btns[j]);
      }
      if (lbl && seciliTxt) lbl.textContent = seciliTxt;
    }
    var tekler = document.querySelectorAll("[data-nx-tamekran-toggle]");
    var aktifMi = seciliVal === "1";
    for (var k = 0; k < tekler.length; k++) {
      tekler[k].classList.toggle("is-active", aktifMi);
      tekler[k].setAttribute("aria-pressed", aktifMi ? "true" : "false");
    }
  }

  function tamEkranAyarSecicileriBagla() {
    var seciciler = document.querySelectorAll("[data-nx-tamekran-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      (function (el) {
        if (el.getAttribute("data-nx-te-bagli") === "1") return;
        el.setAttribute("data-nx-te-bagli", "1");
        var btns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
        for (var j = 0; j < btns.length; j++) {
          (function (btn) {
            btn.addEventListener("click", function (ev) {
              if (ev && ev.stopPropagation) ev.stopPropagation();
              var nv = btn.getAttribute("data-value") === "1" ? "1" : "0";
              tamEkranTercihYaz(nv);
              if (nv === "1") tamEkranAc();
              else tamEkranKapat();
              tamEkranAyarSecicileriSenkronla();
              tamEkranButonGuncelle(nv === "1");
              if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
                try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
              }
            });
          })(btns[j]);
        }
      })(seciciler[i]);
    }
    var tekler = document.querySelectorAll("[data-nx-tamekran-toggle]");
    for (var t = 0; t < tekler.length; t++) {
      (function (btn) {
        if (btn.getAttribute("data-nx-te-tbagli") === "1") return;
        btn.setAttribute("data-nx-te-tbagli", "1");
        btn.addEventListener("click", function (ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          var nv = tamEkranTercihOku() ? "0" : "1";
          tamEkranTercihYaz(nv);
          if (nv === "1") tamEkranAc();
          else tamEkranKapat();
          tamEkranAyarSecicileriSenkronla();
          tamEkranButonGuncelle(nv === "1");
          if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
            try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
          }
        });
      })(tekler[t]);
    }
    tamEkranAyarSecicileriSenkronla();
  }

  function indirTetikle() {
    if (bekleyenPwaPrompt && typeof bekleyenPwaPrompt.prompt === "function") {
      try {
        bekleyenPwaPrompt.prompt();
        bekleyenPwaPrompt = null;
        return;
      } catch (_) {}
    }
    var drw = cekmeceSagla();
    if (!drw) return;
    if (!drw.hidden && drw.getAttribute("data-mod") === "indir") { cekmeceKapat(); return; }
    cekmeceKapat();
    drw.setAttribute("data-mod", "indir");
    drw.hidden = false;
    var b = document.getElementById("nxBarIndirBtn");
    if (b) b.classList.add("is-active");
    drw.innerHTML =
      '<div class="nx-tool-drawer-head">' +
        '<strong>Uygulama Kurulumu &amp; Ayar Yedeği İndir</strong>' +
        '<button type="button" class="nx-a5-btn" id="nxDrawerCloseBtn" style="height:26px;font-size:11.5px;">Kapat</button>' +
      '</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:12.5px;">' +
        '<span>Masaüstüne uygulama olarak kurmak için tarayıcı adres çubuğundaki <strong>Yükle / Ana Ekrana Ekle</strong> seçeneğini kullanabilir veya favori ve ikon sıralama ayarlarınızı tek tıkla JSON olarak indirebilirsiniz.</span>' +
        '<button type="button" class="nx-a5-btn" id="nxJsonYedekIndirBtn">Favori &amp; Sıra Yedeği İndir (JSON)</button>' +
      '</div>';
    document.getElementById("nxDrawerCloseBtn").addEventListener("click", cekmeceKapat);
    document.getElementById("nxJsonYedekIndirBtn").addEventListener("click", function () {
      var veri = { tarih: new Date().toISOString(), kaynak: global.location.origin, favoriler: [], siralar: {} };
      try { veri.favoriler = JSON.parse(global.localStorage.getItem("nx_favoriler") || "[]"); } catch (_) {}
      try {
        for (var i = 0; i < global.localStorage.length; i++) {
          var k = global.localStorage.key(i);
          if (k && k.indexOf("nx_ikon_sira:") === 0) veri.siralar[k] = JSON.parse(global.localStorage.getItem(k) || "[]");
        }
      } catch (_) {}
      var blob = new Blob([JSON.stringify(veri, null, 2)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = "nextr_arayuz_yedek.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });
  }

  function favoriYedekDepoOku() {
    try {
      var h = global.localStorage.getItem("nx_favoriler");
      var d = h ? JSON.parse(h) : [];
      return Array.isArray(d) ? d : [];
    } catch (_) {
      return [];
    }
  }

  function favoriAktifMi() {
    var api = global.NexTRFavoriler || global.NexTRIkonYonetici;
    if (api && typeof api.favoriMi === "function") {
      return api.favoriMi(global.location.href);
    }
    var suAn = String(global.location.href || "").split("#")[0].replace(/\/index\.html$/i, "/");
    var liste = favoriYedekDepoOku();
    for (var i = 0; i < liste.length; i++) {
      var u = String((liste[i] && liste[i].url) || "").split("#")[0].replace(/\/index\.html$/i, "/");
      if (u === suAn) return true;
    }
    return false;
  }

  function favoriButonuGuncelle() {
    var btn = document.getElementById("nxBarFavBtn");
    if (!btn) return;
    var aktif = favoriAktifMi();
    btn.classList.toggle("is-fav-active", aktif);
    btn.classList.toggle("is-active", aktif);
    btn.setAttribute("aria-pressed", aktif ? "true" : "false");
    btn.title = aktif ? "Favorilerden Çıkar (★)" : "Favorilere Ekle (☆)";
  }

  function favoriTikla() {
    var api = global.NexTRFavoriler || global.NexTRIkonYonetici;
    if (api && typeof api.degistir === "function" && typeof api.sayfaBilgisiTopla === "function") {
      api.degistir(api.sayfaBilgisiTopla());
    } else {
      var liste = favoriYedekDepoOku();
      var suAn = String(global.location.href || "").split("#")[0].replace(/\/index\.html$/i, "/");
      var yeni = liste.filter(function (x) {
        return String((x && x.url) || "").split("#")[0].replace(/\/index\.html$/i, "/") !== suAn;
      });
      if (yeni.length === liste.length) {
        var b = document.querySelector(".nx-a5-brand") || document.querySelector("h1");
        yeni.unshift({
          url: suAn,
          baslik: b && b.textContent.trim() ? b.textContent.trim() : document.title,
          alt: global.location.hostname,
          svg: IKONLAR.yildiz,
          viewBox: "0 0 24 24",
          eklenme: Date.now()
        });
      }
      try { global.localStorage.setItem("nx_favoriler", JSON.stringify(yeni.slice(0, 60))); } catch (_) {}
      try { global.dispatchEvent(new CustomEvent("nx-favoriler-degisti", { detail: { liste: yeni } })); } catch (_) {}
    }
    if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
      try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
    }
    favoriButonuGuncelle();
  }

  function pwaBeyazListeOriginMi(ori) {
    var o = String(ori || "").toLowerCase();
    return o === "https://nextr.tr" || o === "https://odyoloji.nextr.tr" || o === "https://kasa.nextr.tr";
  }

  function pwaUrlCevir(hedefUrl) {
    var ham = String(hedefUrl || "").trim();
    if (!ham || ham.charAt(0) === "#" || ham.indexOf("javascript:") === 0) return ham;
    var pwaAktif = pwaStandaloneMi() || global.__nxTestPwaKabuk === true;
    if (!pwaAktif) return ham;
    var kuruluHost = String((global.location && global.location.hostname) || "").toLowerCase();
    if (kuruluHost !== "nextr.tr" && global.__nxTestPwaKabuk !== true) return ham;
    try {
      var u = new URL(ham, global.location.href);
      if (u.origin !== global.location.origin && pwaBeyazListeOriginMi(u.origin)) {
        if (u.hostname.toLowerCase() === "odyoloji.nextr.tr" || u.hostname.toLowerCase() === "kasa.nextr.tr") {
          return "/app/index.html?u=" + encodeURIComponent(u.href);
        }
      }
    } catch (_) {}
    return ham;
  }

  function ustPencereyeGit(hedefUrl) {
    var u = String(hedefUrl || "").trim() || anaPortalAdresiBul();
    if (global.self !== global.top) {
      try { global.top.postMessage({ tip: "nx-git", url: u }, "*"); } catch (_) {}
      try {
        if (global.top.location && global.top.location.origin === global.location.origin) {
          global.top.location.href = u;
        }
      } catch (_) {}
      return;
    }
    global.location.href = u;
  }

  function ustPencereyeTemaVeBaslikBildir() {
    if (global.self === global.top) return;
    try {
      global.top.postMessage({ tip: "nx-tema", tema: aktifTemaOku() }, "*");
      global.top.postMessage({ tip: "nx-baslik", baslik: document.title || "" }, "*");
    } catch (_) {}
  }

  function splVuAcikMi() {
    try {
      var ck = cerezOku(SPL_VU_ANAHTAR);
      if (ck === "1" || ck === "0") return ck === "1";
      return global.localStorage.getItem(SPL_VU_ANAHTAR) === "1";
    } catch (_) {
      return false;
    }
  }

  function evrenselSplDurdur(etiket) {
    if (evSplRaf) { cancelAnimationFrame(evSplRaf); evSplRaf = 0; }
    if (evSplStream) {
      try { evSplStream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
      evSplStream = null;
    }
    if (evSplCtx) {
      try { evSplCtx.close(); } catch (_) {}
      evSplCtx = null;
    }
    evSplAnalyser = null;
    setSplAnalyser(null);
    setSplDb(null);
    try {
      global.dispatchEvent(new CustomEvent("nx-spl-durum-degisti", {
        detail: { aktif: splVuAcikMi(), canli: false, etiket: etiket || "Kapalı" }
      }));
    } catch (_) {}
  }

  function evrenselSplBaslat() {
    if (evSplStream && evSplAnalyser) return Promise.resolve(true);
    if (!global.navigator || !global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
      evrenselSplDurdur("Mikrofon yok");
      return Promise.resolve(false);
    }
    try {
      global.dispatchEvent(new CustomEvent("nx-spl-durum-degisti", {
        detail: { aktif: true, canli: false, etiket: "Açılıyor..." }
      }));
    } catch (_) {}
    return global.navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
    }).then(function (stream) {
      if (!splVuAcikMi()) {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        return false;
      }
      var AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (_) {}
        evrenselSplDurdur("Audio API yok");
        return false;
      }
      evSplStream = stream;
      evSplCtx = new AC();
      if (evSplCtx.state === "suspended") { try { evSplCtx.resume(); } catch (_) {} }
      var src = evSplCtx.createMediaStreamSource(stream);
      var an = evSplCtx.createAnalyser();
      an.fftSize = 1024;
      src.connect(an);
      var sessiz = evSplCtx.createGain();
      sessiz.gain.value = 0;
      an.connect(sessiz);
      sessiz.connect(evSplCtx.destination);
      evSplAnalyser = an;
      setSplAnalyser(an);
      var buf = new Float32Array(an.fftSize);
      try {
        global.dispatchEvent(new CustomEvent("nx-spl-durum-degisti", {
          detail: { aktif: true, canli: true, etiket: "Açık" }
        }));
      } catch (_) {}
      function olc() {
        if (!evSplStream || !evSplAnalyser) return;
        an.getFloatTimeDomainData(buf);
        var sum = 0;
        for (var i = 0; i < buf.length; i++) sum += buf[i] * buf[i];
        var rms = Math.sqrt(sum / buf.length);
        var ofset = 0;
        try {
          var sr = JSON.parse(global.localStorage.getItem("nx_ses_ayarlar") || "{}");
          if (sr && isFinite(Number(sr.kalibOfsetDb))) ofset = Number(sr.kalibOfsetDb);
        } catch (_) {}
        var dbRaw = rms > 1e-6 ? (20 * Math.log10(rms) + 94 + ofset) : 20;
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
        setSplDb(dbSpl);
        try {
          global.dispatchEvent(new CustomEvent("nx-spl-olcum", {
            detail: { dbSpl: dbSpl, pct: pct, durumTxt: durumTxt, renk: renk }
          }));
        } catch (_) {}
        evSplRaf = requestAnimationFrame(olc);
      }
      olc();
      return true;
    }).catch(function () {
      evrenselSplDurdur("İzin yok");
      return false;
    });
  }

  function splVuSecicileriSenkronla(acik) {
    var seciliVal = acik ? "1" : "0";
    var seciciler = document.querySelectorAll("[data-nx-splvu-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      var el = seciciler[i];
      var kutu = el.closest ? el.closest(".nx-ac-ctrl-kutu") : null;
      var lbl = kutu ? kutu.querySelector("[data-opt-lbl]") : null;
      var btns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
      var seciliTxt = "";
      for (var j = 0; j < btns.length; j++) {
        var esit = btns[j].getAttribute("data-value") === seciliVal;
        btns[j].classList.toggle("is-active", esit);
        btns[j].classList.toggle("is-selected", esit);
        btns[j].setAttribute("aria-pressed", esit ? "true" : "false");
        if (esit) seciliTxt = seciliBtnEtiket(btns[j]);
      }
      if (lbl && seciliTxt) lbl.textContent = seciliTxt;
    }
    var tekler = document.querySelectorAll("[data-nx-splvu-toggle]");
    for (var k = 0; k < tekler.length; k++) {
      tekler[k].classList.toggle("is-active", Boolean(acik));
      tekler[k].setAttribute("aria-pressed", acik ? "true" : "false");
    }
  }

  function splVuAyarla(acik) {
    var val = acik ? "1" : "0";
    try { global.localStorage.setItem(SPL_VU_ANAHTAR, val); } catch (_) {}
    cerezYaz(SPL_VU_ANAHTAR, val);
    splVuSecicileriSenkronla(acik);
    if (acik) {
      evrenselSplBaslat();
    } else {
      evrenselSplDurdur("Kapalı");
    }
    return acik;
  }

  function splVuSecicileriBagla() {
    var seciciler = document.querySelectorAll("[data-nx-splvu-secici]");
    for (var i = 0; i < seciciler.length; i++) {
      (function (el) {
        if (el.getAttribute("data-nx-splvu-bagli") === "1") return;
        el.setAttribute("data-nx-splvu-bagli", "1");
        var btns = el.querySelectorAll(".nx-ac-freq-btn[data-value], .nx-opt-ico-btn[data-value]");
        for (var j = 0; j < btns.length; j++) {
          (function (btn) {
            btn.addEventListener("click", function () {
              splVuAyarla(btn.getAttribute("data-value") === "1");
              if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
                try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
              }
            });
          })(btns[j]);
        }
      })(seciciler[i]);
    }
    var tekler = document.querySelectorAll("[data-nx-splvu-toggle]");
    for (var t = 0; t < tekler.length; t++) {
      (function (btn) {
        if (btn.getAttribute("data-nx-splvu-tbagli") === "1") return;
        btn.setAttribute("data-nx-splvu-tbagli", "1");
        btn.addEventListener("click", function () {
          splVuAyarla(!splVuAcikMi());
          if (global.NexTRTactile && typeof global.NexTRTactile.tick === "function") {
            try { global.NexTRTactile.tick(0, 0.8); } catch (_) {}
          }
        });
      })(tekler[t]);
    }
    splVuSecicileriSenkronla(splVuAcikMi());
  }

  var _nxHoloLogoDinleyiciKuruldu = false;
  function _nxHoloLogoTilt(nx, ny) {
    var rx = (-ny * 16).toFixed(2);
    var ry = (nx * 16).toFixed(2);
    var mx = (50 + nx * 38).toFixed(1) + "%";
    var my = (50 + ny * 38).toFixed(1) + "%";
    var hue = (nx * 140 + ny * 90 + 180).toFixed(1) + "deg";
    var seals = document.querySelectorAll(".nx-logo-seal");
    for (var i = 0; i < seals.length; i++) {
      var el = seals[i];
      el.style.transform = "perspective(900px) rotateX(" + rx + "deg) rotateY(" + ry + "deg)";
      el.style.setProperty("--h-mouse-x", mx);
      el.style.setProperty("--h-mouse-y", my);
      el.style.setProperty("--h-hue-rotate", hue);
    }
  }
  function solUstHoloLogoKur() {
    try {
      var imgs = document.querySelectorAll("img.nx-a5-logo");
      for (var i = 0; i < imgs.length; i++) {
        var img = imgs[i];
        if (!img || !img.parentElement) continue;
        if (img.closest && img.closest(".nx-logo-seal")) continue;
        if (img.parentElement.classList && img.parentElement.classList.contains("nx-logo-seal")) continue;
        var wrap = document.createElement("span");
        wrap.className = "nx-logo-seal";
        wrap.setAttribute("aria-hidden", "false");
        var glow = document.createElement("span");
        glow.className = "nx-logo-seal-glow";
        glow.setAttribute("aria-hidden", "true");
        var sweep = document.createElement("span");
        sweep.className = "nx-logo-seal-sweep";
        sweep.setAttribute("aria-hidden", "true");
        img.parentElement.insertBefore(wrap, img);
        wrap.appendChild(glow);
        wrap.appendChild(sweep);
        wrap.appendChild(img);
      }
      if (!_nxHoloLogoDinleyiciKuruldu && document.querySelector(".nx-logo-seal")) {
        _nxHoloLogoDinleyiciKuruldu = true;
        global.addEventListener("pointermove", function (e) {
          var hw = (global.innerWidth || 1) * 0.5, hh = (global.innerHeight || 1) * 0.5;
          _nxHoloLogoTilt(Math.max(-1, Math.min(1, (e.clientX - hw) / hw)), Math.max(-1, Math.min(1, (e.clientY - hh) / hh)));
        }, { passive: true });
        global.addEventListener("touchmove", function (e) {
          if (!e.touches || !e.touches.length) return;
          var hw = (global.innerWidth || 1) * 0.5, hh = (global.innerHeight || 1) * 0.5;
          _nxHoloLogoTilt(Math.max(-1, Math.min(1, (e.touches[0].clientX - hw) / hw)), Math.max(-1, Math.min(1, (e.touches[0].clientY - hh) / hh)));
        }, { passive: true });
        if (typeof global.DeviceOrientationEvent !== "undefined") {
          global.addEventListener("deviceorientation", function (ev) {
            if (!ev || typeof ev.gamma !== "number" || typeof ev.beta !== "number") return;
            _nxHoloLogoTilt(Math.max(-1, Math.min(1, ev.gamma / 35)), Math.max(-1, Math.min(1, (ev.beta - 35) / 35)));
          }, { passive: true });
        }
      }
    } catch (_) {}
  }

  function kur() {
    solUstHoloLogoKur();
    var nav = document.querySelector(".nx-a5-bar-sag");
    if (!nav || nav.getAttribute("data-nx-bar-hazir") === "1") return;
    nav.setAttribute("data-nx-bar-hazir", "1");

    mevcutLinkleriNormalizeEt(nav);

    var isAna = anaSayfaMi(nav);
    var pwaMod = pwaStandaloneMi();

    if (!geriButonuVarMi(nav)) {
      var geriBtn = butonOlustur("nxBarGeriBtn", "Geri", IKONLAR.geri, "Bir Önceki Ekrana Dön", function () {
        if (typeof global.__nxAktifSimgeGeri === "function") {
          global.__nxAktifSimgeGeri();
          return;
        }
        if (ayarAltSayfasiMi()) {
          global.location.href = ayarUstAdresiBul();
        } else {
          geriGit();
        }
      });
      geriBtn.setAttribute("data-nx-geri", "1");
      if (nav.firstChild) nav.insertBefore(geriBtn, nav.firstChild);
      else nav.appendChild(geriBtn);
    }
    var tekGeriEl = nav.querySelector("#nxBarGeriBtn, [data-nx-geri='1']");
    if (tekGeriEl) {
      if (isAna) navButonGizle(tekGeriEl, !(typeof global.__nxAktifSimgeGeri === "function"));
      else navButonGizle(tekGeriEl, false);
    }
    if (!anaButonuVarMi(nav)) {
      var anaBtn = butonOlustur("nxBarAnaBtn", "Ana Sayfa", IKONLAR.ana, "Ana Sayfa (nextr.tr)", tekilAnaCalistir);
      anaBtn.setAttribute("data-nx-ana", "1");
      var geriEl = nav.querySelector("#nxBarGeriBtn, [data-nx-geri='1']");
      if (geriEl && geriEl.nextSibling) nav.insertBefore(anaBtn, geriEl.nextSibling);
      else if (geriEl) nav.appendChild(anaBtn);
      else if (nav.firstChild) nav.insertBefore(anaBtn, nav.firstChild);
      else nav.appendChild(anaBtn);
    } else {
      var mevcutGeri = nav.querySelector("#nxBarGeriBtn, [data-nx-geri='1']");
      var mevcutAna = nav.querySelector("#nxBarAnaBtn, [data-nx-ana='1']");
      if (mevcutGeri && mevcutAna && mevcutGeri.compareDocumentPosition(mevcutAna) & 2) {
        nav.insertBefore(mevcutGeri, mevcutAna);
      }
    }
    var tekAnaEl = nav.querySelector("#nxBarAnaBtn, [data-nx-ana='1']");
    if (tekAnaEl) {
      if (isAna) navButonGizle(tekAnaEl, !(typeof global.__nxAktifSimgeAna === "function"));
      else navButonGizle(tekAnaEl, false);
    }
    if (!global.__nxSimgeDerinlikDinleyici) {
      global.__nxSimgeDerinlikDinleyici = true;
      global.addEventListener("nx-simge-derinlik", function (ev) {
        var navEl = document.querySelector(".nx-a5-bar-sag");
        var gb = navEl && navEl.querySelector("#nxBarGeriBtn, [data-nx-geri='1']");
        var ab = navEl && navEl.querySelector("#nxBarAnaBtn, [data-nx-ana='1']");
        var der = (ev && ev.detail && Number(ev.detail.derinlik)) || 0;
        if (portalKokSayfasiMi()) {
          navButonGizle(gb, !(der > 0));
          navButonGizle(ab, !(der > 0));
        } else {
          navButonGizle(gb, false);
          navButonGizle(ab, false);
        }
      });
    }

    if (!pwaMod) {
      var tamEkranBtn = butonOlustur("nxBarTamEkranBtn", "Tam Ekran", IKONLAR.tamEkran, "Tam Ekran Aç / Kapat", tamEkranTetikle);
      if (isAna || (odyolojiHostMu() && kokYolSayfasiMi())) {
        var indirBtn = butonOlustur("nxBarIndirBtn", "İndir", IKONLAR.indir, "Uygulamayı Kur / Ayarları İndir", indirTetikle);
        var odyAnaSonrasi = nav.querySelector("#nxBarAnaBtn, [data-nx-ana='1']");
        if (odyAnaSonrasi) {
          if (odyAnaSonrasi.nextSibling) {
            nav.insertBefore(indirBtn, odyAnaSonrasi.nextSibling);
            nav.insertBefore(tamEkranBtn, indirBtn);
          } else {
            nav.appendChild(tamEkranBtn);
            nav.appendChild(indirBtn);
          }
        } else if (nav.firstChild) {
          nav.insertBefore(indirBtn, nav.firstChild);
          nav.insertBefore(tamEkranBtn, indirBtn);
        } else {
          nav.appendChild(tamEkranBtn);
          nav.appendChild(indirBtn);
        }
      } else {
        var anaSonrasi = nav.querySelector("#nxBarAnaBtn, [data-nx-ana='1']");
        if (anaSonrasi && anaSonrasi.nextSibling) nav.insertBefore(tamEkranBtn, anaSonrasi.nextSibling);
        else nav.appendChild(tamEkranBtn);
      }
      document.addEventListener("fullscreenchange", function () { tamEkranButonGuncelle(); });
      document.addEventListener("webkitfullscreenchange", function () { tamEkranButonGuncelle(); });
      tamEkranButonGuncelle();
    }

    if (altSayfaMi(nav)) {
      var favBtn = butonOlustur("nxBarFavBtn", "Favori", IKONLAR.yildiz, "Favorilere Ekle (☆)", favoriTikla);
      nav.appendChild(favBtn);
      favoriButonuGuncelle();
      global.addEventListener("nx-favoriler-degisti", favoriButonuGuncelle);
    }

    // Otomatik tam ekran kaldırıldı: yalnızca kullanıcı manuel Tam Ekran açtıysa yeni sayfada koru (PWA standalone modunda hiç tetiklenmez)
    if (!global._nxOtoTamEkranDinleyici && !pwaMod) {
      global._nxOtoTamEkranDinleyici = true;
      var _gezinmeMuafMi = function (t) {
        if (!t) return false;
        if (t.closest("#nxBarAnaBtn, [data-nx-ana='1'], #nxBarGeriBtn, [data-nx-geri='1'], .nx-ico-geri-btn")) return true;
        var ab = t.closest("a, button");
        if (!ab) return false;
        var txt = String(ab.textContent || "").trim().toLowerCase();
        return txt === "ana sayfa" || txt === "home" || txt === "geri" || txt === "← geri";
      };
      var _sayfaGecisiMi = function (t) {
        var lnk = t && t.closest ? t.closest("a[href]") : null;
        if (!lnk) return false;
        var hr = String(lnk.getAttribute("href") || "").trim();
        return !!(hr && hr !== "#" && hr.indexOf("javascript:") !== 0);
      };
      var _tamEkranYakalayici = function (ev) {
        if (pwaStandaloneMi()) return;
        var t = ev.target && typeof ev.target.closest === "function" ? ev.target : null;
        if (!t) return;
        if (t.closest("#nxBarTamEkranBtn, #nxDrawerCloseBtn, .nx-fav-del, [data-nx-tamekran-secici], [data-nx-tamekran-toggle]") || _gezinmeMuafMi(t) || _sayfaGecisiMi(t)) return;
        if (tamEkranTercihOku()) {
          tamEkranAc();
        }
      };
      document.addEventListener("click", _tamEkranYakalayici, false);
    }

    var sesBtn = butonOlustur("nxBarSesBtn", "Ses", IKONLAR.ses, "AI Hoparlör (Sesli Okuma Aç/Kapat)", function () { ttsAyarla(!ttsAcikMi()); });
    if (ttsAcikMi()) sesBtn.classList.add("is-active");
    var mikBtn = butonOlustur("nxBarMikBtn", "Mik", IKONLAR.mikrofon, "AI Mikrofon (Sesli Komut)", mikrofonTetikle);
    var yardimBtn = butonOlustur("nxBarYardimBtn", "Yardım", IKONLAR.yardim, "Sayfa Yardımı (?)", yardimAc);
    var aciklamaBtn = butonOlustur("nxBarAciklamaBtn", "Açıklama", IKONLAR.aciklama, "Sayfa / Cihaz Açıklaması", aciklamaAc);
    var ayarBtn = butonOlustur("nxBarAyarBtn", "Ayarlar", IKONLAR.ayarlar, "Ayarlar & Tema", function () {
      var u = ayarlarAdresiniBul();
      if (u === "#secVault" && typeof global.switchScreen === "function") {
        global.switchScreen("vault");
      } else {
        location.href = u;
      }
    });

    nav.appendChild(sesBtn);
    nav.appendChild(mikBtn);
    nav.appendChild(yardimBtn);
    nav.appendChild(aciklamaBtn);
    nav.appendChild(ayarBtn);

    sabitKonusanCizgiKur();
    kopruDurumGostergeKur();
    temaButonunuGuncelle();
    oscSecicileriBagla();
    dilSecicileriBagla();
    tamEkranAyarSecicileriBagla();
    splVuSecicileriBagla();
    etkilesimYorumOlaylariniBagla();
    if (splVuAcikMi()) {
      evrenselSplBaslat();
    }
    if (!global.__nxSplPagehideBagli) {
      global.__nxSplPagehideBagli = true;
      global.addEventListener("pagehide", function () { evrenselSplDurdur("Kapalı"); });
    }
    global.addEventListener("nx-tema-degisti", function () {
      temaButonunuGuncelle();
      ustPencereyeTemaVeBaslikBildir();
    });
    ustPencereyeTemaVeBaslikBildir();

    if (!global.__nxPwaKabukLinkDinleyici) {
      global.__nxPwaKabukLinkDinleyici = true;
      document.addEventListener("click", function (ev) {
        var t = ev.target && typeof ev.target.closest === "function" ? ev.target : null;
        if (!t) return;
        var link = t.closest("a[href]");
        if (link && link.getAttribute("href")) {
          var hr = String(link.getAttribute("href") || "").trim();
          var anaHedefMi = link.getAttribute("data-nx-ana") === "1" || /^https?:\/\/(?:nextr\.tr|odyoloji\.nextr\.tr|sudeloji\.nextr\.tr)\/?(?:index\.html)?$/i.test(hr);
          if (global.self !== global.top && anaHedefMi) {
            ev.preventDefault();
            ev.stopPropagation();
            tekilAnaCalistir();
            return;
          }
          if (anaHedefMi && link.getAttribute("data-nx-ana") === "1") {
            ev.preventDefault();
            ev.stopPropagation();
            tekilAnaCalistir();
            return;
          }
          var cev = pwaUrlCevir(link.href);
          if (cev !== link.href) {
            ev.preventDefault();
            ev.stopPropagation();
            global.location.href = cev;
            return;
          }
        }
      }, true);
    }
    if (global.speechSynthesis && typeof global.speechSynthesis.getVoices === "function") {
      global.speechSynthesis.getVoices();
    }
    if (ttsAcikMi()) {
      setTimeout(function () { ekranYorumla(null, { otomatik: true }); }, 120);
    }
    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("/sw.js").catch(function () {});
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", kur);
  } else {
    kur();
  }

  /* ============================================================================
   * NexTRHoloGyro: Birleşik Jiroskop (DeviceOrientation) + Fare/Dokunmatik Motoru
   * ============================================================================ */
  var _holoGyro = (function () {
    var durum = {
      px: 50,
      py: 50,
      hue: 180,
      nx: 0,
      ny: 0,
      kaynak: "varsayilan",
      gyroDestekli: typeof global.DeviceOrientationEvent !== "undefined",
      gyroAktif: false,
      izinGerekli: Boolean(global.DeviceOrientationEvent && typeof global.DeviceOrientationEvent.requestPermission === "function"),
      sonBeta: null,
      sonGamma: null
    };
    var hedefPx = 50;
    var hedefPy = 50;
    var hedefHue = 180;
    var hedefNx = 0;
    var hedefNy = 0;
    var baseBeta = null;
    var baseGamma = null;
    var sonPointerMs = 0;
    var raf = 0;
    var dinleyiciler = [];
    var baslatildi = false;
    var gyroBagli = false;

    function clamp(v, mn, mx) {
      return v < mn ? mn : (v > mx ? mx : v);
    }

    function reduceMotionMu() {
      try {
        return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
      } catch (_) {
        return false;
      }
    }

    function uygulaStil() {
      var kok = global.document && global.document.documentElement;
      if (!kok) return;
      kok.style.setProperty("--nx-holo-x", durum.px.toFixed(1) + "%");
      kok.style.setProperty("--nx-holo-y", durum.py.toFixed(1) + "%");
      kok.style.setProperty("--nx-holo-hue", durum.hue.toFixed(1) + "deg");
    }

    function bildir() {
      var kopya = {
        px: durum.px,
        py: durum.py,
        hue: durum.hue,
        nx: durum.nx,
        ny: durum.ny,
        kaynak: durum.kaynak,
        gyroDestekli: durum.gyroDestekli,
        gyroAktif: durum.gyroAktif,
        izinGerekli: durum.izinGerekli,
        sonBeta: durum.sonBeta,
        sonGamma: durum.sonGamma
      };
      for (var i = 0; i < dinleyiciler.length; i++) {
        try { dinleyiciler[i](kopya); } catch (_) {}
      }
      try {
        global.dispatchEvent(new CustomEvent("nx-holo-gyro", { detail: kopya }));
      } catch (_) {}
    }

    function adim() {
      raf = 0;
      if (reduceMotionMu()) return;
      durum.px += (hedefPx - durum.px) * 0.25;
      durum.py += (hedefPy - durum.py) * 0.25;
      durum.nx += (hedefNx - durum.nx) * 0.25;
      durum.ny += (hedefNy - durum.ny) * 0.25;
      var dHue = hedefHue - durum.hue;
      if (dHue > 180) dHue -= 360;
      if (dHue < -180) dHue += 360;
      durum.hue = (durum.hue + dHue * 0.22 + 360) % 360;
      uygulaStil();
      bildir();
      if (Math.abs(hedefPx - durum.px) > 0.25 ||
          Math.abs(hedefPy - durum.py) > 0.25 ||
          Math.abs(dHue) > 0.8) {
        raf = global.requestAnimationFrame(adim);
      }
    }

    function cizPlanla() {
      if (!raf && global.requestAnimationFrame) {
        raf = global.requestAnimationFrame(adim);
      }
    }

    function pointerGuncelle(cx, cy, kaynakAdi) {
      if (typeof cx !== "number" || typeof cy !== "number" || reduceMotionMu()) return;
      var w = global.innerWidth || 1024;
      var h = global.innerHeight || 768;
      var nx = clamp(((cx / w) - 0.5) * 2, -1, 1);
      var ny = clamp(((cy / h) - 0.5) * 2, -1, 1);
      sonPointerMs = Date.now();
      hedefNx = nx;
      hedefNy = ny;
      hedefPx = 50 + nx * 42;
      hedefPy = 50 + ny * 42;
      hedefHue = ((Math.atan2(cy - (h / 2), cx - (w / 2)) * 180 / Math.PI) + 180) % 360;
      durum.kaynak = kaynakAdi || "pointer";
      cizPlanla();
    }

    function ekranAciAl() {
      try {
        if (global.screen && global.screen.orientation && typeof global.screen.orientation.angle === "number") {
          return global.screen.orientation.angle;
        }
        if (typeof global.orientation === "number") return global.orientation;
      } catch (_) {}
      return 0;
    }

    function gyroOlay(ev) {
      if (!ev || reduceMotionMu()) return;
      var beta = ev.beta;
      var gamma = ev.gamma;
      if (typeof beta !== "number" || !isFinite(beta) || typeof gamma !== "number" || !isFinite(gamma)) {
        return;
      }
      durum.gyroAktif = true;
      durum.sonBeta = beta;
      durum.sonGamma = gamma;

      if (baseBeta === null || baseGamma === null) {
        baseBeta = beta;
        baseGamma = gamma;
      } else {
        baseBeta += (beta - baseBeta) * 0.004;
        baseGamma += (gamma - baseGamma) * 0.004;
      }

      var rawX = gamma - baseGamma;
      var rawY = beta - baseBeta;
      var aci = ((ekranAciAl() % 360) + 360) % 360;
      var dX = rawX;
      var dY = rawY;
      if (aci === 90) {
        dX = -rawY;
        dY = rawX;
      } else if (aci === 270) {
        dX = rawY;
        dY = -rawX;
      } else if (aci === 180) {
        dX = -rawX;
        dY = -rawY;
      }

      if (Date.now() - sonPointerMs <= 1400) return;

      var nx = clamp(dX / 26, -1, 1);
      var ny = clamp(dY / 26, -1, 1);
      hedefNx = nx;
      hedefNy = ny;
      hedefPx = 50 + nx * 46;
      hedefPy = 50 + ny * 46;
      hedefHue = (180 + nx * 135 + ny * 95 + 360) % 360;
      durum.kaynak = "gyro";
      durum.px = durum.px + (hedefPx - durum.px) * 0.35;
      durum.py = durum.py + (hedefPy - durum.py) * 0.35;
      durum.nx = durum.nx + (hedefNx - durum.nx) * 0.35;
      durum.ny = durum.ny + (hedefNy - durum.ny) * 0.35;
      var dH = hedefHue - durum.hue;
      if (dH > 180) dH -= 360;
      if (dH < -180) dH += 360;
      durum.hue = (durum.hue + dH * 0.35 + 360) % 360;
      uygulaStil();
      bildir();
      cizPlanla();
    }

    function gyroBagla() {
      if (gyroBagli) return;
      gyroBagli = true;
      global.addEventListener("deviceorientation", gyroOlay, true);
    }

    function izinIste() {
      if (!durum.gyroDestekli) return Promise.resolve("unsupported");
      if (durum.izinGerekli) {
        try {
          return global.DeviceOrientationEvent.requestPermission().then(function (yanit) {
            if (yanit === "granted") gyroBagla();
            return yanit;
          }).catch(function () { return "denied"; });
        } catch (_) {
          return Promise.resolve("denied");
        }
      }
      gyroBagla();
      return Promise.resolve("granted");
    }

    function baslat() {
      if (baslatildi) return;
      baslatildi = true;
      uygulaStil();
      if (global.document) {
        global.document.addEventListener("mousemove", function (e) {
          if (e) pointerGuncelle(e.clientX, e.clientY, "pointer");
        }, { passive: true });
        global.document.addEventListener("touchmove", function (e) {
          var t = (e && e.touches && e.touches[0]) ? e.touches[0] : null;
          if (t) pointerGuncelle(t.clientX, t.clientY, "touch");
        }, { passive: true });
      }
      if (durum.gyroDestekli) {
        if (durum.izinGerekli) {
          var tekSefer = function () {
            if (global.document) {
              global.document.removeEventListener("pointerdown", tekSefer, true);
              global.document.removeEventListener("click", tekSefer, true);
            }
            izinIste();
          };
          if (global.document) {
            global.document.addEventListener("pointerdown", tekSefer, { passive: true, capture: true });
            global.document.addEventListener("click", tekSefer, { passive: true, capture: true });
          }
        } else {
          gyroBagla();
        }
      }
    }

    baslat();

    return {
      durum: function () {
        return {
          px: durum.px,
          py: durum.py,
          hue: durum.hue,
          nx: durum.nx,
          ny: durum.ny,
          kaynak: durum.kaynak,
          gyroDestekli: durum.gyroDestekli,
          gyroAktif: durum.gyroAktif,
          izinGerekli: durum.izinGerekli,
          sonBeta: durum.sonBeta,
          sonGamma: durum.sonGamma
        };
      },
      dinle: function (cb) {
        if (typeof cb === "function" && dinleyiciler.indexOf(cb) === -1) {
          dinleyiciler.push(cb);
        }
      },
      izinIste: izinIste,
      sifirla: function () {
        baseBeta = null;
        baseGamma = null;
      }
    };
  })();

  global.NexTRHoloGyro = _holoGyro;

  global.NexTRUstBar = {
    kur: kur,
    sohbetAc: sohbetAc,
    yardimAc: yardimAc,
    temaDegistir: temaDegistir,
    seslendir: seslendir,
    metinDogallastir: ttsMetinDogallastir,
    ekranYorumla: ekranYorumla,
    oscStilOku: oscStilOku,
    oscStilAyarla: oscStilAyarla,
    oscSecicileriBagla: oscSecicileriBagla,
    dilOku: dilOku,
    dilAyarla: dilAyarla,
    dilPaketiYukle: dilPaketiYukle,
    sayfayiCevir: sayfayiCevir,
    metinCevir: metinCevir,
    bcp47Bul: dilBcp47Bul,
    dilSecicileriBagla: dilSecicileriBagla,
    pwaStandaloneMi: pwaStandaloneMi,
    tamEkranAyarSecicileriBagla: tamEkranAyarSecicileriBagla,
    rolOku: rolOku,
    rolAyarla: rolAyarla,
    ttsAcikMi: ttsAcikMi,
    ttsAyarla: ttsAyarla,
    otoYorumAcikMi: otoYorumAcikMi,
    otoYorumAyarla: otoYorumAyarla,
    uslupOku: uslupOku,
    uslupAyarla: uslupAyarla,
    sesKarakterOku: sesKarakterOku,
    sesKarakterAyarla: sesKarakterAyarla,
    barSeviyeBesle: barSeviyeBesle,
    sesKaynakOku: sesKaynakOku,
    sesKaynakAyarla: sesKaynakAyarla,
    kimOku: kimOku,
    kimAyarla: kimAyarla,
    kimBilgisi: kimBilgisi,
    tarayiciSesOku: tarayiciSesOku,
    tarayiciSesAyarla: tarayiciSesAyarla,
    tarayiciSesleriListele: tarayiciSesleriListele,
    splVuAcikMi: splVuAcikMi,
    splVuAyarla: splVuAyarla,
    splVuSecicileriBagla: splVuSecicileriBagla,
    apiAnahtarlariOku: apiAnahtarlariOku,
    apiAnahtarlariKaydet: apiAnahtarlariKaydet,
    apiAnahtarlariTemizle: apiAnahtarlariTemizle,
    ekranSesiDestekliMi: ekranSesiDestekliMi,
    cikisDinleBaslat: cikisDinleBaslat,
    cikisDinleDurdur: cikisDinleDurdur,
    cikisDinleDurum: cikisDinleDurum,
    setSplAnalyser: setSplAnalyser,
    setSplDb: setSplDb,
    pwaUrlCevir: pwaUrlCevir,
    ustPencereyeGit: ustPencereyeGit
  };

  global.NexTRDil = {
    oku: dilOku,
    uygula: dilAyarla,
    dilPaketiYukle: dilPaketiYukle,
    sayfayiCevir: sayfayiCevir,
    metinCevir: metinCevir,
    bcp47Bul: dilBcp47Bul,
    bagla: dilSecicileriBagla
  };

  global.NexTRKonusanCizgi = {
    setAnalyser: setAnalyser,
    setSplAnalyser: setSplAnalyser,
    setSplDb: setSplDb,
    setDalga: function () {},
    setMesaj: function () {},
    rolOku: rolOku,
    rolAyarla: rolAyarla,
    seslendir: seslendir,
    oscStilOku: oscStilOku,
    oscStilAyarla: oscStilAyarla,
    oscSecicileriBagla: oscSecicileriBagla
  };
})(window);
