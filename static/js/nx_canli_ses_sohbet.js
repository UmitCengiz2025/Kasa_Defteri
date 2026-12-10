(function (global) {
  "use strict";
  if (global.NexTRCanliSesSohbet) return;

  var aktif = false;
  var aktifMod = "hazir";
  var aktifWs = null;
  var aktifStream = null;
  var aktifAudioCtx = null;
  var aktifProc = null;
  var aktifRec = null;
  var oynatCtx = null;
  var oynatZaman = 0;
  var aktifKaynaklar = [];
  var openaiKayitParcalar = [];
  var openaiSessizSayac = 0;
  var openaiKonusmaBasladi = false;
  var openaiMesgul = false;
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

  function anahtarlariAl() {
    if (global.NexTRUstBar && typeof global.NexTRUstBar.apiAnahtarlariOku === "function") {
      return global.NexTRUstBar.apiAnahtarlariOku();
    }
    try {
      var r = global.localStorage.getItem("nx_ai_api_keys");
      return r ? (JSON.parse(r) || {}) : {};
    } catch (_) {
      return {};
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
    return ozel;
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

  function pcm24ParcaOynat(bytes) {
    var ctx = oynatCtxAl(24000);
    if (!ctx || !bytes || bytes.length < 2) return;
    var ornekSay = Math.floor(bytes.length / 2);
    var buf = ctx.createBuffer(1, ornekSay, 24000);
    var ch = buf.getChannelData(0);
    var dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    var kareTop = 0;
    for (var i = 0; i < ornekSay; i++) {
      var val = dv.getInt16(i * 2, true) / 32768;
      ch[i] = val;
      kareTop += val * val;
    }
    var rms = Math.min(1, Math.sqrt(kareTop / Math.max(1, ornekSay)) * 3.0);
    barBesle(rms);

    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    var simdi = ctx.currentTime;
    if (oynatZaman < simdi) oynatZaman = simdi + 0.02;
    src.start(oynatZaman);
    oynatZaman += buf.duration;
    aktifKaynaklar.push(src);
    src.onended = function () {
      var idx = aktifKaynaklar.indexOf(src);
      if (idx !== -1) aktifKaynaklar.splice(idx, 1);
      if (!aktifKaynaklar.length) barBesle(0);
    };
  }

  function sesKuyruguKes() {
    while (aktifKaynaklar.length) {
      try { aktifKaynaklar.pop().stop(); } catch (_) {}
    }
    oynatZaman = 0;
    barBesle(0);
  }

  function durdur() {
    aktif = false;
    if (aktifWs) {
      try { aktifWs.close(); } catch (_) {}
      aktifWs = null;
    }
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
    if (aktifRec) {
      try { aktifRec.abort ? aktifRec.abort() : aktifRec.stop(); } catch (_) {}
      aktifRec = null;
    }
    sesKuyruguKes();
    openaiKayitParcalar = [];
    openaiMesgul = false;
    durumBildir("hazir", "Canlı sesli sohbet kapatıldı.");
    return false;
  }

  function geminiLiveBaslat(keys, konu) {
    if (!global.navigator || !global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error("mikrofon_destek_yok"));
    }
    durumBildir("gemini_live", "Gemini Live Ses-Ses bağlanıyor...");
    var wsUrl = "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent?key=" + encodeURIComponent(keys.geminiKey);
    var Ctx = global.AudioContext || global.webkitAudioContext;
    return global.navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }).then(function (stream) {
      if (!aktif) { stream.getTracks().forEach(function (t) { t.stop(); }); return false; }
      aktifStream = stream;
      aktifWs = new global.WebSocket(wsUrl);

      aktifWs.onopen = function () {
        if (!aktifWs || aktifWs.readyState !== 1) return;
        var kurulum = {
          setup: {
            model: "models/gemini-2.5-flash-native-audio-preview-09-2025",
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName: seciliSesAdi("gemini") }
                }
              }
            },
            systemInstruction: {
              parts: [{ text: talimatAl(konu) }]
            }
          }
        };
        aktifWs.send(JSON.stringify(kurulum));
        durumBildir("gemini_live", "Gemini Live Ses-Ses açık — doğrudan konuşabilirsiniz.");

        aktifAudioCtx = new Ctx();
        var src = aktifAudioCtx.createMediaStreamSource(stream);
        aktifProc = aktifAudioCtx.createScriptProcessor(4096, 1, 1);
        aktifProc.onaudioprocess = function (ev) {
          if (!aktif || !aktifWs || aktifWs.readyState !== 1) return;
          var ch = ev.inputBuffer.getChannelData(0);
          var pcm = downsampleFloat32ToPcm16(ch, aktifAudioCtx.sampleRate || 48000, 16000);
          var b64 = uint8ToBase64(new Uint8Array(pcm.buffer));
          aktifWs.send(JSON.stringify({
            realtimeInput: {
              mediaChunks: [{ mimeType: "audio/pcm;rate=16000", data: b64 }]
            }
          }));
        };
        src.connect(aktifProc);
        aktifProc.connect(aktifAudioCtx.destination);
      };

      aktifWs.onmessage = function (ev) {
        if (!aktif) return;
        function isle(raw) {
          try {
            var d = JSON.parse(raw);
            var sc = d && d.serverContent;
            if (!sc) return;
            if (sc.interrupted) sesKuyruguKes();
            var mt = sc.modelTurn;
            if (mt && Array.isArray(mt.parts)) {
              mt.parts.forEach(function (part) {
                var inl = part && part.inlineData;
                if (inl && inl.data && String(inl.mimeType || "").indexOf("audio") !== -1) {
                  pcm24ParcaOynat(base64ToUint8(inl.data));
                }
              });
            }
          } catch (_) {}
        }
        if (typeof ev.data === "string") {
          isle(ev.data);
        } else if (ev.data && typeof ev.data.text === "function") {
          ev.data.text().then(isle).catch(function () {});
        }
      };

      aktifWs.onerror = function () {
        if (aktif) durumBildir("hata", "Gemini Live bağlantısında hata oluştu.");
      };
      aktifWs.onclose = function () {
        if (aktif) durdur();
      };
      return true;
    });
  }

  function openaiAudioTurGonder(keys, pcmChunks, inRate, konu) {
    if (!pcmChunks.length || openaiMesgul || !aktif) return;
    var toplamLen = 0;
    pcmChunks.forEach(function (a) { toplamLen += a.length; });
    if (toplamLen < Math.round((inRate || 16000) * 0.35)) return;

    var birlesik = new Float32Array(toplamLen);
    var off = 0;
    pcmChunks.forEach(function (a) { birlesik.set(a, off); off += a.length; });
    var pcm16 = downsampleFloat32ToPcm16(birlesik, inRate || 48000, 16000);
    var wavB64 = pcm16ToWavBase64(pcm16, 16000);

    openaiMesgul = true;
    durumBildir("openai_ses", "OpenAI Ses-Ses düşünüyor ve konuşuyor...");
    global.fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + keys.openaiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-audio-preview",
        modalities: ["text", "audio"],
        audio: { voice: seciliSesAdi("openai"), format: "wav" },
        messages: [
          { role: "system", content: talimatAl(konu) },
          {
            role: "user",
            content: [
              { type: "input_audio", input_audio: { data: wavB64, format: "wav" } }
            ]
          }
        ]
      })
    }).then(function (r) {
      if (!r || !r.ok) throw new Error("openai_audio_http_" + (r ? r.status : 0));
      return r.json();
    }).then(function (res) {
      var msg = res && res.choices && res.choices[0] && res.choices[0].message;
      var aud = msg && msg.audio && msg.audio.data;
      if (!aud) throw new Error("openai_audio_bos");
      var bytes = base64ToUint8(aud);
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
            openaiMesgul = false;
            if (aktif) durumBildir("openai_ses", "OpenAI Ses-Ses dinlemede — konuşabilirsiniz.");
          };
          s.start(0);
        });
      }
      openaiMesgul = false;
    }).catch(function () {
      openaiMesgul = false;
      if (aktif) durumBildir("openai_ses", "Sesli yanıt alınamadı, tekrar konuşabilirsiniz.");
    });
  }

  function openaiSesSohbetBaslat(keys, konu) {
    if (!global.navigator || !global.navigator.mediaDevices || !global.navigator.mediaDevices.getUserMedia) {
      return Promise.reject(new Error("mikrofon_destek_yok"));
    }
    var Ctx = global.AudioContext || global.webkitAudioContext;
    durumBildir("openai_ses", "OpenAI Ses-Ses modu başlatılıyor...");
    return global.navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }).then(function (stream) {
      if (!aktif) { stream.getTracks().forEach(function (t) { t.stop(); }); return false; }
      aktifStream = stream;
      aktifAudioCtx = new Ctx();
      var src = aktifAudioCtx.createMediaStreamSource(stream);
      aktifProc = aktifAudioCtx.createScriptProcessor(4096, 1, 1);
      openaiKayitParcalar = [];
      openaiSessizSayac = 0;
      openaiKonusmaBasladi = false;
      openaiMesgul = false;

      aktifProc.onaudioprocess = function (ev) {
        if (!aktif || openaiMesgul) return;
        var ch = new Float32Array(ev.inputBuffer.getChannelData(0));
        var top = 0;
        for (var i = 0; i < ch.length; i++) top += ch[i] * ch[i];
        var rms = Math.sqrt(top / Math.max(1, ch.length));
        if (rms > 0.022) {
          openaiKonusmaBasladi = true;
          openaiSessizSayac = 0;
          openaiKayitParcalar.push(ch);
          if (openaiKayitParcalar.length > 140) {
            var gonder1 = openaiKayitParcalar.slice();
            openaiKayitParcalar = [];
            openaiKonusmaBasladi = false;
            openaiAudioTurGonder(keys, gonder1, aktifAudioCtx.sampleRate, konu);
          }
        } else if (openaiKonusmaBasladi) {
          openaiKayitParcalar.push(ch);
          openaiSessizSayac += 1;
          if (openaiSessizSayac >= 9) {
            var gonder2 = openaiKayitParcalar.slice();
            openaiKayitParcalar = [];
            openaiKonusmaBasladi = false;
            openaiSessizSayac = 0;
            openaiAudioTurGonder(keys, gonder2, aktifAudioCtx.sampleRate, konu);
          }
        }
      };
      src.connect(aktifProc);
      aktifProc.connect(aktifAudioCtx.destination);
      durumBildir("openai_ses", "OpenAI Ses-Ses açık — konuştuğunuzda otomatik yanıtlanır.");
      return true;
    });
  }

  function tarayiciYedekSohbetBaslat(konu) {
    var SR = global.SpeechRecognition || global.webkitSpeechRecognition;
    if (!SR) {
      durumBildir("yerel_uyari", "API anahtarı veya tarayıcı ses tanıma bulunamadı.");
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
      durumBildir("yerel_sohbet", "Yerel Sesli Rehber Sohbeti açık (API anahtarsız mod).");
      return Promise.resolve(true);
    } catch (_) {
      durdur();
      return Promise.resolve(false);
    }
  }

  function modOku() {
    var keys = anahtarlariAl();
    var kaynak = sesKaynakAl();
    if (kaynak === "gemini" && keys.geminiKey) return { kod: "gemini_live", ad: "Gemini Live Ses→Ses (Yazısız Hızlı)" };
    if (kaynak === "openai" && keys.openaiKey) return { kod: "openai_ses", ad: "OpenAI Ses→Ses (Yazısız Hızlı)" };
    if (keys.geminiKey) return { kod: "gemini_live", ad: "Gemini Live Ses→Ses (Yazısız Hızlı)" };
    if (keys.openaiKey) return { kod: "openai_ses", ad: "OpenAI Ses→Ses (Yazısız Hızlı)" };
    return { kod: "yerel_sohbet", ad: "Anahtarsız Akıllı Sesli Rehber (Yerel)" };
  }

  function baslat(ops) {
    var o = ops || {};
    if (typeof o.onDurum === "function") durumDinleyici = o.onDurum;
    if (aktif) durdur();
    aktif = true;
    var sec = modOku();
    var keys = anahtarlariAl();
    var konu = o.konu || "";
    if (sec.kod === "gemini_live" && keys.geminiKey) {
      return geminiLiveBaslat(keys, konu).catch(function () {
        return tarayiciYedekSohbetBaslat(konu);
      });
    }
    if (sec.kod === "openai_ses" && keys.openaiKey) {
      return openaiSesSohbetBaslat(keys, konu).catch(function () {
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
