/*
 * Xưởng Gỡ Lỗi — Sa bàn tương tác ngữ nghĩa riêng cho cả 100 hồ sơ (SC01–SC50, PY01–PY50).
 * Hỗ trợ vizConfig tùy chọn cho các bài mở rộng mà vẫn bảo toàn 100% hiển thị cho 20 bài gốc.
 * Cập nhật đồng bộ theo từng snapshot của trace, ưu tiên transform/opacity để mượt 60 FPS.
 */
(function (global) {
  'use strict';

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function render(container, caseDef, frame, runResult) {
    const state = (frame && frame.state) || {};
    const type = caseDef.vizType || 'bars';
    if (type === 'lab3_signal' && global.ThtLab.Stage3Visuals) return global.ThtLab.Stage3Visuals.render(container,caseDef,frame,runResult);

    if (type === 'robot_ray') return renderRobotRay(container, caseDef, state, runResult);
    if (type === 'robot_compass') return renderRobotCompass(container, caseDef, state, runResult);
    if (type === 'lamp') return renderLamp(container, caseDef, state, runResult);
    if (type === 'stars') return renderStars(container, caseDef, state, runResult);
    if (type === 'candies') return renderCandies(container, caseDef, state, runResult);
    if (type === 'clock') return renderClock(container, caseDef, state, runResult);
    if (type === 'door') return renderDoor(container, caseDef, state, runResult);
    if (type === 'seeds') return renderSeeds(container, caseDef, state, runResult);
    if (type === 'grid') return renderGrid(container, caseDef, state, runResult);
    if (type === 'number_strip') return renderNumberStrip(container, caseDef, state, runResult);
    if (type === 'string_tape') return renderStringTape(container, caseDef, state, runResult);
    if (type === 'candy_mod') return renderCandyMod(container, caseDef, state, runResult);
    if (type === 'rect_perimeter') return renderRectPerimeter(container, caseDef, state, runResult);
    if (type === 'compare_bars') return renderCompareBars(container, caseDef, state, runResult);
    if (type === 'clock_convert') return renderClockConvert(container, caseDef, state, runResult);
    if (type === 'digits_split') return renderDigitsSplit(container, caseDef, state, runResult);
    return renderBars(container, state, runResult);
  }

  function renderRobotRay(el, caseDef, state, runResult) {
    const x = Number(state.x ?? 0);
    const goalX = Number(runResult.expected ?? 0);
    const minVal = Math.min(-4, goalX - 2);
    const maxVal = Math.max(12, goalX + 2);
    const clamped = Math.max(minVal, Math.min(maxVal, x));
    const toPx = (v) => 28 + ((v - minVal) / (maxVal - minVal)) * 304;
    const rx = toPx(clamped);
    const gx = toPx(Math.max(minVal, Math.min(maxVal, goalX)));

    if (el.dataset.vizId !== caseDef.id + ':ray:' + goalX) {
      el.dataset.vizId = caseDef.id + ':ray:' + goalX;
      const step = maxVal - minVal > 18 ? 4 : 2;
      const ticks = [];
      for (let v = minVal; v <= maxVal; v += step) {
        const px = toPx(v);
        ticks.push(`<line x1="${px}" y1="106" x2="${px}" y2="118" stroke="#6aa5a5" stroke-width="${v === 0 ? 2.5 : 1.2}"/>`);
        ticks.push(`<text x="${px}" y="135" text-anchor="middle" font-size="11" fill="#b4dcd7">${v}</text>`);
      }
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Sa bàn đường ray robot">
        <rect x="10" y="16" width="340" height="142" rx="14" fill="#10252e" stroke="#36626c"/>
        <line x1="22" y1="112" x2="338" y2="112" stroke="#5d9496" stroke-width="3" stroke-linecap="round"/>
        ${ticks.join('')}
        <g transform="translate(${gx} 112)">
          <line x1="0" y1="0" x2="0" y2="-48" stroke="#f7c57c" stroke-width="2.5"/>
          <path d="M0 -48 L22 -40 L0 -31 Z" fill="#f7c57c"/>
          <circle cx="0" cy="0" r="6" fill="#f7c57c"/>
          <text x="0" y="40" text-anchor="middle" font-size="11" font-weight="800" fill="#f7c57c">Đích ${goalX}</text>
        </g>
        <g class="viz-robot">
          <circle r="18" fill="#183f4a" stroke="#9be9db" stroke-width="2"/>
          <rect x="-11" y="-10" width="22" height="19" rx="5" fill="#8ce8d0"/>
          <circle cx="-4" cy="-2" r="2.2" fill="#16353d"/>
          <circle cx="4" cy="-2" r="2.2" fill="#16353d"/>
          <path d="M-5 4h10" stroke="#16353d" stroke-width="2" stroke-linecap="round"/>
        </g>
        <text class="viz-readout" x="22" y="34" font-size="13" font-weight="800" fill="#e6faf4"></text>
      </svg>`;
    }
    const r = el.querySelector('.viz-robot');
    r.style.transform = `translate(${rx}px, 84px)`;
    el.querySelector('.viz-readout').textContent =
      `Vị trí robot: x = ${x}${x !== clamped ? ' (vượt khung ray!)' : ''} · Đích = ${goalX}`;
  }

  function renderRobotCompass(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const x = Number(state.x ?? 0);
    const y = Number(state.y ?? 0);
    const dir = Number(state['hướng'] ?? 0);
    const nVal = Number(runResult && runResult.input !== undefined ? runResult.input : 0);
    const cx = Math.max(-5, Math.min(5, x));
    const cy = Math.max(-4, Math.min(4, y));
    const px = 180 + cx * 24;
    const py = 96 - cy * 15;
    const toX = (v) => 180 + Math.max(-5, Math.min(5, v)) * 24;
    const toY = (v) => 96 - Math.max(-4, Math.min(4, v)) * 15;

    let overlay = '';
    if (cfg.mode === 'L_path') {
      const gx = cfg.goalX ?? 2;
      const gy = Math.min(4, nVal);
      overlay = `<path d="M180 96 V${toY(gy)} H${toX(gx)}" fill="none" stroke="#f7c57c" stroke-width="2.2" stroke-dasharray="5 4"/>
        <circle cx="${toX(gx)}" cy="${toY(gy)}" r="5" fill="#f7c57c"/>
        <text x="${Math.min(310, toX(gx) + 8)}" y="${Math.max(30, toY(gy) + 4)}" font-size="10.5" font-weight="800" fill="#f7c57c">Đích (${gx},${nVal})</text>`;
    } else if (cfg.mode === 'diag') {
      const g = Math.min(4, nVal);
      overlay = `<path d="M180 96 L${toX(g)} ${toY(g)}" fill="none" stroke="#f7c57c" stroke-width="2.2" stroke-dasharray="5 4"/>
        <circle cx="${toX(g)}" cy="${toY(g)}" r="5" fill="#f7c57c"/>
        <text x="${Math.min(295, toX(g) + 8)}" y="${Math.max(30, toY(g) + 4)}" font-size="10.5" font-weight="800" fill="#f7c57c">Đích (${nVal},${nVal})</text>`;
    } else if (cfg.mode === 'rect_area') {
      const gy = cfg.goalY ?? 2;
      const rx = Math.min(180, toX(cx));
      const rw = Math.abs(toX(cx) - 180);
      const ry = Math.min(96, toY(cy));
      const rh = Math.abs(toY(cy) - 96);
      overlay = `${rw > 0 && rh > 0 ? `<rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" fill="#8ce8d0" fill-opacity="0.22" stroke="#8ce8d0" stroke-width="1.8"/>` : ''}
        <circle cx="${toX(Math.min(5, nVal))}" cy="${toY(gy)}" r="5" fill="#f7c57c"/>
        <text x="${Math.min(286, toX(Math.min(5, nVal)) + 7)}" y="${Math.max(32, toY(gy) - 5)}" font-size="10.5" font-weight="800" fill="#f7c57c">(${nVal},${gy})</text>`;
    }

    const vizKey = `compass:${caseDef.id}:${nVal}:${cfg.mode === 'rect_area' ? x + ',' + y : 'static'}`;
    if (el.dataset.vizId !== vizKey) {
      el.dataset.vizId = vizKey;
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Sa bàn tọa độ x, y và la bàn">
        <defs><pattern id="cgrid" width="24" height="15" patternUnits="userSpaceOnUse"><path d="M24 0H0V15" fill="none" stroke="#284c56" stroke-width="0.9"/></pattern></defs>
        <rect x="12" y="16" width="336" height="146" rx="14" fill="url(#cgrid)" stroke="#3b6872"/>
        <line x1="20" y1="96" x2="340" y2="96" stroke="#7ab3b3" stroke-width="1.8"/>
        <line x1="180" y1="22" x2="180" y2="156" stroke="#7ab3b3" stroke-width="1.8"/>
        <text x="324" y="90" font-size="11" fill="#8ce8d0" font-weight="800">+x</text>
        <text x="24" y="90" font-size="11" fill="#f5a98a" font-weight="800">-x</text>
        <text x="186" y="32" font-size="11" fill="#e6faf4">0° (+y)</text>
        ${overlay}
        <g class="viz-robot">
          <path d="M0 -24 L7 -12 L-7 -12 Z" fill="#f7c57c"/>
          <circle r="15" fill="#183f4a" stroke="#9be9db" stroke-width="2"/>
          <rect x="-9" y="-8" width="18" height="16" rx="4" fill="#8ce8d0"/>
          <circle cx="-3.5" cy="-1.5" r="2" fill="#16353d"/>
          <circle cx="3.5" cy="-1.5" r="2" fill="#16353d"/>
        </g>
        <text class="viz-readout" x="20" y="32" font-size="11.5" font-weight="800" fill="#e6faf4"></text>
      </svg>`;
    }
    el.querySelector('.viz-robot').style.transform = `translate(${px}px, ${py}px) rotate(${dir}deg)`;
    el.querySelector('.viz-readout').textContent = `x = ${x} · y = ${y} · hướng = ${dir}°`;
  }

  function renderLamp(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'điểm';
    const lampVar = cfg.lampVar || 'đèn';
    const maxVal = cfg.max || 10;
    const label = cfg.label || 'Điểm kiểm tra';
    const onText = cfg.onText || 'Đèn XANH (1) — Đạt mốc';
    const offText = cfg.offText || 'Đèn ĐỎ (0) — Chưa đạt';

    const val = Number(state[varName] ?? runResult.input ?? 0);
    const lamp = state[lampVar];
    const hasLamp = typeof lamp === 'number';
    const pct = Math.max(0, Math.min(1, maxVal ? val / maxVal : 0));

    el.dataset.vizId = 'lamp:' + caseDef.id;

    // Dải 2 biên (SC16, SC19, SC35)
    if (cfg.rangeLow !== undefined && cfg.rangeHigh !== undefined) {
      const lowX = Math.round(148 + 184 * Math.max(0, Math.min(1, cfg.rangeLow / maxVal)));
      const highX = Math.round(148 + 184 * Math.max(0, Math.min(1, cfg.rangeHigh / maxVal)));
      const curX = Math.round(148 + 184 * pct);
      if (cfg.threeLevel) {
        const lv = hasLamp ? lamp : -1;
        const lvTxt = lv === 0 ? 'Mức 0 (< 20°C)' : lv === 1 ? 'Mức 1 (20–30°C)' : lv === 2 ? 'Mức 2 (> 30°C)' : 'Đang xét...';
        el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Đèn báo 3 mức">
          <rect x="40" y="14" width="84" height="148" rx="22" fill="#0d1e27" stroke="#537f88" stroke-width="2"/>
          <circle cx="82" cy="44" r="18" fill="${lv === 2 ? '#ff8b74' : '#3b2626'}" stroke="${lv === 2 ? '#ffd3c7' : '#533b3b'}" stroke-width="2"/>
          <circle cx="82" cy="88" r="18" fill="${lv === 1 ? '#7df0b8' : '#1d3c36'}" stroke="${lv === 1 ? '#d9ffea' : '#2d564f'}" stroke-width="2"/>
          <circle cx="82" cy="132" r="18" fill="${lv === 0 ? '#7fc4f5' : '#1d3242'}" stroke="${lv === 0 ? '#d8efff' : '#2f4d62'}" stroke-width="2"/>
          <text x="148" y="42" font-size="12" fill="#b4dcd7" font-weight="700">${esc(label)}</text>
          <text x="148" y="76" font-size="30" fill="#f7c57c" font-weight="800">${esc(val)}</text>
          <rect x="148" y="92" width="184" height="16" rx="8" fill="#1e3c46"/>
          <rect x="${lowX}" y="92" width="${Math.max(4, highX - lowX)}" height="16" fill="#2c6f60"/>
          <line x1="${lowX}" y1="86" x2="${lowX}" y2="114" stroke="#f7c57c" stroke-width="2"/>
          <line x1="${highX}" y1="86" x2="${highX}" y2="114" stroke="#ff9c80" stroke-width="2"/>
          <circle cx="${curX}" cy="100" r="6" fill="#fff"/>
          <text x="${lowX}" y="128" text-anchor="middle" font-size="10.5" fill="#f7c57c" font-weight="800">${cfg.rangeLow}</text>
          <text x="${highX}" y="128" text-anchor="middle" font-size="10.5" fill="#ff9c80" font-weight="800">${cfg.rangeHigh}</text>
          <text x="148" y="152" font-size="11.5" fill="#e6faf4">${esc(lvTxt)} · Cần: ${runResult.expected}</text>
        </svg>`;
        return;
      }
      const isOn = lamp === 1;
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Đèn báo hai ngưỡng">
        <rect x="40" y="16" width="84" height="144" rx="22" fill="#0d1e27" stroke="#537f88" stroke-width="2"/>
        <circle cx="82" cy="58" r="24" fill="${hasLamp && !isOn ? '#ff8b74' : '#3d2828'}" stroke="${hasLamp && !isOn ? '#ffd3c7' : '#533b3b'}" stroke-width="2"/>
        <circle cx="82" cy="118" r="24" fill="${hasLamp && isOn ? '#7df0b8' : '#1d3c36'}" stroke="${hasLamp && isOn ? '#d9ffea' : '#2d564f'}" stroke-width="2"/>
        <text x="148" y="42" font-size="11.5" fill="#b4dcd7" font-weight="700">${esc(label)}</text>
        <text x="148" y="76" font-size="30" fill="#f7c57c" font-weight="800">${esc(val)}</text>
        <rect x="148" y="92" width="184" height="16" rx="8" fill="${cfg.outerMatch ? '#2b6a5d' : '#1e3c46'}"/>
        <rect x="${lowX}" y="92" width="${Math.max(4, highX - lowX)}" height="16" fill="${cfg.outerMatch ? '#1e3c46' : '#2b6a5d'}"/>
        <line x1="${lowX}" y1="86" x2="${lowX}" y2="114" stroke="#f7c57c" stroke-width="2"/>
        <line x1="${highX}" y1="86" x2="${highX}" y2="114" stroke="#f7c57c" stroke-width="2"/>
        <circle cx="${curX}" cy="100" r="6" fill="#fff"/>
        <text x="${Math.max(156, lowX)}" y="128" text-anchor="middle" font-size="10.5" fill="#f7c57c" font-weight="800">${cfg.rangeLow}</text>
        <text x="${Math.min(324, highX)}" y="128" text-anchor="middle" font-size="10.5" fill="#f7c57c" font-weight="800">${cfg.rangeHigh}</text>
        <text x="148" y="152" font-size="11" fill="#e6faf4">${hasLamp ? (isOn ? esc(onText) : esc(offText)) : 'Đang xét điều kiện...'}</text>
      </svg>`;
      return;
    }

    const threshold = cfg.threshold !== undefined ? cfg.threshold : 5;
    const isOn = lamp === 1;
    const thrX = Math.round(152 + 180 * Math.max(0, Math.min(1, maxVal ? threshold / maxVal : 0)));
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Đèn báo trạng thái">
      <rect x="42" y="16" width="84" height="144" rx="22" fill="#0d1e27" stroke="#537f88" stroke-width="2"/>
      <circle cx="84" cy="58" r="25" fill="${hasLamp && !isOn ? '#ff8b74' : '#3d2828'}" stroke="${hasLamp && !isOn ? '#ffd3c7' : '#533b3b'}" stroke-width="2"/>
      <circle cx="84" cy="118" r="25" fill="${hasLamp && isOn ? '#7df0b8' : '#1d3c36'}" stroke="${hasLamp && isOn ? '#d9ffea' : '#2d564f'}" stroke-width="2"/>
      <text x="152" y="48" font-size="13" fill="#b4dcd7" font-weight="700">${esc(label)}</text>
      <text x="152" y="84" font-size="34" fill="#f7c57c" font-weight="800">${esc(val)}</text>
      <rect x="152" y="98" width="180" height="16" rx="8" fill="#1e3c46"/>
      <rect x="152" y="98" width="${Math.round(180 * pct)}" height="16" rx="8" fill="${isOn ? '#7df0b8' : '#ff9c80'}"/>
      <line x1="${thrX}" y1="90" x2="${thrX}" y2="122" stroke="#f7c57c" stroke-width="2.5"/>
      <text x="${Math.max(170, Math.min(315, thrX))}" y="138" text-anchor="middle" font-size="11" fill="#f7c57c" font-weight="800">Mốc ${threshold}</text>
      <text x="152" y="156" font-size="12" fill="#e6faf4">${hasLamp ? (isOn ? esc(onText) : esc(offText)) : 'Đang xét điều kiện...'}</text>
    </svg>`;
  }

  function renderStars(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'sao';
    const unit = cfg.unit || 'sao';
    const count = Number(state[varName] ?? 0);
    const target = Number(runResult.expected ?? 0);
    const show = Math.min(Math.max(0, count), 12);
    const stars = [];
    for (let i = 0; i < show; i++) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      const cx = 46 + col * 52;
      const cy = 62 + row * 46;
      const extra = i >= target;
      stars.push(`<path d="M${cx} ${cy - 16}l5 10 11 1.5-8 8 2 11-10-5.5-10 5.5 2-11-8-8 11-1.5Z" fill="${extra ? '#ff9d80' : '#f7c57c'}"/>`);
    }
    el.dataset.vizId = 'stars:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Bảng đếm ${esc(unit)}">
      <rect x="12" y="14" width="336" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      ${stars.join('') || `<text x="180" y="92" text-anchor="middle" font-size="14" fill="#9bc5c2">Hiện tại: 0 ${esc(unit)}</text>`}
      <text x="24" y="150" font-size="13" font-weight="800" fill="#e6faf4">${esc(varName)} = ${count} · Mong đợi: ${target}${count > target ? ' (vượt mục tiêu!)' : ''}</text>
    </svg>`;
  }

  function renderCandies(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'tổng';
    const iterVar = cfg.iterVar || 'túi';
    const perItem = cfg.perItem || 3;
    const itemLabel = cfg.itemLabel || 'túi kẹo (mỗi túi 3 viên)';
    const unit = cfg.unit || 'viên';

    const total = Number(state[varName] ?? 0);
    const bag = Number(state[iterVar] ?? 0);
    const nBags = Number(runResult.input ?? 0);
    const showBags = Math.min(nBags, 6);
    const bagSvg = [];
    for (let i = 0; i < showBags; i++) {
      const x = 24 + i * 36;
      const active = i + 1 === bag;
      const done = i + 1 < bag;
      bagSvg.push(`<rect x="${x}" y="54" width="28" height="36" rx="7" fill="${active ? '#f7c57c' : done ? '#66c7ad' : '#264954'}" stroke="#89bdbb"/>`);
      bagSvg.push(`<text x="${x + 14}" y="77" text-anchor="middle" font-size="11" font-weight="800" fill="${active || done ? '#142f36' : '#d2ece8'}">+${perItem}</text>`);
    }
    el.dataset.vizId = 'candies:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Tích lũy ${esc(unit)}">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <text x="24" y="38" font-size="12" font-weight="800" fill="#b4dcd7">${nBags} ${esc(itemLabel)}</text>
      ${bagSvg.join('') || '<text x="24" y="76" font-size="13" fill="#9bc5c2">Không có lượt nào (n = 0)</text>'}
      <rect x="252" y="36" width="84" height="84" rx="14" fill="#183d47" stroke="#8ce8d0" stroke-width="2"/>
      <text x="294" y="58" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">TỔNG CỘNG</text>
      <text x="294" y="96" text-anchor="middle" font-size="30" fill="#8ce8d0" font-weight="800">${total}</text>
      <text x="24" y="146" font-size="12" fill="#e6faf4">Mục tiêu: ${runResult.expected} ${esc(unit)}</text>
    </svg>`;
  }

  function renderClock(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'giây';
    const unit = cfg.unit || 'giây';
    const val = Number(state[varName] ?? runResult.input ?? 0);
    const belowFloor = cfg.floor !== undefined && val < cfg.floor;
    const angle = (val % 60) * 6;
    el.dataset.vizId = 'clock:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Bộ đếm ${esc(unit)}">
      <circle cx="104" cy="88" r="56" fill="#effaf4" stroke="${belowFloor ? '#ff8b74' : '#6aa5a5'}" stroke-width="3"/>
      <circle cx="104" cy="88" r="47" fill="#112832"/>
      <g transform="translate(104 88) rotate(${angle})">
        <line x1="0" y1="6" x2="0" y2="-36" stroke="${belowFloor ? '#ff8b74' : '#8ce8d0'}" stroke-width="4" stroke-linecap="round"/>
      </g>
      <circle cx="104" cy="88" r="5" fill="#f7c57c"/>
      <rect x="180" y="34" width="158" height="76" rx="14" fill="#16353f" stroke="${belowFloor ? '#ff8b74' : '#53868d'}"/>
      <text x="259" y="58" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">${cfg.floor !== undefined ? 'MỰC ĐO (SÀN ≥ ' + cfg.floor + ')' : 'GIÁ TRỊ HIỆN TẠI'}</text>
      <text x="259" y="92" text-anchor="middle" font-size="25" fill="${belowFloor ? '#ff8b74' : '#f7c57c'}" font-weight="800">${val} ${esc(unit)}</text>
      <text x="180" y="138" font-size="11.5" fill="${belowFloor ? '#ffb2a3' : '#e6faf4'}">${belowFloor ? 'Vượt dưới sàn ' + cfg.floor + '!' : 'Ban đầu: ' + runResult.input} · Cần: ${runResult.expected}</text>
    </svg>`;
  }

  function renderDoor(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'điểm';
    const doorVar = cfg.doorVar || 'cửa';
    const label = cfg.label || 'ĐIỂM HIỆN CÓ';
    const ruleText = cfg.ruleText || 'Ngưỡng mở cửa: từ 10 trở lên';
    // Hai dòng trên một cột hẹp; giữ nguyên ngữ nghĩa, tránh cắt chữ SC48.
    const ruleWords = ruleText.split(/\s+/);
    const ruleLines = [];
    for (const word of ruleWords) {
      const last = ruleLines.length - 1;
      if (last < 0 || (ruleLines[last] + ' ' + word).length > 28) ruleLines.push(word);
      else ruleLines[last] += ' ' + word;
    }
    const ruleSvg = ruleLines.map((line, i) => `<tspan x="174" dy="${i ? 13 : 0}">${esc(line)}</tspan>`).join('');
    const open = Number(state[doorVar] ?? 0) === 1;
    const score = Number(state[varName] ?? runResult.input ?? 0);
    el.dataset.vizId = 'door:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Cổng điều kiện">
      <rect x="34" y="20" width="124" height="136" rx="14" fill="#0d222b" stroke="${open ? '#7df0b8' : '#658c94'}" stroke-width="2.5"/>
      <rect x="44" y="30" width="104" height="116" rx="8" fill="${open ? '#1f5b52' : '#10242d'}"/>
      <text x="96" y="92" text-anchor="middle" font-size="15" font-weight="800" fill="#d9ffea">${open ? 'MỞ (1)' : ''}</text>
      <rect x="${open ? 24 : 44}" y="30" width="50" height="116" rx="6" fill="#355e6a" stroke="#8ec4c2" opacity="${open ? 0.5 : 1}"/>
      <rect x="${open ? 118 : 98}" y="30" width="50" height="116" rx="6" fill="#355e6a" stroke="#8ec4c2" opacity="${open ? 0.5 : 1}"/>
      <text x="174" y="50" font-size="11" fill="#b4dcd7" font-weight="800">${esc(label)}</text>
      <text x="174" y="90" font-size="34" fill="#f7c57c" font-weight="800">${score}</text>
      <text x="174" y="${ruleLines.length > 1 ? 112 : 120}" font-size="10.5" fill="#8ce8d0" font-weight="700">${ruleSvg}</text>
      <text x="174" y="148" font-size="12" fill="#e6faf4">Kết quả (${esc(doorVar)}): ${open ? '1 (Đạt)' : '0 (Chưa)'}</text>
    </svg>`;
  }

  function renderSeeds(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const varName = cfg.varName || 'hạt';
    const unit = cfg.unit || 'hạt';
    const seeds = Number(state[varName] ?? 1);
    const cap = cfg.cap;
    const overCap = cap !== undefined && seeds > cap;
    const drawCount = Math.min(Math.max(0, seeds), 32);
    const dots = [];
    for (let i = 0; i < drawCount; i++) {
      const col = i % 8;
      const row = Math.floor(i / 8);
      const isOverDot = cap !== undefined && i >= cap;
      dots.push(`<circle cx="${44 + col * 34}" cy="${46 + row * 24}" r="7.2" fill="${isOverDot ? '#ff8b74' : i === 0 ? '#f7c57c' : '#8ce8d0'}"/>`);
    }
    el.dataset.vizId = 'seeds:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Hộp nhân ${esc(unit)}">
      <rect x="14" y="14" width="332" height="148" rx="14" fill="#10252e" stroke="${overCap ? '#ff8b74' : '#36626c'}"/>
      ${cap !== undefined ? `<text x="334" y="32" text-anchor="end" font-size="10.5" font-weight="800" fill="${overCap ? '#ff8b74' : '#f7c57c'}">Trần bảo vệ ≤ ${cap}</text>` : ''}
      ${dots.join('') || `<text x="180" y="90" text-anchor="middle" font-size="13" fill="#ff9c80">${esc(varName)} = 0 (không thể nhân đôi!)</text>`}
      <text x="24" y="150" font-size="11.5" font-weight="800" fill="${overCap ? '#ffb2a3' : '#e6faf4'}">${esc(varName)} = ${seeds}${overCap ? ' (vượt trần ' + cap + '!)' : seeds > 32 ? ' (hiện 32)' : ''} · Cần: ${runResult.expected}</text>
    </svg>`;
  }

  function renderGrid(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const targetCols = cfg.targetCols || 4;
    const layers = cfg.layers || 1;
    const countVar = cfg.countVar || 'đếm';
    const unit = cfg.unit || 'ô';

    const nInput = Number(runResult.input ?? 2);
    const rows = Math.max(1, Math.min(4, nInput));
    const curR = Number(state['hàng'] ?? 0);
    const curC = Number(state['cột'] ?? 0);
    const counted = Number(state[countVar] ?? 0);
    let maxRowsRun = curR;
    let maxColsRun = curC;
    if (runResult && Array.isArray(runResult.trace)) {
      for (const f of runResult.trace) {
        if (f && f.state) {
          if (Number(f.state['hàng'] || 0) > maxRowsRun) maxRowsRun = Number(f.state['hàng']);
          if (Number(f.state['cột'] || 0) > maxColsRun) maxColsRun = Number(f.state['cột']);
        }
      }
    }
    const finishedLoop = curR === 0 && counted > 0 && maxRowsRun > 0;
    const cols = Math.max(targetCols, curC, maxColsRun);
    const cw = layers > 1 ? 56 : cols > 5 ? 36 : 46;
    const ch = layers > 1 ? 24 : 22;
    const gapX = layers > 1 ? 16 : 6;
    const gapY = layers > 1 ? 10 : 5;
    const startX = 24;
    const startY = layers > 1 ? 26 : 24;
    const cells = [];

    const stepsSoFar = finishedLoop
      ? maxRowsRun * maxColsRun
      : curR > 0 && curC > 0
      ? (curR - 1) * Math.max(1, maxColsRun) + curC
      : 0;
    const perCellLayers = layers > 1 && stepsSoFar > 0 ? Math.min(layers, Math.round(counted / stepsSoFar)) : 0;

    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        const x = startX + (c - 1) * (cw + gapX);
        const y = startY + (r - 1) * (ch + gapY);
        const isNow = r === curR && c === curC;
        const isBefore = finishedLoop
          ? r <= maxRowsRun && c <= maxColsRun
          : r < curR || (r === curR && c <= curC && curC > 0);
        const isEdgeCol = c === targetCols;

        if (layers > 1) {
          // SC50: Tường gạch dày 2 lớp 3D rõ rệt — phân biệt trực quan thiếu cột vs thiếu lớp 2!
          const hasFront = isNow || isBefore;
          const hasBack = hasFront && perCellLayers >= 2;
          const backFill = hasBack ? (isNow ? '#c48f48' : '#2e7d6c') : '#14262f';
          const frontFill = isNow
            ? '#f7c57c'
            : hasBack
            ? '#72dbbe'
            : hasFront
            ? '#e3a857'
            : isEdgeCol
            ? '#2a3c48'
            : '#1c3b46';
          cells.push(`<rect x="${x + 6}" y="${y - 5}" width="${cw}" height="${ch}" rx="5" fill="${backFill}" stroke="${hasBack ? '#72dbbe' : '#f7c57c'}" stroke-width="1.2" stroke-dasharray="${hasBack ? '' : '3 2'}"/>`);
          cells.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="5" fill="${frontFill}" stroke="${isEdgeCol && !hasFront ? '#f7c57c' : '#73aeb5'}" stroke-dasharray="${isEdgeCol && !hasFront ? '3 2' : ''}"/>`);
          const cellLabel = hasBack ? '2 lớp' : hasFront ? '1/2 lớp' : '×2';
          cells.push(`<text x="${x + cw / 2}" y="${y + 16}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${hasFront ? '#112a32' : '#9cc2c0'}">${cellLabel}</text>`);
        } else if (cfg.checkerboard) {
          // SC39: Bàn cờ caro xen kẽ (hàng + cột chẵn = ô đen)
          const isBlack = (r + c) % 2 === 0;
          const fill = isNow ? '#f7c57c' : isBlack ? (isBefore ? '#224f4e' : '#0f1f26') : '#325461';
          cells.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="5" fill="${fill}" stroke="${isNow ? '#fff' : isBlack ? '#f7c57c' : '#56808a'}" stroke-width="${isNow ? 2 : 1.2}"/>`);
          cells.push(`<text x="${x + cw / 2}" y="${y + 15}" text-anchor="middle" font-size="10.5" font-weight="800" fill="${isNow ? '#132a32' : isBlack ? '#f7c57c' : '#b4d6d4'}">${r}+${c}=${r + c}</text>`);
        } else if (cfg.evenColWeight) {
          // SC29: Trọng số cột chẵn (2, 4)
          const even = c % 2 === 0;
          const fill = isNow ? '#f7c57c' : even ? (isBefore ? '#66d1b6' : '#244b55') : '#162d36';
          cells.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="5" fill="${fill}" stroke="${even ? '#f7c57c' : '#40656e'}"/>`);
          cells.push(`<text x="${x + cw / 2}" y="${y + 15}" text-anchor="middle" font-size="11" font-weight="800" fill="${isNow || (even && isBefore) ? '#122b33' : even ? '#f7c57c' : '#7ea5a8'}">${even ? '+' + c : 'c' + c}</text>`);
        } else {
          const fill = isNow ? '#f7c57c' : isBefore ? '#66d1b6' : isEdgeCol ? '#2b3944' : '#1b3842';
          cells.push(`<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="5" fill="${fill}" stroke="${isEdgeCol ? '#f7c57c' : '#53828a'}" stroke-dasharray="${isEdgeCol ? '3 2' : ''}"/>`);
        }
      }
    }

    const formulaText =
      layers > 1
        ? `${nInput} hàng × ${targetCols} cột × ${layers} lớp`
        : cfg.checkerboard
        ? `${nInput}×${targetCols} ô đen (h+c chẵn)`
        : cfg.evenColWeight
        ? `${nInput} hàng × cột chẵn (2+4)`
        : `${nInput} hàng × ${targetCols} cột`;

    el.dataset.vizId = 'grid:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Lưới ô vuông">
      <rect x="10" y="12" width="340" height="152" rx="14" fill="#10252e" stroke="#36626c"/>
      ${nInput === 0 ? '<text x="180" y="88" text-anchor="middle" font-size="14" fill="#9bc5c2">Lưới 0 hàng (0)</text>' : cells.join('')}
      ${nInput > 4 ? `<text x="336" y="34" text-anchor="end" font-size="10.5" fill="#9bc5c2">Hiện 4/${nInput} hàng</text>` : ''}
      <text x="20" y="152" font-size="11.5" font-weight="800" fill="#e6faf4">Đếm: ${counted} ${esc(unit)} · Cần: ${runResult.expected} (${formulaText})</text>
    </svg>`;
  }

  function renderNumberStrip(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const n = Number(state.n ?? runResult.input ?? 0);
    const curI = typeof state.i === 'number' ? state.i : typeof state['lượt'] === 'number' ? state['lượt'] : -1;
    const resVar = cfg.resultVar || (caseDef.id === 'PY02' ? 'tong' : 'dem');
    const total = state[resVar] ?? state.tong ?? state.dem ?? state.gt ?? state['đếm'] ?? 0;
    const show = Math.min(Math.max(n, curI), 10);
    const boxes = [];
    for (let k = 1; k <= show; k++) {
      const x = 18 + (k - 1) * 32;
      const isCur = k === curI;
      let match = false;
      if (cfg.rule === 'odd') match = k % 2 === 1;
      else if (cfg.rule === 'even') match = k % 2 === 0;
      else if (cfg.rule === 'mod3') match = k % 3 === 0;
      else if (cfg.rule === 'mod6') match = k % 6 === 0;
      else if (cfg.rule === 'ge5') match = k >= 5;
      else if (cfg.rule === 'divisor') match = n > 0 && n % k === 0;
      else if (cfg.rule === 'mod2or5not10') match = (k % 2 === 0 || k % 5 === 0) && k % 10 !== 0;
      else if (cfg.rule === 'all' || caseDef.id === 'PY02') match = k <= curI;
      else if (caseDef.id === 'PY03') match = k % 2 === 0;
      else if (caseDef.id === 'PY10') match = k >= 5;
      const fill = isCur ? '#f7c57c' : match ? '#265c59' : '#18343f';
      boxes.push(`<rect x="${x}" y="52" width="28" height="36" rx="7" fill="${fill}" stroke="${isCur ? '#fff2d6' : match ? '#8ce8d0' : '#436972'}" stroke-width="${isCur ? 2.5 : 1.2}"/>`);
      boxes.push(`<text x="${x + 14}" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="${isCur ? '#142d36' : '#e6faf4'}">${k}</text>`);
    }
    el.dataset.vizId = caseDef.id + ':strip';
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Dải số vòng lặp">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <text x="20" y="38" font-size="12" font-weight="800" fill="#b4dcd7">Dải số 1..${n}${n > 10 ? ' (hiển thị 10 số đầu)' : ''}</text>
      ${boxes.join('') || '<text x="180" y="76" text-anchor="middle" font-size="13" fill="#9bc5c2">n = 0 (không có số nào)</text>'}
      <text x="20" y="122" font-size="14" font-weight="800" fill="#8ce8d0">${esc(resVar)} = ${total}</text>
      <text x="20" y="146" font-size="12" fill="#e6faf4">Con trỏ = ${curI >= 0 ? curI : '—'} · Mong đợi cuối: ${runResult.expected}</text>
    </svg>`;
  }

  function renderStringTape(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const matchChars = cfg.matchChars || 'aA';
    const s = String(state.s ?? runResult.input ?? '');
    const curChar = state.c;
    const isFlag = state.co !== undefined && state.dem === undefined;
    const metricVal = isFlag ? Number(state.co ?? 0) : Number(state.dem ?? 0);
    const metricText = isFlag ? `Cờ co = ${metricVal}` : `Đã đếm: ${metricVal}`;
    const chars = [...s].slice(0, 11);
    const cells = chars.map((ch, idx) => {
      const x = 18 + idx * 30;
      const isHit = matchChars === 'nonspace' ? ch !== ' ' : matchChars.includes(ch);
      const fill = isHit ? '#533a75' : '#1b3842';
      return `<rect x="${x}" y="52" width="26" height="38" rx="6" fill="${fill}" stroke="${isHit ? '#e0b8ff' : '#4a7079'}"/>` +
        `<text x="${x + 13}" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#f5f8fa">${esc(ch === ' ' ? '␣' : ch)}</text>`;
    });
    el.dataset.vizId = 'tape:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Băng ký tự xâu s">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <text x="20" y="38" font-size="12" font-weight="800" fill="#b4dcd7">Băng ký tự s = "${esc(s)}"</text>
      ${cells.join('')}
      <text x="20" y="122" font-size="14" font-weight="800" fill="#e0b8ff">Ký tự đang xét c = ${curChar !== undefined ? '"' + esc(curChar) + '"' : '—'}</text>
      <text x="20" y="146" font-size="12" fill="#e6faf4">${metricText} · Mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderCandyMod(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const targetVar = cfg.targetVar || 'du';
    const a = Number(state.a ?? (Array.isArray(runResult.input) ? runResult.input[0] : 0));
    const b = Math.max(1, Number(state.b ?? (Array.isArray(runResult.input) ? runResult.input[1] : 1)));
    const curVal = state[targetVar];
    const q = Math.floor(a / b);
    const rem = a % b;
    el.dataset.vizId = 'candymod:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Chia kẹo theo nhóm">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <text x="22" y="40" font-size="13" font-weight="800" fill="#b4dcd7">Chia ${a} viên theo nhóm ${b}:</text>
      <rect x="22" y="56" width="150" height="58" rx="10" fill="#193d47" stroke="#6aaea9"/>
      <text x="97" y="76" text-anchor="middle" font-size="11" fill="#b4dcd7">THƯƠNG NGUYÊN (//)</text>
      <text x="97" y="103" text-anchor="middle" font-size="24" font-weight="800" fill="#8ce8d0">${q}</text>
      <rect x="188" y="56" width="150" height="58" rx="10" fill="#3a2c1e" stroke="#f7c57c"/>
      <text x="263" y="76" text-anchor="middle" font-size="11" fill="#ffe1b0">PHẦN DƯ (%)</text>
      <text x="263" y="103" text-anchor="middle" font-size="24" font-weight="800" fill="#f7c57c">${rem}</text>
      <text x="22" y="144" font-size="13" font-weight="800" fill="#e6faf4">Biến ${esc(targetVar)} = ${curVal !== undefined ? curVal : '—'} · Mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderRectPerimeter(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const metricVar = cfg.metricVar || 'cv';
    const metricLabel = cfg.metricLabel || 'CHU VI (cv)';
    const a = Number(state.a ?? (Array.isArray(runResult.input) ? runResult.input[0] : runResult.input ?? 3));
    const b = cfg.square ? a : Number(state.b ?? (Array.isArray(runResult.input) ? runResult.input[1] : 5));
    const val = state[metricVar];
    const ratio = a / Math.max(1, b);
    const rw = Math.round(Math.max(74, Math.min(160, 106 * Math.sqrt(ratio))));
    const rh = Math.round(Math.max(52, Math.min(90, 106 / Math.sqrt(ratio))));
    const rx = 108 - rw / 2;
    const ry = 88 - rh / 2;
    el.dataset.vizId = 'rect:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Hình chữ nhật hoặc hình vuông">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <rect x="${rx}" y="${ry}" width="${rw}" height="${rh}" rx="6" fill="#234e62" stroke="#f7c57c" stroke-width="3"/>
      <text x="${rx + rw / 2}" y="${ry - 6}" text-anchor="middle" font-size="13" font-weight="800" fill="#f7c57c">a = ${a}</text>
      ${cfg.square ? '' : `<text x="${rx + rw + 16}" y="${ry + rh / 2 + 5}" font-size="13" font-weight="800" fill="#8ce8d0">b = ${b}</text>`}
      <text x="226" y="72" font-size="12" fill="#b4dcd7" font-weight="800">${esc(metricLabel)}</text>
      <text x="226" y="106" font-size="30" fill="#8ce8d0" font-weight="800">${val !== undefined ? val : '—'}</text>
      <text x="226" y="134" font-size="12" fill="#e6faf4">Mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderCompareBars(el, caseDef, state, runResult) {
    if (!Array.isArray(runResult.input)) return renderBars(el, state, runResult);
    const cfg = caseDef.vizConfig || {};
    const a = Number(state.a ?? runResult.input[0] ?? 0);
    const b = Number(state.b ?? runResult.input[1] ?? 0);
    const maxA = Math.max(1, Math.abs(a), Math.abs(b));
    const ha = Math.max(18, Math.round((Math.abs(a) / maxA) * 72));
    const hb = Math.max(18, Math.round((Math.abs(b) / maxA) * 72));
    const hlA = cfg.pick === 'min' ? a <= b : a >= b;
    const hlB = cfg.pick === 'min' ? b <= a : b >= a;
    el.dataset.vizId = 'compare:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="So sánh hai số a và b">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <rect x="74" y="${124 - ha}" width="64" height="${ha}" rx="8" fill="${hlA ? '#8ce8d0' : '#4a7a88'}"/>
      <text x="106" y="${116 - ha}" text-anchor="middle" font-size="16" font-weight="800" fill="#e6faf4">a = ${a}</text>
      <rect x="218" y="${124 - hb}" width="64" height="${hb}" rx="8" fill="${hlB ? '#8ce8d0' : '#4a7a88'}"/>
      <text x="250" y="${116 - hb}" text-anchor="middle" font-size="16" font-weight="800" fill="#e6faf4">b = ${b}</text>
      <text x="180" y="150" text-anchor="middle" font-size="12" font-weight="800" fill="#f7c57c">Kết quả mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderClockConvert(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const inVar = cfg.inVar || 'n';
    const inLabel = cfg.inLabel || 'SỐ PHÚT (n)';
    const outVar = cfg.outVar || 'giay';
    const outLabel = cfg.outLabel || 'SỐ GIÂY';
    const factor = cfg.factor || '×60';
    const inp = state[inVar] ?? (Array.isArray(runResult.input) ? runResult.input[0] : runResult.input ?? 0);
    const outVal = state[outVar];
    el.dataset.vizId = 'clockconv:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Chuyển đổi đơn vị thời gian">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <rect x="24" y="44" width="114" height="72" rx="12" fill="#1a414c" stroke="#7ab3b3"/>
      <text x="81" y="68" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">${esc(inLabel)}</text>
      <text x="81" y="102" text-anchor="middle" font-size="26" font-weight="800" fill="#f7c57c">${esc(inp)}</text>
      <text x="180" y="86" text-anchor="middle" font-size="15" font-weight="800" fill="#8ce8d0">→ ${esc(factor)} →</text>
      <rect x="222" y="44" width="114" height="72" rx="12" fill="#1a414c" stroke="#8ce8d0"/>
      <text x="279" y="68" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">${esc(outLabel)}</text>
      <text x="279" y="102" text-anchor="middle" font-size="26" font-weight="800" fill="#8ce8d0">${outVal !== undefined ? esc(outVal) : '—'}</text>
      <text x="180" y="146" text-anchor="middle" font-size="12" fill="#e6faf4">Mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderDigitsSplit(el, caseDef, state, runResult) {
    const cfg = caseDef.vizConfig || {};
    const opLabel = cfg.opLabel || '+';
    const n = Number(state.n ?? runResult.input ?? 0);
    if (state.tram !== undefined || n >= 100) {
      const tram = state.tram;
      el.dataset.vizId = 'digits3:' + caseDef.id;
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Tách chữ số hàng trăm">
        <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
        <text x="180" y="42" text-anchor="middle" font-size="14" font-weight="800" fill="#f7c57c">Số có ba chữ số: n = ${n}</text>
        <rect x="104" y="56" width="152" height="64" rx="12" fill="#1d4452" stroke="#8ce8d0" stroke-width="2"/>
        <text x="180" y="76" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">BIẾN TRAM</text>
        <text x="180" y="108" text-anchor="middle" font-size="28" font-weight="800" fill="#e6faf4">${tram !== undefined ? tram : '?'}</text>
        <text x="180" y="148" text-anchor="middle" font-size="12" fill="#e6faf4">Mong đợi: ${runResult.expected}</text>
      </svg>`;
      return;
    }
    const chuc = state.chuc;
    const donvi = state.donvi;
    el.dataset.vizId = 'digits:' + caseDef.id;
    el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Tách chữ số hàng chục và đơn vị">
      <rect x="10" y="14" width="340" height="148" rx="14" fill="#10252e" stroke="#36626c"/>
      <text x="180" y="40" text-anchor="middle" font-size="14" font-weight="800" fill="#f7c57c">Số hai chữ số: n = ${n}</text>
      <rect x="44" y="54" width="104" height="68" rx="12" fill="#1d4452" stroke="#8ec4ed" stroke-width="2"/>
      <text x="96" y="75" text-anchor="middle" font-size="11" fill="#b8d9f4" font-weight="800">HÀNG CHỤC</text>
      <text x="96" y="108" text-anchor="middle" font-size="28" font-weight="800" fill="#e6faf4">${chuc !== undefined ? chuc : '?'}</text>
      <text x="180" y="96" text-anchor="middle" font-size="22" font-weight="800" fill="#f7c57c">${esc(opLabel)}</text>
      <rect x="212" y="54" width="104" height="68" rx="12" fill="#1d4452" stroke="#8ce8d0" stroke-width="2"/>
      <text x="264" y="75" text-anchor="middle" font-size="11" fill="#b4dcd7" font-weight="800">HÀNG ĐƠN VỊ</text>
      <text x="264" y="108" text-anchor="middle" font-size="28" font-weight="800" fill="#e6faf4">${donvi !== undefined ? donvi : '?'}</text>
      <text x="180" y="148" text-anchor="middle" font-size="12" fill="#e6faf4">Kết quả mong đợi: ${runResult.expected}</text>
    </svg>`;
  }

  function renderBars(el, state, runResult) {
    const entries = Object.entries(state).filter(([, v]) => typeof v === 'number').slice(0, 5);
    const keys = entries.map(([k]) => k).join('|');
    if (!entries.length) {
      el.dataset.vizId = '';
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Chờ dữ liệu chạy">
        <path d="M16 88H74l14-28 24 56 16-28h216" fill="none" stroke="#80c3bb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="180" y="136" text-anchor="middle" font-size="13" fill="#b4dcd7">Bấm Chạy hoặc Tiếp để quan sát dữ liệu</text>
      </svg>`;
      return;
    }
    const max = Math.max(
      1,
      ...runResult.trace.flatMap((f) => Object.values(f.state || {}).filter((v) => typeof v === 'number').map(Math.abs))
    );
    if (el.dataset.vizId !== 'bars:' + keys + ':' + max) {
      el.dataset.vizId = 'bars:' + keys + ':' + max;
      el.innerHTML = `<svg viewBox="0 0 360 176" role="img" aria-label="Biểu đồ độ lớn các biến">
        ${entries
          .map(([k], i) => {
            const y = 20 + i * 28;
            return `<text x="14" y="${y + 13}" font-size="13" font-weight="800" fill="#e6faf4">${esc(k)}</text>
              <rect x="96" y="${y}" width="186" height="16" rx="5" fill="#23424d"/>
              <rect class="bar" x="96" y="${y}" width="186" height="16" rx="5" fill="#8ce8d0"/>
              <text class="bar-value" x="292" y="${y + 13}" font-size="13" font-weight="800" fill="#f7c57c"></text>`;
          })
          .join('')}
        <text x="14" y="166" font-size="11" fill="#a8d0cb">Thang nhất quán 0–${max} · số âm tô màu cam</text>
      </svg>`;
    }
    const bars = el.querySelectorAll('.bar');
    const vals = el.querySelectorAll('.bar-value');
    entries.forEach(([, v], i) => {
      bars[i].setAttribute('fill', v < 0 ? '#f4b17b' : '#8ce8d0');
      bars[i].style.transform = `scaleX(${Math.max(0.02, Math.abs(v) / max)})`;
      vals[i].textContent = String(v);
    });
  }

  global.ThtLab = global.ThtLab || {};
  global.ThtLab.Visualizers = { render };
})(typeof window !== 'undefined' ? window : globalThis);
