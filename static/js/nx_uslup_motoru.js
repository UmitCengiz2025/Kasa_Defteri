(function (global) {
  "use strict";
  if (global.NexTRUslupMotoru) return;

  var USLUP_LS = "nx_uslup_cfg";
  var USLUP_ALT_LS = "sudeloji_uslup_v1";
  var KARAKTER_LS = "nx_ses_karakter_cfg";
  var ROL_LS = "nx_ai_rol";
  var GECMIS_SS = "nx_uslup_gecmis_v1";
  var SOZLUK_VERS = "20261210v38";

  var VARS_USLUP = {
    dialect: "standart",
    satireMode: "kapali",
    satireDose: 35,
    foreignStyle: "neutral",
    clinicalLock: true
  };

  var VARS_KARAKTER = {
    sicaklik: 55,
    canlilik: 55,
    cilve: 20,
    perde: 0,
    saglayiciSes: ""
  };

  var LEHCE_ADLARI = {
    standart: "Standart İstanbul Türkçesi",
    trakya: "Trakya / Rumeli Şivesi",
    ege: "Ege / İzmir Ağzı",
    karadeniz: "Karadeniz Şivesi",
    ic_anadolu: "İç Anadolu / Ankara Ağzı",
    guneydogu: "Güneydoğu / Sıcak Anadolu"
  };

  var TARZ_ADLARI = {
    kapali: "Klinik Nötr ve Resmi",
    samimi: "Samimi ve Destekleyici",
    ince: "İnce Nükte ve Zarif Hiciv",
    babacan: "Babacan, Korumacı ve Meydan Okuyan"
  };

  var ROL_ADLARI = {
    odyolog: "Klinik Odyolog",
    akademisyen: "Akademisyen & Eğitmen",
    ogrenci: "OSCE Öğrencisi",
    danisan: "Danışan / Veli Rehberi",
    yolar_kopilot: "YolAR Sürüş Kopilotu",
    finans_sistem: "Kasa, Risk & Sistem Uzmanı"
  };

  var sozlukCache = null;
  var yuklemePromise = null;
  var hafizaGecmis = [];

  function cerezOku(ad) {
    try {
      var m = document.cookie.match(new RegExp("(?:^|; )" + ad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "=([^;]*)"));
      return m ? decodeURIComponent(m[1]) : "";
    } catch (_) {
      return "";
    }
  }

  function cerezYaz(ad, deger) {
    try {
      var h = (global.location && global.location.hostname) || "";
      var dom = (h === "nextr.tr" || h.slice(-9) === ".nextr.tr") ? "; domain=.nextr.tr" : "";
      document.cookie = ad + "=" + encodeURIComponent(String(deger)) + "; path=/" + dom + "; max-age=31536000; SameSite=Lax";
    } catch (_) {}
  }

  function klon(o) {
    return JSON.parse(JSON.stringify(o));
  }

  function sinirla(v, mn, mx, vars) {
    var n = Number(v);
    if (!Number.isFinite(n)) return vars;
    return Math.max(mn, Math.min(mx, n));
  }

  function ayarOku() {
    var u = klon(VARS_USLUP);
    var k = klon(VARS_KARAKTER);
    var rol = "odyolog";
    try {
      var rawU = global.localStorage.getItem(USLUP_LS) || global.localStorage.getItem(USLUP_ALT_LS) || cerezOku(USLUP_LS);
      if (rawU) {
        var pu = JSON.parse(rawU);
        if (pu && typeof pu === "object") {
          if (pu.dialect && LEHCE_ADLARI[pu.dialect]) u.dialect = pu.dialect;
          if (pu.satireMode && TARZ_ADLARI[pu.satireMode]) u.satireMode = pu.satireMode;
          if (pu.satireDose !== undefined) u.satireDose = sinirla(pu.satireDose, 0, 100, 35);
          if (pu.foreignStyle) u.foreignStyle = String(pu.foreignStyle);
          if (typeof pu.clinicalLock === "boolean") u.clinicalLock = pu.clinicalLock;
        }
      }
      var rawK = global.localStorage.getItem(KARAKTER_LS) || cerezOku(KARAKTER_LS);
      if (rawK) {
        var pk = JSON.parse(rawK);
        if (pk && typeof pk === "object") {
          k.sicaklik = sinirla(pk.sicaklik, 0, 100, 55);
          k.canlilik = sinirla(pk.canlilik, 0, 100, 55);
          k.cilve = sinirla(pk.cilve, 0, 100, 20);
          k.perde = sinirla(pk.perde, -20, 20, 0);
          if (pk.saglayiciSes !== undefined) k.saglayiciSes = String(pk.saglayiciSes || "").trim();
        }
      }
      var r = cerezOku(ROL_LS) || global.localStorage.getItem(ROL_LS) || "";
      if (r && ROL_ADLARI[r]) rol = r;
    } catch (_) {}
    return {
      dialect: u.dialect,
      satireMode: u.satireMode,
      satireDose: u.satireDose,
      foreignStyle: u.foreignStyle,
      clinicalLock: u.clinicalLock,
      karakter: k,
      rol: rol
    };
  }

  function ayarYaz(parca) {
    var mevcut = ayarOku();
    var p = parca || {};
    var u = {
      dialect: (p.dialect && LEHCE_ADLARI[p.dialect]) ? p.dialect : mevcut.dialect,
      satireMode: (p.satireMode && TARZ_ADLARI[p.satireMode]) ? p.satireMode : mevcut.satireMode,
      satireDose: p.satireDose !== undefined ? sinirla(p.satireDose, 0, 100, mevcut.satireDose) : mevcut.satireDose,
      foreignStyle: p.foreignStyle !== undefined ? String(p.foreignStyle) : mevcut.foreignStyle,
      clinicalLock: typeof p.clinicalLock === "boolean" ? p.clinicalLock : mevcut.clinicalLock
    };
    var pk = p.karakter && typeof p.karakter === "object" ? p.karakter : p;
    var k = {
      sicaklik: pk.sicaklik !== undefined ? sinirla(pk.sicaklik, 0, 100, mevcut.karakter.sicaklik) : mevcut.karakter.sicaklik,
      canlilik: pk.canlilik !== undefined ? sinirla(pk.canlilik, 0, 100, mevcut.karakter.canlilik) : mevcut.karakter.canlilik,
      cilve: pk.cilve !== undefined ? sinirla(pk.cilve, 0, 100, mevcut.karakter.cilve) : mevcut.karakter.cilve,
      perde: pk.perde !== undefined ? sinirla(pk.perde, -20, 20, mevcut.karakter.perde) : mevcut.karakter.perde,
      saglayiciSes: pk.saglayiciSes !== undefined ? String(pk.saglayiciSes || "").trim() : mevcut.karakter.saglayiciSes
    };
    try {
      var uJson = JSON.stringify(u);
      var kJson = JSON.stringify(k);
      global.localStorage.setItem(USLUP_LS, uJson);
      global.localStorage.setItem(USLUP_ALT_LS, uJson);
      global.localStorage.setItem(KARAKTER_LS, kJson);
      cerezYaz(USLUP_LS, uJson);
      cerezYaz(KARAKTER_LS, kJson);
      var esleme = { kapali: "kisa", samimi: "rehber", ince: "rehber", babacan: "egitici" };
      var kisaU = esleme[u.satireMode] || "rehber";
      global.localStorage.setItem("nx_ai_uslup", kisaU);
      cerezYaz("nx_ai_uslup", kisaU);
      if (p.rol && ROL_ADLARI[p.rol]) {
        global.localStorage.setItem(ROL_LS, p.rol);
        cerezYaz(ROL_LS, p.rol);
      }
    } catch (_) {}
    return ayarOku();
  }

  function adayJsonYollari() {
    var liste = [
      "/static/data/nx_uslup_sozluk.json?v=" + SOZLUK_VERS,
      "static/data/nx_uslup_sozluk.json?v=" + SOZLUK_VERS,
      "../static/data/nx_uslup_sozluk.json?v=" + SOZLUK_VERS,
      "../../static/data/nx_uslup_sozluk.json?v=" + SOZLUK_VERS
    ];
    return liste;
  }

  function yukle() {
    if (sozlukCache) return Promise.resolve(sozlukCache);
    if (yuklemePromise) return yuklemePromise;
    if (typeof global.fetch !== "function") return Promise.resolve(null);
    var yollar = adayJsonYollari();
    function dene(i) {
      if (i >= yollar.length) return Promise.resolve(null);
      return global.fetch(yollar[i], { cache: "force-cache" }).then(function (r) {
        if (!r || !r.ok) throw new Error("http_" + (r ? r.status : 0));
        return r.json();
      }).then(function (data) {
        if (data && data.lehceler && data.konular) {
          sozlukCache = data;
          return data;
        }
        throw new Error("bad_json");
      }).catch(function () {
        return dene(i + 1);
      });
    }
    yuklemePromise = dene(0).then(function (res) {
      if (!res) yuklemePromise = null;
      return res;
    });
    return yuklemePromise;
  }

  function gecmisOku() {
    if (hafizaGecmis.length) return hafizaGecmis;
    try {
      var raw = global.sessionStorage.getItem(GECMIS_SS);
      if (raw) {
        var arr = JSON.parse(raw);
        if (Array.isArray(arr)) hafizaGecmis = arr.slice(-40);
      }
    } catch (_) {}
    return hafizaGecmis;
  }

  function gecmisEkle(imza) {
    hafizaGecmis.push(imza);
    if (hafizaGecmis.length > 40) hafizaGecmis = hafizaGecmis.slice(-40);
    try {
      global.sessionStorage.setItem(GECMIS_SS, JSON.stringify(hafizaGecmis));
    } catch (_) {}
  }

  function tekrarsizSec(liste, kovaAd, kademeFiltre) {
    if (!Array.isArray(liste) || !liste.length) return "";
    var adaylar = liste;
    if (kademeFiltre && typeof liste[0] === "object") {
      var suzulen = liste.filter(function (x) {
        return kademeFiltre.indexOf(x.d) !== -1;
      });
      if (suzulen.length) adaylar = suzulen;
    }
    var gecmis = gecmisOku();
    var temiz = [];
    for (var i = 0; i < adaylar.length; i++) {
      var val = typeof adaylar[i] === "string" ? adaylar[i] : adaylar[i].t;
      var imza = kovaAd + ":" + i;
      if (gecmis.indexOf(imza) === -1) {
        temiz.push({ val: val, imza: imza });
      }
    }
    var havuz = temiz.length ? temiz : adaylar.map(function (x, idx) {
      return { val: (typeof x === "string" ? x : x.t), imza: kovaAd + ":" + idx };
    });
    var sec = havuz[Math.floor(Math.random() * havuz.length)];
    gecmisEkle(sec.imza);
    return sec.val;
  }

  function sablonDoldur(metin, degiskenler, varsayilanlar) {
    var birlesik = Object.assign({}, varsayilanlar || {}, degiskenler || {});
    return String(metin || "").replace(/\{([a-zA-Z0-9_]+)\}/g, function (tam, ad) {
      return birlesik[ad] !== undefined && birlesik[ad] !== null && birlesik[ad] !== ""
        ? String(birlesik[ad])
        : tam;
    });
  }

  function dozKademeBul(doz) {
    var d = Number(doz);
    if (d <= 25) return ["hafif"];
    if (d <= 65) return ["hafif", "orta"];
    return ["orta", "yogun"];
  }

  function varsayilanKonuBul() {
    var yol = ((global.location && global.location.pathname) || "").toLowerCase();
    var host = ((global.location && global.location.hostname) || "").toLowerCase();
    if (yol.indexOf("yolar") !== -1) return "yolar_mesafe";
    if (host.indexOf("kasa.") !== -1 || yol.indexOf("kasa") !== -1 || yol.indexOf("mt5") !== -1 || yol.indexOf("iddaa") !== -1 || yol.indexOf("tjk") !== -1) {
      return "kasa_finans";
    }
    if (yol.indexOf("/cihaz/") !== -1) return "odyoloji_olcum";
    if (host.indexOf("odyoloji.") !== -1 || yol.indexOf("vakalar") !== -1 || yol.indexOf("akademi") !== -1 || yol.indexOf("kalibrasyon") !== -1) {
      return "odyoloji_rehber";
    }
    return "sistem_genel";
  }

  function uret(konu, degiskenler, ops) {
    var o = ops || {};
    var cfg = ayarOku();
    var klinikZorunlu = Boolean(o.klinikRapor && cfg.clinicalLock);
    var lehceKod = klinikZorunlu ? "standart" : (o.dialect || cfg.dialect || "standart");
    var tarzKod = klinikZorunlu ? "kapali" : (o.satireMode || cfg.satireMode || "kapali");
    var doz = klinikZorunlu ? 0 : (o.satireDose !== undefined ? Number(o.satireDose) : cfg.satireDose);
    var rolKod = o.rol || cfg.rol || "odyolog";
    var hedefKonu = konu || varsayilanKonuBul();
    var kademe = dozKademeBul(doz);

    if (!sozlukCache) {
      yukle();
      var v = sablonDoldur("Hazırız; {ekran} modülünde {durum} durumu doğrulandı.", degiskenler, { ekran: "aktif ekran", durum: "hazır" });
      return v;
    }

    var lList = (sozlukCache.lehceler && sozlukCache.lehceler[lehceKod]) || sozlukCache.lehceler.standart || [];
    var tList = (sozlukCache.tarzlar && sozlukCache.tarzlar[tarzKod]) || sozlukCache.tarzlar.kapali || [];
    var rList = (sozlukCache.roller && sozlukCache.roller[rolKod]) || sozlukCache.roller.odyolog || [];
    var kList = (sozlukCache.konular && sozlukCache.konular[hedefKonu]) || sozlukCache.konular.sistem_genel || [];

    var lehceParca = tekrarsizSec(lList, "L_" + lehceKod, kademe);
    var konuParca = sablonDoldur(tekrarsizSec(kList, "K_" + hedefKonu), degiskenler, sozlukCache.varsayilan_degiskenler);
    var tarzParca = (tarzKod !== "kapali" || doz >= 45 || Math.random() > 0.35)
      ? tekrarsizSec(tList, "T_" + tarzKod, kademe)
      : "";
    var rolParca = (o.rolDahil !== false && Math.random() > 0.45)
      ? tekrarsizSec(rList, "R_" + rolKod)
      : "";

    var parcalar = [];
    if (lehceParca && (lehceKod !== "standart" || doz >= 20)) parcalar.push(lehceParca);
    if (konuParca) parcalar.push(konuParca);
    if (rolParca) parcalar.push(rolParca);
    else if (tarzParca) parcalar.push(tarzParca);

    var cikti = parcalar.join(" ").replace(/\s+/g, " ").trim();
    if (klinikZorunlu) cikti += " [Klinik Rapor Kilidi: Nötr]";
    return cikti;
  }

  function talimatOlustur(konu) {
    var cfg = ayarOku();
    var k = cfg.karakter;
    var rolAd = ROL_ADLARI[cfg.rol] || "Klinik Asistan";
    var lehceAd = LEHCE_ADLARI[cfg.dialect] || "Standart Türkçe";
    var tarzAd = TARZ_ADLARI[cfg.satireMode] || "Klinik Nötr";
    var parcalar = [
      "Sen NexTR / Sudeloji / YolAR ekosisteminin " + rolAd + " sesli asistanısın.",
      "Türkçe konuş; seçili ağız/lehçe tonu: " + lehceAd + ".",
      "Anlatım tarzı: " + tarzAd + " (hiciv/üslup dozu %" + Math.round(cfg.satireDose) + ").",
      "Ses karakter parametrelerin: Sıcaklık %" + Math.round(k.sicaklik) + ", Canlılık %" + Math.round(k.canlilik) + ", Neşe/Cilveli tını %" + Math.round(k.cilve) + ".",
      "Konuşman kısa, net, papağanlık yapmayan, yol gösterici ve doğrudan ses dinlemeye uygun olsun. Kısaltmaları her zaman açık telaffuz et (örneğin dB HL değil desibel işitme eşiği de).",
      cfg.clinicalLock ? "Tıbbi veya finansal kesin ölçüm değerlerini asla çarpıtma; değerleri net koru." : "Serbest anlatım aktif; kullanıcıyla doğal ve esprili akış kurabilirsin.",
      konu ? ("Aktif bağlam alanı: " + konu + ".") : ""
    ];
    return parcalar.filter(Boolean).join(" ");
  }

  function saglayiciSesKatalogu() {
    var yerel = [
      { id: "", ad: "Tarayıcı Varsayılan", cinsiyet: "oto", not: "Otomatik sistem sesi" },
      { id: "__kadin_yumusak", ad: "Sıcak Kadın Tonu", cinsiyet: "kadin", not: "Yüksek sıcaklık" },
      { id: "__erkek_net", ad: "Net Erkek Tonu", cinsiyet: "erkek", not: "Düşük perde, tok" },
      { id: "__canli_rehber", ad: "Canlı Rehber", cinsiyet: "kadin", not: "Yüksek canlılık" }
    ];
    try {
      if (global.speechSynthesis && typeof global.speechSynthesis.getVoices === "function") {
        var vs = global.speechSynthesis.getVoices() || [];
        var trVs = vs.filter(function (v) { return String(v.lang || "").toLowerCase().indexOf("tr") === 0; });
        trVs.forEach(function (v) {
          yerel.push({ id: v.name, ad: v.name.replace(/Microsoft |Google |Online \(Natural\) /g, ""), cinsiyet: "tr", not: v.lang });
        });
      }
    } catch (_) {}

    return {
      azure: [
        { id: "tr-TR-EmelNeural", ad: "Emel Neural", cinsiyet: "kadin", not: "Microsoft Türkçe Kadın" },
        { id: "tr-TR-AhmetNeural", ad: "Ahmet Neural", cinsiyet: "erkek", not: "Microsoft Türkçe Erkek" },
        { id: "en-US-AvaMultilingualNeural", ad: "Ava Çok Dilli", cinsiyet: "kadin", not: "Doğal çok dilli" },
        { id: "en-US-AndrewMultilingualNeural", ad: "Andrew Çok Dilli", cinsiyet: "erkek", not: "Tok çok dilli" },
        { id: "en-US-JennyNeural", ad: "Jenny Expressive", cinsiyet: "kadin", not: "Sıcak / Cheerful stil" },
        { id: "en-US-AriaNeural", ad: "Aria Expressive", cinsiyet: "kadin", not: "Empatik / Canlı stil" },
        { id: "en-US-GuyNeural", ad: "Guy Neural", cinsiyet: "erkek", not: "Haber & Net" }
      ],
      openai: [
        { id: "coral", ad: "Coral", cinsiyet: "kadin", not: "Sıcak ve canlı (OpenAI)" },
        { id: "nova", ad: "Nova", cinsiyet: "kadin", not: "Parlak ve net" },
        { id: "sage", ad: "Sage", cinsiyet: "kadin", not: "Bilge ve sakin" },
        { id: "shimmer", ad: "Shimmer", cinsiyet: "kadin", not: "Yumuşak ve zarif" },
        { id: "alloy", ad: "Alloy", cinsiyet: "notr", not: "Dengeli standart" },
        { id: "ballad", ad: "Ballad", cinsiyet: "erkek", not: "Samimi hikaye tonu" },
        { id: "ash", ad: "Ash", cinsiyet: "erkek", not: "Net ve modern" },
        { id: "echo", ad: "Echo", cinsiyet: "erkek", not: "Sakin rehber" },
        { id: "onyx", ad: "Onyx", cinsiyet: "erkek", not: "Derin ve otoriter" },
        { id: "verse", ad: "Verse", cinsiyet: "erkek", not: "Akıcı ve dinamik" },
        { id: "fable", ad: "Fable", cinsiyet: "notr", not: "Anlatıcı" }
      ],
      gemini: [
        { id: "Aoede", ad: "Aoede", cinsiyet: "kadin", not: "Sıcak & akıcı (Gemini)" },
        { id: "Kore", ad: "Kore", cinsiyet: "kadin", not: "Net klinik rehber" },
        { id: "Leda", ad: "Leda", cinsiyet: "kadin", not: "Genç ve canlı" },
        { id: "Zephyr", ad: "Zephyr", cinsiyet: "kadin", not: "Parlak ve enerjik" },
        { id: "Puck", ad: "Puck", cinsiyet: "erkek", not: "Nükteli ve hızlı" },
        { id: "Charon", ad: "Charon", cinsiyet: "erkek", not: "Bilgilendirici & derin" },
        { id: "Fenrir", ad: "Fenrir", cinsiyet: "erkek", not: "Güçlü ve uyaran" },
        { id: "Orus", ad: "Orus", cinsiyet: "erkek", not: "Tok & dengeli" }
      ],
      elevenlabs: [
        { id: "21m00Tcm4TlvDq8ikWAM", ad: "Rachel", cinsiyet: "kadin", not: "Sıcak & net" },
        { id: "EXAVITQu4vr4xnSDxMaL", ad: "Bella", cinsiyet: "kadin", not: "Yumuşak & samimi" },
        { id: "AZnzlk1XvdvUeBnXmlld", ad: "Domi", cinsiyet: "kadin", not: "Enerjik & canlı" },
        { id: "pNInz6obpgDQGcFmaJgB", ad: "Adam", cinsiyet: "erkek", not: "Derin & anlatıcı" },
        { id: "ErXwobaYiN019PkySvjV", ad: "Antoni", cinsiyet: "erkek", not: "Dengeli & doğal" },
        { id: "TxGEqnHWrfWFTfGW9XjX", ad: "Josh", cinsiyet: "erkek", not: "Genç & akıcı" }
      ],
      yerel: yerel
    };
  }

  function istatistik() {
    if (!sozlukCache) {
      return { hazir: false, toplam_benzersiz: 0, kovalar: 0, sayaclar: null };
    }
    var sayac = 0;
    if (sozlukCache.sayaclar) {
      Object.keys(sozlukCache.sayaclar).forEach(function (g) {
        sayac += Object.keys(sozlukCache.sayaclar[g] || {}).length;
      });
    }
    return {
      hazir: true,
      toplam_benzersiz: Number(sozlukCache.toplam_benzersiz || 0),
      kovalar: sayac,
      sayaclar: sozlukCache.sayaclar
    };
  }

  // Açılışta arka planda sessizce sözlüğü önbelleğe al
  yukle();

  global.NexTRUslupMotoru = {
    yukle: yukle,
    ayarOku: ayarOku,
    ayarYaz: ayarYaz,
    uret: uret,
    talimatOlustur: talimatOlustur,
    saglayiciSesKatalogu: saglayiciSesKatalogu,
    istatistik: istatistik,
    varsayilanKonuBul: varsayilanKonuBul,
    LEHCE_ADLARI: LEHCE_ADLARI,
    TARZ_ADLARI: TARZ_ADLARI,
    ROL_ADLARI: ROL_ADLARI
  };
})(window);
