/* ===== Cổng PIN bảo vệ (đồng bộ cơ chế băm có muối của tht-a) ===== */
(function (global) {
  'use strict';

  const SS_PIN_UNLOCKED = 'd1-pin-unlocked';
  const SS_PIN_FAILS = 'd1-pin-fails';
  const SS_PIN_LOCK_UNTIL = 'd1-pin-lock-until';
  const PIN_SALT = 'tule68-tht-a1:';
  const PIN_HASH = 'c290030edd0d8dfde33140c685543750438afd80d17f350665c0fd6ac9a66c56';
  const PIN_MAX_FAILS = 5;
  const PIN_LOCK_MS = 60000;

  let pinMemUnlocked = false;
  let pinMemFails = 0;
  let pinMemLockUntil = 0;

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(str);
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      let c = str.charCodeAt(i);
      if (c < 128) {
        out.push(c);
      } else if (c < 2048) {
        out.push(192 | (c >> 6), 128 | (c & 63));
      } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
        const c2 = str.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(
          240 | (cp >> 18),
          128 | ((cp >> 12) & 63),
          128 | ((cp >> 6) & 63),
          128 | (cp & 63)
        );
      } else {
        out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    }
    return new Uint8Array(out);
  }

  function sha256JsHex(str) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    const bytes = utf8Bytes(str);
    const bitLen = bytes.length * 8;
    const padLen = (bytes.length + 9 + 63) & ~63;
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[bytes.length] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);

    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = view.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
        const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ ((~e) & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (v) {
      return v.toString(16).padStart(8, '0');
    }).join('');
  }

  async function sha256Hex(str) {
    try {
      if (global.crypto && global.crypto.subtle && typeof global.crypto.subtle.digest === 'function') {
        const digest = await global.crypto.subtle.digest('SHA-256', utf8Bytes(str));
        const arr = new Uint8Array(digest);
        let hex = '';
        for (let i = 0; i < arr.length; i++) hex += arr[i].toString(16).padStart(2, '0');
        return hex;
      }
    } catch (_) {}
    return sha256JsHex(str);
  }

  function isPinUnlocked() {
    return pinMemUnlocked;
  }

  function setPinUnlocked(flag) {
    pinMemUnlocked = !!flag;
    try { sessionStorage.removeItem(SS_PIN_UNLOCKED); } catch (_) {}
  }

  function getPinFails() {
    try {
      const v = Number(sessionStorage.getItem(SS_PIN_FAILS) || '0');
      if (!isNaN(v) && v >= 0) return v;
    } catch (_) {}
    return pinMemFails;
  }

  function setPinFails(n) {
    pinMemFails = n;
    try {
      if (n > 0) sessionStorage.setItem(SS_PIN_FAILS, String(n));
      else sessionStorage.removeItem(SS_PIN_FAILS);
    } catch (_) {}
  }

  function getPinLockUntil() {
    try {
      const v = Number(sessionStorage.getItem(SS_PIN_LOCK_UNTIL) || '0');
      if (!isNaN(v) && v > 0) return v;
    } catch (_) {}
    return pinMemLockUntil;
  }

  function setPinLockUntil(ts) {
    pinMemLockUntil = ts;
    try {
      if (ts > 0) sessionStorage.setItem(SS_PIN_LOCK_UNTIL, String(ts));
      else sessionStorage.removeItem(SS_PIN_LOCK_UNTIL);
    } catch (_) {}
  }

  function getPinLockRemainingSec() {
    const rem = Math.ceil((getPinLockUntil() - Date.now()) / 1000);
    if (rem <= 0) {
      if (getPinLockUntil() > 0) setPinLockUntil(0);
      return 0;
    }
    return rem;
  }

  async function verifyPin(pin) {
    const rem = getPinLockRemainingSec();
    if (rem > 0) return { ok: false, lockedSec: rem };
    const digest = await sha256Hex(PIN_SALT + String(pin || '').trim());
    if (digest === PIN_HASH) {
      setPinFails(0);
      setPinLockUntil(0);
      setPinUnlocked(true);
      return { ok: true };
    }
    const fails = getPinFails() + 1;
    setPinFails(fails);
    if (fails >= PIN_MAX_FAILS) {
      setPinLockUntil(Date.now() + PIN_LOCK_MS);
      setPinFails(0);
      return { ok: false, lockedSec: Math.ceil(PIN_LOCK_MS / 1000) };
    }
    return { ok: false, left: PIN_MAX_FAILS - fails };
  }

  global.D1Pin = {
    PIN_SALT: PIN_SALT,
    PIN_HASH: PIN_HASH,
    PIN_MAX_FAILS: PIN_MAX_FAILS,
    PIN_LOCK_MS: PIN_LOCK_MS,
    sha256JsHex: sha256JsHex,
    sha256Hex: sha256Hex,
    isUnlocked: isPinUnlocked,
    setUnlocked: setPinUnlocked,
    getFails: getPinFails,
    setFails: setPinFails,
    getLockRemainingSec: getPinLockRemainingSec,
    verify: verifyPin
  };
})(typeof window !== 'undefined' ? window : globalThis);
