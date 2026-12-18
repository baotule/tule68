/* ===== Bộ đóng gói ZIP (STORE, CRC32, UTF-8) và băm MD5 thuần JS – 100% ngoại tuyến ===== */
(function (global) {
  'use strict';

  function utf8Encode(str) {
    if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(String(str));
    const s = String(str);
    const out = [];
    for (let i = 0; i < s.length; i++) {
      let c = s.charCodeAt(i);
      if (c < 128) out.push(c);
      else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < s.length) {
        const c2 = s.charCodeAt(++i);
        const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
        out.push(240 | (cp >> 18), 128 | ((cp >> 12) & 63), 128 | ((cp >> 6) & 63), 128 | (cp & 63));
      } else {
        out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
      }
    }
    return new Uint8Array(out);
  }

  function base64ToBytes(b64) {
    const clean = String(b64 || '').replace(/^data:[^;]+;base64,/, '');
    if (typeof atob === 'function') {
      const bin = atob(clean);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return out;
    }
    return new Uint8Array(Buffer.from(clean, 'base64'));
  }

  /* ===== CRC32 ===== */
  const CRC_TABLE = (function () {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  }

  function u16(v) { return [v & 0xff, (v >>> 8) & 0xff]; }
  function u32(v) { return [v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff]; }

  function buildZipBytes(entries) {
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1)) & 0xffff;
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xffff;

    for (let i = 0; i < entries.length; i++) {
      const nameBytes = utf8Encode(entries[i].name);
      const dataBytes = (entries[i].data instanceof Uint8Array)
        ? entries[i].data
        : utf8Encode(String(entries[i].data));
      const crc = crc32(dataBytes);
      const sz = dataBytes.length;

      const localHeader = new Uint8Array([
        0x50, 0x4b, 0x03, 0x04,
        20, 0,
        0, 8, // UTF-8
        0, 0, // STORE
        ...u16(dosTime), ...u16(dosDate),
        ...u32(crc), ...u32(sz), ...u32(sz),
        ...u16(nameBytes.length), 0, 0
      ]);
      localParts.push(localHeader, nameBytes, dataBytes);

      const centralHeader = new Uint8Array([
        0x50, 0x4b, 0x01, 0x02,
        20, 0, 20, 0,
        0, 8,
        0, 0,
        ...u16(dosTime), ...u16(dosDate),
        ...u32(crc), ...u32(sz), ...u32(sz),
        ...u16(nameBytes.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        ...u32(offset)
      ]);
      centralParts.push(centralHeader, nameBytes);
      offset += localHeader.length + nameBytes.length + sz;
    }

    let centralSize = 0;
    for (let i = 0; i < centralParts.length; i++) centralSize += centralParts[i].length;

    const eocd = new Uint8Array([
      0x50, 0x4b, 0x05, 0x06,
      0, 0, 0, 0,
      ...u16(entries.length), ...u16(entries.length),
      ...u32(centralSize), ...u32(offset),
      0, 0
    ]);

    const out = new Uint8Array(offset + centralSize + eocd.length);
    let pos = 0;
    for (let i = 0; i < localParts.length; i++) { out.set(localParts[i], pos); pos += localParts[i].length; }
    for (let i = 0; i < centralParts.length; i++) { out.set(centralParts[i], pos); pos += centralParts[i].length; }
    out.set(eocd, pos);
    return out;
  }

  function buildZip(entries, mime) {
    const bytes = buildZipBytes(entries);
    if (typeof Blob !== 'undefined') {
      return new Blob([bytes], { type: mime || 'application/zip' });
    }
    return bytes;
  }

  /* ===== MD5 thuần JS cho assetId / md5ext của Scratch 3 ===== */
  const MD5_S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21
  ];
  const MD5_K = (function () {
    const k = new Uint32Array(64);
    for (let i = 0; i < 64; i++) k[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0;
    return k;
  })();

  function md5Bytes(bytes) {
    const len = bytes.length;
    const bitLen = len * 8;
    const padLen = ((len + 8) >> 6) * 64 + 64;
    const buf = new Uint8Array(padLen);
    buf.set(bytes);
    buf[len] = 0x80;
    const view = new DataView(buf.buffer);
    view.setUint32(padLen - 8, bitLen >>> 0, true);
    view.setUint32(padLen - 4, Math.floor(bitLen / 0x100000000), true);

    let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
    const M = new Uint32Array(16);

    for (let off = 0; off < padLen; off += 64) {
      for (let i = 0; i < 16; i++) M[i] = view.getUint32(off + i * 4, true);
      let A = a0, B = b0, C = c0, D = d0;
      for (let i = 0; i < 64; i++) {
        let F, g;
        if (i < 16) { F = (B & C) | ((~B) & D); g = i; }
        else if (i < 32) { F = (D & B) | ((~D) & C); g = (5 * i + 1) & 15; }
        else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) & 15; }
        else { F = C ^ (B | (~D)); g = (7 * i) & 15; }
        F = (F + A + MD5_K[i] + M[g]) >>> 0;
        A = D; D = C; C = B;
        const s = MD5_S[i];
        B = (B + ((F << s) | (F >>> (32 - s)))) >>> 0;
      }
      a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
    }

    function hexLE(n) {
      let s = '';
      for (let i = 0; i < 4; i++) s += ((n >>> (i * 8)) & 0xff).toString(16).padStart(2, '0');
      return s;
    }
    return hexLE(a0) + hexLE(b0) + hexLE(c0) + hexLE(d0);
  }

  function md5Str(str) {
    return md5Bytes(utf8Encode(str));
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 1500);
  }

  global.D1Zip = {
    utf8Encode: utf8Encode,
    base64ToBytes: base64ToBytes,
    crc32: crc32,
    buildZipBytes: buildZipBytes,
    buildZip: buildZip,
    md5Bytes: md5Bytes,
    md5Str: md5Str,
    downloadBlob: downloadBlob
  };
})(typeof window !== 'undefined' ? window : globalThis);
