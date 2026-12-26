const escapeText = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const $ = (s) => document.querySelector(s);
const symbols = {
  sun: 'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
  find: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  down: 'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
  next: 'M4 12h16m-7-7 7 7-7 7',
  back: 'M20 12H4m7-7-7 7 7 7',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
  print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 13h12v8H6Z',
  screen: 'M2 4h20v13H2ZM12 17v4m-5 0h10',
  flag: 'M5 22V3q4-2 8 0t7 0v10q-3 2-7 0t-8 0',
};
const icon = (name) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><path d="${symbols[name]}"/></svg>`;
$('#mode span').innerHTML = icon('sun');
$('.search span').innerHTML = icon('find');
const theme = $('#theme');
try {
  theme.value = localStorage.khoTheme || 'auto';
} catch {}
function setTheme() {
  document.documentElement.dataset.theme = theme.value;
  try {
    localStorage.khoTheme = theme.value;
  } catch {}
}
theme.onchange = setTheme;
setTheme();
const group = $('#group'),
  level = $('#level'),
  grade = $('#grade'),
  topic = $('#topic'),
  query = $('#query');
groups.forEach((g, i) => group.add(new Option(i + 1 + '. ' + g, i + 1)));
for (let i = 1; i <= 5; i++) level.add(new Option('Mức ' + i, i));
for (const i of [4, 5]) grade.add(new Option('Lớp ' + i, i));
for (const t of new Set(catalog.flatMap((p) => p.topics))) topic.add(new Option(t, t));
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
const duration = (p) =>
  p.level === 5
    ? '2–3 tiết'
    : p.level === 4
      ? '2 tiết'
      : Math.max([0, 15, 20, 30][p.level], p.time) + ' phút';
function preview(p) {
  if (!p.n) return picture(p, 0);
  const paths = pixarPaths(p);
  const sprites = frames[p.id][0].actors.map(([i, x, y, pose, size]) => {
    const w = ((prop(p, i)?.w || 320) * size) / 100;
    const src = pixarArt[p.id][0][i] === '@ban-do'
      ? 'data:image/svg+xml,' + encodeURIComponent(pixarCostume(p, i, pose))
      : paths.actors[i][pose];
    return `<img loading="lazy" alt="" src="${src}" style="position:absolute;width:${(100 * w) / 480}%;left:${(240 + x) / 4.8}%;top:${(180 - y) / 3.6}%;transform:translate(-50%,-50%);z-index:${prop(p, i) ? 1 : 2}">`;
  });
  return `<div class="preview"><img class="pixar-bg" style="filter:brightness(${frames[p.id][0].back ? 0.55 : 1})" loading="lazy" alt="" src="${paths.stage}">${sprites.join('')}</div>`;
}
// SVG lồng trong trang dùng chung phạm vi ID, kể cả hai hình trên cùng phiếu.
let propSerial = 0;
function inlineProp(svg) {
  const prefix = `prop-${++propSerial}-`;
  return svg.replaceAll(' id="', ` id="${prefix}`).replaceAll('url(#', `url(#${prefix}`);
}
// Tọa độ lấy từ lần chạy scratch-vm. Hình dùng chung với bản tải.
function picture(p, n) {
  const frame = frames[p.id][n],
    l = lessons[p.id];
  const stage = p.n ? pixarStage(p, frame.back === 1) : scene(p.index, frame.back);
  const lines = frame.lines
    .map(
      ([x, y, u, v], i) => {
        // New frames preserve measured Pen colors. Older frames keep their original presentation.
        const [c,w] = frame.lineStyles?.[i] || [];
        const stroke = /^#[0-9a-f]{6}$/i.test(c||'') ? c : '#1948b9';
        const width = Number.isFinite(w) ? Math.min(20,Math.max(3,w)) : 6;
        return `<path d="M${240 + x} ${180 - y}L${240 + u} ${180 - v}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/>`;
      },
    )
    .join('');
  const order = ([i]) => l?.layers?.[i] ?? i;
  const actors = frame.actors
    .slice()
    .sort((a, b) => order(a) - order(b))
    .map(([i, x, y, pose, size, angle, color]) => {
      const obj = prop(p, i),
        w = obj?.w || (p.n ? 320 : 80),
        h = obj?.h || w;
      const data = p.n ? pixarCostume(p, i, pose) : sprite(p.index, i, pose);
      // Scratch left-right means horizontal reflection, not rotation upside down.
      const mode = l?.rotationStyle || (l?.upright ? "don't rotate" : "all around");
      const direction = ((angle + 90 + 180) % 360 + 360) % 360 - 180;
      const turn = mode === "all around" ? angle : 0;
      const sx = mode === "left-right" && direction < 0 ? -size / 100 : size / 100;
      return `<g transform="translate(${240 + x} ${180 - y}) rotate(${turn}) scale(${sx} ${size / 100}) translate(${-w / 2} ${-h / 2})" style="filter:hue-rotate(${color * 1.8}deg)">${obj ? inlineProp(data) : data}</g>`;
    })
    .join('');
  const label = frame.note || frame.vars.join(' · ');
  const caption = label
    ? `<rect x="8" y="6" width="464" height="35" rx="12" fill="white" opacity=".94"/><text x="240" y="30" text-anchor="middle" fill="#142348" font-weight="bold" font-family="sans-serif" font-size="${Math.min(20, 750 / label.length)}">${escapeText(label)}</text>`
    : '';
  return '<div class="preview">' + stage.slice(0, -6) + lines + actors + caption + '</svg></div>';
}
const meta = (p) =>
  `<div class="meta">${icon('book')} Lớp ${p.grade === 4 ? '4–5' : 5} ${icon('clock')} ${duration(p)}</div>`;
