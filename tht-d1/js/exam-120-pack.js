(function (global) {
  'use strict';
  // Only the repository's original, same-origin packages are valid inputs.
  const BASE = '../tht-d1-120/';
  const MAX_ARCHIVE = 16 * 1024 * 1024;
  const MAX_MEMBER = 12 * 1024 * 1024;
  const MAX_TOTAL = 24 * 1024 * 1024;
  const MAX_FILES = 128;
  const cache = new Map();
  const decoder = new TextDecoder('utf-8', { fatal: true });
  const codecError = () => new Error('Trình duyệt chưa hỗ trợ giải nén gói Scratch. Hãy tải gói ZIP gốc.');
  function bad() { return new Error('Gói Scratch không hợp lệ hoặc vượt giới hạn kích thước.'); }
  function codeOf(code) {
    if (typeof code !== 'string' || !/^D1-120-[EMH][0-9]{3}$/.test(code)) throw bad();
    return code;
  }
  function safePath(name) {
    return name.length > 0 && name.length <= 250 && !/[\u0000-\u001f\u007f\\:]/.test(name) &&
      name.split('/').every(s => s && s !== '.' && s !== '..');
  }
  function studentPath(name, code) {
    return name === code + '_DeThi.pdf' || name === code + '_DeThi.docx' || name === code + '_KhoiDau.sb3' ||
      name === 'README_DOI_THI.txt' || /^nhan-vat\/[^/]+\.sprite3$/i.test(name) ||
      /^tai-nguyen\/.+\.(?:svg|png|jpe?g|wav|mp3)$/i.test(name);
  }
  async function readBounded(stream, limit, length) {
    if (!stream || (length != null && length > limit)) throw bad();
    const reader = stream.getReader(), parts = [];
    let size = 0;
    try {
      while (true) {
        const next = await reader.read();
        if (next.done) break;
        size += next.value.byteLength;
        if (size > limit || (length != null && size > length)) throw bad();
        parts.push(next.value);
      }
      if (length != null && length !== size) throw bad();
    } catch (err) {
      try { await reader.cancel(); } catch (_) {}
      throw err;
    } finally { reader.releaseLock(); }
    const all = new Uint8Array(size);
    let offset = 0;
    for (const p of parts) { all.set(p, offset); offset += p.byteLength; }
    return all;
  }
  function index(bytes) {
    const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const u16 = p => v.getUint16(p, true), u32 = p => v.getUint32(p, true);
    let end = -1;
    for (let p = bytes.length - 22, min = Math.max(0, p - 65535); p >= min; p--) {
      if (u32(p) === 0x06054b50 && p + 22 + u16(p + 20) === bytes.length) { end = p; break; }
    }
    if (end < 0 || u16(end + 4) || u16(end + 6)) throw bad();
    const count = u16(end + 10), start = u32(end + 16);
    if (!count || count > MAX_FILES || count !== u16(end + 8) || start + u32(end + 12) !== end) throw bad();
    const result = new Map(), spans = [];
    let cursor = start, total = 0;
    for (let i = 0; i < count; i++) {
      if (cursor + 46 > end || u32(cursor) !== 0x02014b50) throw bad();
      const flags = u16(cursor + 8), method = u16(cursor + 10), crc = u32(cursor + 16);
      const packed = u32(cursor + 20), size = u32(cursor + 24), n = u16(cursor + 28);
      const extra = u16(cursor + 30), comment = u16(cursor + 32), local = u32(cursor + 42);
      if ((flags & ~0x080e) || ![0, 8].includes(method) || (method === 0 && (packed !== size || (flags & 6))) ||
          cursor + 46 + n + extra + comment > end || u16(cursor + 34) || size > MAX_MEMBER) throw bad();
      total += size;
      if (total > MAX_TOTAL) throw bad();
      const name = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + n));
      if (!safePath(name) || result.has(name) || local + 30 > start || u32(local) !== 0x04034b50 ||
          u16(local + 6) !== flags || u16(local + 8) !== method || u16(local + 26) !== n) throw bad();
      if (!(flags & 8) && (u32(local + 14) !== crc || u32(local + 18) !== packed || u32(local + 22) !== size)) throw bad();
      const data = local + 30 + n + u16(local + 28);
      if (data + packed > start ||
          decoder.decode(bytes.subarray(local + 30, local + 30 + n)) !== name) throw bad();
      result.set(name, { name, bytes: bytes.subarray(data, data + packed), size, method, crc });
      spans.push([local, data + packed]);
      cursor += 46 + n + extra + comment;
    }
    spans.sort((a,b) => a[0] - b[0]);
    if (cursor !== end || spans.some((a,i) => i && spans[i - 1][1] > a[0])) throw bad();
    return result;
  }
  async function load(code, teacher) {
    code = codeOf(code);
    const tail = teacher ? 'goi-giao-vien/' + code + '_GiaoVien.zip' : 'goi-hoc-sinh/' + code + '_HocSinh.zip';
    if (cache.has(tail)) return cache.get(tail);
    const work = (async function () {
      const r = await fetch(BASE + tail, { credentials: 'same-origin', redirect: 'error' });
      if (!r.ok) throw new Error('Không tải được gói Scratch gốc.');
      if (+r.headers.get('content-length') > MAX_ARCHIVE) throw bad();
      return index(await readBounded(r.body, MAX_ARCHIVE));
    })();
    cache.set(tail, work);
    if (cache.size > 4) cache.delete(cache.keys().next().value);
    try { return await work; }
    catch (err) { if (cache.get(tail) === work) cache.delete(tail); throw err; }
  }
  async function unpack(file) {
    if (!file) throw bad();
    let bytes = file.bytes;
    if (file.method === 8) {
      if (typeof DecompressionStream !== 'function') throw codecError();
      let inflater;
      try { inflater = new DecompressionStream('deflate-raw'); }
      catch (_) { throw codecError(); }
      bytes = await readBounded(new Blob([bytes]).stream().pipeThrough(inflater), MAX_MEMBER, file.size);
    }
    if (bytes.byteLength !== file.size || (global.D1Zip.crc32(bytes) >>> 0) !== file.crc) throw bad();
    return bytes;
  }
  async function starter(code) {
    const files = await load(code, false);
    return new Blob([await unpack(files.get(code + '_KhoiDau.sb3'))], { type: 'application/x.scratch.sb3' });
  }
  async function answer(code) {
    const files = await load(code, true);
    return new Blob([await unpack(files.get(code + '_DapAn.sb3'))], { type: 'application/x.scratch.sb3' });
  }
  async function packSelected(files) {
    if (!files.length) throw bad();
    const entries = [];
    for (const entry of files) entries.push({ name: entry.name, data: await unpack(entry) });
    return global.D1Zip.buildZip(entries);
  }
  async function sprites(code) {
    const files = await load(code, false);
    return packSelected([...files.values()].filter(e => /^nhan-vat\/[^/]+\.sprite3$/i.test(e.name)));
  }
  async function asBytes(blob, pdf) {
    if (!(blob instanceof Blob) || !blob.size || blob.size > MAX_MEMBER) throw bad();
    const bytes = new Uint8Array(await blob.arrayBuffer());
    if (pdf ? decoder.decode(bytes.subarray(0, 5)) !== '%PDF-' :
        bytes[0] !== 0x50 || bytes[1] !== 0x4b || bytes[2] !== 3 || bytes[3] !== 4) throw bad();
    return bytes;
  }
  async function student(code, options) {
    const files = await load(code, false), opts = options || {};
    const pdfName = code + '_DeThi.pdf', wordName = code + '_DeThi.docx';
    // Preserve the starter and PDF's original names: the pack's README references both.
    if (!files.has(pdfName) || !files.has(code + '_KhoiDau.sb3')) throw bad();
    const entries = [];
    let total = 0;
    for (const e of files.values()) {
      if (!studentPath(e.name, code)) throw bad();
      const data = e.name === pdfName && opts.pdf ? await asBytes(opts.pdf, true) :
        e.name === wordName && opts.word ? await asBytes(opts.word, false) : await unpack(e);
      total += data.length;
      entries.push({ name: e.name, data });
    }
    if (opts.word && !files.has(wordName)) {
      const data = await asBytes(opts.word, false);
      total += data.length;
      entries.push({ name: wordName, data });
    }
    if (total > MAX_TOTAL) throw bad();
    // Uses only the student source archive; no teacher package may enter this export.
    return global.D1Zip.buildZip(entries);
  }
  async function teacher(code) {
    const files = await load(codeOf(code), true);
    return packSelected([...files.values()]);
  }
  global.D1Exam120Pack = { starter, answer, sprites, student, teacher };
})(window);
