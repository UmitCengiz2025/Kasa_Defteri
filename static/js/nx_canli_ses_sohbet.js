/* NexTR & Sudeloji Canlı Sesli Sohbet — Sunucu Kasası İzole Köprüsü + Anahtarsız Yerel Fallback */
(function (global) {
  "use strict";
  if (global.NexTRCanliSesSohbet) return;

  var aktif = false;
  var aktifMod = "hazir";
  var aktifStream = null;
  var aktifAudioCtx = null;
  var aktifProc = null;
  var aktifRec = null;
  var oynatCtx = null;
  var oynatZaman = 0;
  var aktifKaynaklar = [];
  var sesKayitParcalar = [];
  var sessizSayac = 0;
  var konusmaBasladi = false;
  var kopruMesgul = false;
  var durumDinleyici = null;

  function durumBildir(kod, mesaj) {
    aktifMod = kod || aktifMod;
    try {
      global.dispatchEvent(new CustomEvent("nx-canli-ses-durum", {
        detail: { aktif: aktif, mod: aktifMod, mesaj: mesaj || "" }
      }));
    } catch (_) {}
    if (typeof durumDinleyici === "function") {
      try { durumDinleyici({ aktif: aktif, mod: aktifMod, mesaj: mesaj || "" }); } catch (_) {}
    }
  }

  function sesKaynakAl() {
    if (global.NexTRUstBar && typeof global.NexTRUstBar.sesKaynakOku === "function") {
      return global.NexTRUstBar.sesKaynakOku();
    }
    try { return global.localStorage.getItem("nx_ai_ses_kaynak") || "oto"; } catch (_) { return "oto"; }
  }

  function talimatAl(konu) {
    if (global.NexTRUslupMotoru && typeof global.NexTRUslupMotoru.talimatOlustur === "function") {
      return global.NexTRUslupMotoru.talimatOlustur(konu || "");
    }
    return "Sen yardımcı ve kısa konuşan Türkçe sesli asistansın.";
  }

  function seciliSesAdi(saglayici) {
    var kCfg = (global.NexTRUslupMotoru && global.NexTRUslupMotoru.ayarOku().karakter) || {};
    var ozel = String(kCfg.saglayiciSes || "").trim();
    if (saglayici === "gemini") {
      var gList = ["Aoede", "Kore", "Leda", "Zephyr", "Puck", "Charon", "Fenrir", "Orus"];
      if (gList.indexOf(ozel) !== -1) return ozel;
      return "Aoede";
    }
    if (saglayici === "openai") {
      var oList = ["coral", "nova", "sage", "alloy", "ballad", "ash", "echo", "fable", "onyx", "shimmer", "verse"];
      if (oList.indexOf(ozel) !== -1) return ozel;
      return "coral";
    }
    return ozel || "coral";
  }

  function sesKopruUrlAl() {
    try {
      var loc = global.location || {};
      var h = String(loc.hostname || "").toLowerCase();
      var p = String(loc.port || "");
      if ((h === "127.0.0.1" || h === "localhost") && p === "5000") {
        return "/api/asistan/ses-sohbet";
      }
      var cfg = global.NEXTR_CONFIG || {};
      var aday = String(cfg.ASISTAN_API_URL || cfg.API_BASE_URL || "").trim();
      if (aday) {
        var u = new URL(aday);
        var uh = u.hostname.toLowerCase();
        if (u.protocol === "https:" && (uh === "nextr.tr" || uh.endsWith(".nextr.tr"))) {
          return u.origin + "/api/asistan/ses-sohbet";
        }
        if (u.protocol === "http:" && (uh === "127.0.0.1" || uh === "localhost") && u.port === "5000") {
          return u.origin + "/api/asistan/ses-sohbet";
        }
      }
    } catch (_) {}
    return "";
  }

  function barBesle(rms) {
    if (global.NexTRUstBar && typeof global.NexTRUstBar.barSeviyeBesle === "function") {
      global.NexTRUstBar.barSeviyeBesle(rms);
    }
  }

  function uint8ToBase64(bytes) {
    var bin = "";
    var chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return global.btoa(bin);
  }

  function base64ToUint8(b64) {
    var bin = global.atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function downsampleFloat32ToPcm16(input, inRate, outRate) {
    if (!input || !input.length) return new Int16Array(0);
    var ratio = inRate / outRate;
    var yeniUzunluk = Math.max(1, Math.round(input.length / ratio));
    var out = new Int16Array(yeniUzunluk);
    for (var i = 0; i < yeniUzunluk; i++) {
      var pos = Math.min(input.length - 1, Math.floor(i * ratio));
      var s = Math.max(-1, Math.min(1, input[pos]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out;
  }

  function pcm16ToWavBase64(int16Arr, sampleRate) {
    var len = int16Arr.length * 2;
    var buf = new ArrayBuffer(44 + len);
    var v = new DataView(buf);
    function wStr(off, str) {
      for (var i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i));
    }
    wStr(0, "RIFF");
    v.setUint32(4, 36 + len, true);
    wStr(8, "WAVE");
    wStr(12, "fmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, sampleRate, true);
    v.setUint32(28, sampleRate * 2, true);
    v.setUint16(32, 2, true);
    v.setUint16(34, 16, true);
    wStr(36, "data");
    v.setUint32(40, len, true);
    for (var i = 0; i < int16Arr.length; i++) {
      v.setInt16(44 + i * 2, int16Arr[i], true);
    }
    return uint8ToBase64(new Uint8Array(buf));
  }

  function oynatCtxAl(rate) {
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    if (!oynatCtx || oynatCtx.state === "closed") {
      oynatCtx = new Ctx({ sampleRate: rate || 24000 });
      oynatZaman = 0;
    }
    if (oynatCtx.state === "suspended" && typeof oynatCtx.resume === "function") {
      try { oynatCtx.resume(); } catch (_) {}
    }
    return oynatCtx;
  }

  function sesKuyruguKes() {
    while (aktifKaynaklar.length) {
      try { aktifKaynaklar.pop().stop(); } catch (_) {}
    }
    oynatZaman = 0;
    barBesle(0);
  }

  function mikrofonKaynakTemizle() {
    if (aktifProc) {
      try { aktifProc.disconnect(); } catch (_) {}
      aktifProc = null;
    }
    if (aktifAudioCtx) {
      try { aktifAudioCtx.close(); } catch (_) {}
      aktifAudioCtx = null;
    }
    if (aktifStream) {
      try {
        aktifStream.getTracks().forEach(function (t) { t.stop(); });
      } catch (_) {}
      aktifStream = null;
    }
  }

  function durdur() {
    aktif = false;
    mikrofonKaynakTemizle();
    if (aktifRec) {
      try { aktifRec.abort ? aktifRec.abort() : aktifRec.stop(); } catch (_) {}
      aktifRec = null;
    }
    sesKuyruguKes();
    sesKayitParcalar = [];
    sessizSayac = 0;
    konusmaBasladi = false;
    kopruMesgul = false;
    durumBildir("hazir", "Canlı sesli sohbet kapatıldı.");
    return false;
  }

  function sunucuSesTurGonder(kopruUrl, pcmChunks, inRate, konu) {
    if (!pcmChunks.length || kopruMesgul || !aktif) return;
    var toplamLen = 0;
    pcmChunks.forEach(function (a) { toplamLen += a.length; });
    if (toplamLen < Math.round((inRate || 16000) * 0.35)) return;

    var birlesik = new Float32Array(toplamLen);
    var off = 0;
    pcmChunks.forEach(function (a) { birlesik.set(a, off); off += a.length; });
    var pcm16 = downsampleFloat32ToPcm16(birlesik, inRate || 48000, 16000);
    var wavB64 = pcm16ToWavBase64(pcm16, 16000);
    var kaynak = sesKaynakAl();

    kopruMesgul = true;
    durumBildir("sunucu_kopru", "Sunucu güvenli ses köprüsü yanıtlıyor...");
    global.fetch(kopruUrl, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        audio_b64: wavB64,
        format: "wav",
        saglayici: kaynak,
        ses: seciliSesAdi(kaynak === "gemini" ? "gemini" : "openai"),
        talimat: talimatAl(konu),
        konu: konu || ""
      })
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (res) {
        return { status: r.status, ok: r.ok, body: res };
      });
    }).then(function (sonuc) {
      var res = sonuc.body || {};
      if (!sonuc.ok || !res.ok) {
        kopruMesgul = false;
        if (sonuc.status === 401 || res.fallback === "yerel") {
          mikrofonKaynakTemizle();
          durumBildir("yerel_sohbet", res.hata || "Yerel sesli rehber moduna geçildi.");
          tarayiciYedekSohbetBaslat(konu);
          return;
        }
        if (aktif) durumBildir("sunucu_kopru", res.hata || "Sesli yanıt alınamadı, tekrar konuşabilirsiniz.");
        return;
      }

      if (res.audio_b64) {
        var bytes = base64ToUint8(res.audio_b64);
        var ctx = oynatCtxAl(24000);
        if (ctx) {
          return ctx.decodeAudioData(bytes.buffer.slice(0)).then(function (abuf) {
            var s = ctx.createBufferSource();
            s.buffer = abuf;
            s.connect(ctx.destination);
            aktifKaynaklar.push(s);
            barBesle(0.55);
            s.onended = function () {
              var idx = aktifKaynaklar.indexOf(s);
              if (idx !== -1) aktifKaynaklar.splice(idx, 1);
              barBesle(0);
              kopruMesgul = false;
              if (aktif) durumBildir("sunucu_kopru", "Sunucu ses köprüsü dinlemede — konuşabilirsiniz.");
            };
            s.start(0);
            if (res.metin) {
              durumBildir("sunucu_kopru", String(res.metin));
            }
          });
        }
      }

      kopruMesgul = false;
      if (res.metin) {
        durumBildir("sunucu_kopru", String(res.metin));
        if (global.NexTRUstBar && typeof global.NexTRUstBar.seslendir === "function") {
          global.NexTRUstBar.seslendir(String(res.metin), { zorla: true });
        }
      } else if (aktif) {
        durumBildir("sunucu_kopru", "Sunucu ses köprüsü dinlemede — konuşabilirsiniz.");
      }
    }).catch(function () {
      kopruMesgul = false;
      if (aktif) {
        mikrofonKaynakTemizle();
        durumBildir("yerel_sohbet", "Sunucu köprüsüne ulaşılamadı; yerel sesli rehbere geçildi.");
        tarayiciYedekSohbetBaslat(konu);
      }
    });
  }

  function sunucuKopruBaslat(kopruUrl, konu) {
    if (!global.navigator || !global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error("mikrofon_destek_yok"));
    }
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return Promise.reject(new Error("webaudio_destek_yok"));
    durumBildir("sunucu_kopru", "Sunucu güvenli ses köprüsü başlatılıyor...");
    return global.navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (stream) {
      if (!aktif) { stream.getTracks().forEach(function (t) { t.stop(); }); return false; }
      aktifStream = stream;
      aktifAudioCtx = new Ctx();
      var src = aktifAudioCtx.createMediaStreamSource(stream);
      aktifProc = aktifAudioCtx.createScriptProcessor(4096, 1, 1);
      sesKayitParcalar = [];
      sessizSayac = 0;
      konusmaBasladi = false;
      kopruMesgul = false;

      aktifProc.onaudioprocess = function (ev) {
        if (!aktif || kopruMesgul) return;
        var ch = new Float32Array(ev.inputBuffer.getChannelData(0));
        var top = 0;
        for (var i = 0; i < ch.length; i++) top += ch[i] * ch[i];
        var rms = Math.sqrt(top / Math.max(1, ch.length));
        if (rms > 0.022) {
          konusmaBasladi = true;
          sessizSayac = 0;
          sesKayitParcalar.push(ch);
          if (sesKayitParcalar.length > 140) {
            var gonder1 = sesKayitParcalar.slice();
            sesKayitParcalar = [];
            konusmaBasladi = false;
            sunucuSesTurGonder(kopruUrl, gonder1, aktifAudioCtx.sampleRate, konu);
          }
        } else if (konusmaBasladi) {
          sesKayitParcalar.push(ch);
          sessizSayac += 1;
          if (sessizSayac >= 9) {
            var gonder2 = sesKayitParcalar.slice();
            sesKayitParcalar = [];
            konusmaBasladi = false;
            sessizSayac = 0;
            sunucuSesTurGonder(kopruUrl, gonder2, aktifAudioCtx.sampleRate, konu);
          }
        }
      };
      src.connect(aktifProc);
      aktifProc.connect(aktifAudioCtx.destination);
      durumBildir("sunucu_kopru", "Sunucu ses köprüsü açık — konuştuğunuzda kasa üzerinden yanıtlanır.");
      return true;
    });
  }

  function tarayiciYedekSohbetBaslat(konu) {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      durumBildir("yerel_uyari", "Bu tarayıcıda ses tanıma desteği bulunamadı.");
      aktif = false;
      return Promise.resolve(false);
    }
    aktifRec = new SR();
    aktifRec.lang = "tr-TR";
    aktifRec.continuous = true;
    aktifRec.interimResults = false;
    aktifRec.onresult = function (ev) {
      if (!aktif || !ev || !ev.results) return;
      var son = ev.results[ev.results.length - 1];
      if (!son || !son[0]) return;
      var duyulan = String(son[0].transcript || "").trim();
      if (!duyulan) return;
      var hedeflenen = konu || (global.NexTRUslupMotoru ? global.NexTRUslupMotoru.varsayilanKonuBul() : "sistem_genel");
      if (duyulan.toLowerCase().indexOf("uyku") !== -1 || duyulan.toLowerCase().indexOf("yorgun") !== -1) hedeflenen = "yolar_uyku";
      else if (duyulan.toLowerCase().indexOf("mesafe") !== -1 || duyulan.toLowerCase().indexOf("araç") !== -1) hedeflenen = "yolar_mesafe";
      var yanit = global.NexTRUslupMotoru
        ? global.NexTRUslupMotoru.uret(hedeflenen, { kullanici: "dinleyici" })
        : ("Anladım: " + duyulan);
      durumBildir("yerel_sohbet", "Duyulan: \"" + duyulan + "\" → " + yanit);
      if (global.NexTRUstBar && typeof global.NexTRUstBar.seslendir === "function") {
        global.NexTRUstBar.seslendir(yanit, { zorla: true });
      }
    };
    aktifRec.onerror = function () {
      if (aktif) durumBildir("yerel_sohbet", "Mikrofon dinleme yenileniyor...");
    };
    aktifRec.onend = function () {
      if (aktif && aktifRec) {
        try { aktifRec.start(); } catch (_) {}
      }
    };
    try {
      aktifRec.start();
      durumBildir("yerel_sohbet", "Yerel Sesli Rehber Sohbeti açık (tarayıcı anahtarsız mod).");
      return Promise.resolve(true);
    } catch (_) {
      durdur();
      return Promise.resolve(false);
    }
  }

  function modOku() {
    var kopruUrl = sesKopruUrlAl();
    if (kopruUrl) {
      return { kod: "sunucu_kopru", ad: "Sunucu Güvenli Ses Köprüsü (Kasa İzole)" };
    }
    return { kod: "yerel_sohbet", ad: "Anahtarsız Akıllı Sesli Rehber (Yerel)" };
  }

  function baslat(ops) {
    var o = ops || {};
    if (typeof o.onDurum === "function") durumDinleyici = o.onDurum;
    if (aktif) durdur();
    aktif = true;
    var konu = o.konu || "";
    var kopruUrl = sesKopruUrlAl();
    if (kopruUrl) {
      return sunucuKopruBaslat(kopruUrl, konu).catch(function () {
        return tarayiciYedekSohbetBaslat(konu);
      });
    }
    return tarayiciYedekSohbetBaslat(konu);
  }

  global.NexTRCanliSesSohbet = {
    baslat: baslat,
    durdur: durdur,
    aktifMi: function () { return aktif; },
    modOku: modOku
  };
})(window);