const groupProjects = () => catalog.filter((p) => !group.value || p.index + 1 === +group.value);
let scope = 'all';
const dotTwo = (p) => p.batch === 2;
const expansion = (p) => p.batch >= 2;
const batchLabels = { sample: 'Mẫu đã duyệt', 1: 'Đợt 1', '1b': 'Đợt 1b' };
const statusLabel = (p) => (expansion(p) ? 'Đợt ' + p.batch : batchLabels[completionBatch.get(p.id)] ?? 'Bài cũ');
const matchesScope = {
  all: () => true,
  sample: (p) => completionBatch.get(p.id) === 'sample',
  round: (p) => ['1', '1b'].includes(completionBatch.get(p.id)),
  dot2: (p) => dotTwo(p),
  legacy: (p) => !completionBatch.has(p.id) && !expansion(p),
};
const doneCount = catalog.length - catalog.filter(matchesScope.legacy).length;
$('[data-scope="all"]').textContent = `Tất cả · ${doneCount}/${catalog.length} đã hoàn thiện`;
$('[data-scope="sample"]').textContent = 'Mẫu đã nâng cấp · ' + catalog.filter(matchesScope.sample).length;
$('[data-scope="round"]').textContent = 'Đợt 1 và 1b · ' + catalog.filter(matchesScope.round).length;
$('[data-scope="legacy"]').textContent = 'Bài cũ · ' + catalog.filter(matchesScope.legacy).length;
$('[data-scope="dot2"]').textContent = 'Đợt 2 · ' + catalog.filter(dotTwo).length;
// Add a scope only when that expansion batch contains actual lessons.
for (const batch of [...new Set(catalog.filter(p => p.batch > 2).map(p => p.batch))].sort()) {
  const key = 'dot' + batch;
  matchesScope[key] = p => p.batch === batch;
  const button = document.createElement('button');
  button.dataset.scope = key;
  button.setAttribute('aria-pressed', 'false');
  button.textContent = 'Đợt ' + batch + ' · ' + catalog.filter(matchesScope[key]).length;
  $('[data-scope="dot2"]').parentNode.append(button);
}
const scopes = document.querySelectorAll('[data-scope]');
for (const button of scopes)
  button.onclick = () => {
    scope = button.dataset.scope;
    browse();
  };
let limit = 24,
  packs = [];
