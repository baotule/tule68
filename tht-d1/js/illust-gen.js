/* ===== Bộ sinh 2 hình minh họa SVG (Hình 1: Cảnh bắt đầu · Hình 2: Kết quả mong đợi) =====
 * Hoàn toàn ngoại tuyến, dùng đúng phông nền và nhân vật trong đề (từ D1_SCRATCH_ASSETS).
 * Thiết kế chuẩn in A4: không đổ bóng mờ, không blur, không độ trong suốt mờ nhạt.
 */
(function (global) {
  'use strict';

  function escXml(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripSvgWrapper(svgText) {
    const raw = String(svgText || '').trim();
    const vbMatch = raw.match(/viewBox\s*=\s*["']([^"']+)["']/i);
    const wMatch = raw.match(/\bwidth\s*=\s*["']([\d.]+)/i);
    const hMatch = raw.match(/\bheight\s*=\s*["']([\d.]+)/i);
    const inner = raw
      .replace(/^<\?xml[^>]*>\s*/i, '')
      .replace(/^<svg\b[^>]*>/i, '')
      .replace(/<\/svg>\s*$/i, '');
    let vb = vbMatch ? vbMatch[1] : null;
    if (!vb) {
      const w = wMatch ? wMatch[1] : '80';
      const h = hMatch ? hMatch[1] : '80';
      vb = '0 0 ' + w + ' ' + h;
    }
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    return {
      viewBox: vb,
      vw: parts[2] || 80,
      vh: parts[3] || 80,
      inner: inner
    };
  }

  function makeHudPills(items) {
    let x = 10;
    const out = [];
    items.forEach(function (it) {
      const label = String(it.label);
      const val = String(it.val);
      const lw = Math.max(44, label.length * 6.5 + 12);
      const vw = Math.max(26, val.length * 7 + 12);
      const totalW = lw + vw + 6;
      if (x + totalW > 474) return;
      out.push(
        '<g transform="translate(' + x + ',8)">' +
          '<rect width="' + totalW + '" height="22" rx="6" fill="#ffffff" stroke="#b9c7e0" stroke-width="1.5"/>' +
          '<text x="7" y="15" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#16244a">' + escXml(label) + '</text>' +
          '<rect x="' + lw + '" y="3" width="' + vw + '" height="16" rx="4" fill="' + (it.color || '#d99a1e') + '"/>' +
          '<text x="' + (lw + vw / 2) + '" y="14.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">' + escXml(val) + '</text>' +
        '</g>'
      );
      x += totalW + 7;
    });
    return out.join('');
  }

  function drawSpriteAt(assetSvg, sx, sy, sizePct) {
    const parsed = stripSvgWrapper(assetSvg);
    const scale = Math.max(0.42, Math.min(1.15, (Number(sizePct || 80) / 100) * 0.88));
    const maxDim = 82 * scale;
    const ratio = Math.min(maxDim / parsed.vw, maxDim / parsed.vh);
    const dw = Math.round(parsed.vw * ratio);
    const dh = Math.round(parsed.vh * ratio);
    const cx = Math.max(24, Math.min(456, 240 + Number(sx || 0)));
    const cy = Math.max(42, Math.min(336, 180 - Number(sy || 0)));
    const ox = Math.round(cx - dw / 2);
    const oy = Math.round(cy - dh / 2);
    return '<svg x="' + ox + '" y="' + oy + '" width="' + dw + '" height="' + dh + '" viewBox="' + parsed.viewBox + '">' + parsed.inner + '</svg>';
  }

  function speechBubble(x, y, text) {
    const t = String(text || '').slice(0, 48);
    const w = Math.max(140, Math.min(380, t.length * 6.5 + 24));
    const bx = Math.max(12, Math.min(468 - w, x - w / 2));
    const by = Math.max(38, Math.min(290, y));
    return '<g>' +
      '<rect x="' + bx + '" y="' + by + '" width="' + w + '" height="28" rx="10" fill="#ffffff" stroke="#d99a1e" stroke-width="2"/>' +
      '<text x="' + (bx + w / 2) + '" y="' + (by + 18) + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#16244a">' + escXml(t) + '</text>' +
    '</g>';
  }

  const NEW_TOPICS = {
    'Nhịp sống trường em': 'school',
    'Sách & Truyện tương tác': 'story',
    'Văn hóa & Quê hương Đà Nẵng': 'danang',
    'Thiết kế cho mọi người': 'a11y'
  };

  function renderSceneSvg(exam, mode) {
    const isStart = mode === false || mode === 'start';
    const isMid = mode === 'mid';
    const isEnd = mode === true || mode === 'end';
    const newKind = NEW_TOPICS[exam.topic] || null;

    const assets = global.D1_SCRATCH_ASSETS || { sprites: {}, backdrops: {} };
    const bds = (exam.backdrops && exam.backdrops.length) ? exam.backdrops : [{ name: 'Bầu trời xanh', assetKey: 'bluesky' }];
    const bdChoice = isStart ? bds[0] : (isMid ? (bds[1] || bds[0]) : bds[bds.length - 1]);
    const bdAsset = assets.backdrops[bdChoice.assetKey] || assets.backdrops.bluesky;
    const bdParsed = stripSvgWrapper(bdAsset ? bdAsset.svg : '<svg viewBox="0 0 480 360"><rect width="480" height="360" fill="#eef6ff"/></svg>');

    const params = exam.params || {};
    const targetScore = params.targetScore || 12;
    const timeLimit = params.timeLimit || 45;
    const lives = params.lives || 3;
    const ttype = exam.templateType || 'collect';
    const isDraw = ttype === 'draw_stage';
    const isQuiz = ttype === 'quiz';
    const isStory = ttype === 'story_scene';

    // HUD variables (chuẩn màu Biến Scratch 3 #FF8C1A)
    const hudItems = [];
    if (newKind === 'story') {
      hudItems.push({ label: 'Cảnh', val: isEnd ? bds.length : (isMid ? 2 : 1), color: '#4C97FF' });
      hudItems.push({ label: 'Lựa chọn', val: isEnd ? 'Nhánh A' : (isMid ? 'Chọn 1/2' : 'Mở đầu'), color: '#FF8C1A' });
      hudItems.push({ label: 'Điểm', val: isEnd ? targetScore : (isMid ? Math.floor(targetScore / 2) : 0), color: '#0f9f7b' });
    } else if (newKind === 'a11y') {
      hudItems.push({ label: 'Điểm', val: isEnd ? targetScore : (isMid ? Math.floor(targetScore / 2) : 0), color: '#FF8C1A' });
      hudItems.push({ label: 'Phụ đề', val: 'BẬT', color: '#1d4aa8' });
      hudItems.push({ label: 'Phím', val: '1-3 / Mũi tên', color: '#0f9f7b' });
    } else if (isDraw) {
      hudItems.push({ label: 'Cỡ nét', val: isEnd ? 5 : (isMid ? 6 : 4), color: '#4C97FF' });
      hudItems.push({ label: 'Chế độ', val: isEnd ? 'Hoa văn' : (isMid ? 'Đang vẽ' : 'Bút vẽ'), color: '#FF8C1A' });
    } else if (isStory) {
      hudItems.push({ label: 'Cảnh', val: isEnd ? bds.length : (isMid ? 2 : 1), color: '#4C97FF' });
      hudItems.push({ label: 'Điểm', val: isEnd ? targetScore : (isMid ? Math.floor(targetScore / 2) : 0), color: '#FF8C1A' });
    } else {
      hudItems.push({ label: 'Điểm', val: isEnd ? targetScore : (isMid ? Math.floor(targetScore / 2) : 0), color: '#FF8C1A' });
      if (!isQuiz) hudItems.push({ label: 'Thời gian', val: isEnd ? 0 : (isMid ? Math.floor(timeLimit / 2) : timeLimit), color: '#4C97FF' });
      if (exam.level !== 'easy') hudItems.push({ label: 'Năng lượng', val: isEnd ? Math.max(1, lives - 1) : (isStart ? lives : Math.max(2, lives - 1)), color: '#0f9f7b' });
      if (exam.level === 'hard') hudItems.push({ label: newKind ? 'Chặng' : 'Cấp độ', val: isEnd ? 3 : (isMid ? 2 : 1), color: '#d4445a' });
    }

    // Extra drawing art for draw_stage mid/end scene
    let extraArt = '';
    if (isDraw && (isMid || isEnd)) {
      const petals = [];
      const cols = ['#d4445a', '#FF8C1A', '#0f9f7b', '#4C97FF', '#9966FF', '#FFBF00'];
      const cnt = isMid ? 6 : 12;
      for (let i = 0; i < cnt; i++) {
        const ang = i * 30;
        const c = cols[i % cols.length];
        petals.push('<rect x="240" y="135" width="56" height="56" fill="none" stroke="' + c + '" stroke-width="2.6" transform="rotate(' + ang + ' 240 190)"/>');
      }
      extraArt = '<g>' + petals.join('') + '</g>';
    }

    // Sprites layer
    const spriteNodes = [];
    const list = exam.sprites || [];
    const codeNum = parseInt(String(exam.code || '1').replace(/\D+/g, ''), 10) || 1;
    const dxShift = newKind ? (((codeNum % 5) - 2) * 14) : 0;
    list.forEach(function (sp, idx) {
      const isStartBtn = /bắt đầu/i.test(sp.name || '');
      if ((isMid || isEnd) && isStartBtn) return;
      const spArr = assets.sprites[sp.assetKey] || assets.sprites.cat;
      const spSvg = spArr && spArr[0] ? spArr[0].svg : '';
      if (!spSvg) return;

      let x = (sp.x != null ? sp.x : 0) + (idx === 1 ? dxShift : 0);
      let y = sp.y != null ? sp.y : 0;
      if (isMid) {
        if (idx === 0) { x = ttype === 'catch' ? 25 : -30; y = ttype === 'catch' ? -110 : -35; }
        else if (idx === 1) { x = -95; y = 55; }
        else if (idx === 2) { x = 105; y = 65; }
        else if (idx === 3) { x = 10; y = 20; }
      } else if (isEnd) {
        if (newKind) {
          if (idx === 0) { x = isStory ? -55 : 40; y = isStory ? -60 : -70; }
          else if (idx === 1) { x = isStory ? 85 : 120; y = isStory ? -40 : -45; }
          else if (idx === 2) { x = -135; y = 35; }
        } else if (ttype === 'avoid_goal' && idx === 0 && list[1]) {
          x = (list[1].x || 170) - 24;
          y = list[1].y || 0;
        } else if (ttype === 'collect' && idx === 0 && list[1]) {
          x = (list[1].x || 80) - 26;
          y = (list[1].y || 20) - 8;
        } else if (ttype === 'catch' && idx === 1) {
          x = 0;
          y = -75;
        } else if (isDraw && idx === 0) {
          x = 95;
          y = -25;
        } else if (isStory && idx === 0) {
          x = -65;
          y = -70;
        }
      }
      spriteNodes.push(drawSpriteAt(spSvg, x, y, sp.size || 80));

      if ((isMid || isEnd) && exam.level === 'hard' && idx === 1 && (ttype === 'catch' || ttype === 'collect' || ttype === 'clicker')) {
        spriteNodes.push(drawSpriteAt(spSvg, isMid ? -145 : -125, isMid ? 90 : 40, (sp.size || 68) * 0.88));
        spriteNodes.push(drawSpriteAt(spSvg, isMid ? 140 : 125, isMid ? 20 : 60, (sp.size || 68) * 0.88));
      }
    });

    // Speech bubble / Topic cues / Mid Scratch-3 blocks / End banner
    let overlay = '';
    if (isStart) {
      if (newKind === 'story') {
        overlay = speechBubble(220, 46, 'Em chọn nhánh nào cho câu chuyện?') +
          '<g>' +
            '<rect x="52" y="302" width="176" height="34" rx="9" fill="#ffffff" stroke="#1d4aa8" stroke-width="2"/>' +
            '<text x="140" y="323" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="bold" fill="#16244a">[1] Chọn Nhánh A</text>' +
            '<rect x="252" y="302" width="176" height="34" rx="9" fill="#ffffff" stroke="#d99a1e" stroke-width="2"/>' +
            '<text x="340" y="323" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="bold" fill="#16244a">[2] Chọn Nhánh B</text>' +
          '</g>';
      } else if (newKind === 'a11y') {
        overlay = '<g>' +
          '<rect x="22" y="298" width="136" height="38" rx="9" fill="#ffffff" stroke="#16244a" stroke-width="2"/>' +
          '<circle cx="42" cy="317" r="9" fill="#4C97FF" stroke="#16244a" stroke-width="1.6"/>' +
          '<text x="96" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#16244a">[1] Tròn · Đúng ✓</text>' +
          '<rect x="172" y="298" width="136" height="38" rx="9" fill="#ffffff" stroke="#16244a" stroke-width="2"/>' +
          '<polygon points="192,308 201,326 183,326" fill="#FF8C1A" stroke="#16244a" stroke-width="1.6"/>' +
          '<text x="248" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#16244a">[2] Tam giác</text>' +
          '<rect x="322" y="298" width="136" height="38" rx="9" fill="#ffffff" stroke="#16244a" stroke-width="2"/>' +
          '<rect x="334" y="309" width="16" height="16" fill="#0f9f7b" stroke="#16244a" stroke-width="1.6"/>' +
          '<text x="400" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#16244a">[3] Vuông · Đọc</text>' +
        '</g>';
      } else if (newKind === 'danang') {
        overlay = speechBubble(240, 48, 'Đà Nẵng · ' + String(exam.title || ''));
      } else if (newKind === 'school') {
        overlay = speechBubble(240, 48, 'Trường em · ' + String(exam.title || ''));
      } else if (isQuiz) {
        overlay = speechBubble(225, 62, 'Chào em! Cùng trả lời câu hỏi nhé!');
      } else if (isStory) {
        overlay = speechBubble(225, 62, 'Cùng khám phá câu chuyện nào!');
      } else if (isDraw) {
        overlay = speechBubble(240, 295, 'Giữ chuột để vẽ · Phím 1-4 đổi màu');
      }
    } else if (isMid) {
      const b1 = newKind === 'story' ? 'Khi nhận Nhánh A' : (newKind ? 'Khi nhận Sang chặng 2' : 'Khi nhận Lên cấp 2');
      const b2 = (newKind === 'story' || newKind === 'danang') ? 'Đổi phông nền mới' : (newKind ? 'Di chuyển 10 bước' : 'Di chuyển tăng tốc');
      overlay = '<g>' +
        '<rect x="14" y="308" width="144" height="24" rx="5" fill="#FFBF00" stroke="#CC9900" stroke-width="1.5"/>' +
        '<text x="86" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.2" font-weight="bold" fill="#ffffff">' + escXml(b1) + '</text>' +
        '<rect x="166" y="308" width="144" height="24" rx="5" fill="#4C97FF" stroke="#3373CC" stroke-width="1.5"/>' +
        '<text x="238" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.2" font-weight="bold" fill="#ffffff">' + escXml(b2) + '</text>' +
        '<rect x="318" y="308" width="148" height="24" rx="5" fill="#FF8C1A" stroke="#DB6E00" stroke-width="1.5"/>' +
        '<text x="392" y="324" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.2" font-weight="bold" fill="#ffffff">Thay đổi Điểm thêm 1</text>' +
      '</g>';
    } else {
      if (newKind) {
        const msg = newKind === 'story'
          ? 'KẾT THÚC NHÁNH ĐÃ CHỌN · ĐIỂM: ' + targetScore
          : (newKind === 'a11y'
            ? 'HOÀN THÀNH ✓ · PHỤ ĐỀ & PHÍM RÕ (' + targetScore + ')'
            : (newKind === 'danang'
              ? 'KHÁM PHÁ ĐÀ NẴNG THÀNH CÔNG · ' + targetScore + ' ĐIỂM'
              : 'HOÀN THÀNH NHỊP SỐNG TRƯỜNG EM · ' + targetScore + ' ĐIỂM'));
        overlay = '<g>' +
          '<rect x="46" y="296" width="388" height="42" rx="12" fill="#fff5db" stroke="#d99a1e" stroke-width="2.5"/>' +
          '<polygon points="68,307 71,314 79,315 73,320 75,327 68,323 61,327 63,320 57,315 65,314" fill="#d99a1e"/>' +
          '<polygon points="412,307 415,314 423,315 417,320 419,327 412,323 405,327 407,320 401,315 409,314" fill="#d99a1e"/>' +
          '<text x="240" y="322" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#16244a">' + escXml(msg) + '</text>' +
        '</g>';
      } else if (isDraw) {
        overlay = '<g>' +
          '<rect x="112" y="308" width="256" height="32" rx="10" fill="#fff5db" stroke="#d99a1e" stroke-width="2"/>' +
          '<text x="240" y="328" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#16244a">Họa tiết hoàn chỉnh nhiều sắc màu</text>' +
        '</g>';
      } else {
        const msg = isStory
          ? 'HOÀN THÀNH CÂU CHUYỆN · ĐIỂM: ' + targetScore
          : 'HOÀN THÀNH! TỔNG ĐIỂM: ' + targetScore;
        overlay = '<g>' +
          '<rect x="82" y="294" width="316" height="44" rx="12" fill="#fff5db" stroke="#d99a1e" stroke-width="2.5"/>' +
          '<polygon points="104,306 107,313 115,314 109,319 111,326 104,322 97,326 99,319 93,314 101,313" fill="#d99a1e"/>' +
          '<polygon points="376,306 379,313 387,314 381,319 383,326 376,322 369,326 371,319 365,314 373,313" fill="#d99a1e"/>' +
          '<text x="240" y="321" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="bold" fill="#16244a">' + escXml(msg) + '</text>' +
        '</g>';
      }
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">' +
      '<svg x="0" y="0" width="480" height="360" viewBox="' + bdParsed.viewBox + '">' + bdParsed.inner + '</svg>' +
      extraArt +
      spriteNodes.join('') +
      makeHudPills(hudItems) +
      overlay +
      '<rect x="1" y="1" width="478" height="358" fill="none" stroke="#334155" stroke-width="2"/>' +
    '</svg>';
  }

  function svgToDataUrl(svgText) {
    const bytes = global.D1Zip ? global.D1Zip.utf8Encode(svgText) : new TextEncoder().encode(svgText);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = (typeof btoa === 'function') ? btoa(bin) : Buffer.from(bytes).toString('base64');
    return 'data:image/svg+xml;base64,' + b64;
  }

  function svgToPngBytes(svgText, width, height) {
    return new Promise(function (resolve, reject) {
      if (typeof document === 'undefined' || typeof Image === 'undefined') {
        reject(new Error('No DOM canvas'));
        return;
      }
      const w = width || 480;
      const h = height || 360;
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const pngUrl = canvas.toDataURL('image/png');
        canvas.width = canvas.height = 0;
        resolve(global.D1Zip.base64ToBytes(pngUrl));
      };
      img.onerror = function (err) { reject(err); };
      img.src = svgToDataUrl(svgText);
    });
  }

  global.D1Illust = {
    renderStartSvg: function (exam) { return renderSceneSvg(exam, 'start'); },
    renderMidSvg: function (exam) { return renderSceneSvg(exam, 'mid'); },
    renderEndSvg: function (exam) { return renderSceneSvg(exam, 'end'); },
    svgToDataUrl: svgToDataUrl,
    svgToPngBytes: svgToPngBytes
  };
})(typeof window !== 'undefined' ? window : globalThis);
