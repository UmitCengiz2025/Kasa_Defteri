/* Kasa Defteri Çekirdek Motoru (Kripto, HES, Drive, İşlemler ve Null-Güvenli A5 Sayfa Yöneticisi) */
(function (global) {
  "use strict";

  var DEFAULT_PUBKEY_B64U = "MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAxt6Go4bRIg4c2daQGYff9_yh-yiWgZxng2FldWYcNOg0dnkXOeVFQyEpr-LrQEIATrcTuTybiIliMz13jua3pm5lKDDpaiuxge-Kq1nbZDvNLBGJOE5sIxRzIu_QPkvM_ObCgXoxsqyEw-6uVbUq_mRR-wXEjEhGl89dz3zHhJEaM0GWELsyj3N4g3XSWjpW_0eA1eq0jcstWcnZC5CZXLszmwkWY872PcG0u3UtuZYSkffWsOV7vQg_Rsk4W3O26wV0GkIrOfkDH961bdxuJ7hsaQxB1HnDh5fU_uKHNadN3V_BS77rT2UrduJHaRAifm-bfPj0wA29pZ8_ztz7XQIDAQAB";

  function byId(id) { return document.getElementById(id); }
  function setText(id, txt) { var el = byId(id); if (el) el.innerText = String(txt == null ? "" : txt); }
  function setVal(id, v) { var el = byId(id); if (el) el.value = String(v == null ? "" : v); }
  function toggleClass(id, cls, force) { var el = byId(id); if (el) el.classList.toggle(cls, !!force); }

  function localYMD(d) {
    var dt = d || new Date();
    return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
  }

  function toB64Url(bytes) {
    var u8 = new Uint8Array(bytes);
    var bin = "";
    for (var i = 0; i < u8.length; i++) bin += String.fromCharCode(u8[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function objToB64Url(obj) {
    return toB64Url(new TextEncoder().encode(JSON.stringify(obj)));
  }

  function fromB64UrlBytes(b64u) {
    var clean = String(b64u || "").trim().replace(/-/g, "+").replace(/_/g, "/");
    var pad = "=".repeat((4 - (clean.length % 4)) % 4);
    var bin = atob(clean + pad);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function safeJsonParse(raw, fallback) {
    try { return JSON.parse(raw || "null") || fallback; } catch (_) { return fallback; }
  }

  var vaultIdentity = null;
  var isReadOnly = true;
  var activePayload = null;
  var transactions = safeJsonParse(localStorage.getItem("kasa_v2_tx") || localStorage.getItem("kasa_transactions"), []);
  var rates = safeJsonParse(localStorage.getItem("kasa_v2_rates") || localStorage.getItem("kasa_rates"), { USD: 36.50, EUR: 39.20 });
    function refreshLiveRates() {
      var _uBase = "https://" + "https://er-api.com" + "/v6/latest/";
      Promise.all([
        fetch(_uBase + "USD", { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; }),
        fetch(_uBase + "EUR", { cache: "no-store" }).then(function(r){ return r.ok ? r.json() : null; }).catch(function(){ return null; })
      ]).then(function(res) {
        var degisti = false;
        if (res[0] && res[0].rates && Number(res[0].rates.TRY) > 10) {
          rates.USD = Number(Number(res[0].rates.TRY).toFixed(2));
          degisti = true;
        }
        if (res[1] && res[1].rates && Number(res[1].rates.TRY) > 10) {
          rates.EUR = Number(Number(res[1].rates.TRY).toFixed(2));
          degisti = true;
        }
        if (degisti) {
          try { localStorage.setItem("kasa_v2_rates", JSON.stringify(rates)); } catch (_e) {}
          if (typeof renderAll === "function") renderAll();
          if (typeof updateFormRateVis === "function") updateFormRateVis();
        }
      });
    }
  var connCfg = safeJsonParse(localStorage.getItem("kasa_v2_conn"), {});
  var userProfile = safeJsonParse(localStorage.getItem("kasa_v2_profile"), { gmail: "", phone: "", name: "" });

  var formType = "INCOME";
  var sortField = "date";
  var sortAsc = false;
  var pendingDelId = null;
  var camStream = null;
  var lastReqQrToken = "";
  var kasaAktifEkran = "home";
  var txPage = 1;
  var TX_PAGE_LIMIT = 20;

  function fmtMoney(n, cur) {
    var c = cur || "TL";
    var sym = c === "TL" ? "₺" : (c === "USD" ? "$" : "€");
    return sym + Number(n || 0).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  async function initVaultIdentity() {
    var db = await new Promise(function (resolve, reject) {
      var req = indexedDB.open("KasaHardwareVaultV2", 1);
      req.onupgradeneeded = function () { req.result.createObjectStore("secure"); };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
    function getVal(k) {
      return new Promise(function (res) {
        var tx = db.transaction("secure", "readonly");
        var r = tx.objectStore("secure").get(k);
        r.onsuccess = function () { res(r.result); };
        r.onerror = function () { res(null); };
      });
    }
    function setValStorage(k, v) {
      return new Promise(function (res) {
        var tx = db.transaction("secure", "readwrite");
        tx.objectStore("secure").put(v, k);
        tx.oncomplete = function () { res(); };
      });
    }

    var hwKey = await getVal("deviceKeyPair");
    if (!hwKey) {
      hwKey = await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, false, ["sign", "verify"]);
      await setValStorage("deviceKeyPair", hwKey);
    }
    var spki = await crypto.subtle.exportKey("spki", hwKey.publicKey);
    var hashBuf = await crypto.subtle.digest("SHA-256", spki);
    var hex = Array.from(new Uint8Array(hashBuf)).slice(0, 5).map(function (b) { return b.toString(16).padStart(2, "0"); }).join("").toUpperCase();
    var hes = "KS-" + hex.slice(0, 4) + "-" + hex.slice(4, 8) + "-" + hex.slice(8, 10);

    var sealedGmail = await getVal("sealedGmail");
    if (sealedGmail) userProfile.gmail = sealedGmail;
    return { db: db, getVal: getVal, setVal: setValStorage, hes: hes };
  }

  async function verifyAndApplyKACT2(actToken, isNewScan) {
    if (!actToken || String(actToken).trim().indexOf("KACT2|") !== 0) {
      throw new Error("Geçersiz sertifika formatı! KACT2 kodu bekleniyor.");
    }
    var raw = String(actToken).trim().slice(6);
    var dotIdx = raw.indexOf(".");
    if (dotIdx < 0) throw new Error("Sertifika imzası eksik veya bozuk.");

    var payloadB64u = raw.slice(0, dotIdx);
    var sigB64u = raw.slice(dotIdx + 1);
    var pubKeyStr = (connCfg.pubKey || DEFAULT_PUBKEY_B64U).trim();

    var pubKey = await crypto.subtle.importKey(
      "spki",
      fromB64UrlBytes(pubKeyStr),
      { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
      false,
      ["verify"]
    );
    var valid = await crypto.subtle.verify(
      "RSASSA-PKCS1-v1_5",
      pubKey,
      fromB64UrlBytes(sigB64u),
      new TextEncoder().encode(payloadB64u)
    );
    if (!valid) throw new Error("Kriptografik imza doğrulanamadı! Sahte veya başka sunucuya ait karekod.");

    var payload = JSON.parse(new TextDecoder().decode(fromB64UrlBytes(payloadB64u)));
    if (String(payload.hes).toUpperCase() !== vaultIdentity.hes) {
      throw new Error("Bu karekod başka bir cihaza (" + payload.hes + ") aittir! Bu cihazda açılamaz.");
    }
    var sealedGmail = await vaultIdentity.getVal("sealedGmail");
    var currentGmail = (sealedGmail || userProfile.gmail || "").trim().toLowerCase();
    if (currentGmail && payload.gmail.toLowerCase() !== currentGmail) {
      throw new Error("Bu lisans farklı bir Gmail hesabına (" + payload.gmail + ") tanımlanmış!");
    }
    var lastSeq = (await vaultIdentity.getVal("lastAppliedSeq")) || 0;
    if (isNewScan && Number(payload.seq) <= Number(lastSeq)) {
      throw new Error("Bu aktivasyon karekodu daha önce kullanılmış (Tek Kullanımlık)!");
    }

    var nowSec = Math.floor(Date.now() / 1000);
    var maxSeen = (await vaultIdentity.getVal("maxSeenTs")) || 0;
    if (nowSec + 600 < maxSeen) {
      isReadOnly = true;
      throw new Error("Cihaz tarihi geri alınmış! Güvenlik kilidi nedeniyle Salt Okunur moda geçildi.");
    }
    await vaultIdentity.setVal("maxSeenTs", Math.max(maxSeen, nowSec, Number(payload.iat || 0)));

    userProfile.gmail = payload.gmail.toLowerCase();
    saveUserProfile();
    await vaultIdentity.setVal("sealedGmail", userProfile.gmail);
    await vaultIdentity.setVal("activeToken", String(actToken).trim());

    if (isNewScan) {
      await vaultIdentity.setVal("lastAppliedSeq", Number(payload.seq));
      if (connCfg.apiUrl && navigator.onLine) {
        fetch(connCfg.apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "consume", lic_id: payload.id, hes: vaultIdentity.hes })
        }).catch(function () {});
      }
    }

    activePayload = payload;
    isReadOnly = nowSec >= Number(payload.exp);
    updateLicenseUI();
    return { payload: payload, isReadOnly: isReadOnly };
  }

  function updateLicenseUI() {
    var hdrBadge = byId("hdrLicBadge");
    var warnBanner = byId("warnBanner");
    var lockBanner = byId("lockBanner");
    var titleEl = byId("vaultStatusTitle");
    var subEl = byId("vaultStatusSub");
    var btnHome = byId("btnNewTxHome");
    var btnTop = byId("btnNewTxTop");
    var gmailInput = byId("userGmailInput");
    var certCard = byId("myCertCard");
    var nowSec = Math.floor(Date.now() / 1000);

    if (!activePayload) {
      isReadOnly = true;
      if (hdrBadge) { hdrBadge.className = "pill pill-exp"; hdrBadge.innerText = "Lisanssız • Salt Okunur"; }
      if (warnBanner) warnBanner.classList.add("hidden");
      if (lockBanner) lockBanner.classList.remove("hidden");
      setText("lockBannerTxt", "Salt Okunur Mod: Yeni kayıt için Lisans & HES sayfasından lisansınızı aktif edin.");
      if (titleEl) titleEl.innerText = "Kasa Yazma Kilidi Kapalı";
      if (subEl) subEl.innerText = "Ödeme bildirimi veya Aktivasyon Karekodu ile kasanızı açabilirsiniz.";
      if (btnHome) { btnHome.classList.add("is-readonly"); btnHome.dataset.readonly = "1"; }
      if (btnTop) { btnTop.classList.add("is-readonly"); btnTop.dataset.readonly = "1"; }
      if (certCard) certCard.classList.add("hidden");
      return;
    }

    if (gmailInput) {
      gmailInput.value = activePayload.gmail;
      gmailInput.readOnly = true;
    }
    toggleClass("gmailLockedHint", "hidden", false);

    var remDays = Math.ceil((Number(activePayload.exp) - nowSec) / 86400);
    var expDateStr = localYMD(new Date(Number(activePayload.exp) * 1000));

    if (certCard) {
      certCard.classList.remove("hidden");
      if (vaultIdentity) {
        vaultIdentity.getVal("activeToken").then(function (tok) {
          if (tok) drawStyledQR("myCertCanvas", tok, "SERTİFİKA • " + vaultIdentity.hes, activePayload.gmail + " • " + expDateStr);
        });
      }
    }

    if (remDays <= 0) {
      isReadOnly = true;
      if (hdrBadge) { hdrBadge.className = "pill pill-exp"; hdrBadge.innerText = "Süre Doldu • Salt Okunur"; }
      if (warnBanner) warnBanner.classList.add("hidden");
      if (lockBanner) lockBanner.classList.remove("hidden");
      setText("lockBannerTxt", "Lisans süreniz (" + expDateStr + ") doldu. Kendi Google Drive yedeğinizi Salt Okunur açabilirsiniz.");
      if (titleEl) titleEl.innerText = "Lisans Süresi Doldu (Salt Okunur Mod)";
      if (subEl) subEl.innerText = "Bitiş: " + expDateStr + " • Geçmiş kayıtlarınız ve Drive yedeğiniz güvende.";
      if (btnHome) { btnHome.classList.add("is-readonly"); btnHome.dataset.readonly = "1"; }
      if (btnTop) { btnTop.classList.add("is-readonly"); btnTop.dataset.readonly = "1"; }
    } else {
      isReadOnly = false;
      if (hdrBadge) {
        hdrBadge.className = remDays <= 7 ? "pill pill-gold" : "pill pill-inc";
        hdrBadge.innerText = "Aktif • " + remDays + " Gün";
      }
      if (lockBanner) lockBanner.classList.add("hidden");
      if (warnBanner) {
        if (remDays <= 7) {
          warnBanner.classList.remove("hidden");
          setText("warnBannerTxt", "Lisansınızın bitmesine " + remDays + " gün kaldı (" + expDateStr + ").");
        } else {
          warnBanner.classList.add("hidden");
        }
      }
      if (titleEl) titleEl.innerText = "Lisans Aktif (" + remDays + " Gün Kaldı)";
      if (subEl) subEl.innerText = activePayload.gmail + " • Bitiş Tarihi: " + expDateStr;
      if (btnHome) { btnHome.classList.remove("is-readonly"); btnHome.dataset.readonly = "0"; }
      if (btnTop) { btnTop.classList.remove("is-readonly"); btnTop.dataset.readonly = "0"; }
    }
  }

  function drawStyledQR(canvasId, text, title, subtitle) {
    var canvas = byId(canvasId);
    if (!canvas || typeof qrcode === "undefined") return;
    var qr = qrcode(0, "M");
    qr.addData(text);
    qr.make();
    var count = qr.getModuleCount();
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    var size = canvas.width - 44;
    var cell = size / count;
    var ox = 22, oy = 18;
    ctx.fillStyle = "#16181C";
    for (var r = 0; r < count; r++) {
      for (var c = 0; c < count; c++) {
        if (qr.isDark(r, c)) {
          ctx.fillRect(Math.floor(ox + c * cell), Math.floor(oy + r * cell), Math.ceil(cell), Math.ceil(cell));
        }
      }
    }
    var lineY = oy + size + 12;
    ctx.fillStyle = "#C8A23B";
    ctx.fillRect(24, lineY, canvas.width - 48, 2);
    ctx.fillStyle = "#16181C";
    ctx.font = "bold 12px Open Sans, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(title, canvas.width / 2, lineY + 20);
    ctx.fillStyle = "#555555";
    ctx.font = "11px Open Sans, sans-serif";
    ctx.fillText(subtitle, canvas.width / 2, lineY + 38);
  }

  async function submitHybridRequest() {
    saveUserProfile();
    var gmail = (userProfile.gmail || "").trim().toLowerCase();
    var phone = (userProfile.phone || "").replace(/\D/g, "");
    var name = (userProfile.name || "").trim() || "Kullanıcı";
    var daysEl = byId("reqDaysSelect");
    var days = parseInt(daysEl ? daysEl.value : "30", 10) || 30;
    var refEl = byId("reqReceiptInput");
    var ref = refEl ? refEl.value.trim() : "";

    if (!gmail || gmail.indexOf("@") === -1) {
      alert("Lütfen geçerli Gmail adresinizi girin (Lisans ve Google Drive yedeği bu hesaba kilitlenecektir).");
      return;
    }
    if (!phone || phone.length < 10) {
      alert("Lütfen WhatsApp numaranızı (905...) girin.");
      return;
    }

    var reqObj = { v: 2, hes: vaultIdentity.hes, gmail: gmail, phone: phone, name: name, days: days, ref: ref, ts: Math.floor(Date.now() / 1000) };
    lastReqQrToken = "KREQ2|" + objToB64Url(reqObj);

    toggleClass("reqQrWrap", "hidden", false);
    drawStyledQR("reqQrCanvas", lastReqQrToken, "TALEP • " + vaultIdentity.hes, gmail + " • " + days + " Gün");

    var msgEl = byId("cloudStatusMsg");
    if (connCfg.apiUrl && navigator.onLine) {
      if (msgEl) msgEl.innerText = "Bulut onay merkezine iletiliyor...";
      try {
        var res = await fetch(connCfg.apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "request", hes: vaultIdentity.hes, gmail: gmail, name: name, phone: phone, days: days, receipt_ref: ref })
        });
        var d = await res.json();
        if (msgEl) {
          if (d.ok) {
            msgEl.style.color = "var(--green)";
            msgEl.innerText = "✓ Talebiniz Admin ekranına düştü (No: " + d.req_id + "). Admin onayladığında karekod okutmadan otomatik açılacaktır!";
          } else {
            msgEl.style.color = "var(--gold)";
            msgEl.innerText = "Talep karekodu hazır. Aşağıdaki yeşil butonla dekontunuzla birlikte WhatsApp'tan iletin.";
          }
        }
      } catch (e) {
        if (msgEl) {
          msgEl.style.color = "var(--gold)";
          msgEl.innerText = "Çevrimdışı mod: Talep karekodunuz oluşturuldu, WhatsApp üzerinden Admin'e gönderebilirsiniz.";
        }
      }
    } else if (msgEl) {
      msgEl.style.color = "var(--gold)";
      msgEl.innerText = "Talep karekodunuz hazır! Ödeme dekontunuzla birlikte Admin WhatsApp hattına gönderin.";
    }
  }

  async function checkCloudApproval(manualClick) {
    var gmail = (userProfile.gmail || "").trim().toLowerCase();
    if (!connCfg.apiUrl || !gmail || !navigator.onLine) {
      if (manualClick) alert("Bulut sorgusu için Gmail adresiniz girilmiş ve Admin Bulut URL ayarı tanımlanmış olmalıdır.");
      return;
    }
    var msgEl = byId("cloudStatusMsg");
    if (manualClick && msgEl) msgEl.innerText = "Onay durumu kontrol ediliyor...";
    try {
      var url = connCfg.apiUrl + "?action=status&hes=" + encodeURIComponent(vaultIdentity.hes) + "&gmail=" + encodeURIComponent(gmail);
      var res = await fetch(url);
      var d = await res.json();
      if (d.server_ts) {
        var prev = (await vaultIdentity.getVal("maxSeenTs")) || 0;
        await vaultIdentity.setVal("maxSeenTs", Math.max(prev, Number(d.server_ts)));
      }
      if (d.act_token) {
        var lastSeq = (await vaultIdentity.getVal("lastAppliedSeq")) || 0;
        var isFresh = Number(d.seq) > Number(lastSeq);
        await verifyAndApplyKACT2(d.act_token, isFresh);
        renderAll();
        if (msgEl && (isFresh || manualClick)) {
          msgEl.style.color = "var(--green)";
          msgEl.innerText = "✓ Lisansınız Bulut üzerinden doğrulandı ve kasanız açıldı!";
        }
      } else if (manualClick && msgEl) {
        msgEl.style.color = "var(--muted)";
        msgEl.innerText = "Henüz onaylanmış aktif lisans bulunamadı. Ödeme sonrası Admin onayı bekleniyor.";
      }
    } catch (err) {
      if (manualClick) alert("Sunucu yanıtı alınamadı: " + err.message);
    }
  }

  async function shareRequestViaWhatsApp() {
    var c = byId("reqQrCanvas");
    var days = byId("reqDaysSelect") ? byId("reqDaysSelect").value : "30";
    var adminWa = (connCfg.adminWa || "").replace(/\D/g, "");
    var text = "Merhaba, Kasa Defteri " + days + " Günlük Lisans Talebim:\nCihaz HES: " + vaultIdentity.hes + "\nGmail: " + userProfile.gmail + "\nWhatsApp: " + userProfile.phone + "\n\nTalep Kodu:\n" + lastReqQrToken;
    try {
      var blob = await new Promise(function (r) { c.toBlob(r, "image/png"); });
      var file = new File([blob], "Talep_" + vaultIdentity.hes + ".png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Kasa Lisans Talebi", text: text });
        return;
      }
    } catch (e) {}
    downloadCanvas("reqQrCanvas", "Talep_" + vaultIdentity.hes + ".png");
    var waLink = adminWa ? "https://wa.me/" + adminWa + "?text=" + encodeURIComponent(text) : "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(waLink, "_blank");
  }

  function downloadCanvas(canvasId, fileName) {
    var c = byId(canvasId);
    if (!c) return;
    var a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = fileName;
    a.click();
  }

  function scanActQrFromFile(ev) {
    var f = ev.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function (e) {
      var img = new Image();
      img.onload = async function () {
        var c = document.createElement("canvas");
        var scale = Math.min(1, 900 / Math.max(img.width, img.height));
        c.width = Math.floor(img.width * scale);
        c.height = Math.floor(img.height * scale);
        var ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0, c.width, c.height);
        var code = jsQR(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
        if (!code || !code.data) { alert("Görselde karekod okunamadı. Lütfen net karekod resmini seçin."); return; }
        try {
          await verifyAndApplyKACT2(code.data, true);
          renderAll();
          alert("Kasa kilidi açıldı! Lisansınız başarıyla etkinleştirildi.");
        } catch (err) { alert(err.message); }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(f);
    ev.target.value = "";
  }

  async function toggleActCamera() {
    if (camStream) { stopActCamera(); return; }
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      var v = byId("actCamVideo");
      if (v) { v.srcObject = camStream; v.play(); }
      toggleClass("actCamWrap", "hidden", false);
      requestAnimationFrame(scanActFrame);
    } catch (e) { alert("Kamera izni alınamadı. Galeriden QR Seç butonunu kullanabilirsiniz."); }
  }

  function stopActCamera() {
    if (camStream) camStream.getTracks().forEach(function (t) { t.stop(); });
    camStream = null;
    toggleClass("actCamWrap", "hidden", true);
  }

  function scanActFrame() {
    if (!camStream) return;
    var v = byId("actCamVideo");
    if (v && v.readyState === v.HAVE_ENOUGH_DATA) {
      var c = document.createElement("canvas");
      c.width = v.videoWidth; c.height = v.videoHeight;
      var ctx = c.getContext("2d");
      ctx.drawImage(v, 0, 0, c.width, c.height);
      var code = jsQR(ctx.getImageData(0, 0, c.width, c.height).data, c.width, c.height);
      if (code && code.data) {
        stopActCamera();
        verifyAndApplyKACT2(code.data, true)
          .then(function () { renderAll(); alert("Karekod doğrulandı, lisansınız aktif edildi!"); })
          .catch(function (err) { alert(err.message); });
        return;
      }
    }
    requestAnimationFrame(scanActFrame);
  }

  async function applyManualToken() {
    var el = byId("manualActInput");
    var val = el ? el.value.trim() : "";
    try {
      await verifyAndApplyKACT2(val, true);
      if (el) el.value = "";
      renderAll();
      alert("Lisans başarıyla etkinleştirildi!");
    } catch (err) { alert(err.message); }
  }

  async function deriveVaultAesKey(hes, gmail) {
    var cleanMail = (gmail || "").trim().toLowerCase();
    if (!cleanMail) throw new Error("Şifreli yedekleme için önce Gmail hesabınızı girin.");
    var secretMaterial = new TextEncoder().encode("KASA_DRIVE_LOCK_V2|" + hes + "|" + cleanMail);
    var baseKey = await crypto.subtle.importKey("raw", secretMaterial, "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: secretMaterial, iterations: 100000, hash: "SHA-256" },
      baseKey,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function buildEncryptedVaultBlob() {
    var aesKey = await deriveVaultAesKey(vaultIdentity.hes, userProfile.gmail);
    var iv = crypto.getRandomValues(new Uint8Array(12));
    var plainObj = { app: "KasaVaultV2", ts: Date.now(), rates: rates, transactions: transactions };
    var encoded = new TextEncoder().encode(JSON.stringify(plainObj));
    var cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv }, aesKey, encoded);
    return JSON.stringify({ v: 2, iv: toB64Url(iv), data: toB64Url(cipher) });
  }

  async function restoreEncryptedVaultBlob(rawJsonStr) {
    var parsed = JSON.parse(rawJsonStr);
    if (!parsed || parsed.v !== 2 || !parsed.iv || !parsed.data) throw new Error("Geçersiz yedek dosyası formatı.");
    try {
      var aesKey = await deriveVaultAesKey(vaultIdentity.hes, userProfile.gmail);
      var plainBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: fromB64UrlBytes(parsed.iv) }, aesKey, fromB64UrlBytes(parsed.data));
      var data = JSON.parse(new TextDecoder().decode(plainBuf));
      if (Array.isArray(data.transactions)) {
        transactions = data.transactions;
        localStorage.setItem("kasa_v2_tx", JSON.stringify(transactions));
      }
      if (data.rates) {
        rates = data.rates;
        localStorage.setItem("kasa_v2_rates", JSON.stringify(rates));
      }
      renderAll();
      return (data.transactions || []).length;
    } catch (e) {
      throw new Error("Şifre çözülemedi! Bu yedek yalnızca oluşturulduğu cihaz HES kodu ve kendi Gmail hesabınızla açılabilir.");
    }
  }

  async function exportEncryptedKasaFile() {
    try {
      var encStr = await buildEncryptedVaultBlob();
      var fileName = "Kasa_Yedek_" + localYMD(new Date()) + ".kasa";
      var file = new File([encStr], fileName, { type: "application/octet-stream" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: "Kasa Drive Şifreli Yedek" });
        return;
      }
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([encStr], { type: "application/octet-stream" }));
      a.download = fileName;
      a.click();
      setText("driveStatusText", "✓ Şifreli (.kasa) yedek oluşturuldu. Google Drive klasörünüze kaydedebilirsiniz.");
    } catch (err) { alert(err.message); }
  }

  function importEncryptedKasaFile(ev) {
    var f = ev.target.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = async function (e) {
      try {
        var count = await restoreEncryptedVaultBlob(e.target.result);
        var modeNote = isReadOnly ? " (Lisans süresi dolduğu için Salt Okunur Modda açıldı)" : "";
        setText("driveStatusText", "✓ " + count + " kayıt başarıyla yüklendi" + modeNote + ".");
        alert(count + " işlem kaydı doğrulandı ve açıldı" + modeNote + ".");
      } catch (err) { alert(err.message); }
    };
    reader.readAsText(f);
    ev.target.value = "";
  }

  async function googleDriveSync(mode) {
    var statusEl = byId("driveStatusText");
    var clientId = (connCfg.googleClientId || "").trim();
    if (!clientId) {
      if (mode === "backup") {
        await exportEncryptedKasaFile();
      } else {
        if (statusEl) statusEl.innerText = "Google OAuth Client ID girilmediği için şifreli (.kasa) Drive dosyanızı seçerek açabilirsiniz.";
        var inp = document.querySelector('input[accept=".kasa,.json"]');
        if (inp) inp.click();
      }
      return;
    }
    if (typeof google === "undefined" || !google.accounts || !google.accounts.oauth2) {
      alert("Google kimlik servisi yüklenemedi. İnternet bağlantınızı kontrol edin.");
      return;
    }
    var tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "https://www.googleapis.com/auth/drive.appdata https://www.googleapis.com/auth/userinfo.email",
      callback: async function (resp) {
        if (resp.error) { alert("Google giriş hatası: " + resp.error); return; }
        try {
          var accessToken = resp.access_token;
          var uRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", { headers: { Authorization: "Bearer " + accessToken } });
          var uInfo = await uRes.json();
          var signedEmail = (uInfo.email || "").toLowerCase();
          if (userProfile.gmail && signedEmail !== userProfile.gmail.toLowerCase()) {
            throw new Error("Oturum açılan Google hesabı (" + signedEmail + "), kasanın kilitli Gmail hesabı (" + userProfile.gmail + ") ile eşleşmiyor!");
          }
          if (!userProfile.gmail) { userProfile.gmail = signedEmail; saveUserProfile(); }
          var listRes = await fetch("https://www.googleapis.com/drive/v3/files?spaces=appDataFolder&q=name='kasa_vault_v2.enc'&fields=files(id,name,modifiedTime)", {
            headers: { Authorization: "Bearer " + accessToken }
          });
          var listData = await listRes.json();
          var existingFile = (listData.files && listData.files[0]) ? listData.files[0] : null;
          if (mode === "backup") {
            var encContent = await buildEncryptedVaultBlob();
            var metadata = existingFile ? { name: "kasa_vault_v2.enc" } : { name: "kasa_vault_v2.enc", parents: ["appDataFolder"] };
            var form = new FormData();
            form.append("metadata", new Blob([JSON.stringify(metadata)], { type: "application/json" }));
            form.append("file", new Blob([encContent], { type: "application/json" }));
            var upUrl = existingFile
              ? "https://www.googleapis.com/upload/drive/v3/files/" + existingFile.id + "?uploadType=multipart"
              : "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart";
            var upRes = await fetch(upUrl, { method: existingFile ? "PATCH" : "POST", headers: { Authorization: "Bearer " + accessToken }, body: form });
            if (!upRes.ok) throw new Error("Drive yükleme hatası.");
            if (statusEl) { statusEl.style.color = "var(--green)"; statusEl.innerText = "✓ Kişisel Google Drive (" + signedEmail + ") gizli kasasına şifreli yedeklendi."; }
            setText("hdrSyncInfo", "Drive Güncel");
          } else {
            if (!existingFile) throw new Error("Bu Google Drive hesabında kayıtlı yedek bulunamadı.");
            var dlRes = await fetch("https://www.googleapis.com/drive/v3/files/" + existingFile.id + "?alt=media", { headers: { Authorization: "Bearer " + accessToken } });
            var count = await restoreEncryptedVaultBlob(await dlRes.text());
            if (statusEl) { statusEl.style.color = "var(--green)"; statusEl.innerText = "✓ Google Drive'dan " + count + " işlem geri yüklendi" + (isReadOnly ? " (Salt Okunur Mod)" : "") + "."; }
            setText("hdrSyncInfo", "Drive Yüklendi");
          }
        } catch (err) { alert(err.message); }
      }
    });
    tokenClient.requestAccessToken({ prompt: "" });
  }

  function txTlValue(t) {
    return t.currency === "TL" ? Number(t.amount) : Number(t.amount) * (t.type === "EXPENSE" ? Number(t.rate || rates[t.currency]) : Number(rates[t.currency]));
  }

  function switchScreen(name) {
    var secIds = ["home", "tx", "newTx"];
    kasaAktifEkran = name || "home";
    secIds.forEach(function (s) {
      var cap = s.charAt(0).toUpperCase() + s.slice(1);
      var secEl = byId("sec" + cap);
      if (secEl) {
        secEl.classList.toggle("active", s === name);
        if (s === name) secEl.scrollTop = 0;
      }
    });
    var altBasliklar = {
      home: "Kasa Özeti, İşlemler & Yeni Kayıt",
      tx: "Hesap Hareketleri · 20 Satır Sayfalı",
      newTx: "Yeni Gelir / Gider Kaydı"
    };
    setText("kasaBarAlt", altBasliklar[name] || altBasliklar.home);
    window.scrollTo(0, 0);
    if (document.documentElement) document.documentElement.scrollTop = 0;
    try {
      window.dispatchEvent(new CustomEvent("nx-ekran-degisti", { detail: { ekran: kasaAktifEkran, baslik: altBasliklar[name] || "Kasa Defteri" } }));
    } catch (_) {}
  }

  function kasaGeriGit() {
    if (byId("secHome")) {
      if (kasaAktifEkran !== "home") switchScreen("home");
      else window.location.href = "https://nextr.tr";
    } else {
      window.location.href = "kasa.html";
    }
  }

  function switchLicMode(m) {
    toggleClass("licPaneCloud", "hidden", m !== "cloud");
    toggleClass("licPaneScan", "hidden", m !== "scan");
    toggleClass("segBtnCloud", "active", m === "cloud");
    toggleClass("segBtnScan", "active", m === "scan");
    if (m !== "scan") stopActCamera();
  }

  function openTxSheet() {
    if (isReadOnly) {
      alert("Salt Okunur Mod: Yeni kayıt eklemek için Lisans & HES sayfasından lisansınızı aktif edin.");
      window.location.href = "lisans.html";
      return;
    }
    setVal("fDate", localYMD(new Date()));
    updateFormRateVis();
    switchScreen("newTx");
  }

  function closeTxSheet() {
    var frm = byId("txForm");
    if (frm) frm.reset();
    switchScreen("home");
  }

  function setFormType(t) {
    formType = t;
    toggleClass("fBtnInc", "active", t === "INCOME");
    toggleClass("fBtnExp", "active", t === "EXPENSE");
    updateFormRateVis();
  }

  function updateFormRateVis() {
    var curEl = byId("fCur");
    var box = byId("fRateBox");
    if (!curEl || !box) return;
    var cur = curEl.value || "TL";
    if (cur === "TL") {
      box.classList.add("hidden");
    } else {
      box.classList.remove("hidden");
      setText("fRateLbl", formType === "EXPENSE" ? ("Gider Sabitlenecek Kur (" + cur + "/TL)") : ("Gelir Başlangıç Kuru (" + cur + "/TL)"));
      setVal("fRate", rates[cur] || 1);
    }
  }

  function saveTransaction(e) {
    e.preventDefault();
    if (isReadOnly) { alert("Salt Okunur Modda işlem kaydedilemez."); return; }
    var curEl = byId("fCur"), locEl = byId("fLoc"), amtEl = byId("fAmt"), rateEl = byId("fRate"), dateEl = byId("fDate"), descEl = byId("fDesc");
    var cur = curEl ? curEl.value : "TL";
    var amt = parseFloat(amtEl ? amtEl.value : "0") || 0;
    if (amt <= 0) return;

    transactions.push({
      id: Date.now(),
      type: formType,
      currency: cur,
      location: locEl ? locEl.value : "BANK",
      amount: amt,
      rate: cur === "TL" ? 1 : (parseFloat(rateEl ? rateEl.value : "0") || rates[cur] || 1),
      date: dateEl ? dateEl.value : localYMD(),
      description: descEl ? descEl.value.trim() : ""
    });
    localStorage.setItem("kasa_v2_tx", JSON.stringify(transactions));
    closeTxSheet();
    renderAll();
  }

  function deleteTx(id) {
    if (isReadOnly) return;
    if (pendingDelId !== id) {
      pendingDelId = id;
      renderAll();
      setTimeout(function () { if (pendingDelId === id) { pendingDelId = null; renderAll(); } }, 3000);
      return;
    }
    transactions = transactions.filter(function (x) { return x.id !== id; });
    pendingDelId = null;
    localStorage.setItem("kasa_v2_tx", JSON.stringify(transactions));
    renderAll();
  }

  function toggleFilterDrawer() {
    var el = byId("filterDrawer");
    if (el) el.classList.toggle("hidden");
  }

  function setTxQuickDate(mode) {
    var now = new Date();
    var s = "", e = localYMD(now);
    if (mode === "today") s = e;
    else if (mode === "month") s = localYMD(new Date(now.getFullYear(), now.getMonth(), 1));
    else if (mode === "3m") s = localYMD(new Date(now.getFullYear(), now.getMonth() - 2, 1));
    else e = "";
    setVal("txStart", s);
    setVal("txEnd", e);
    renderAll();
  }

  function toggleSort(field) {
    if (sortField === field) sortAsc = !sortAsc;
    else { sortField = field; sortAsc = false; }
    renderAll();
  }

  function renderTxCardHTML(t, runningBal) {
    var isInc = t.type === "INCOME";
    var tlVal = txTlValue(t);
    var rateNote = t.currency !== "TL" ? (" • Kur: " + (isInc ? rates[t.currency] : t.rate) + " (" + fmtMoney(tlVal, "TL") + ")") : "";
    var delBtn = isReadOnly ? "" : '<button class="btn btn-sm ' + (pendingDelId === t.id ? "btn-red" : "") + '" style="padding:2px 7px;font-size:10px" onclick="deleteTx(' + t.id + ')">' + (pendingDelId === t.id ? "Onayla?" : "Sil") + "</button>";
    return '<div class="tx-item"><div class="tx-top"><div class="tx-desc">' + escapeHtml(t.description) + '</div><div class="tx-amt" style="color:' + (isInc ? "var(--green)" : "var(--red)") + '">' + (isInc ? "+" : "-") + fmtMoney(t.amount, t.currency) + '</div></div><div class="tx-bot"><div class="tx-meta">' + t.date + ' • ' + (t.location === "BANK" ? "Banka" : "Cüzdan") + rateNote + '</div><div style="display:flex;align-items:center;gap:7px"><span class="tx-meta">Kalan: <b>' + fmtMoney(runningBal, "TL") + "</b></span>" + delBtn + "</div></div></div>";
  }

  function renderAll() {
    var hdrUsdEl = byId("hdrRateUsd"), hdrEurEl = byId("hdrRateEur");
    if (hdrUsdEl) hdrUsdEl.textContent = "$ " + Number(rates.USD).toFixed(2);
    if (hdrEurEl) hdrEurEl.textContent = "€ " + Number(rates.EUR).toFixed(2);
    if (!byId("homeNetTL") && !byId("txFullList")) return;

    var cron = transactions.slice().sort(function (a, b) { return a.date === b.date ? a.id - b.id : a.date.localeCompare(b.date); });
    var runTL = 0, bankTL = 0, walletTL = 0, usdBal = 0, eurBal = 0;
    var balMap = {};
    cron.forEach(function (t) {
      var tl = txTlValue(t);
      var sign = t.type === "INCOME" ? 1 : -1;
      runTL += sign * tl;
      if (t.location === "BANK") bankTL += sign * tl; else walletTL += sign * tl;
      if (t.currency === "USD") usdBal += sign * Number(t.amount);
      if (t.currency === "EUR") eurBal += sign * Number(t.amount);
      balMap[t.id] = runTL;
    });

    setText("homeNetTL", fmtMoney(runTL, "TL"));
    setText("homeBankTL", fmtMoney(bankTL, "TL"));
    setText("homeWalletTL", fmtMoney(walletTL, "TL"));
    setText("homeUSD", fmtMoney(usdBal, "USD"));
    setText("homeUSDtl", fmtMoney(usdBal * rates.USD, "TL"));
    setText("homeEUR", fmtMoney(eurBal, "EUR"));
    setText("homeEURtl", fmtMoney(eurBal * rates.EUR, "TL"));
    setText("homeTxCountPill", transactions.length + " İşlem");

    var recentEl = byId("homeRecentList");
    if (recentEl) {
      var recent = cron.slice().reverse().slice(0, 4);
      recentEl.innerHTML = recent.length
        ? recent.map(function (t) { return renderTxCardHTML(t, balMap[t.id]); }).join("")
        : '<div class="card" style="text-align:center;color:var(--muted);padding:14px">Henüz işlem kaydı bulunmuyor.</div>';
    }

    var searchEl = byId("txSearch"), sEl = byId("txStart"), eEl = byId("txEnd"), tyEl = byId("txType"), cuEl = byId("txCur"), loEl = byId("txLoc");
    var q = (searchEl && searchEl.value || "").toLowerCase();
    var fStart = sEl ? sEl.value : "";
    var fEnd = eEl ? eEl.value : "";
    var fType = tyEl ? tyEl.value : "ALL";
    var fCur = cuEl ? cuEl.value : "ALL";
    var fLoc = loEl ? loEl.value : "ALL";

    var pInc = 0, pExp = 0;
    var filtered = transactions.filter(function (t) {
      if (fType !== "ALL" && t.type !== fType) return false;
      if (fCur !== "ALL" && t.currency !== fCur) return false;
      if (fLoc !== "ALL" && t.location !== fLoc) return false;
      if (fStart && t.date < fStart) return false;
      if (fEnd && t.date > fEnd) return false;
      if (q && t.description.toLowerCase().indexOf(q) === -1) return false;
      var tl = txTlValue(t);
      if (t.type === "INCOME") pInc += tl; else pExp += tl;
      return true;
    });

    filtered.sort(function (a, b) {
      var va = sortField === "amount" ? txTlValue(a) : a.date;
      var vb = sortField === "amount" ? txTlValue(b) : b.date;
      if (va < vb) return sortAsc ? -1 : 1;
      if (va > vb) return sortAsc ? 1 : -1;
      return b.id - a.id;
    });

    var totalPages = Math.max(1, Math.ceil(filtered.length / TX_PAGE_LIMIT));
    if (txPage > totalPages) txPage = totalPages;
    if (txPage < 1) txPage = 1;
    var pageStart = (txPage - 1) * TX_PAGE_LIMIT;
    var pageItems = filtered.slice(pageStart, pageStart + TX_PAGE_LIMIT);

    setText("txCountInfo", filtered.length + " kayıt (Sayfa " + txPage + "/" + totalPages + ")");
    setText("txPeriodInc", fmtMoney(pInc, "TL"));
    setText("txPeriodExp", fmtMoney(pExp, "TL"));
    var fullList = byId("txFullList");
    if (fullList) {
      fullList.innerHTML = pageItems.length
        ? pageItems.map(function (t) { return renderTxCardHTML(t, balMap[t.id]); }).join("")
        : '<div class="card" style="text-align:center;color:var(--muted);padding:16px">İşlem kaydı bulunamadı.</div>';
    }
    var pagerEl = byId("txPager");
    if (pagerEl) {
      pagerEl.innerHTML = filtered.length > TX_PAGE_LIMIT
        ? '<button type="button" class="btn btn-sm" onclick="txPage--;renderAll();window.scrollTo(0,0);" ' + (txPage <= 1 ? "disabled" : "") + '>← Önceki</button><span>Sayfa ' + txPage + ' / ' + totalPages + ' (Maks ' + TX_PAGE_LIMIT + ' satır)</span><button type="button" class="btn btn-sm" onclick="txPage++;renderAll();window.scrollTo(0,0);" ' + (txPage >= totalPages ? "disabled" : "") + '>Sonraki →</button>'
        : "";
    }
  }

  async function fetchLiveRates() {
    try {
      var r = await fetch("https://open.er-api.com/v6/latest/TRY", { cache: "no-store" });
      if (!r.ok) return false;
      var d = await r.json();
      if (d && d.rates && d.rates.USD > 0 && d.rates.EUR > 0) {
        rates.USD = +(1 / d.rates.USD).toFixed(2);
        rates.EUR = +(1 / d.rates.EUR).toFixed(2);
        localStorage.setItem("kasa_v2_rates", JSON.stringify(rates));
        renderAll();
        return true;
      }
    } catch (e) {}
    return false;
  }

  function saveUserProfile() {
    if (!activePayload && byId("userGmailInput")) {
      userProfile.gmail = byId("userGmailInput").value.trim().toLowerCase();
    }
    if (byId("userPhoneInput")) userProfile.phone = byId("userPhoneInput").value.trim();
    if (byId("userNameInput")) userProfile.name = byId("userNameInput").value.trim();
    localStorage.setItem("kasa_v2_profile", JSON.stringify(userProfile));
  }

  function saveConnCfg() {
    var apiEl = byId("cfgApiUrl"), waEl = byId("cfgAdminWa"), cidEl = byId("cfgGoogleClientId"), pubEl = byId("cfgPubKey");
    connCfg = {
      apiUrl: apiEl ? apiEl.value.trim() : (connCfg.apiUrl || ""),
      adminWa: waEl ? waEl.value.replace(/\D/g, "") : (connCfg.adminWa || ""),
      googleClientId: cidEl ? cidEl.value.trim() : (connCfg.googleClientId || ""),
      pubKey: (pubEl && pubEl.value.trim()) || connCfg.pubKey || DEFAULT_PUBKEY_B64U
    };
    localStorage.setItem("kasa_v2_conn", JSON.stringify(connCfg));
  }

  function copyHesCode() {
    if (!vaultIdentity) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(vaultIdentity.hes).catch(function () {});
    }
    alert("Cihaz HES kodu kopyalandı: " + vaultIdentity.hes);
  }

  /* Ön-oluşturulmuş .nx-glass-select bileşenlerini (txType, txCur, txLoc, fCur, fLoc, reqDaysSelect, kasaTemaSec) bağlar */
  function kasaGlassMenuleriniBagla() {
    var list = document.querySelectorAll(".nx-glass-select");
    for (var i = 0; i < list.length; i++) {
      (function (el) {
        if (el.hasAttribute("data-nx-select") || el.hasAttribute("data-nx-dil-secici") || el.hasAttribute("data-nx-osc-secici")) return;
        if (el.getAttribute("data-nx-kasa-gs") === "1") return;
        el.setAttribute("data-nx-kasa-gs", "1");

        var trig = el.querySelector(":scope > .nx-gs-trigger");
        var menu = el.querySelector(":scope > .nx-gs-menu");
        if (!trig || !menu) return;

        function seciliOku() {
          var sel = el.querySelector(".nx-gs-opt.is-selected");
          return sel ? (sel.getAttribute("data-value") || "") : (el.getAttribute("data-value") || "");
        }
        function uygulaDeger(val, tetikle) {
          var opts = el.querySelectorAll(".nx-gs-opt");
          var lbl = trig.querySelector(".nx-gs-label");
          var hedef = String(val == null ? "" : val);
          var secMetin = "";
          for (var j = 0; j < opts.length; j++) {
            var esit = (opts[j].getAttribute("data-value") || "") === hedef;
            opts[j].classList.toggle("is-selected", esit);
            if (esit) {
              opts[j].setAttribute("data-selected", "1");
              opts[j].setAttribute("aria-selected", "true");
              secMetin = opts[j].textContent;
            } else {
              opts[j].removeAttribute("data-selected");
              opts[j].setAttribute("aria-selected", "false");
            }
          }
          el.setAttribute("data-value", hedef);
          if (lbl && secMetin) lbl.textContent = secMetin;
          if (tetikle) {
            if (el.id === "kasaTemaSec" && global.NexTRTema && typeof global.NexTRTema.uygula === "function") {
              global.NexTRTema.uygula(hedef, true);
            }
            var ev = new Event("change", { bubbles: true });
            el.dispatchEvent(ev);
            var code = el.getAttribute("data-onchange");
            if (code) { try { (new Function("event", code)).call(el, ev); } catch (_) {} }
          }
        }

        try {
          Object.defineProperty(el, "value", {
            configurable: true,
            get: function () { return seciliOku(); },
            set: function (v) { uygulaDeger(v, false); }
          });
        } catch (_) {}

        trig.addEventListener("click", function (ev) {
          ev.stopPropagation();
          var acik = el.classList.contains("is-open");
          document.querySelectorAll(".nx-glass-select.is-open").forEach(function (x) {
            if (x !== el) {
              x.classList.remove("is-open");
              var t = x.querySelector(":scope > .nx-gs-trigger");
              if (t) t.setAttribute("aria-expanded", "false");
            }
          });
          el.classList.toggle("is-open", !acik);
          trig.setAttribute("aria-expanded", !acik ? "true" : "false");
        });

        menu.addEventListener("click", function (ev) {
          var opt = ev.target.closest(".nx-gs-opt");
          if (!opt) return;
          ev.stopPropagation();
          el.classList.remove("is-open");
          trig.setAttribute("aria-expanded", "false");
          uygulaDeger(opt.getAttribute("data-value") || "", true);
        });

        if (el.id === "kasaTemaSec" && global.NexTRTema && typeof global.NexTRTema.oku === "function") {
          uygulaDeger(global.NexTRTema.oku(), false);
        } else {
          uygulaDeger(seciliOku(), false);
        }
      })(list[i]);
    }
    if (!global.__nxKasaGsDisHazir) {
      global.__nxKasaGsDisHazir = true;
      document.addEventListener("click", function () {
        document.querySelectorAll(".nx-glass-select.is-open").forEach(function (x) {
          x.classList.remove("is-open");
          var t = x.querySelector(":scope > .nx-gs-trigger");
          if (t) t.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  function kasaAyarKaydetBildir() {
    var msg = byId("kasaAyarDurum");
    if (msg) msg.innerText = "✓ Tema, dil, osiloskop ve ses ayarlarınız tarayıcıda kaydedildi.";
    if (global.NexTRKonusanCizgi && typeof global.NexTRKonusanCizgi.seslendir === "function") {
      global.NexTRKonusanCizgi.seslendir("Ayarlarınız güvenle kaydedildi.");
    }
  }

  async function boot() {
    kasaGlassMenuleriniBagla();

    var params = new URLSearchParams(location.search);
    var cfgChanged = false;
    if (params.get("api")) { connCfg.apiUrl = params.get("api"); cfgChanged = true; }
    if (params.get("wa")) { connCfg.adminWa = params.get("wa"); cfgChanged = true; }
    if (params.get("cid")) { connCfg.googleClientId = params.get("cid"); cfgChanged = true; }
    if (params.get("pub")) { connCfg.pubKey = params.get("pub"); cfgChanged = true; }
    if (cfgChanged) {
      localStorage.setItem("kasa_v2_conn", JSON.stringify(connCfg));
      history.replaceState({}, "", location.pathname);
    }

    var savedTheme = localStorage.getItem("nx_tema") || localStorage.getItem("kasa_v2_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (global.NexTRTema) { global.NexTRTema.uygula(savedTheme, false); global.NexTRTema.bagla(); }

    setVal("cfgApiUrl", connCfg.apiUrl || "");
    setVal("cfgAdminWa", connCfg.adminWa || "");
    setVal("cfgGoogleClientId", connCfg.googleClientId || "");
    setVal("cfgPubKey", connCfg.pubKey || DEFAULT_PUBKEY_B64U);

    vaultIdentity = await initVaultIdentity();
    setText("vaultHesText", vaultIdentity.hes);

    setVal("userGmailInput", userProfile.gmail || "");
    setVal("userPhoneInput", userProfile.phone || "");
    setVal("userNameInput", userProfile.name || "");

    var savedToken = await vaultIdentity.getVal("activeToken");
    if (savedToken) {
      try { await verifyAndApplyKACT2(savedToken, false); } catch (e) { updateLicenseUI(); }
    } else {
      updateLicenseUI();
    }

    var kVol = byId("kasaMasterVol");
    var kVolLbl = byId("kasaMasterVolLbl");
    if (kVol) {
      var sa = safeJsonParse(localStorage.getItem("nx_ses_ayarlar"), { masterVolum: 80, kalibOfsetDb: 0, splLimitDb: 95, ttsHiz: 1.0, ttsVolum: 100 });
      if (sa.masterVolum === undefined) sa.masterVolum = 80;
      kVol.value = String(sa.masterVolum);
      if (kVolLbl) kVolLbl.textContent = sa.masterVolum + "%";
      kVol.addEventListener("input", function () {
        var r = safeJsonParse(localStorage.getItem("nx_ses_ayarlar"), {});
        var cur = Object.assign({ masterVolum: 80, kalibOfsetDb: 0, splLimitDb: 95, ttsHiz: 1.0, ttsVolum: 100 }, r);
        cur.masterVolum = Number(kVol.value);
        if (kVolLbl) kVolLbl.textContent = cur.masterVolum + "%";
        try { localStorage.setItem("kasa_v2_ses_updated", "1"); localStorage.setItem("nx_ses_ayarlar", JSON.stringify(cur)); } catch (_) {}
      });
    }

    function kasaHashUygula() {
      if (!byId("secHome")) return;
      var h = (location.hash || "").replace(/^#/, "");
      if (h === "tx") switchScreen("tx");
      else if (h === "newTx") openTxSheet();
    }
    kasaHashUygula();
    window.addEventListener("hashchange", kasaHashUygula);

    renderAll();
    refreshLiveRates();
    if (navigator.onLine) fetchLiveRates();
    window.addEventListener("online", function () { fetchLiveRates(); });
    if (navigator.onLine && connCfg.apiUrl && userProfile.gmail) {
      checkCloudApproval(false);
    }

    if ("serviceWorker" in navigator && location.protocol === "https:") {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  /* Küresel HTML olay yöneticileri için dışa açılan API */
  global.txPage = txPage;
  Object.defineProperty(global, "txPage", {
    configurable: true,
    get: function () { return txPage; },
    set: function (v) { txPage = Number(v) || 1; }
  });
  global.switchScreen = switchScreen;
  global.kasaGeriGit = kasaGeriGit;
  global.switchLicMode = switchLicMode;
  global.openTxSheet = openTxSheet;
  global.closeTxSheet = closeTxSheet;
  global.setFormType = setFormType;
  global.updateFormRateVis = updateFormRateVis;
  global.saveTransaction = saveTransaction;
  global.deleteTx = deleteTx;
  global.toggleFilterDrawer = toggleFilterDrawer;
  global.setTxQuickDate = setTxQuickDate;
  global.toggleSort = toggleSort;
  global.renderAll = renderAll;
  global.saveUserProfile = saveUserProfile;
  global.saveConnCfg = saveConnCfg;
  global.copyHesCode = copyHesCode;
  global.submitHybridRequest = submitHybridRequest;
  global.checkCloudApproval = checkCloudApproval;
  global.shareRequestViaWhatsApp = shareRequestViaWhatsApp;
  global.downloadCanvas = downloadCanvas;
  global.scanActQrFromFile = scanActQrFromFile;
  global.toggleActCamera = toggleActCamera;
  global.stopActCamera = stopActCamera;
  global.applyManualToken = applyManualToken;
  global.exportEncryptedKasaFile = exportEncryptedKasaFile;
  global.importEncryptedKasaFile = importEncryptedKasaFile;
  global.googleDriveSync = googleDriveSync;
  global.kasaAyarKaydetBildir = kasaAyarKaydetBildir;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
