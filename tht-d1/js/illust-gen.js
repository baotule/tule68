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

  function renderAmbulanceM189(isEnd, targetScore, timeLimit, lives) {
    function drawAmbulance(tx, ty, scale) {
      return '<g transform="translate(' + tx + ',' + ty + ') scale(' + (scale || 1) + ')">' +
        // Siren arcs
        '<path d="M52,-6 Q60,-15 68,-6" fill="none" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M47,-11 Q60,-23 73,-11" fill="none" stroke="#2563eb" stroke-width="2" stroke-linecap="round"/>' +
        // Flashing beacon
        '<rect x="52" y="-3" width="8" height="7" rx="2" fill="#dc2626" stroke="#1e293b" stroke-width="1.4"/>' +
        '<rect x="60" y="-3" width="8" height="7" rx="2" fill="#2563eb" stroke="#1e293b" stroke-width="1.4"/>' +
        // Main body
        '<path d="M4,4 H86 L104,22 H116 Q122,22 122,28 V48 H4 Q0,48 0,42 V10 Q0,4 4,4 Z" fill="#ffffff" stroke="#1e293b" stroke-width="2.2"/>' +
        // Red stripe
        '<rect x="2" y="31" width="118" height="7" fill="#dc2626"/>' +
        // Windshield
        '<polygon points="84,8 100,22 84,22" fill="#93c5fd" stroke="#1e293b" stroke-width="1.8"/>' +
        // Red medical cross
        '<rect x="33" y="10" width="8" height="20" rx="1" fill="#dc2626"/>' +
        '<rect x="27" y="16" width="20" height="8" rx="1" fill="#dc2626"/>' +
        // 115 badge
        '<text x="64" y="25" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="bold" fill="#1e293b">115</text>' +
        // Headlight
        '<rect x="117" y="28" width="5" height="8" rx="1.5" fill="#fbbf24" stroke="#1e293b" stroke-width="1.2"/>' +
        // Wheels
        '<circle cx="28" cy="49" r="10" fill="#1e293b"/><circle cx="28" cy="49" r="4.5" fill="#e2e8f0"/>' +
        '<circle cx="96" cy="49" r="10" fill="#1e293b"/><circle cx="96" cy="49" r="4.5" fill="#e2e8f0"/>' +
      '</g>';
    }

    function drawHud(sc, tm, lv) {
      return '<g>' +
        '<rect x="12" y="9" width="84" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<text x="19" y="24" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b">Điểm</text>' +
        '<rect x="57" y="12" width="34" height="16" rx="4" fill="#FF8C1A"/>' +
        '<text x="74" y="23.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">' + sc + '</text>' +
        '<rect x="103" y="9" width="106" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<text x="110" y="24" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b">Thời gian</text>' +
        '<rect x="171" y="12" width="33" height="16" rx="4" fill="#4C97FF"/>' +
        '<text x="187.5" y="23.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">' + tm + '</text>' +
        '<rect x="216" y="9" width="114" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<text x="223" y="24" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#1e293b">Năng lượng</text>' +
        '<rect x="295" y="12" width="30" height="16" rx="4" fill="#0f9f7b"/>' +
        '<text x="310" y="23.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">' + lv + '</text>' +
      '</g>';
    }

    if (!isEnd) {
      // Cảnh bắt đầu: Xe cấp cứu trên đại lộ hai làn, xe phía trước tấp sang làn phải nhường đường
      return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">' +
        // Sky & roadside green strip
        '<rect width="480" height="150" fill="#dbeafe"/>' +
        '<circle cx="430" cy="52" r="22" fill="#fbbf24"/>' +
        '<rect y="114" width="480" height="44" fill="#86efac"/>' +
        // Roadside trees
        '<rect x="48" y="106" width="10" height="24" fill="#78350f"/><circle cx="53" cy="96" r="18" fill="#15803d"/>' +
        '<rect x="226" y="106" width="10" height="24" fill="#78350f"/><circle cx="231" cy="96" r="18" fill="#15803d"/>' +
        '<rect x="372" y="106" width="10" height="24" fill="#78350f"/><circle cx="377" cy="96" r="18" fill="#15803d"/>' +
        // 2-lane avenue road
        '<rect y="156" width="480" height="150" fill="#475569"/>' +
        '<rect y="156" width="480" height="5" fill="#ffffff"/>' +
        '<rect y="301" width="480" height="5" fill="#ffffff"/>' +
        // Dashed center divider separating 2 lanes
        '<line x1="12" y1="231" x2="468" y2="231" stroke="#ffffff" stroke-width="4" stroke-dasharray="22 14"/>' +
        // Lane labels & direction arrows
        '<text x="196" y="178" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#e2e8f0">LÀN 1 · ƯU TIÊN →</text>' +
        '<text x="26" y="294" font-family="Arial,sans-serif" font-size="10" font-weight="bold" fill="#e2e8f0">LÀN 2 · NHƯỜNG ĐƯỜNG →</text>' +
        // Bottom curb grass
        '<rect y="306" width="480" height="54" fill="#86efac"/>' +
        // Yielding car moving smoothly to lane 2 (right side)
        '<g transform="translate(306,242)">' +
          '<path d="M8,16 L20,4 H64 L78,16 H90 Q94,16 94,20 V34 H4 V20 Q4,16 8,16 Z" fill="#3b82f6" stroke="#1e293b" stroke-width="2"/>' +
          '<rect x="24" y="8" width="18" height="9" rx="1.5" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>' +
          '<rect x="46" y="8" width="16" height="9" rx="1.5" fill="#dbeafe" stroke="#1e293b" stroke-width="1.3"/>' +
          '<circle cx="24" cy="35" r="8" fill="#1e293b"/><circle cx="24" cy="35" r="3.5" fill="#e2e8f0"/>' +
          '<circle cx="72" cy="35" r="8" fill="#1e293b"/><circle cx="72" cy="35" r="3.5" fill="#e2e8f0"/>' +
        '</g>' +
        // Curved arrow showing car yielding into lane 2
        '<path d="M276,204 Q314,204 334,234" fill="none" stroke="#fbbf24" stroke-width="3" stroke-dasharray="6 4"/>' +
        '<polygon points="338,240 326,235 335,227" fill="#fbbf24"/>' +
        // Ambulance in lane 1
        drawAmbulance(46, 168, 0.92) +
        // Start button cleanly placed in lower strip
        '<rect x="184" y="316" width="112" height="30" rx="15" fill="#d99a1e" stroke="#92400e" stroke-width="2"/>' +
        '<text x="240" y="335" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="bold" fill="#ffffff">BẮT ĐẦU</text>' +
        // Instruction speech bubble
        speechBubble(240, 44, 'Bấm Cách bật còi ưu tiên · Nhường làn xe cấp cứu!') +
        drawHud(0, timeLimit, lives) +
        '<rect x="1" y="1" width="478" height="358" fill="none" stroke="#1e293b" stroke-width="2"/>' +
      '</svg>';
    }

    // Kết quả mong đợi: Xe cấp cứu tới cổng Bệnh viện an toàn
    return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="360" viewBox="0 0 480 360">' +
      // Sky & sun
      '<rect width="480" height="236" fill="#dbeafe"/>' +
      '<circle cx="62" cy="64" r="24" fill="#fbbf24"/>' +
      // Lawn & hospital driveway
      '<rect y="220" width="480" height="140" fill="#86efac"/>' +
      '<rect y="236" width="480" height="62" fill="#64748b"/>' +
      '<line x1="12" y1="267" x2="468" y2="267" stroke="#ffffff" stroke-width="3" stroke-dasharray="18 12"/>' +
      // Hospital building
      '<g>' +
        // Main facade
        '<rect x="188" y="88" width="246" height="150" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>' +
        // Roof parapet & sign board
        '<rect x="234" y="54" width="154" height="36" rx="6" fill="#ffffff" stroke="#dc2626" stroke-width="2.4"/>' +
        '<rect x="246" y="61" width="7" height="22" rx="1" fill="#dc2626"/>' +
        '<rect x="239" y="68" width="21" height="8" rx="1" fill="#dc2626"/>' +
        '<text x="324" y="78" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="bold" fill="#dc2626">BỆNH VIỆN</text>' +
        // Windows row 1
        '<rect x="206" y="106" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        '<rect x="254" y="106" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        '<rect x="334" y="106" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        '<rect x="382" y="106" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        // Center red cross emblem on building
        '<rect x="307" y="104" width="8" height="28" rx="1" fill="#dc2626"/>' +
        '<rect x="297" y="114" width="28" height="8" rx="1" fill="#dc2626"/>' +
        // Windows row 2
        '<rect x="206" y="148" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        '<rect x="382" y="148" width="34" height="28" rx="3" fill="#93c5fd" stroke="#1e293b" stroke-width="1.6"/>' +
        // Emergency entrance canopy & double glass doors
        '<rect x="258" y="162" width="106" height="14" rx="3" fill="#dc2626" stroke="#1e293b" stroke-width="1.6"/>' +
        '<text x="311" y="172.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="9" font-weight="bold" fill="#ffffff">CỔNG CẤP CỨU</text>' +
        '<rect x="274" y="176" width="74" height="62" fill="#bfdbfe" stroke="#1e293b" stroke-width="2"/>' +
        '<line x1="311" y1="176" x2="311" y2="238" stroke="#1e293b" stroke-width="2"/>' +
      '</g>' +
      // Trees on left side
      '<rect x="44" y="188" width="12" height="36" fill="#78350f"/><circle cx="50" cy="174" r="22" fill="#15803d"/>' +
      '<rect x="118" y="194" width="10" height="30" fill="#78350f"/><circle cx="123" cy="182" r="18" fill="#16a34a"/>' +
      // Ambulance arriving safely at hospital entrance
      drawAmbulance(142, 214, 0.96) +
      // Safe arrival badge
      '<rect x="148" y="152" width="110" height="24" rx="12" fill="#0f9f7b" stroke="#065f46" stroke-width="1.8"/>' +
      '<text x="203" y="168" text-anchor="middle" font-family="Arial,sans-serif" font-size="10.5" font-weight="bold" fill="#ffffff">✓ ĐẾN NƠI AN TOÀN</text>' +
      // Bottom completion banner
      '<g>' +
        '<rect x="26" y="304" width="428" height="42" rx="12" fill="#fffaf0" stroke="#d99a1e" stroke-width="2.4"/>' +
        '<polygon points="46,317 49,323 56,324 51,328 52,335 46,331 40,335 41,328 36,324 43,323" fill="#d99a1e"/>' +
        '<polygon points="434,317 437,323 444,324 439,328 440,335 434,331 428,335 429,328 424,324 431,323" fill="#d99a1e"/>' +
        '<text x="240" y="329" text-anchor="middle" font-family="Arial,sans-serif" font-size="11.5" font-weight="bold" fill="#16244a">HOÀN THÀNH · XE CẤP CỨU TỚI BỆNH VIỆN · ' + targetScore + ' ĐIỂM</text>' +
      '</g>' +
      drawHud(targetScore, 0, lives) +
      '<rect x="1" y="1" width="478" height="358" fill="none" stroke="#1e293b" stroke-width="2"/>' +
    '</svg>';
  }

  function renderSceneSvg(exam, mode) {
    const isStart = mode === false || mode === 'start';
    const isMid = mode === 'mid';
    const isEnd = mode === true || mode === 'end';
    if (exam && exam.code === 'D1-M189') {
      const p = exam.params || {};
      return renderAmbulanceM189(isEnd, p.targetScore || 16, p.timeLimit || 50, p.lives || 3);
    }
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