$('#more').onclick = () => {
  limit += 24;
  browse(true);
};
function browse(more) {
  if (more !== true) limit = 24;
  for (const button of scopes) button.setAttribute('aria-pressed', String(scope === button.dataset.scope));
  const rows = groupProjects().filter(
    (p) =>
      matchesScope[scope](p) &&
      fold(p.id + ' ' + p.title).includes(fold(query.value.trim())) &&
      (!level.value || p.level === +level.value) &&
      (!grade.value || p.grade <= +grade.value) &&
      (!topic.value || p.topics.includes(topic.value)),
  );
  $('#total').textContent = rows.length + ' dự án';
  $('#reset').hidden = scope === 'all' && ![query, group, level, grade, topic].some((el) => el.value);
  $('#more').hidden = rows.length <= limit;
  $('.packs').hidden = !rows.length;
  packs = [];
  for (let i = 0; i < rows.length; i += 25) packs.push(rows.slice(i, i + 25));
  $('#packRange').replaceChildren(
    ...packs.map((a, i) => new Option(a[0].id + ' – ' + a.at(-1).id + ' (' + a.length + ' bài)', i)),
  );
  $('#cards').innerHTML =
    rows
      .slice(0, limit)
      .map(
        (p) =>
          `<a class="card" href="#${p.id}">${preview(p)}<span class="code">${p.id}</span><div class="info"><div class="small">Mức ${p.level} · ${statusLabel(p)}</div><h3>${p.title}</h3>${meta(p)}<span class="arrow">${icon('next')}</span></div></a>`,
      )
      .join('') || '<p>Không tìm thấy dự án. Hãy thử xóa bộ lọc.</p>';
}
$('#filters').oninput = browse;
$('#filters').onchange = (e) => {
  if (e.target !== query) browse();
};
$('#reset').onclick = () => {
  scope = 'all';
  for (const el of [query, group, level, grade, topic]) el.value = '';
  browse();
};
browse();
const loading = {};
function ensure(p) {
  if (lessons[p.id]) return loadPixarArt(p);
  return (loading[p.id] ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'data/' + p.id + '.js';
    script.onload = () => (lessons[p.id] ? loadPixarArt(p).then(resolve, reject) : reject());
    script.onerror = () => {
      delete loading[p.id];
      reject();
    };
    document.head.append(script);
  }));
}
const save = (bytes, name) => D1Zip.downloadBlob(new Blob([bytes], { type: 'application/zip' }), name);
$('#bundle').onclick = async function () {
  this.disabled = true;
  const chosen = packs[$('#packRange').selectedIndex],
    mode = $('#kind').selectedIndex;
  try {
    if (!chosen?.length || chosen.length > 25) throw Error();
    const entries = [];
    for (const p of chosen) {
      await ensure(p);
      entries.push({ name: fileName(p, mode), data: pack(p, mode) });
    }
    save(D1Zip.buildZipBytes(entries), chosen[0].id + '-' + chosen.at(-1).id + '-' + variants[mode] + '.zip');
  } catch {
    alert('Không thể tạo tệp. Kiểm tra thư mục data rồi thử lại.');
  } finally {
    this.disabled = false;
  }
};
const translations = {
  _edge_: 'cạnh',
  _mouse_: 'con trỏ chuột',
  space: 'trắng',
  number: 'số',
  'right arrow': 'mũi tên phải',
  _myself_: 'bản thân tôi',
  COLOR: 'màu',
  floor: 'làm tròn xuống',
  abs: 'giá trị tuyệt đối',
};
function block([key, ...args], expr = false) {
  if (key === 'var') return '<span class="expr data">' + args[0] + '</span>';
  const [opcode, label, ...slots] = spec[key];
  const text = escapeText(label)
    .replace('⚑', icon('flag'))
    .replace(/%(\d)/g, (_, n) => {
      const value = choose(args[n - 1], false);
      return Array.isArray(value)
        ? block(value, true)
        : '<span class="arg">' + escapeText(key==='front' ? (value==='front'?'trên cùng':'dưới cùng') : translations[value] ?? value) + '</span>';
    });
  const children = slots
    .map((s, i) =>
      s.startsWith('SUBSTACK')
        ? (i > 1 ? 'nếu không' : '') +
          '<div class="inner">' +
          args[i].map((row) => block(row)).join('') +
          '</div>'
        : '',
    )
    .join('');
  const cls =
    (key === 'param' ? 'procedures' : opcode.startsWith('music') ? 'sound' : opcode).split('_')[0] +
    (/^(event_when|control_start|procedures_definition)/.test(opcode) ? ' hat' : '');
  return expr
    ? `<span class="expr ${cls}">${text}</span>`
    : `<div class="block ${cls}">${text}${children}</div>`;
}
function steps(p, l) {
  return l.steps
    .map(([script, from, to, what, check], i) => {
      const [actor, ...rows] = l.scripts[script];
      const location = from
        ? 'Nối vào cuối chồng “' +
          spec[rows[0][0]][1]
            .replace('%2', rows[0][2] || '')
            .replace('%1', translations[rows[0][1]] || rows[0][1] || 'cờ xanh')
            .replace('⚑', 'cờ xanh') +
          '”'
        : 'Chồng lệnh mới';
      return `<article><div class="small">Bước ${i + 1} / ${l.steps.length} · ${p.actors[actor]} · ${location}</div><p>${what}</p><div class="blocks">${rows
        .slice(from, to)
        .map((row) => block(row))
        .join('')}</div><p class="check"><b>Tự kiểm</b> &nbsp;${check}</p></article>`;
    })
    .join('');
}
const rubric = (l) =>
  `<table><thead><tr><th>Tiêu chí khi chạy</th><th>Tối đa</th><th>Điểm</th></tr></thead><tbody>${l.score.map((s, i) => `<tr><td>${s}</td><td>${[2, 3, 3, 2][i]}</td><td></td></tr>`).join('')}<tr><th>Tổng</th><th>10</th><td></td></tr></tbody></table>`;
const extra = (l) =>
  l.extra
    .map(
      ([title, hint], i) =>
        `<article><div class="small">${i ? 'Khó' : 'Vừa'}</div><h3>${title}</h3><p>Gợi ý · ${hint}</p></article>`,
    )
    .join('');
const tabs = ['Xem dự án', 'Từng bước', 'Tìm lỗi', 'Thử thách', 'Phiếu chấm'];
const detail = $('#detail');
let step = 0;
function present(n) {
  const list = detail.querySelectorAll('article');
  step = Math.max(0, Math.min(n, list.length - 1));
  list.forEach((a, i) => (a.hidden = i !== step));
  $('#prev').disabled = step === 0;
  $('#next').disabled = step === list.length - 1;
  window.scrollTo(0, 0);
}
function exitShow() {
  document.body.classList.remove('show');
  detail.querySelectorAll('article').forEach((a) => (a.hidden = false));
}
document.addEventListener('keydown', (e) => {
  if (!document.body.classList.contains('show')) return;
  if (e.key === 'Escape') exitShow();
  if (e.key === 'ArrowRight') present(step + 1);
  if (e.key === 'ArrowLeft') present(step - 1);
});
function supplied(p, l) {
  return l.given?.length
    ? 'Đã có lệnh cho ' + l.given.map((i) => p.actors[i]).join(', ') + '. Em lập trình các nhân vật còn lại.'
    : 'Cảnh mẫu chưa có lệnh. Mở ghi chú trên từng nhân vật để bắt đầu.';
}
function worksheet(p, l, teacher) {
  const header = `<div class="sheet-id">HUỲNH NGỌC HUỆ &nbsp; / &nbsp; SCRATCH &nbsp; · &nbsp; ${teacher ? 'GIÁO VIÊN' : 'HỌC SINH'} &nbsp; · &nbsp; MỨC ${p.level} &nbsp; · &nbsp; ${duration(p)}</div>
    <h1>${p.id} &nbsp; ${p.title}</h1>`;
  if (teacher) {
    const stacks = l.scripts.flatMap(([actor, ...rows], i) => {
      if (l.given?.includes(actor)) return [];
      const cut = l.printBreak?.[i];
      const render = (part, label = '') =>
        `<div class="stack"><b>${p.actors[actor]}${label}</b>${part.map((r) => block(r)).join('')}</div>`;
      return cut
        ? [
            render(rows.slice(0, cut), ' · nối tiếp ở cột phải'),
            render(rows.slice(cut), ' · tiếp theo cột trái'),
          ]
        : [render(rows)];
    });
    // WebKitGTK không dàn cột CSS khi in. Chia ở ranh giới chồng lệnh.
    const weight = stacks.map((s) => 1 + (s.match(/class="block /g) || []).length);
    const total = weight.reduce((a, b) => a + b);
    let split = 1,
      best = Infinity;
    for (let k = 1; k < weight.length; k++) {
      const gap = Math.abs(total - 2 * weight.slice(0, k).reduce((a, b) => a + b));
      if (gap < best) {
        split = k;
        best = gap;
      }
    }
    // Một số chồng lệnh dài có biểu thức rộng xuống dòng; cho phép cân cột riêng đã nghiệm thu.
    if (Number.isInteger(l.printSplit) && l.printSplit > 0 && l.printSplit < stacks.length) split = l.printSplit;
    const code = [stacks.slice(0, split), stacks.slice(split)]
      .map((col) => '<div>' + col.join('') + '</div>')
      .join('');
    return (
      (l.printCompact ? '<div class="teacher-compact'+(['S196','S300'].includes(p.id)?' lesson-'+p.id.toLowerCase():'')+'">' : '') + header +
      `<p>${supplied(p, l)}</p><h2>Đáp án khối lệnh</h2><div class="solution${(l.round && p.level === 5) || l.dense || (!p.n && p.level >= 4) ? ' long-solution' : ''}${l.printCompact ? ' compact-solution' : ''}">${code}</div>
      <h2>Sửa ${l.count || 1} lỗi</h2><p>${l.fix}</p><h2>Gợi ý thử thách</h2>
      ${l.extra.map(([q, h]) => `<p><b>${q}</b> · ${h}</p>`).join('')}` + (l.printCompact ? '</div>' : '')
    );
  }
  const hints = new Set();
  function collect(row) {
    if (!Array.isArray(row)) return;
    if (
      typeof row[0] === 'string' &&
      spec[row[0]] &&
      !['flag', 'say', 'tell', 'receive', 'click', 'go'].includes(row[0])
    )
      hints.add(spec[row[0]][1].replace(/%\d/g, '…').replace('⚑', 'cờ xanh'));
    row.forEach(collect);
  }
  if (l.hints) l.hints.forEach((key) => collect([key]));
  else l.scripts.forEach(collect);
  const tasks = [
    'Bấm cờ xanh. ' + (p.control ? p.control + '. ' : '') + p.goal,
    ...l.score.slice(1, 3),
    'Chạy lại từ đầu và đối chiếu với hình kết quả.',
  ];
  return (
    header +
    `<p class="identity">Họ tên ........................................................... Lớp .............. Ngày ......... / ......... / ............</p>
    <div class="pair">${[0, 2].map((n) => `<figure>${picture(p, n)}<figcaption>${n ? 'Kết quả cần đạt' : 'Cảnh lúc đầu'}</figcaption></figure>`).join('')}</div>
    <h2>Nhiệm vụ</h2><p>${supplied(p, l)}</p>
    ${tasks.map((t) => `<div class="task"><i></i>${t}</div>`).join('')}
    <p class="tips"><b>Khối gợi ý</b> &nbsp; ${[...hints]
      .slice(-3)
      .map((t) => `<span>${escapeText(t)}</span>`)
      .join(' ')}</p>
    <h2>Kế hoạch của em</h2><div class="rule">Khi nào?</div><div class="rule">Nhân vật làm gì?</div>
    <h2>Tìm lỗi</h2><div class="rule">Em thấy gì?</div><div class="rule">Em sửa thế nào?</div>
    <h2>Em tự chấm</h2>${rubric(l)}`
  );
}
function openProject(p) {
  const l = lessons[p.id];
  const tags = `Mức ${p.level} · ${p.topics.join(' · ')}`;
  const title = `${p.id} · ${p.title}`;
  const prepare = (teacher = false) => {
    $('#paper').innerHTML = worksheet(p, l, teacher);
  };
  prepare();
  detail.innerHTML = `<div class="bar tools"><a href="#">${icon('back')} Kho dự án</a><button id="print">${icon('print')} In phiếu học sinh</button><button id="teacher">${icon('print')} In phiếu giáo viên</button></div><div class="heading"><div class="small">${statusLabel(p)} · Nhóm ${p.index + 1} · ${groups[p.index]}</div><h1>${title}</h1></div><nav>${tabs.map((t) => '<button>' + t + '</button>').join('')}</nav><div id="panel"></div>`;
  for (const id of ['print', 'teacher'])
    $('#' + id).onclick = async () => {
      prepare(id === 'teacher');
      await document.fonts.ready;
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      window.print();
    };
  window.onafterprint = () => prepare();
  const buttons = [...detail.querySelectorAll('nav button')];
  function select(i) {
    exitShow();
    buttons.forEach((el, j) => el.setAttribute('aria-pressed', i === j));
    const download = (mode) =>
      `<button data-download="${mode}" class="${mode === 0 ? 'primary' : ''}">${icon('down')} ${['Tải cảnh mẫu cho học sinh', 'Tải bài hoàn chỉnh', 'Tải bản tìm lỗi'][mode]}</button>`;
    const views = [
      () =>
        `<article class="overview"><div>${picture(p, 0)}<p>${supplied(p, l)}</p></div><div>${meta(p)}<h2>${tags}</h2><p>Bấm cờ xanh. ${p.control ? p.control + '. ' : ''}${p.goal}</p><p>Mở Scratch, chọn <b>Tập tin → Tải từ máy tính</b> rồi chọn tệp vừa tải.</p><div class="downloads">${variants.map((_, i) => download(i)).join('')}</div></div></article>`,
      () =>
        `<div class="controls"><button id="project">${icon('screen')} Chiếu từng bước</button><div id="pager"><button id="prev">Trước</button><button id="next">Tiếp</button><button id="exit">Thoát</button></div></div><p>${supplied(p, l)}</p>${steps(p, l)}`,
      () =>
        `<article><h2>Tìm ${l.count || 1} lỗi trong dự án</h2><p>Bấm cờ xanh. ${p.control ? p.control + '. ' : ''}${p.goal}</p><p>So sánh kết quả với phiếu chấm. Sửa từng lỗi rồi chạy lại.</p>${download(2)}<details><summary>Xem đáp án</summary><p>${l.fix}</p></details></article>`,
      () => extra(l),
      () => '<article>' + rubric(l) + '</article>',
    ];
    $('#panel').innerHTML = views[i]();
    for (const el of detail.querySelectorAll('[data-download]'))
      el.onclick = () => {
        const mode = Number(el.dataset.download);
        save(pack(p, mode), fileName(p, mode));
      };
    if (i === 1) {
      $('#project').onclick = () => {
        document.body.classList.add('show');
        present(0);
      };
      $('#prev').onclick = () => present(step - 1);
      $('#next').onclick = () => present(step + 1);
      $('#exit').onclick = exitShow;
    }
  }
  buttons.forEach((el, i) => (el.onclick = () => select(i)));
  select(0);
}
let scrollHome = 0;
async function route() {
  exitShow();
  const p = catalog.find((item) => item.id === location.hash.slice(1));
  if (p && !$('#home').hidden) scrollHome = scrollY;
  $('#home').hidden = !!p;
  detail.hidden = !p;
  document.title = (p ? p.title + ' · ' : '') + 'Kho dự án Scratch';
  window.scrollTo(0, p ? 0 : scrollHome);
  if (!p) return;
  detail.innerHTML = '<a href="#">Kho dự án</a> · Đang mở…';
  try {
    await ensure(p);
    if (location.hash === '#' + p.id) openProject(p);
  } catch (e) {
    console.error(e);
    detail.innerHTML = '<a href="#">Kho dự án</a> · Không mở được dữ liệu ' + p.id;
  }
}
window.onhashchange = route;
route();
