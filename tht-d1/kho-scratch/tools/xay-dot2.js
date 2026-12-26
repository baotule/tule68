// Sinh bài Đợt 2: dữ liệu, vật thể tạm, danh mục. Không đụng 100 bài cũ.
// Chạy: node tools/xay-dot2.js
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
process.chdir(root);
vm.runInThisContext(fs.readFileSync('generator.js', 'utf8') + '\nglobalThis.__compile = compile;\n');

const LOT = 'S011 S017 S024 S033 S043 S061 S067 S074 S083 S093 S111 S117 S124 S133 S143 S161 S168 S174 S183 S193 S211 S218 S224 S233 S243 S261 S268 S274 S283 S293 S311 S321 S328 S337 S343 S361 S371 S379 S387 S393 S411 S418 S425 S433 S443 S461 S471 S481 S490 S497 S012 S018 S025 S034 S044 S062 S068 S075 S084 S094 S112 S118 S125 S134 S144 S162 S169 S175 S184 S194 S212 S219 S225 S234 S244 S262 S269 S275 S284 S294 S312 S322 S329 S338 S344 S362 S372 S380 S388 S394 S412 S419 S426 S434 S444 S462 S472 S482 S491 S498'.split(' ');
const bounds = { 1: [8, 15], 2: [15, 28], 3: [25, 45], 4: [40, 75], 5: [60, 120] };
const scale = { 1: [4, 18], 2: [4, 25], 3: [5, 35], 4: [5, 45], 5: [5, 60] };

const standInSpec = {
  bong: [72, 72, 'Bóng', '#ff8a5b', '#ffd23a', 'Tròn', 'Nảy'],
  la: [96, 52, 'Lá sen', '#3cb371', '#1b7a4a', 'Nổi', 'Dấu chân'],
  nuoc: [48, 64, 'Giọt nước', '#4fc3f7', '#0277bd', 'Trong', 'Ngấm'],
  hoa: [80, 80, 'Hoa', '#ff8fab', '#e53935', 'Nụ', 'Nở'],
  sach: [70, 90, 'Sách', '#a1887f', '#5d4037', 'Đóng', 'Mở'],
  'trong-nhac': [100, 70, 'Trống', '#c62828', '#ffd54f', 'Im', 'Phách'],
  binh: [64, 90, 'Bình', '#4fc3f7', '#01579b', 'Cạn', 'Đầy'],
  tem: [56, 40, 'Tem', '#ffd54f', '#f57c00', 'Trơn', 'Dán'],
  cong: [48, 72, 'Công tắc', '#90a4ae', '#fdd835', 'Tắt', 'Bật'],
  qua: [56, 56, 'Quả', '#e53935', '#ffd54f', 'Tròn', 'Rơi'],
  hop: [64, 72, 'Hòm', '#8d6e63', '#5d4037', 'Mở', 'Niêm'],
  giay: [70, 80, 'Giấy', '#fffde7', '#90a4ae', 'Phẳng', 'Vụn'],
  phao: [56, 88, 'Phao', '#ff8a65', '#ef6c00', 'Nổi', 'Chìm'],
  banh: [72, 56, 'Bánh', '#ffd54f', '#f4a261', 'Nguyên', 'Chia'],
  thuoc: [96, 28, 'Thước', '#ffe082', '#f9a825', 'Ngang', 'Dọc'],
  ban: [120, 64, 'Bàn', '#d7ccc8', '#8d6e63', 'Trống', 'Kẻ'],
};

function svgPose(code, w, h, label, color, pose) {
  const id = code + pose;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">` +
    `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">` +
    `<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${color}"/></linearGradient></defs>` +
    `<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="8" fill="url(#${id})" stroke="#253959" stroke-width="3"/>` +
    `<circle cx="${w / 2}" cy="${h / 2}" r="${Math.max(6, Math.round(Math.min(w, h) / 6))}" fill="${pose === 'a' ? '#253959' : '#fff8e8'}"/>` +
    `<text x="${w / 2}" y="${h - 6}" text-anchor="middle" font-size="10" font-family="sans-serif" fill="#253959">${label}</text>` +
    `</svg>`
  );
}

function standIn(code) {
  const [w, h, label, c1, c2] = standInSpec[code];
  return {
    w,
    h,
    poses: [svgPose(code, w, h, label, c1, 'a'), svgPose(code, w, h, label, c2, 'b')],
  };
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}
function wrapDir(n) {
  const range = 360;
  return n - Math.floor((n + 179) / range) * range;
}
function near(n) {
  const r = Math.round(n * 1e6) / 1e6;
  return r === 0 ? 0 : r;
}
function scratchEq(a, b) {
  if (a === b) return true;
  const na = Number(a);
  const nb = Number(b);
  if (a !== '' && b !== '' && Number.isFinite(na) && Number.isFinite(nb)) return na === nb;
  return String(a) === String(b);
}
function truth(v) {
  return !(v === false || v === 0 || v === '' || v == null);
}

function evalExpr(state, v) {
  if (!Array.isArray(v)) return v;
  const [op, a, b] = v;
  if (op === 'var') return state.vars[a] ?? 0;
  if (op === 'mx') return state.mx ?? 100;
  if (op === 'my') return state.my ?? 60;
  if (op === 'pressed') return !!state.down;
  if (op === 'distance') {
    const i = state.names.indexOf(a);
    const dx = state.x[state.actor] - state.x[i];
    const dy = state.y[state.actor] - state.y[i];
    return Math.hypot(dx, dy);
  }
  if (op === 'pos') return state.x[state.actor];
  if (op === 'height') return state.y[state.actor];
  if (op === 'math') return Math.abs(num(evalExpr(state, b)));
  if (op === 'item') return state.lists[b][num(evalExpr(state, a)) - 1];
  if (op === 'length') return state.lists[a].length;
  if (op === '+') return num(evalExpr(state, a)) + num(evalExpr(state, b));
  if (op === '-') return num(evalExpr(state, a)) - num(evalExpr(state, b));
  if (op === '×') return num(evalExpr(state, a)) * num(evalExpr(state, b));
  if (op === '/') return num(evalExpr(state, a)) / num(evalExpr(state, b));
  if (op === 'mod') {
    const n = num(evalExpr(state, a));
    const d = num(evalExpr(state, b));
    let result = n % d;
    if (result / d < 0) result += d;
    return result;
  }
  if (op === '>') return num(evalExpr(state, a)) > num(evalExpr(state, b));
  if (op === '<') return num(evalExpr(state, a)) < num(evalExpr(state, b));
  if (op === '=') return scratchEq(evalExpr(state, a), evalExpr(state, b));
  if (op === 'not') return !truth(evalExpr(state,a));
  if (op === 'hoặc') return truth(evalExpr(state, a)) || truth(evalExpr(state, b));
  if (op === 'join') return String(evalExpr(state, a)) + String(evalExpr(state, b));
  throw new Error('Biểu thức lạ ' + op);
}

function runRows(state, actor, rows) {
  const prev = state.actor;
  state.actor = actor;
  for (const row of rows) runBlock(state, row);
  state.actor = prev;
}
function runReceivers(state, message) {
  for (const [actor, hat, ...rows] of state.scripts)
    if (hat[0] === 'receive' && hat[1] === message) runRows(state, actor, rows);
}
function runBlock(state, row) {
  const [op, a, b, c] = row;
  if (op === 'set') state.vars[a] = evalExpr(state, b);
  else if (op === 'add') state.vars[a] = num(state.vars[a]) + num(evalExpr(state, b));
  else if (op === 'dx') moveTo(state, state.x[state.actor] + num(evalExpr(state, a)), state.y[state.actor]);
  else if (op === 'dy') moveTo(state, state.x[state.actor], state.y[state.actor] + num(evalExpr(state, a)));
  else if (op === 'go') moveTo(state, num(evalExpr(state, a)), num(evalExpr(state, b)));
  else if (op === 'x') moveTo(state,num(evalExpr(state,a)),state.y[state.actor]);
  else if (op === 'glide') moveTo(state,num(evalExpr(state,b)),num(evalExpr(state,c)));
  else if (op === 'wait') { /* only final state in generator; actual time is tested in VM */ }
  else if (op === 'say') state.say = String(evalExpr(state, a));
  else if (op === 'show' || op === 'hide') state.visible[state.actor] = op === 'show';
  else if (op === 'wear') state.wear[state.actor] = { Một: 1, Hai: 2, Ba: 3 }[a];
  else if (op === 'back') state.back = a === 'Đêm' ? 2 : 1;
  else if (op === 'size') state.size[state.actor] = num(evalExpr(state, a));
  else if (op === 'send') runReceivers(state, a);
  else if (op === 'if') {
    if (truth(evalExpr(state, a))) runRows(state, state.actor, b);
  } else if (op === 'either') {
    if (truth(evalExpr(state, a))) runRows(state, state.actor, b);
    else runRows(state, state.actor, c);
  } else if (op === 'repeat') {
    const n = num(evalExpr(state, a));
    for (let i = 0; i < n; i++) runRows(state, state.actor, b);
  } else if (op === 'loop') {
    const limit = state.limit || 6;
    for (let n = 0; n < limit; n++) {
      if (state.drive) state.drive();
      runRows(state, state.actor, a);
    }
  } else if (op === 'wipe') state.lists[a] = [];
  else if (op === 'push') state.lists[b].push(evalExpr(state, a));
  else if (op === 'note') state.notes += 1;
  else if (op === 'volume') { /* Existing notes retain pitch and durations. */ }
  else if (op === 'rest') state.rests += 1;
  else if (op === 'tempo') state.tempo = num(evalExpr(state, a));
  else if (op === 'clear') state.lines = [];
  else if (op === 'up') state.pen[state.actor] = false;
  else if (op === 'down') state.pen[state.actor] = true;
  else if (op === 'width') state.width = num(evalExpr(state, a));
  else if (op === 'dir') state.dir[state.actor] = wrapDir(num(evalExpr(state, a)));
  else if (op === 'turn') state.dir[state.actor] = wrapDir(state.dir[state.actor] + num(evalExpr(state, a)));
  else if (op === 'move') {
    const steps = num(evalExpr(state, a));
    const radians = ((90 - state.dir[state.actor]) * Math.PI) / 180;
    moveTo(state, state.x[state.actor] + steps * Math.cos(radians), state.y[state.actor] + steps * Math.sin(radians));
  } else throw new Error('Lệnh lạ ' + op);
}
function moveTo(state, x, y) {
  const i = state.actor;
  const x0 = state.x[i];
  const y0 = state.y[i];
  if (state.pen[i] && (x !== x0 || y !== y0)) state.lines.push([x0, y0, x, y]);
  state.x[i] = x;
  state.y[i] = y;
}

function fresh(lesson) {
  const n = lesson.positions.length;
  return {
    scripts: lesson.scripts,
    names: lesson.actors,
    actor: 0,
    x: lesson.positions.map((p) => p[0]),
    y: lesson.positions.map((p) => p[1]),
    wear: Array(n).fill(1),
    visible: Array(n).fill(true),
    size: lesson.sizes.slice(),
    dir: Array(n).fill(90),
    pen: Array(n).fill(false),
    notes: 0,
    rests: 0,
    lines: [],
    tempo: 60,
    width: 1,
    back: 1,
    say: '',
    vars: Object.fromEntries(lesson.vars.map((k) => [k, 0])),
    lists: Object.fromEntries(Object.entries(lesson.lists || {}).map(([k, v]) => [k, v.slice()])),
  };
}
function snapshot(state, lesson) {
  const out = {
    x: near(state.x[0]),
    y: near(state.y[0]),
    other: near(state.x[1]),
    otherY: near(state.y[1]),
    otherVisible: Number(state.visible[1]),
    thirdVisible: Number(state.visible[2]),
    thirdX: near(state.x[2]), thirdY: near(state.y[2]),
    otherWear: state.wear[1],
    thirdWear: state.wear[2], fifthX: near(state.x[4]), fifthVisible:Number(state.visible[4]),
    wear: state.wear[0],
    back: state.back,
    say: state.say,
    list: (state.lists.Dãy || []).join(','),
    startX: state.startX,
    notes: state.notes,
    lines: state.lines.length,
    tempo: state.tempo,
    dir: state.dir[0],
  };
  for (const k of lesson.vars) out[k] = state.vars[k];
  return out;
}
function playGesture(lesson, scripts, gesture) {
  const state = fresh(lesson);
  state.scripts = scripts;
  state.mx = 100;
  state.my = 60;
  state.down = false;
  const flags = scripts.filter((s) => s[1][0] === 'flag');
  const runHat = (rows) => rows.forEach((s) => runRows(state, s[0], s.slice(2)));
  const once = () => {
    state.notes = 0;
    state.lines = [];
    state.down = false;
    state.captured = false;
    let i = 0;
    const path = gesture.path || [];
    state.drive = () => {
      if (!state.captured) {
        state.startX = state.x[0];
        state.captured = true;
      }
      if (gesture.kind === 'drag') {
        if (i < path.length) {
          state.down = true;
          state.mx = path[i][0];
          state.my = path[i][1];
        } else state.down = false;
      }
      i += 1;
    };
    state.limit = gesture.kind === 'drag' ? path.length + 5 : 2;
    runHat(flags);
    if (gesture.kind === 'clicks') {
      state.startX = state.x[0];
      state.captured = true;
      for (const step of gesture.steps) {
        const hats = scripts.filter((s) => s[1][0] === 'click' && s[0] === step.actor);
        runHat(hats);
      }
    }
    if (!state.captured) state.startX = state.x[0];
    return snapshot(state, lesson);
  };
  return { state, first: once(), second: once() };
}
function play(lesson, scripts = lesson.scripts) {
  if (lesson.gestures) return playGesture(lesson, scripts, lesson.gestures[0]);
  const state = fresh(lesson);
  state.scripts = scripts;
  const flags = scripts.filter((s) => s[1][0] === 'flag');
  const clicks = scripts.filter((s) => s[1][0] === 'click' && s[0] === 0);
  const runHat = (rows) => rows.forEach((s) => runRows(state, s[0], s.slice(2)));
  const once = () => {
    state.notes = 0;
    state.lines = [];
    runHat(flags);
    state.startX = state.x[0];
    for (let i = 0; i < 2; i++) runHat(clicks);
    return snapshot(state, lesson);
  };
  const first = once();
  const second = once();
  return { state, first, second };
}
function distort(scripts, bugs) {
  const copy = JSON.parse(JSON.stringify(scripts));
  for (const { path: at, kind, wrong } of [...bugs].reverse()) {
    const parent = at.slice(0, -1).reduce((a, i) => a[i], copy);
    const i = at.at(-1);
    if (kind === 'omit') parent.splice(i, 1);
    else parent[i] = wrong;
  }
  return copy;
}
function findPath(node, pred, here = []) {
  if (Array.isArray(node) && typeof node[0] === 'string' && pred(node)) return here;
  if (!Array.isArray(node)) return null;
  for (let i = 0; i < node.length; i++) {
    const hit = findPath(node[i], pred, here.concat(i));
    if (hit) return hit;
  }
  return null;
}
function blockCount(scripts) {
  const actors = new Set(scripts.map((s) => s[0]));
  let n = 0;
  for (const actor of actors) {
    const blocks = globalThis.__compile(scripts, actor, false, {});
    n += Object.values(blocks).filter((b) => !b.shadow).length;
  }
  return n;
}

function gate(leaf, body) {
  return [
    'either',
    ['>', ['math', 'abs', ['-', leaf, ['var', 'Chỗ']]], ['var', 'Bước']],
    [['say', 'Quá xa']],
    body,
  ];
}
function rise(dy) {
  return [
    ['dy', dy],
    ['if', ['>', ['height'], ['var', 'Cao']], [['set', 'Cao', ['height']]]],
  ];
}
function dayMark() {
  return [
    ['add', 'Ngày', 1],
    ['add', 'Cao', 2],
    ['push', ['var', 'Cao'], 'Dãy'],
    ['if', ['=', ['var', 'Cao'], ['var', 'Mốc']], [['set', 'Nụ', ['var', 'Ngày']], ['wear', 'Hai']]],
  ];
}

const lessons = [
  {
    id: 'S011',
    pixar: [['tho', 'rua', '@co'], 'san-truong'],
    actors: ['Thỏ', 'Rùa', 'Cờ đỉnh'],
    positions: [[-40, 0], [-150, -30], [70, 40]],
    sizes: [36, 36, 80],
    layers: [3, 2, 1],
    vars: ['Khóa'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Thỏ một lần. Thỏ đi ngang đúng 50, bằng chiều dài lá cờ, rồi báo Rùa.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['go', -40, 0], ['say', 'Sân đã sẵn']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['dx', 50], ['send', 'Xong']]]],
      [1, ['receive', 'Xong'], ['wear', 'Hai'], ['say', 'Giơ cờ']],
      [2, ['flag'], ['go', 70, 40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'dx' && r[1] === 50),
      kind: 'variable',
      wrong: ['dx', 30],
    }),
    expect: { x: 10, startX: -40, Khóa: 1, say: 'Giơ cờ' },
    criteria: [
      'Thỏ đi ngang đúng một đoạn',
      'Rùa đổi dáng khi nhận tin',
      'Cờ đứng yên ở đích',
      'Bước đầu · đo nửa lá cờ',
      'Rút quãng đi còn một nửa rồi xem Rùa có còn giơ cờ.',
    ],
    hint: 'Đo nửa lá cờ:Rút 50 còn 25 rồi chạy lại.',
  },
  {
    id: 'S017',
    pixar: [['@bong', 'ban-nho', 'ban-dong-hanh'], 'san-choi'],
    actors: ['Bóng', 'Bạn nhỏ', 'Bạn đồng hành'],
    positions: [[-80, 20], [30, -40], [100, 20]],
    sizes: [80, 36, 36],
    layers: [3, 2, 1],
    vars: ['Giữ'],
    hiddenVars: ['Giữ'],
    dragActor: 0,
    guide: 'Giữ bóng rồi vuốt ngang. Vuốt tới chỗ bạn thì được bắt. Vuốt ngắn thì dừng non. Vuốt đứng thì chưa tính.',
    gestures: [
      {
        kind: 'drag',
        path: [[-80, 20], [-10, 20], [100, 20]],
        expect: { x: 100, y: 20, startX: -80, Giữ: 1, say: 'Bắt được' },
      },
      {
        kind: 'drag',
        path: [[-80, 20], [-50, 20], [-20, 20]],
        expect: { x: -20, y: 20, startX: -80, Giữ: 1, say: 'Dừng non' },
      },
      {
        kind: 'drag',
        path: [[-80, 20], [-80, 50], [-80, 90]],
        expect: { x: -80, y: 20, startX: -80, Giữ: 1, say: 'Chưa vuốt' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Giữ', 0],
        ['go', -80, 20],
        ['say', 'Sân chơi sẵn'],
        [
          'loop',
          [
            [
              'either',
              ['pressed'],
              [
                ['go', ['mx'], 20],
                ['set', 'Giữ', 1],
              ],
              [
                [
                  'if',
                  ['=', ['var', 'Giữ'], 1],
                  [
                    [
                      'either',
                      ['<', ['pos'], -70],
                      [['say', 'Chưa vuốt']],
                      [
                        [
                          'either',
                          ['<', ['pos'], 60],
                          [['say', 'Dừng non']],
                          [['send', 'Bắt']],
                        ],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [1, ['flag']],
      [2, ['flag']],
      [2, ['receive', 'Bắt'], ['say', 'Bắt được']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '<' && r[2] === 60),
      kind: 'variable',
      wrong: ['<', ['pos'], 120],
    }),
    expect: { x: 100, y: 20, startX: -80, Giữ: 1, say: 'Bắt được' },
    criteria: [
      'Vuốt dài thì bóng tới chỗ bạn',
      'Vuốt ngắn thì bóng dừng non',
      'Vuốt đứng thì chưa tính',
      'Lăn về bạn · nới tầm bắt',
      'Đổi mốc bắt từ 60 thành 120 để vuốt dài vẫn bị coi là dừng non.',
    ],
    hint: 'Nới tầm bắt:Đổi mốc 60 thành 120.',
  },
  {
    id: 'S024',
    pixar: [['ech', 'ca', '@la'], 'ao-sen'],
    actors: ['Ếch', 'Cá', 'Lá sen'],
    positions: [[-100, 10], [150, -50], [-40, 10]],
    sizes: [36, 36, 90],
    layers: [3, 1, 2],
    vars: ['Khóa', 'Chỗ', 'Lá', 'Đích', 'Khoảng'],
    hiddenVars: ['Khóa', 'Đích', 'Khoảng'],
    dragActor: 2,
    guide: 'Chạm lần lượt từng lá sen. Ếch chỉ nhảy nếu lá cách chỗ đứng không quá 60. Chạm Ếch thì được nhắc chạm lá. Đủ ba lá thì Cá báo và lá cuối giữ dấu chân.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }],
        expect: { x: 80, y: 10, startX: -100, Lá: 3, Chỗ: 80, Khóa: 1, say: 'Đủ lá' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { x: -40, y: 10, startX: -100, Lá: 1, Chỗ: -40, Khóa: 0, say: 'Lá 1' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { x: -100, y: 10, startX: -100, Lá: 0, Chỗ: -100, Khóa: 0, say: 'Hãy chạm lá' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Chỗ', -100], ['set', 'Lá', 0], ['go', -100, 10], ['say', 'Ao đã sẵn']],
      [2, ['flag'], ['go', -40, 10]],
      [
        2,
        ['click'],
        ['set', 'Khoảng', ['math', 'abs', ['-', ['var', 'Chỗ'], ['pos']]]],
        [
          'either',
          ['>', ['var', 'Khoảng'], 60],
          [['say', 'Quá xa']],
          [
            ['set', 'Đích', ['pos']],
            ['send', 'Nhảy'],
          ],
        ],
      ],
      [
        0,
        ['receive', 'Nhảy'],
        [
          'if',
          ['=', ['var', 'Khóa'], 0],
          [
            ['go', ['var', 'Đích'], 10],
            ['set', 'Chỗ', ['var', 'Đích']],
            ['add', 'Lá', 1],
            [
              'either',
              ['=', ['var', 'Lá'], 3],
              [
                ['set', 'Khóa', 1],
                ['say', 'Đủ lá'],
                ['send', 'Dấu'],
              ],
              [['say', ['join', 'Lá ', ['var', 'Lá']]]],
            ],
          ],
        ],
      ],
      [
        2,
        ['receive', 'Nhảy'],
        ['if', ['=', ['var', 'Lá'], 1], [['go', 20, 10]]],
        ['if', ['=', ['var', 'Lá'], 2], [['go', 80, 10]]],
      ],
      [2, ['receive', 'Dấu'], ['wear', 'Hai']],
      [0, ['click'], ['say', 'Hãy chạm lá']],
      [1, ['receive', 'Dấu'], ['say', 'Đủ lá']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '>' && r[2] === 60),
      kind: 'variable',
      wrong: ['>', ['var', 'Khoảng'], 50],
    }),
    expect: { x: 80, y: 10, startX: -100, Lá: 3, Chỗ: 80, Khóa: 1, say: 'Đủ lá' },
    criteria: [
      'Ếch chỉ nhảy trong tầm một bước',
      'Ba lá được tính đủ',
      'Lá cuối giữ dấu chân',
      'Bước qua ao · rút tầm nhảy',
      'Đổi bước 60 thành 50 để Ếch chịu dừng ở bờ.',
    ],
    hint: 'Rút tầm nhảy:Đổi 60 thành 50 rồi xem Ếch còn sang lá không.',
  },
  {
    id: 'S033',
    pixar: [['@bong', 'ban-nho', 'ban-dong-hanh', 'the-so'], 'san-choi'],
    actors: ['Bóng', 'Bạn nhỏ', 'Bạn đồng hành', 'Thẻ số'],
    positions: [[-20, 0], [80, -40], [140, 20], [-160, 90]],
    sizes: [80, 36, 36, 36],
    layers: [4, 2, 3, 1],
    vars: ['Khóa', 'Cao', 'Đỉnh', 'Giữ', 'Nấc'],
    hiddenVars: ['Khóa', 'Giữ', 'Nấc'],
    dragActor: 0,
    guide: 'Kéo bóng lên rồi thả. Chỗ thả là đỉnh. Thả quanh 60 thì bóng lên xuống qua 60. Thả quanh 40 thì đỉnh là 40. Thả sát đất thì chưa kéo.',
    gestures: [
      {
        kind: 'drag',
        path: [[-20, 0], [-20, 30], [-20, 60]],
        expect: { x: -20, y: 0, startX: -20, Cao: 60, Đỉnh: 60, Khóa: 1, say: 'Cao 60' },
      },
      {
        kind: 'drag',
        path: [[-20, 0], [-20, 20], [-20, 40]],
        expect: { x: -20, y: 0, startX: -20, Cao: 40, Đỉnh: 40, Khóa: 1, say: 'Cao 40' },
      },
      {
        kind: 'drag',
        path: [[-20, 0], [-20, 5], [-20, 10]],
        expect: { x: -20, y: 0, startX: -20, Cao: 0, Đỉnh: 10, Khóa: 1, say: 'Chưa kéo' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giữ', 0],
        ['set', 'Cao', 0],
        ['set', 'Đỉnh', 0],
        ['go', -20, 0],
        ['say', 'Sân chơi sẵn'],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Đỉnh', ['height']],
                        ['set', 'Giữ', 2],
                        ['set', 'Khóa', 1],
                        ['send', 'Thả'],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [
        0,
        ['receive', 'Thả'],
        [
          'either',
          ['<', ['var', 'Đỉnh'], 20],
          [
            ['go', -20, 0],
            ['say', 'Chưa kéo'],
          ],
          [
            [
              'either',
              ['>', ['var', 'Đỉnh'], 80],
              [
                ['go', -20, 0],
                ['say', 'Quá cao'],
              ],
              [
                ['either', ['>', ['var', 'Đỉnh'], 50], [['set', 'Nấc', 3]], [['set', 'Nấc', 2]]],
                ['go', -20, 0],
                ['set', 'Cao', 0],
                [
                  'repeat',
                  ['var', 'Nấc'],
                  [
                    ['dy', 20],
                    ['if', ['>', ['height'], ['var', 'Cao']], [['set', 'Cao', ['height']]]],
                  ],
                ],
                ['repeat', ['var', 'Nấc'], [['dy', -20]]],
                ['say', ['join', 'Cao ', ['var', 'Cao']]],
                ['send', 'Đo'],
              ],
            ],
          ],
        ],
      ],
      [3, ['receive', 'Đo'], ['wear', 'Hai']],
      [1, ['receive', 'Đo'], ['wear', 'Hai']],
      [2, ['flag'], ['go', 140, 20]],
    ],
  },
];

lessons[3].bug = (scripts) => ({
  path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Nấc' && r[2] === 3),
  kind: 'variable',
  wrong: ['set', 'Nấc', 2],
});
lessons[3].expect = { x: -20, y: 0, startX: -20, Cao: 60, Đỉnh: 60, Khóa: 1, say: 'Cao 60' };
lessons[3].criteria = [
  'Bóng đi lên rồi trở lại độ cao đầu',
  'Cao lưu mức lớn nhất',
  'Lời thoại khớp đỉnh 60',
  'Cú chuyền cao · hụt một nấc',
  'Đổi số lần lên từ 3 thành 2 để bóng không chạm đỉnh 60.',
];
lessons[3].hint = 'Hụt một nấc:Đổi số lần lên từ 3 thành 2.';

lessons.push(
  {
    id: 'S043',
    pixar: [['tho', 'rua', 'the-so', 'dong-ho', '@co'], 'san-truong'],
    actors: ['Thỏ', 'Rùa', 'Thẻ số', 'Đồng hồ', 'Cờ đỉnh'],
    positions: [[0, 0], [-160, -40], [-160, 90], [150, 90], [170, 20]],
    sizes: [36, 36, 36, 36, 80],
    layers: [5, 3, 2, 4, 1],
    vars: ['Ngắn', 'Giờ', 'Khóa', 'Bước', 'Chọn', 'Vế', 'Giữ', 'Đích', 'Lần', 'Loại'],
    hiddenVars: ['Khóa', 'Bước', 'Chọn', 'Vế', 'Giữ', 'Lần', 'Loại'],
    dragActor: 4,
    lists: { Dãy: [] },
    guide: 'Kéo cờ tới đích rồi thả. Thỏ thử bước 30 và bước 20, không lặp ô, giữ đường ít bước và phát lại. Thả quá gần hoặc quá xa thì đặt lại.',
    gestures: [
      {
        kind: 'drag',
        path: [[170, 20], [120, 20], [90, 20]],
        expect: { x: 90, y: 0, startX: 0, Ngắn: 3, Giờ: 3, Đích: 90, Khóa: 1, say: 'Ngắn 3', list: '30,60,90' },
      },
      {
        kind: 'drag',
        path: [[170, 20], [100, 20], [40, 20]],
        expect: { x: 40, y: 0, startX: 0, Ngắn: 2, Giờ: 2, Đích: 40, Khóa: 1, say: 'Ngắn 2', list: '20,40' },
      },
      {
        kind: 'drag',
        path: [[170, 20], [80, 20], [10, 20]],
        expect: { x: 0, y: 0, startX: 0, Ngắn: 99, Giờ: 0, Đích: 10, Khóa: 1, Chọn: 0, say: 'Đặt lại', list: '' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Ngắn', 99], ['set', 'Chọn', 0], ['set', 'Giờ', 0], ['go', 0, 0], ['wipe', 'Dãy'], ['say', 'Sân đã sẵn']],
      [
        4,
        ['flag'],
        ['set', 'Giữ', 0],
        ['go', 170, 20],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Đích', ['pos']],
                        ['set', 'Khóa', 1],
                        ['send', 'Thả'],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [
        4,
        ['receive', 'Thả'],
        [
          'either',
          ['hoặc', ['<', ['var', 'Đích'], 20], ['>', ['var', 'Đích'], 150]],
          [['say', 'Đặt lại']],
          [['send', 'Tìm']],
        ],
      ],
      [
        0,
        ['receive', 'Tìm'],
        ['set', 'Loại', 0],
        [
          'repeat',
          2,
          [
            ['add', 'Loại', 1],
            ['go', 0, 0],
            ['set', 'Vế', ['-', 40, ['×', ['var', 'Loại'], 10]]],
            ['set', 'Lần', ['+', ['×', ['var', 'Loại'], 2], 2]],
            ['send', 'Thử'],
          ],
        ],
        [
          'either',
          ['>', ['var', 'Chọn'], 0],
          [
            ['go', 0, 0],
            ['wipe', 'Dãy'],
            ['set', 'Bước', 0],
            ['set', 'Vế', ['-', 40, ['×', ['var', 'Chọn'], 10]]],
            ['repeat', ['var', 'Ngắn'], [['dx', ['var', 'Vế']], ['add', 'Bước', 1], ['push', ['pos'], 'Dãy']]],
            ['say', ['join', 'Ngắn ', ['var', 'Ngắn']]],
          ],
          [['say', 'Chưa có đường']],
        ],
        ['send', 'Xong'],
      ],
      [
        0,
        ['receive', 'Thử'],
        ['set', 'Bước', 0],
        ['repeat', ['var', 'Lần'], [['if', ['<', ['pos'], ['var', 'Đích']], [['dx', ['var', 'Vế']], ['add', 'Bước', 1]]]]],
        [
          'if',
          ['=', ['pos'], ['var', 'Đích']],
          [['if', ['<', ['var', 'Bước'], ['var', 'Ngắn']], [['set', 'Ngắn', ['var', 'Bước']], ['set', 'Chọn', ['var', 'Loại']]]]],
        ],
      ],
      [1, ['receive', 'Xong'], ['wear', 'Hai']],
      [2, ['receive', 'Xong'], ['wear', 'Hai']],
      [3, ['receive', 'Xong'], ['set', 'Giờ', ['var', 'Ngắn']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '-' && r[1] === 40 && Array.isArray(r[2]) && Array.isArray(r[2][1]) && r[2][1][1] === 'Loại'),
      kind: 'variable',
      wrong: ['-', 20, ['×', ['var', 'Loại'], 10]],
    }),
    expect: { x: 90, y: 0, startX: 0, Ngắn: 3, Giờ: 3, Đích: 90, Khóa: 1, say: 'Ngắn 3', list: '30,60,90' },
    criteria: [
      'Đường tới đích được giữ lại',
      'Đường dài hơn bị bỏ',
      'Phát lại đúng số bước ngắn',
      'Đường ngắn nhất · gãy bước cuối',
      'Đổi mốc 40 thành 20 để bước lớn còn 10.',
    ],
    hint: 'Gãy bước lớn:Đổi mốc 40 thành 20.',
    printBreak: { 3: 3 },
  },
  {
    id: 'S061',
    pixar: [['mam-cay', 'ong', '@nuoc', '@hoa'], 'khu-vuon'],
    actors: ['Mầm cây', 'Ong', 'Giọt nước', 'Hoa'],
    positions: [[-20, -30], [110, 50], [-110, 70], [60, -20]],
    sizes: [36, 36, 80, 80],
    layers: [4, 3, 2, 1],
    vars: ['Giọt'],
    dragActor: 2,
    guide: 'Chạm giọt nước. Lần đầu chưa phải giọt cuối. Chạm lần nữa thì mầm đổi dáng và hoa hé. Chạm mầm thì chưa phải giọt.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }],
        expect: { wear: 2, Giọt: 2, startX: -20, say: 'Hoa hé' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { wear: 1, Giọt: 1, startX: -20, say: 'Chưa đủ' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { wear: 1, Giọt: 0, startX: -20, say: 'Chưa phải giọt' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Giọt', 0], ['wear', 'Một'], ['say', 'Chờ giọt']],
      [
        2,
        ['click'],
        ['add', 'Giọt', 1],
        ['either', ['>', ['var', 'Giọt'], 1], [['send', 'Nở']], [['say', 'Chưa đủ']]],
      ],
      [0, ['click'], ['say', 'Chưa phải giọt']],
      [0, ['receive', 'Nở'], ['wear', 'Hai'], ['say', 'Hoa hé']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'wear' && r[1] === 'Hai'),
      kind: 'variable',
      wrong: ['wear', 'Một'],
    }),
    expect: { wear: 2, Giọt: 2, startX: -20, say: 'Hoa hé' },
    criteria: [
      'Mầm đổi dáng khi ngấm nước',
      'Chỉ giọt cuối mới làm hoa hé',
      'Chạm sớm thì báo chưa đủ',
      'Sau cơn mưa · giữ dáng cũ',
      'Để Mầm ở dáng Một rồi xem Hoa còn hé không.',
    ],
    hint: 'Giữ dáng cũ:Đổi dáng Mầm từ Hai về Một.',
  },
  {
    id: 'S067',
    pixar: [['den', 'cu', '@dem'], 'thanh-pho-dem'],
    actors: ['Đèn', 'Cú', 'Cửa trăng'],
    positions: [[-40, 10], [90, 40], [160, 10]],
    sizes: [36, 36, 55],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Lời'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Đèn một lần. Cảnh chuyển đêm, Đèn tắt dáng và Cửa trăng mở. Lần bấm thứ hai không cộng thêm lời.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Lời', 0], ['back', 'Ngày'], ['go', -40, 10], ['say', 'Đêm chưa tắt']],
      [
        0,
        ['click'],
        ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['back', 'Đêm'], ['wear', 'Hai'], ['add', 'Lời', 1], ['send', 'Im']]],
      ],
      [1, ['receive', 'Im'], ['say', 'Chúc ngủ ngon']],
      [2, ['receive', 'Im'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Khóa' && r[2] === 1),
      kind: 'omit',
    }),
    expect: { back: 2, Lời: 1, Khóa: 1, say: 'Chúc ngủ ngon' },
    criteria: [
      'Phông chuyển sang đêm',
      'Chỉ một lời được cộng',
      'Cửa trăng mở theo đèn',
      'Đêm yên · bấm trùng cộng lời',
      'Bỏ chốt khóa để lần bấm thứ hai cộng thêm lời.',
    ],
    hint: 'Bấm trùng cộng lời:Bỏ khối đặt Khóa thành 1.',
  },
  {
    id: 'S074',
    pixar: [['chim-se', 'buom', '@moc'], 'dong-co'],
    actors: ['Chim sẻ', 'Bướm', 'Mốc vàng'],
    positions: [[-50, 40], [70, -20], [0, -10]],
    sizes: [36, 36, 130],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cỡ', 'Gần', 'Mốc', 'Lệch', 'Giữ'],
    hiddenVars: ['Khóa', 'Lệch', 'Giữ'],
    dragActor: 2,
    guide: 'Kéo mốc chân trời rồi thả. Chim sẻ đứng ở y 100. Càng cao hơn mốc thì càng nhỏ. Thả mốc ngang chim sẻ thì hai bạn cùng cỡ. Thả quá cao thì không tính.',
    gestures: [
      {
        kind: 'drag',
        path: [[0, -10], [0, 20], [0, 60]],
        expect: { x: -50, y: 100, startX: -50, Cỡ: 60, Gần: 100, Mốc: 60, Lệch: 40, Khóa: 1, say: 'Xa nhỏ hơn' },
      },
      {
        kind: 'drag',
        path: [[0, -10], [0, 50], [0, 100]],
        expect: { x: -50, y: 100, startX: -50, Cỡ: 100, Gần: 100, Mốc: 100, Lệch: 0, Khóa: 1, say: 'Ngang hàng' },
      },
      {
        kind: 'drag',
        path: [[0, -10], [0, 80], [0, 160]],
        expect: { x: -50, y: 40, startX: -50, Cỡ: 0, Gần: 0, Mốc: 160, Khóa: 1, say: 'Quá cao' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Cỡ', 0], ['set', 'Gần', 0], ['go', -50, 40], ['say', 'Kéo chân trời']],
      [
        2,
        ['flag'],
        ['set', 'Giữ', 0],
        ['go', 0, -10],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Mốc', ['height']],
                        ['set', 'Khóa', 1],
                        [
                          'either',
                          ['<', ['var', 'Mốc'], 10],
                          [['say', 'Dưới đất']],
                          [
                            [
                              'either',
                              ['>', ['var', 'Mốc'], 130],
                              [['say', 'Quá cao']],
                              [
                                ['send', 'Gần'],
                                ['either', ['<', ['var', 'Cỡ'], ['var', 'Gần']], [['say', 'Xa nhỏ hơn']], [['say', 'Ngang hàng']]],
                              ],
                            ],
                          ],
                        ],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [
        0,
        ['receive', 'Gần'],
        ['go', -50, 100],
        ['set', 'Lệch', ['-', 100, ['var', 'Mốc']]],
        ['set', 'Cỡ', ['-', 100, ['var', 'Lệch']]],
        ['size', ['var', 'Cỡ']],
      ],
      [
        1,
        ['receive', 'Gần'],
        ['go', 70, 40],
        ['set', 'Gần', 100],
        ['size', ['var', 'Gần']],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Lệch'),
      kind: 'variable',
      wrong: ['set', 'Lệch', 0],
    }),
    expect: { x: -50, y: 100, startX: -50, Cỡ: 60, Gần: 100, Mốc: 60, Lệch: 40, Khóa: 1, say: 'Xa nhỏ hơn' },
    criteria: [
      'Chim sẻ đứng cao hơn đường chân trời',
      'Cỡ giảm theo độ cao',
      'Bướm ở gần giữ cỡ lớn',
      'Xa và gần · kéo về cùng hàng',
      'Đưa độ lệch về 0 để hai bạn ngang hàng và cùng cỡ.',
    ],
    hint: 'Kéo về cùng hàng:Đổi độ lệch thành 0.',
  },
  {
    id: 'S083',
    pixar: [['den', 'cu', 'ban-nho', '@sach'], 'thu-vien'],
    actors: ['Đèn', 'Cú', 'Bạn nhỏ', 'Sách'],
    positions: [[-80, 30], [40, 50], [130, -20], [-10, -40]],
    sizes: [36, 36, 36, 80],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Chỗ', 'Dòng', 'Sẵn'],
    hiddenVars: ['Khóa', 'Sẵn'],
    lists: { Dãy: ['Mưa', 'Nắng', 'Gió'] },
    guide: 'Bấm Đèn một lần. Sách mở đúng một dòng rồi Đèn tắt nhưng giữ chỗ. Lần bấm sau không nhảy sang dòng kế.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Chỗ', 0], ['wear', 'Một'], ['go', -80, 30], ['say', 'Đèn còn tắt']],
      [
        0,
        ['click'],
        [
          'if',
          ['=', ['var', 'Khóa'], 0],
          [
            ['set', 'Khóa', 1],
            ['wear', 'Hai'],
            ['set', 'Sẵn', ['length', 'Dãy']],
            ['either', ['=', ['item', 1, 'Dãy'], 'Mưa'], [['set', 'Dòng', 'Mưa']], [['set', 'Dòng', 'Thiếu']]],
            ['either', ['=', ['item', 2, 'Dãy'], 'Nắng'], [['set', 'Sẵn', 2]], [['set', 'Sẵn', 0]]],
            ['either', ['=', ['item', 3, 'Dãy'], 'Gió'], [['set', 'Sẵn', 3]], [['set', 'Sẵn', 0]]],
            ['add', 'Chỗ', 1],
            ['set', 'Dòng', ['item', ['var', 'Chỗ'], 'Dãy']],
            ['say', ['var', 'Dòng']],
            ['wear', 'Một'],
            ['send', 'Đọc'],
          ],
        ],
      ],
      [1, ['receive', 'Đọc'], ['say', ['var', 'Dòng']]],
      [2, ['receive', 'Đọc'], ['wear', 'Hai']],
      [3, ['flag'], ['wear', 'Một']],
      [3, ['receive', 'Đọc'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Khóa' && r[2] === 1),
      kind: 'omit',
    }),
    expect: { Chỗ: 1, Khóa: 1, Dòng: 'Mưa', say: 'Mưa', wear: 1 },
    criteria: [
      'Chỉ đọc dòng đang dở',
      'Tắt đèn vẫn giữ chỗ',
      'Cú nhắc lại đúng dòng',
      'Chuyện dưới đèn · mất chốt chỗ',
      'Bỏ chốt khóa để lần bấm thứ hai nhảy sang dòng Nắng.',
    ],
    hint: 'Mất chốt chỗ:Bỏ khối đặt Khóa thành 1.',
  },
  {
    id: 'S093',
    pixar: [['mam-cay', 'ban-nho', 'dong-ho', 'the-so', '@sach'], 'trang-trai'],
    actors: ['Mầm cây', 'Bạn nhỏ', 'Đồng hồ', 'Thẻ số', 'Sách'],
    positions: [[-40, -20], [90, -40], [160, 80], [-160, 80], [20, -60]],
    sizes: [36, 36, 36, 36, 80],
    layers: [5, 3, 2, 4, 1],
    vars: ['Khóa', 'Ngày', 'Cao', 'Nụ', 'Giờ', 'Số', 'Mốc'],
    hiddenVars: ['Khóa', 'Mốc'],
    lists: { Dãy: [] },
    guide: 'Bấm Mầm để ghi năm ngày. Mỗi ngày cao thêm 2. Qua mốc 6 thì đổi dáng nụ, ghi vào sổ rồi lật về nụ và đọc đúng ngày ra nụ đầu.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Ngày', 0], ['set', 'Cao', 0], ['set', 'Nụ', 0], ['set', 'Mốc', 6], ['wipe', 'Dãy'], ['go', -40, -20], ['say', 'Vườn đã sẵn']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Ngày']]]],
      [
        0,
        ['receive', 'Ngày'],
        ...dayMark(),
        ...dayMark(),
        ...dayMark(),
        ...dayMark(),
        ...dayMark(),
        ['wear', 'Một'],
        ['say', ['join', 'Nụ ngày ', ['var', 'Nụ']]],
        ['send', 'Ghi'],
      ],
      [1, ['receive', 'Ghi'], ['wear', 'Hai']],
      [2, ['receive', 'Ghi'], ['set', 'Giờ', ['var', 'Ngày']]],
      [3, ['receive', 'Ghi'], ['set', 'Số', ['var', 'Cao']]],
      [4, ['receive', 'Ghi'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Mốc' && r[2] === 6),
      kind: 'variable',
      wrong: ['set', 'Mốc', 8],
    }),
    expect: { Ngày: 5, Cao: 10, Nụ: 3, Giờ: 5, Số: 10, say: 'Nụ ngày 3', wear: 1, list: '2,4,6,8,10' },
    criteria: [
      'Năm ngày đều được ghi',
      'Nụ đầu rơi đúng ngày qua mốc',
      'Lật về dáng nụ sau khi lưu',
      'Nhật ký lớn lên · dời mốc nụ',
      'Đổi mốc thành 8.',
    ],
    hint: 'Dời mốc nụ:Đổi Mốc từ 6 thành 8.',
    printBreak: { 2: 9 },
  },
  {
    id: 'S111',
    music: true,
    pixar: [['chuong', 'dong-ho', '@truong'], 'lop-hoc'],
    actors: ['Chuông', 'Đồng hồ', 'Trường học'],
    positions: [[-70, 30], [40, 50], [140, -20]],
    sizes: [36, 36, 60],
    layers: [3, 2, 1],
    vars: ['Mốc', 'Giờ'],
    hiddenVars: ['Mốc'],
    guide: 'Bấm Đồng hồ tám lần để kim tới giờ 8, rồi bấm Chuông. Bấm bảy lần hoặc chưa bấm thì chuông chưa tới. Đúng giờ thì chỉ một hồi, mốc khóa lại.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 0 }],
        expect: { Giờ: 8, Mốc: 0, notes: 1, say: 'Một hồi' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Giờ: 0, Mốc: 8, notes: 0, say: 'Chưa tới' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 0 }],
        expect: { Giờ: 7, Mốc: 8, notes: 0, say: 'Chưa tới' },
      },
    ],
    scripts: [
      [2, ['flag'], ['set', 'Mốc', 8], ['say', 'Lớp chưa vào']],
      [1, ['flag'], ['set', 'Giờ', 0]],
      [1, ['click'], ['add', 'Giờ', 1]],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Giờ'], ['var', 'Mốc']],
          [['note', 72, 0.25], ['say', 'Một hồi'], ['set', 'Mốc', 0]],
          [['say', 'Chưa tới']],
        ],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Mốc' && r[2] === 8),
      kind: 'variable',
      wrong: ['set', 'Mốc', 9],
    }),
    expect: { Giờ: 8, Mốc: 0, notes: 1, say: 'Một hồi' },
    criteria: [
      'Kim đứng ở giờ vào lớp',
      'Chuông chỉ kêu khi chạm mốc',
      'Cả lớp nghe một hồi',
      'Gọi giờ học · dời kim khỏi mốc',
      'Đổi mốc giờ từ 8 thành 9 để đúng tám lần bấm vẫn chưa tới.',
    ],
    hint: 'Dời kim khỏi mốc:Đổi mốc giờ từ 8 thành 9.',
  },
  {
    id: 'S117',
    music: true,
    pixar: [['not-nhac', 'cu'], 'phong-nhac'],
    actors: ['Nốt nhạc', 'Cú'],
    positions: [[-40, 20], [90, 30]],
    sizes: [36, 36],
    layers: [2, 1],
    vars: ['Khóa', 'Ngân'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Nốt nhạc. Nốt 60 và 64 ngân ngắn. Riêng nốt 67 cuối câu ngân một nhịp, rồi Cú nhắc lại nốt đó.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Ngân', 0], ['say', 'Nghe câu']],
      [
        0,
        ['click'],
        ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Câu']]],
      ],
      [
        0,
        ['receive', 'Câu'],
        ['note', 60, 0.25],
        ['note', 64, 0.25],
        ['set', 'Ngân', 1],
        ['note', 67, ['var', 'Ngân']],
        ['either', ['>', ['var', 'Ngân'], 0.5], [['send', 'Nhắc']], [['say', 'Ngắn']]],
      ],
      [1, ['receive', 'Nhắc'], ['note', 67, 1], ['say', 'Nốt ngân']],
      [1, ['flag'], ['go', 90, 30]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Ngân' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Ngân', 0.25],
    }),
    expect: { notes: 4, Ngân: 1, Khóa: 1, say: 'Nốt ngân' },
    criteria: [
      'Hai nốt đầu ngắn hơn nốt cuối',
      'Nốt cuối ngân đủ một nhịp',
      'Cú nhắc lại nốt ngân',
      'Một nốt nhớ lâu · rút nốt ngân',
      'Đổi độ ngân cuối từ 1 xuống 0,25.',
    ],
    hint: 'Rút nốt ngân:Đổi Ngân từ 1 thành 0,25.',
  },
  {
    id: 'S124',
    music: true,
    pixar: [['ban-nho', 'tho', '@trong-nhac'], 'san-khau-nhac'],
    actors: ['Bạn nhỏ', 'Thỏ', 'Trống'],
    positions: [[-90, -10], [70, -10], [0, 40]],
    sizes: [36, 36, 80],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Phách', 'Nhẹ'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Trống để chọn số phách. Hai phách thì chân trái và chân phải bước rồi khép. Một phách thì ô cụt. Chưa chọn thì chưa bước.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: { x: -90, startX: -90, other: 70, Phách: 2, Nhẹ: 2, Khóa: 1, notes: 4, say: 'Khép chân', tempo: 120 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 0 }],
        expect: { x: -90, startX: -90, other: 94, Phách: 1, Nhẹ: 1, Khóa: 1, notes: 2, say: 'Ô cụt', tempo: 120 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { x: -90, startX: -90, other: 70, Phách: 0, Nhẹ: 0, Khóa: 0, notes: 0, say: 'Chưa chọn' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Phách', 0], ['set', 'Nhẹ', 0], ['go', -90, -10], ['say', 'Chọn nhịp']],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Phách'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['tempo', 120], ['send', 'Nhịp']]]],
        ],
      ],
      [
        0,
        ['receive', 'Nhịp'],
        ['repeat', ['var', 'Phách'], [['note', 60, 0.25], ['dx', 30], ['send', 'Nhẹ']]],
        ['go', -90, -10],
        ['either', ['=', ['var', 'Phách'], 2], [['send', 'Khép'], ['say', 'Khép chân']], [['say', 'Ô cụt']]],
      ],
      [1, ['flag'], ['go', 70, -10]],
      [1, ['receive', 'Nhẹ'], ['note', 67, 0.25], ['dx', 24], ['add', 'Nhẹ', 1]],
      [1, ['receive', 'Khép'], ['go', 70, -10]],
      [2, ['flag'], ['wear', 'Một'], ['go', 0, 40]],
      [2, ['click'], ['add', 'Phách', 1]],
      [2, ['receive', 'Nhẹ'], ['wear', 'Hai']],
      [2, ['receive', 'Khép'], ['wear', 'Một']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '=' && r[2] === 2),
      kind: 'variable',
      wrong: ['=', ['var', 'Phách'], 3],
    }),
    expect: { x: -90, startX: -90, other: 70, Phách: 2, Nhẹ: 2, Khóa: 1, notes: 4, say: 'Khép chân', tempo: 120 },
    criteria: [
      'Phách mạnh thuộc chân trái',
      'Phách nhẹ thuộc chân phải',
      'Hai bạn khép chân cuối ô',
      'Bước theo nhịp · bớt một phách',
      'Đổi mốc khép chân từ 2 thành 3 để hai phách bị coi là ô cụt.',
    ],
    hint: 'Bớt một phách:Đổi mốc khép chân từ 2 thành 3.',
  },
  {
    id: 'S133',
    music: true,
    pixar: [['not-nhac', 'chim-se', 'the-so', '@sach'], 'thu-vien'],
    actors: ['Nốt nhạc', 'Chim sẻ', 'Thẻ số', 'Sách'],
    positions: [[-50, 10], [80, 40], [-150, 80], [20, -40]],
    sizes: [36, 36, 36, 70],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Chỗ', 'Đảo', 'Nốt', 'Đầu', 'Đuôi', 'Số', 'Lần', 'Giữ'],
    hiddenVars: ['Khóa', 'Lần', 'Giữ'],
    dragActor: 3,
    lists: { Dãy: [60, 64, 67, 72] },
    guide: 'Kéo Sách sang trái. Kéo xa thì đọc đủ bốn nốt từ cuối về đầu và chim hót. Kéo ngắn thì sai đuôi. Kéo sang phải thì chưa tính.',
    gestures: [
      {
        kind: 'drag',
        path: [[20, -40], [-20, -40], [-100, -40]],
        expect: { Đầu: 72, Đuôi: 60, Đảo: 4, Số: 4, Lần: 4, notes: 4, say: 'Hót ngược', tempo: 108, list: '60,64,67,72', Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[20, -40], [0, -40], [-40, -40]],
        expect: { Đầu: 72, Đuôi: 67, Đảo: 2, Số: 0, Lần: 2, notes: 2, say: 'Sai đuôi', tempo: 108, list: '60,64,67,72', Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[20, -40], [40, -40], [80, -40]],
        expect: { Đầu: 0, Đuôi: 0, Đảo: 0, Số: 0, Lần: 0, notes: 0, say: 'Chưa kéo', Khóa: 1, list: '60,64,67,72' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Đảo', 0], ['set', 'Đầu', 0], ['set', 'Đuôi', 0], ['set', 'Lần', 0], ['set', 'Số', 0], ['say', 'Sách đang mở']],
      [
        0,
        ['receive', 'Lùi'],
        ['set', 'Chỗ', 4],
        ['tempo', 108],
        [
          'repeat',
          ['var', 'Lần'],
          [
            ['set', 'Nốt', ['item', ['var', 'Chỗ'], 'Dãy']],
            ['note', ['var', 'Nốt'], 0.25],
            ['if', ['=', ['var', 'Đảo'], 0], [['set', 'Đầu', ['var', 'Nốt']]]],
            ['set', 'Đuôi', ['var', 'Nốt']],
            ['add', 'Đảo', 1],
            ['add', 'Chỗ', -1],
          ],
        ],
        [
          'either',
          ['=', ['var', 'Đầu'], 72],
          [['either', ['=', ['var', 'Đuôi'], 60], [['say', 'Câu đảo'], ['send', 'Hót']], [['say', 'Sai đuôi']]]],
          [['say', 'Sai đầu']],
        ],
      ],
      [1, ['flag'], ['go', 80, 40]],
      [1, ['receive', 'Hót'], ['say', 'Hót ngược']],
      [2, ['flag'], ['go', -150, 80]],
      [2, ['receive', 'Hót'], ['set', 'Số', ['var', 'Đảo']]],
      [
        3,
        ['flag'],
        ['set', 'Giữ', 0],
        ['wear', 'Một'],
        ['go', 20, -40],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Khóa', 1],
                        [
                          'either',
                          ['>', ['pos'], 0],
                          [['say', 'Chưa kéo']],
                          [
                            [
                              'either',
                              ['>', ['pos'], -60],
                              [['set', 'Lần', 2], ['send', 'Lùi']],
                              [['set', 'Lần', 4], ['send', 'Lùi']],
                            ],
                          ],
                        ],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [3, ['receive', 'Hót'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'add' && r[1] === 'Chỗ' && r[2] === -1),
      kind: 'variable',
      wrong: ['add', 'Chỗ', 0],
    }),
    expect: { Đầu: 72, Đuôi: 60, Đảo: 4, Số: 4, Lần: 4, notes: 4, say: 'Hót ngược', tempo: 108, list: '60,64,67,72', Khóa: 1 },
    criteria: [
      'Đọc bắt đầu từ nốt cuối sách',
      'Nốt kết của câu đảo là nốt đầu sách',
      'Chim hót khi câu đảo đủ',
      'Mảnh nhạc ngược · đứng yên chỗ đọc',
      'Giữ chỗ đọc không lùi để bốn lần cùng một nốt.',
    ],
    hint: 'Đứng yên chỗ đọc:Đổi bước lùi từ trừ 1 thành cộng 0.',
    dense: true,
  },
  {
    id: 'S143',
    music: true,
    pixar: [['not-nhac', 'chim-se', 'the-so', 'dong-ho', 'ro-bot-nho'], 'phong-nhac'],
    actors: ['Nốt nhạc', 'Chim sẻ', 'Thẻ số', 'Đồng hồ', 'Rô-bốt'],
    positions: [[-30, 0], [90, 40], [-160, 90], [150, 90], [130, -50]],
    sizes: [36, 36, 36, 36, 36],
    layers: [5, 4, 2, 3, 1],
    vars: ['Khóa', 'Gốc', 'Dịch', 'Đầu', 'Tìm', 'Khớp', 'Nốt', 'Giờ', 'Số'],
    hiddenVars: ['Khóa', 'Dịch', 'Nốt'],
    lists: { Dãy: [] },
    guide: 'Bấm Thẻ số để chọn độ dịch, rồi bấm Nốt nhạc. Hai lần là độ dịch 2, nốt đầu về 60 và hai nốt mở đầu trùng. Một lần thì lệch. Chưa chọn thì chưa nghe.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: { Gốc: 60, Dịch: 2, Tìm: 2, Khớp: 60, Số: 2, Giờ: 2, notes: 5, say: 'Hai nốt đầu', list: '62,66,69', tempo: 120 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 0 }],
        expect: { Gốc: 60, Dịch: 1, Tìm: 0, Khớp: 62, Số: 0, Giờ: 0, notes: 5, say: 'Lệch', list: '62,66,69', tempo: 120 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Gốc: 60, Dịch: 0, Tìm: 0, notes: 0, say: 'Chưa chọn', list: '62,66,69' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Gốc', 60], ['set', 'Dịch', 0], ['set', 'Tìm', 0], ['set', 'Số', 0], ['set', 'Giờ', 0], ['wipe', 'Dãy'], ['push', 62, 'Dãy'], ['push', 66, 'Dãy'], ['push', 69, 'Dãy'], ['say', 'Câu đã nâng']],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Dịch'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['tempo', 120], ['send', 'Tìm']]]],
        ],
      ],
      [
        0,
        ['receive', 'Tìm'],
        ['set', 'Nốt', ['item', 1, 'Dãy']],
        ['note', ['var', 'Nốt'], 0.25],
        ['set', 'Nốt', ['item', 2, 'Dãy']],
        ['note', ['var', 'Nốt'], 0.25],
        ['set', 'Nốt', ['item', 3, 'Dãy']],
        ['note', ['var', 'Nốt'], 0.25],
        ['set', 'Đầu', ['-', ['item', 1, 'Dãy'], ['var', 'Dịch']]],
        ['if', ['=', ['var', 'Đầu'], ['var', 'Gốc']], [['set', 'Tìm', ['var', 'Dịch']]]],
        ['set', 'Khớp', ['-', ['item', 1, 'Dãy'], ['var', 'Tìm']]],
        ['note', ['var', 'Khớp'], 0.25],
        ['note', ['var', 'Gốc'], 0.25],
        ['either', ['=', ['var', 'Khớp'], ['var', 'Gốc']], [['send', 'Xong']], [['say', 'Lệch']]],
      ],
      [2, ['click'], ['add', 'Dịch', 1], ['say', ['join', 'Độ ', ['var', 'Dịch']]]],
      [1, ['flag'], ['go', 90, 40]],
      [1, ['receive', 'Xong'], ['say', 'Hai nốt đầu']],
      [2, ['receive', 'Xong'], ['set', 'Số', ['var', 'Tìm']]],
      [3, ['receive', 'Xong'], ['set', 'Giờ', ['var', 'Tìm']]],
      [4, ['flag'], ['go', 130, -50]],
      [4, ['receive', 'Xong'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Gốc' && r[2] === 60),
      kind: 'variable',
      wrong: ['set', 'Gốc', 58],
    }),
    expect: { Gốc: 60, Tìm: 2, Khớp: 60, Số: 2, Giờ: 2, notes: 5, say: 'Hai nốt đầu', list: '62,66,69', tempo: 120 },
    criteria: [
      'Câu nâng được nghe trước khi dò',
      'Độ dịch đưa nốt đầu về gốc 60',
      'Hai nốt mở đầu vang trùng nhau',
      'Tìm âm gốc · đổi nốt mở đầu',
      'Đổi nốt gốc từ 60 thành 58 để không độ dịch nào khớp.',
    ],
    hint: 'Đổi nốt mở đầu:Đổi Gốc từ 60 thành 58.',
    printBreak: { 2: 8 },
  },
  {
    id: 'S161',
    pen: true,
    pixar: [['but-ve', 'ban-nho', '@moc'], 'bang-lop-hoc'],
    actors: ['Bút vẽ', 'Bạn nhỏ', 'Mốc vàng'],
    positions: [[-80, 20], [40, -30], [0, 20]],
    sizes: [36, 36, 140],
    layers: [3, 2, 1],
    vars: ['Khóa'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bút vẽ. Kẻ ngang từ tay trái tới mốc vàng, rồi gấp thẳng lên. Nét dừng phía trên tay bạn.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['go', -80, 20]],
      [
        0,
        ['click'],
        ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['down'], ['go', 0, 20], ['go', 0, 60], ['say', 'Phía trên']]],
      ],
      [1, ['flag'], ['say', 'Chạm mốc']],
      [2, ['flag'], ['go', 0, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'go' && r[2] === 60),
      kind: 'variable',
      wrong: ['go', 0, 20],
    }),
    expect: { x: 0, y: 60, startX: -80, Khóa: 1, say: 'Phía trên' },
    criteria: [
      'Nét ngang chạm mốc vàng',
      'Nét gấp đi lên',
      'Điểm cuối cao hơn tay bạn',
      'Nét gấp · gấp xuống',
      'Đưa điểm cuối từ y 60 về y 20.',
    ],
    hint: 'Gấp xuống:Đổi điểm cuối từ y 60 thành y 20.',
  },
  {
    id: 'S168',
    pen: true,
    pixar: [['but-ve', 'ro-bot-nho', 'the-so'], 'phong-thi-nghiem'],
    actors: ['Bút vẽ', 'Rô-bốt', 'Thẻ số'],
    positions: [[-60, 40], [120, -40], [-150, 90]],
    sizes: [36, 36, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cạnh', 'Số'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bút vẽ. Vẽ bốn cạnh dài 50, mỗi cạnh xong quay đúng một góc vuông. Bút khép ô tại chỗ xuất phát.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Cạnh', 0], ['clear'], ['up'], ['dir', 90], ['go', -60, 40], ['say', 'Bấm cạnh']],
      [
        0,
        ['click'],
        ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Vẽ']]],
      ],
      [0, ['receive', 'Vẽ'], ['down'], ['repeat', 4, [['move', 50], ['turn', 90], ['add', 'Cạnh', 1]]], ['send', 'Khép']],
      [1, ['flag'], ['go', 120, -40]],
      [1, ['receive', 'Khép'], ['say', 'Khép ô']],
      [2, ['flag'], ['go', -150, 90]],
      [2, ['receive', 'Khép'], ['set', 'Số', ['var', 'Cạnh']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'turn' && r[1] === 90),
      kind: 'variable',
      wrong: ['turn', 0],
    }),
    expect: { x: -60, y: 40, startX: -60, lines: 4, Cạnh: 4, Số: 4, say: 'Khép ô', dir: 90 },
    criteria: [
      'Bốn cạnh dài bằng nhau',
      'Mỗi góc là một góc vuông',
      'Bút trở lại điểm xuất phát',
      'Một ô · bỏ góc vuông',
      'Đổi góc quay từ 90 độ thành 0 độ.',
    ],
    hint: 'Bỏ góc vuông:Đổi góc quay từ 90 thành 0.',
  },
  {
    id: 'S174',
    pen: true,
    pixar: [['but-ve', 'ech', '@bac'], 'duong-den-truong'],
    actors: ['Bút vẽ', 'Ếch', 'Cầu thang'],
    positions: [[-40, -80], [110, 30], [160, -120]],
    sizes: [36, 36, 32],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cao', 'Bậc', 'Đoạn'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Cầu thang để chọn số bậc, rồi bấm Bút vẽ. Bốn bậc thì mỗi đoạn 30 và chạm ngưỡng. Ba bậc thì khác. Chưa chọn thì chưa vẽ.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: { x: 24, y: 40, startX: -40, Cao: 120, Bậc: 4, Đoạn: 30, Khóa: 1, lines: 8, say: 'Chạm ngưỡng' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: { x: 8, y: 40, startX: -40, Cao: 120, Bậc: 3, Đoạn: 40, Khóa: 1, lines: 6, say: 'Bậc khác' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { x: -40, y: -80, startX: -40, Cao: 120, Bậc: 0, Đoạn: 0, Khóa: 0, lines: 0, say: 'Chưa chọn' },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Cao', 120], ['set', 'Bậc', 0], ['set', 'Đoạn', 0], ['clear'], ['up'], ['dir', 90], ['go', -40, -80], ['say', 'Chọn bậc']],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Bậc'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Bậc']]]],
        ],
      ],
      [
        0,
        ['receive', 'Bậc'],
        ['set', 'Đoạn', ['/', ['var', 'Cao'], ['var', 'Bậc']]],
        ['width', 5],
        ['down'],
        ['repeat', ['var', 'Bậc'], [['dir', 0], ['move', ['var', 'Đoạn']], ['dir', 90], ['move', 16]]],
        ['up'],
        [
          'either',
          ['=', ['var', 'Bậc'], 4],
          [['either', ['=', ['height'], 40], [['send', 'Tới']], [['say', 'Hụt']]]],
          [['say', 'Bậc khác']],
        ],
      ],
      [1, ['flag'], ['go', 110, 30]],
      [1, ['receive', 'Tới'], ['say', 'Chạm ngưỡng']],
      [2, ['flag'], ['go', 160, -120]],
      [2, ['click'], ['add', 'Bậc', 1]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Cao' && r[2] === 120),
      kind: 'variable',
      wrong: ['set', 'Cao', 90],
    }),
    expect: { x: 24, y: 40, startX: -40, Cao: 120, Bậc: 4, Đoạn: 30, lines: 8, say: 'Chạm ngưỡng' },
    criteria: [
      'Chiều cao được chia đều cho số bậc',
      'Mỗi đoạn đứng dài bằng nhau',
      'Bậc cuối chạm ngưỡng cửa',
      'Bậc cửa · hạ chiều cao',
      'Đổi chiều cao từ 120 thành 90 để bậc cuối không chạm ngưỡng.',
    ],
    hint: 'Hạ chiều cao:Đổi Cao từ 120 thành 90.',
  },
  {
    id: 'S183',
    pen: true,
    pixar: [['but-ve', 'buom', '@moc', 'the-so'], 'dong-co'],
    actors: ['Bút vẽ', 'Bướm', 'Mốc vàng', 'Thẻ số'],
    positions: [[0, 0], [120, 40], [0, -80], [-150, 90]],
    sizes: [36, 36, 120, 36],
    layers: [4, 3, 1, 2],
    vars: ['Khóa', 'Phải', 'Trái', 'Trên', 'Dưới', 'Ngang', 'Dọc', 'Lệch', 'Số', 'Giữ'],
    hiddenVars: ['Khóa', 'Giữ'],
    dragActor: 2,
    guide: 'Kéo Mốc vàng sang phải. Thả ở x 60 thì hai đầu ngang cân và vẽ hai thanh chéo. Thả ở x 40 thì lệch ngang. Thả sát trục thì chưa kéo.',
    gestures: [
      {
        kind: 'drag',
        path: [[0, -80], [30, -80], [60, -80]],
        expect: { x: 50, y: -30, startX: 0, Ngang: 0, Dọc: 40, Lệch: 2, Số: 2, lines: 4, say: 'Hai thanh', Phải: 60, Trái: 60, Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[0, -80], [20, -80], [40, -80]],
        expect: { x: 0, y: 80, startX: 0, Ngang: -20, Dọc: 40, Lệch: 0, Số: 0, lines: 2, say: 'Lệch ngang', Phải: 40, Trái: 60, Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[0, -80], [0, -40], [0, -20]],
        expect: { x: 0, y: 0, startX: 0, Lệch: 0, Số: 0, lines: 0, say: 'Chưa kéo', Phải: 0, Khóa: 1 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Lệch', 0], ['set', 'Phải', 0], ['set', 'Số', 0], ['clear'], ['up'], ['go', 0, 0], ['say', 'Kéo tâm']],
      [
        0,
        ['receive', 'Kéo'],
        ['width', 4],
        ['up'],
        ['go', -60, 0],
        ['down'],
        ['go', 60, 0],
        ['up'],
        ['set', 'Trái', 60],
        ['go', 0, -40],
        ['down'],
        ['go', 0, 80],
        ['up'],
        ['set', 'Trên', 80],
        ['set', 'Dưới', 40],
        ['set', 'Ngang', ['-', ['var', 'Phải'], ['var', 'Trái']]],
        ['set', 'Dọc', ['-', ['var', 'Trên'], ['var', 'Dưới']]],
        ['either', ['=', ['var', 'Ngang'], 0], [['either', ['>', ['var', 'Dọc'], 0], [['send', 'Chéo']], [['say', 'Thiếu chéo']]]], [['say', 'Lệch ngang']]],
      ],
      [3, ['receive', 'Hiện'], ['set', 'Số', ['var', 'Lệch']]],
      [1, ['receive', 'Hiện'], ['say', 'Hai thanh']],
      [3, ['flag'], ['go', -150, 90]],
      [
        0,
        ['receive', 'Chéo'],
        ['up'],
        ['go', -50, -30],
        ['down'],
        ['go', 50, 30],
        ['up'],
        ['go', -50, 30],
        ['down'],
        ['go', 50, -30],
        ['up'],
        ['set', 'Lệch', 2],
        ['send', 'Hiện'],
      ],
      [
        2,
        ['flag'],
        ['set', 'Giữ', 0],
        ['go', 0, -80],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Khóa', 1],
                        ['set', 'Phải', ['pos']],
                        ['either', ['<', ['pos'], 20], [['say', 'Chưa kéo']], [['send', 'Kéo']]],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Trái' && r[2] === 60),
      kind: 'variable',
      wrong: ['set', 'Trái', 50],
    }),
    expect: { x: 50, y: -30, startX: 0, Ngang: 0, Dọc: 40, Lệch: 2, Số: 2, lines: 4, say: 'Hai thanh', Phải: 60, Trái: 60, Khóa: 1 },
    criteria: [
      'Hai đầu ngang cách tâm bằng nhau',
      'Hai đầu dọc cách tâm khác nhau',
      'Cả hai thanh chéo được vẽ',
      'Diều giấy · lệch một đầu ngang',
      'Đổi đầu trái từ 60 thành 50 để thanh ngang mất cân.',
    ],
    hint: 'Lệch một đầu ngang:Đổi Trái từ 60 thành 50.',
    dense: true,
  },
  {
    id: 'S193',
    pen: true,
    pixar: [['but-ve', 'ong', '@hoa', 'the-so', 'dong-ho'], 'khu-vuon'],
    actors: ['Bút vẽ', 'Ong', 'Hoa', 'Thẻ số', 'Đồng hồ'],
    positions: [[0, 0], [130, 50], [-130, -30], [-150, 100], [150, 100]],
    sizes: [36, 36, 70, 36, 36],
    layers: [5, 4, 1, 2, 3],
    vars: ['Khóa', 'X', 'Y', 'R', 'Biên', 'Bụng', 'Cao', 'Trong', 'Ngoài', 'Số', 'Giờ', 'Giữ', 'i'],
    hiddenVars: ['Khóa', 'X', 'Y', 'Bụng', 'Cao', 'Giữ', 'i'],
    lists: { Cột: [-36, 0, 36, -18, 18], Hàng: [0, 0, 0, 24, 24] },
    dragActor: 2,
    guide: 'Kéo Hoa để đặt biên tổ. Thả ở x 40 thì ba ô kín. Thả ở x 28 thì còn một ô. Thả ở x 8 thì tổ trống.',
    gestures: [
      {
        kind: 'drag',
        path: [[-130, -30], [-40, -30], [40, -30]],
        expect: { Trong: 3, Ngoài: 2, Biên: 40, R: 12, lines: 3, x: 18, y: 32, say: 'Trong tổ', Số: 3, Giờ: 3, Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[-130, -30], [-50, -30], [28, -30]],
        expect: { Trong: 1, Ngoài: 4, Biên: 28, R: 12, lines: 1, x: 0, y: 8, say: 'Một ô', Số: 0, Giờ: 0, Khóa: 1 },
      },
      {
        kind: 'drag',
        path: [[-130, -30], [-60, -30], [8, -30]],
        expect: { Trong: 0, Ngoài: 5, Biên: 8, R: 12, lines: 0, x: 0, y: 0, say: 'Trống', Số: 0, Giờ: 0, Khóa: 1 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Trong', 0], ['set', 'Ngoài', 0], ['set', 'Biên', 0], ['set', 'R', 12], ['set', 'Số', 0], ['set', 'Giờ', 0], ['clear'], ['up'], ['go', 0, 0], ['say', 'Kéo biên']],
      [3, ['receive', 'Đếm'], ['set', 'Số', ['var', 'Trong']]],
      [4, ['receive', 'Đếm'], ['set', 'Giờ', ['var', 'Trong']]],
      [1, ['flag'], ['go', 130, 50]],
      [1, ['receive', 'Đếm'], ['say', 'Trong tổ']],
      [
        0,
        ['receive', 'Ô'],
        ['set', 'Bụng', ['+', ['math', 'abs', ['var', 'X']], ['var', 'R']]],
        ['set', 'Cao', ['+', ['math', 'abs', ['var', 'Y']], ['var', 'R']]],
        [
          'either',
          ['hoặc', ['>', ['var', 'Bụng'], ['var', 'Biên']], ['>', ['var', 'Cao'], ['var', 'Biên']]],
          [['add', 'Ngoài', 1]],
          [['add', 'Trong', 1], ['go', ['var', 'X'], ['var', 'Y']], ['dir', 0], ['down'], ['move', 8], ['up']],
        ],
      ],
      [
        2,
        ['flag'],
        ['set', 'Giữ', 0],
        ['go', -130, -30],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], ['my']],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Khóa', 1],
                        ['set', 'Biên', ['pos']],
                        ['send', 'Xếp'],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [2, ['receive', 'Đếm'], ['wear', 'Hai']],
      [
        0,
        ['receive', 'Xếp'],
        ['set', 'i', 0],
        [
          'repeat',
          5,
          [
            ['add', 'i', 1],
            ['set', 'X', ['item', ['var', 'i'], 'Cột']],
            ['set', 'Y', ['item', ['var', 'i'], 'Hàng']],
            ['send', 'Ô'],
          ],
        ],
        [
          'either',
          ['=', ['var', 'Trong'], 3],
          [['say', 'Ba ô kín'], ['send', 'Đếm']],
          [['either', ['=', ['var', 'Trong'], 1], [['say', 'Một ô']], [['say', 'Trống']]]],
        ],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'R' && r[2] === 12),
      kind: 'variable',
      wrong: ['set', 'R', 20],
    }),
    expect: { Trong: 3, Ngoài: 2, Biên: 40, R: 12, lines: 3, x: 18, y: 32, say: 'Trong tổ', Số: 3, Giờ: 3, Khóa: 1 },
    criteria: [
      'Hàng sau lệch nửa ô so với hàng trước',
      'Ô chạm biên không được tính',
      'Ba ô kín nằm trọn trong tổ',
      'Tổ ong · thu hẹp biên',
      'Đổi bán kính ô từ 12 thành 20 để chỉ còn ô giữa.',
    ],
    hint: 'Thu hẹp biên:Đổi bán kính ô từ 12 thành 20.',
    printBreak: { 8: 3 },
  },
  {
    id: 'S211',
    pixar: [['the-so', 'ro-bot-nho'], 'bang-lop-hoc'],
    actors: ['Thẻ số', 'Rô-bốt'],
    positions: [[-80, 20], [120, -20]],
    sizes: [36, 36],
    layers: [2, 1],
    vars: ['Khóa', 'Kế'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Thẻ số. Cộng một vào 4 được số liền sau. Rô-bốt đặt thẻ đó vào chỗ trống bên phải.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['go', -80, 20], ['say', 'Chạm thẻ']],
      [
        0,
        ['click'],
        [
          'if',
          ['=', ['var', 'Khóa'], 0],
          [['set', 'Khóa', 1], ['set', 'Kế', ['+', 4, 1]], ['go', 40, 20], ['send', 'Đặt']],
        ],
      ],
      [1, ['receive', 'Đặt'], ['say', 'Chỗ trống']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '+' && r[2] === 1),
      kind: 'variable',
      wrong: ['+', 4, 2],
    }),
    expect: { x: 40, y: 20, startX: -80, Kế: 5, Khóa: 1, say: 'Chỗ trống' },
    criteria: [
      'Số liền sau bằng gốc cộng một',
      'Thẻ được đặt sang chỗ trống',
      'Rô-bốt đọc khi thẻ đã tới',
      'Số liền sau · cộng thành 6',
      'Đổi số cộng từ 1 thành 2 để số kế thành 6.',
    ],
    hint: 'Cộng thành 6:Đổi số cộng từ 1 thành 2.',
  },
  {
    id: 'S218',
    pixar: [['the-so', 'tho'], 'lop-hoc'],
    actors: ['Thẻ số', 'Thỏ'],
    positions: [[-30, 10], [110, 30]],
    sizes: [36, 36],
    layers: [2, 1],
    vars: ['Khóa', 'Thẻ', 'Hàng', 'Giữ'],
    hiddenVars: ['Khóa', 'Giữ'],
    dragActor: 0,
    guide: 'Giữ thẻ rồi kéo ngang. Thả ở x 48 thì số là 4 và tổng ba hàng là 12. Thả ở x 24 thì tổng 6. Thả tại chỗ thì tổng 0.',
    gestures: [
      {
        kind: 'drag',
        path: [[-30, 10], [10, 10], [48, 10]],
        expect: { x: 48, y: 10, startX: -30, Thẻ: 4, Hàng: 12, Giữ: 1, Khóa: 1, say: 'Tổng 12' },
      },
      {
        kind: 'drag',
        path: [[-30, 10], [0, 10], [24, 10]],
        expect: { x: 24, y: 10, startX: -30, Thẻ: 2, Hàng: 6, Giữ: 1, Khóa: 1, say: 'Tổng 6' },
      },
      {
        kind: 'drag',
        path: [[-30, 10], [-10, 10], [0, 10]],
        expect: { x: 0, y: 10, startX: -30, Thẻ: 0, Hàng: 0, Giữ: 1, Khóa: 1, say: 'Tổng 0' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giữ', 0],
        ['set', 'Hàng', 0],
        ['go', -30, 10],
        ['say', 'Kéo thẻ'],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [
                    ['go', ['mx'], 10],
                    ['set', 'Giữ', 1],
                  ],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Khóa', 1],
                        ['set', 'Thẻ', ['/', ['pos'], 12]],
                        ['set', 'Hàng', ['×', ['var', 'Thẻ'], 3]],
                        ['send', 'Đọc'],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [1, ['flag']],
      [1, ['receive', 'Đọc'], ['say', ['join', 'Tổng ', ['var', 'Hàng']]]],
      [0, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '×' && r[2] === 3),
      kind: 'variable',
      wrong: ['×', ['var', 'Thẻ'], 2],
    }),
    expect: { x: 48, y: 10, startX: -30, Thẻ: 4, Hàng: 12, Giữ: 1, Khóa: 1, say: 'Tổng 12' },
    criteria: [
      'Chỗ thả chia 12 ra số trên thẻ',
      'Tổng bằng số trên thẻ nhân ba',
      'Thỏ đọc đúng tổng',
      'Gấp ba · nhân thành 2',
      'Đổi số hàng từ 3 thành 2 để tổng bị thiếu một hàng.',
    ],
    hint: 'Nhân thành 2:Đổi số hàng từ 3 thành 2.',
  },
  {
    id: 'S224',
    pixar: [['ech', 'ca', '@binh', '@nuoc'], 'ao-sen'],
    actors: ['Ếch', 'Cá', 'Bình', 'Giọt nước'],
    positions: [[-100, 30], [130, -40], [20, -50], [20, 50]],
    sizes: [36, 36, 70, 55],
    layers: [4, 3, 1, 2],
    vars: ['Khóa', 'Giây', 'Vạch', 'Vòi', 'Mực', 'Chạm', 'Lần'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Giọt nước để chọn số giây, rồi bấm Ếch. Bốn giây thì mực vượt vạch ở giây 3. Hai giây thì chưa tới. Bấm Ếch khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { x: -100, y: 30, startX: -100, Giây: 4, Mực: 21, Chạm: 3, Lần: 3, Vòi: 7, Vạch: 20, Khóa: 1, say: 'Giây 3' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { x: -100, y: 30, startX: -100, Giây: 2, Mực: 14, Chạm: 0, Lần: 2, Vòi: 7, Vạch: 20, Khóa: 1, say: 'Chưa tới' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { x: -100, y: 30, startX: -100, Giây: 0, Mực: 0, Chạm: 0, Lần: 0, Vòi: 7, Vạch: 20, Khóa: 0, say: 'Chưa chọn' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giây', 0],
        ['set', 'Vạch', 20],
        ['set', 'Vòi', 7],
        ['set', 'Mực', 0],
        ['set', 'Chạm', 0],
        ['set', 'Lần', 0],
        ['say', 'Chọn giây'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Giây'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Rót']]]],
        ],
      ],
      [
        0,
        ['receive', 'Rót'],
        [
          'repeat',
          ['var', 'Giây'],
          [
            [
              'if',
              ['=', ['var', 'Chạm'], 0],
              [
                ['add', 'Mực', ['var', 'Vòi']],
                ['add', 'Lần', 1],
                ['if', ['>', ['var', 'Mực'], ['var', 'Vạch']], [['set', 'Chạm', ['var', 'Lần']]]],
              ],
            ],
          ],
        ],
        ['either', ['>', ['var', 'Chạm'], 0], [['send', 'Báo']], [['say', 'Chưa tới']]],
      ],
      [1, ['receive', 'Báo'], ['say', ['join', 'Giây ', ['var', 'Chạm']]]],
      [2, ['flag'], ['go', 20, -50]],
      [3, ['flag'], ['wear', 'Một']],
      [3, ['receive', 'Báo'], ['wear', 'Hai']],
      [3, ['click'], ['add', 'Giây', 1]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Vòi' && r[2] === 7),
      kind: 'variable',
      wrong: ['set', 'Vòi', 5],
    }),
    expect: { x: -100, y: 30, startX: -100, Giây: 4, Mực: 21, Chạm: 3, Lần: 3, Vòi: 7, Vạch: 20, Khóa: 1, say: 'Giây 3' },
    criteria: [
      'Mỗi giây mực tăng đúng lượng vòi',
      'Chỉ ghi giây đầu tiên vượt vạch',
      'Cá đọc đúng giây đó',
      'Vòi nhỏ · mỗi giây chỉ 5',
      'Đổi lượng mỗi giây từ 7 thành 5 để bốn giây chưa vượt vạch.',
    ],
    hint: 'Mỗi giây chỉ 5:Đổi Vòi từ 7 thành 5.',
  },
  {
    id: 'S233',
    pixar: [['the-so', 'ro-bot-nho', 'dong-ho', 'ban-nho'], 'phong-thi-nghiem'],
    actors: ['Thẻ số', 'Rô-bốt', 'Đồng hồ', 'Bạn nhỏ'],
    positions: [[-40, 30], [120, 40], [-150, 90], [130, -50]],
    sizes: [36, 36, 36, 36],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Nhân', 'Gốc', 'Số', 'Lần', 'Vòng', 'Tổng', 'Giờ'],
    hiddenVars: ['Khóa'],
    lists: { Dãy: [] },
    guide: 'Bấm Bạn nhỏ để nhân 3, hoặc bấm Đồng hồ để nhân 9, rồi bấm Thẻ số. Nhân 3 thì lần 4 quay lại. Nhân 9 thì lần 2. Chưa chọn thì thẻ nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 0 }],
        expect: {
          Số: 2,
          Lần: 4,
          Vòng: 4,
          Tổng: 20,
          Nhân: 3,
          Gốc: 2,
          Giờ: 4,
          x: 20,
          y: 30,
          startX: -40,
          list: '6,8,4,2',
          Khóa: 1,
          say: 'Lần 4',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 0 }],
        expect: {
          Số: 2,
          Lần: 2,
          Vòng: 2,
          Tổng: 10,
          Nhân: 9,
          Gốc: 2,
          Giờ: 2,
          x: -10,
          y: 30,
          startX: -40,
          list: '8,2',
          Khóa: 1,
          say: 'Lần 2',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          Số: 2,
          Lần: 0,
          Vòng: 0,
          Tổng: 0,
          Nhân: 0,
          Gốc: 2,
          Giờ: 0,
          x: -40,
          y: 30,
          startX: -40,
          list: '',
          Khóa: 0,
          say: 'Chưa chọn',
        },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Nhân', 0],
        ['set', 'Gốc', 2],
        ['set', 'Số', 2],
        ['set', 'Lần', 0],
        ['set', 'Vòng', 0],
        ['set', 'Tổng', 0],
        ['set', 'Giờ', 0],
        ['wipe', 'Dãy'],
        ['go', -40, 30],
        ['say', 'Chọn số nhân'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Nhân'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nhân']]]],
        ],
      ],
      [
        0,
        ['receive', 'Nhân'],
        [
          'repeat',
          8,
          [
            [
              'if',
              ['=', ['var', 'Vòng'], 0],
              [
                ['set', 'Số', ['mod', ['×', ['var', 'Số'], ['var', 'Nhân']], 10]],
                ['add', 'Lần', 1],
                ['add', 'Tổng', ['var', 'Số']],
                ['push', ['var', 'Số'], 'Dãy'],
                ['dx', 15],
                ['if', ['=', ['var', 'Số'], ['var', 'Gốc']], [['set', 'Vòng', ['var', 'Lần']]]],
              ],
            ],
          ],
        ],
        ['either', ['>', ['var', 'Vòng'], 0], [['send', 'Khoanh']], [['say', 'Chưa quay']]],
      ],
      [1, ['receive', 'Khoanh'], ['wear', 'Hai'], ['say', 'Khoanh']],
      [2, ['receive', 'Khoanh'], ['set', 'Giờ', ['var', 'Vòng']], ['say', ['join', 'Lần ', ['var', 'Vòng']]]],
      [3, ['flag'], ['wear', 'Một'], ['go', 130, -50]],
      [3, ['receive', 'Khoanh'], ['wear', 'Hai']],
      [3, ['click'], ['set', 'Nhân', 3]],
      [2, ['click'], ['set', 'Nhân', 9]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Gốc' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Gốc', 4],
    }),
    expect: {
      Số: 2,
      Lần: 4,
      Vòng: 4,
      Tổng: 20,
      Nhân: 3,
      Gốc: 2,
      Giờ: 4,
      x: 20,
      y: 30,
      startX: -40,
      list: '6,8,4,2',
      Khóa: 1,
      say: 'Lần 4',
    },
    criteria: [
      'Mỗi lần chỉ giữ hàng đơn vị',
      'Dừng khi chữ số cuối trở lại gốc',
      'Đồng hồ khoanh đúng lần quay lại',
      'Chữ số cuối · gốc thành 4',
      'Đổi gốc từ 2 thành 4 để dừng sớm một lần.',
    ],
    hint: 'Gốc thành 4:Đổi Gốc từ 2 thành 4.',
    dense: true,
    printBreak: { 2: 2 },
  },
  {
    id: 'S243',
    pixar: [['the-so', 'cao', 'dong-ho', 'ban-nho', 'ro-bot-nho'], 'thu-vien'],
    actors: ['Thẻ số', 'Cáo', 'Đồng hồ', 'Bạn nhỏ', 'Rô-bốt'],
    positions: [[-20, 20], [120, 40], [-160, 90], [40, -60], [150, -40]],
    sizes: [36, 36, 36, 36, 36],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'Sàn', 'Chia', 'Dư', 'i', 'M', 'R', 'Giữ', 'Bỏ', 'Trúng', 'Loại', 'Số', 'Giờ', 'Thẻ'],
    hiddenVars: ['Khóa', 'i', 'M', 'R'],
    lists: { Dãy: [], Lớn: [], Khớp: [] },
    guide: 'Bấm Thẻ số để mở hai gợi ý. Trước hết loại số không lớn hơn 13. Trong số còn lại chỉ giữ số chia 5 dư 4. Còn một số thì đó là thẻ bí mật.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Sàn', 13],
        ['set', 'Chia', 5],
        ['set', 'Dư', 4],
        ['set', 'Giữ', 0],
        ['set', 'Bỏ', 0],
        ['set', 'Trúng', 0],
        ['set', 'Loại', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Lớn'],
        ['wipe', 'Khớp'],
        ['push', 9, 'Dãy'],
        ['push', 12, 'Dãy'],
        ['push', 14, 'Dãy'],
        ['push', 15, 'Dãy'],
        ['push', 18, 'Dãy'],
        ['push', 21, 'Dãy'],
        ['say', 'Mở gợi ý'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Lọc']]]],
      [
        0,
        ['receive', 'Lọc'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'M', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['>', ['var', 'M'], ['var', 'Sàn']],
              [['push', ['var', 'M'], 'Lớn'], ['add', 'Giữ', 1]],
              [['add', 'Bỏ', 1]],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Lớn'],
          [
            ['set', 'M', ['item', ['var', 'i'], 'Lớn']],
            ['set', 'R', ['mod', ['var', 'M'], ['var', 'Chia']]],
            [
              'either',
              ['=', ['var', 'R'], ['var', 'Dư']],
              [['push', ['var', 'M'], 'Khớp'], ['add', 'Trúng', 1]],
              [['add', 'Loại', 1]],
            ],
            ['add', 'i', 1],
          ],
        ],
        [
          'either',
          ['=', ['length', 'Khớp'], 1],
          [['set', 'Số', ['item', 1, 'Khớp']], ['send', 'Hiện']],
          [['say', 'Còn thiếu']],
        ],
      ],
      [1, ['flag'], ['go', 120, 40]],
      [1, ['receive', 'Hiện'], ['say', ['join', 'Số ', ['var', 'Số']]]],
      [2, ['receive', 'Hiện'], ['set', 'Giờ', ['var', 'Số']]],
      [3, ['receive', 'Hiện'], ['wear', 'Hai']],
      [4, ['receive', 'Hiện'], ['set', 'Thẻ', ['var', 'Số']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Sàn' && r[2] === 13),
      kind: 'condition',
      wrong: ['set', 'Sàn', 16],
    }),
    expect: {
      Sàn: 13,
      Chia: 5,
      Dư: 4,
      Giữ: 4,
      Bỏ: 2,
      Trúng: 1,
      Loại: 3,
      Số: 14,
      Giờ: 14,
      Thẻ: 14,
      list: '9,12,14,15,18,21',
      Khóa: 1,
      say: 'Số 14',
    },
    criteria: [
      'Bước một chỉ giữ số lớn hơn sàn',
      'Bước hai chỉ giữ số chia 5 dư 4',
      'Còn một số thì hiện số bí mật',
      'Thẻ bí ẩn · sàn quá cao',
      'Đổi sàn từ 13 thành 16 để không còn số nào khớp cả hai gợi ý.',
    ],
    hint: 'Sàn quá cao:Đổi Sàn từ 13 thành 16.',
    printBreak: { 2: 4 },
  },
  {
    id: 'S261',
    pixar: [['den', 'ban-nho', '@moc'], 'san-choi'],
    actors: ['Đèn', 'Bạn nhỏ', 'Mốc vàng'],
    positions: [[-30, 40], [20, 90], [20, 40]],
    sizes: [36, 36, 150],
    layers: [3, 2, 1],
    vars: [],
    dragActor: 0,
    guide: 'Đèn đang ngoài vòng. Giữ đèn kéo ngang. Thả ở x 10 hoặc đúng mốc thì trong vùng. Thả ở x 50 thì ngoài vòng.',
    gestures: [
      {
        kind: 'drag',
        path: [[-30, 40], [-10, 40], [10, 40]],
        expect: { x: 10, y: 40, startX: -30, wear: 1, say: 'Trong vùng' },
      },
      {
        kind: 'drag',
        path: [[-30, 40], [0, 40], [20, 40]],
        expect: { x: 20, y: 40, startX: -30, wear: 1, say: 'Trong vùng' },
      },
      {
        kind: 'drag',
        path: [[-30, 40], [10, 40], [50, 40]],
        expect: { x: 50, y: 40, startX: -30, wear: 1, say: 'Ngoài vòng' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['go', -30, 40],
        [
          'loop',
          [
            [
              'either',
              ['pressed'],
              [['go', ['mx'], 40]],
              [
                [
                  'either',
                  ['<', ['distance', 'Mốc vàng'], 25],
                  [['say', 'Trong vùng']],
                  [['say', 'Ngoài vòng']],
                ],
              ],
            ],
          ],
        ],
      ],
      [1, ['flag']],
      [2, ['flag']],
      [0, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '<' && r[2] === 25),
      kind: 'variable',
      wrong: ['<', ['distance', 'Mốc vàng'], 5],
    }),
    expect: { x: 10, y: 40, startX: -30, wear: 1, say: 'Trong vùng' },
    criteria: [
      'Kéo gần mốc thì đèn báo trong vùng',
      'Kéo đúng tâm mốc cũng còn trong vùng',
      'Kéo xa mốc thì đèn báo ngoài vòng',
      'Vùng sáng · bán kính co lại',
      'Đổi bán kính từ 25 thành 5 để điểm x 10 ra ngoài vòng.',
    ],
    hint: 'Bán kính co lại:Đổi bán kính từ 25 thành 5.',
  },
  {
    id: 'S268',
    pixar: [['xe-nho', 'den', '@dich'], 'duong-pho'],
    actors: ['Xe nhỏ', 'Đèn', 'Vạch đích'],
    positions: [[-90, 0], [-150, 50], [40, 0]],
    sizes: [36, 36, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Dừng', 'i', 'Vị'],
    hiddenVars: ['Khóa', 'i', 'Vị'],
    lists: { Dãy: [] },
    guide: 'Bấm Xe nhỏ khi đèn đỏ. Xe có tâm nhỏ hơn 40 đang trước vạch thì được đếm là dừng. Xe đã qua vạch không cộng. Đèn đọc số xe dừng.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Dừng', 0],
        ['wipe', 'Dãy'],
        ['push', 10, 'Dãy'],
        ['push', 70, 'Dãy'],
        ['push', -20, 'Dãy'],
        ['say', 'Bật đỏ'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'So']]]],
      [
        0,
        ['receive', 'So'],
        ['set', 'i', 1],
        [
          'repeat',
          3,
          [
            ['set', 'Vị', ['item', ['var', 'i'], 'Dãy']],
            ['if', ['<', ['var', 'Vị'], 40], [['add', 'Dừng', 1]]],
            ['add', 'i', 1],
          ],
        ],
        ['send', 'Đỏ'],
      ],
      [1, ['receive', 'Đỏ'], ['wear', 'Hai'], ['say', ['join', 'Dừng ', ['var', 'Dừng']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '<' && r[2] === 40),
      kind: 'condition',
      wrong: ['<', ['var', 'Vị'], 0],
    }),
    expect: { Dừng: 2, Khóa: 1, list: '10,70,-20', say: 'Dừng 2', x: -90, startX: -90 },
    criteria: [
      'Chỉ xe trước vạch được cộng',
      'Xe đã qua vạch không được cộng',
      'Đèn đọc đúng số xe dừng',
      'Đèn đỏ · vạch lùi về 0',
      'Đổi mốc so sánh từ 40 thành 0 để chỉ còn xe âm được đếm.',
    ],
    hint: 'Vạch lùi về 0:Đổi mốc 40 thành 0.',
  },
  {
    id: 'S274',
    pixar: [['ban-nho', 'ro-bot-nho', '@thu', '@tem'], 'nha-ga'],
    actors: ['Bạn nhỏ', 'Rô-bốt', 'Lá thư', 'Tem'],
    positions: [[-60, 30], [110, 20], [10, -20], [-60, -70]],
    sizes: [36, 36, 70, 80],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Cân', 'Tổng', 'Thiếu', 'Phí', 'i', 'Số'],
    hiddenVars: ['Khóa', 'i'],
    lists: { Dãy: [] },
    guide: 'Bấm Tem để dán lần lượt 10, 5 và 5, rồi bấm Bạn nhỏ. Ba tem thì thiếu 4. Hai tem thì thiếu 9. Chưa dán thì bạn nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { x: -60, startX: -60, Cân: 4, Tổng: 20, Phí: 24, Thiếu: 4, Số: 4, i: 3, Khóa: 1, say: 'Thiếu 4', list: '10,5,5' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { x: -60, startX: -60, Cân: 4, Tổng: 15, Phí: 24, Thiếu: 9, Số: 9, i: 2, Khóa: 1, say: 'Thiếu 9', list: '10,5,5' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { x: -60, startX: -60, Cân: 4, Tổng: 0, Phí: 0, Thiếu: 0, Số: 0, i: 0, Khóa: 0, say: 'Chưa dán', list: '10,5,5' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Cân', 4],
        ['set', 'Tổng', 0],
        ['set', 'Thiếu', 0],
        ['set', 'Phí', 0],
        ['set', 'i', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['push', 10, 'Dãy'],
        ['push', 5, 'Dãy'],
        ['push', 5, 'Dãy'],
        ['say', 'Dán tem'],
      ],
      [
        3,
        ['click'],
        ['add', 'i', 1],
        ['if', ['<', ['var', 'i'], 4], [['add', 'Tổng', ['item', ['var', 'i'], 'Dãy']]]],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'i'], 0],
          [['say', 'Chưa dán']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Tính']]]],
        ],
      ],
      [
        0,
        ['receive', 'Tính'],
        ['set', 'Phí', ['×', ['var', 'Cân'], 6]],
        [
          'either',
          ['<', ['var', 'Tổng'], ['var', 'Phí']],
          [['set', 'Thiếu', ['-', ['var', 'Phí'], ['var', 'Tổng']]], ['send', 'Thiếu']],
          [['say', 'Đủ tem']],
        ],
      ],
      [2, ['flag'], ['wear', 'Một']],
      [2, ['receive', 'Thiếu'], ['wear', 'Hai'], ['say', ['join', 'Thiếu ', ['var', 'Thiếu']]]],
      [1, ['receive', 'Thiếu'], ['set', 'Số', ['var', 'Thiếu']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Cân' && r[2] === 4),
      kind: 'variable',
      wrong: ['set', 'Cân', 6],
    }),
    expect: { x: -60, startX: -60, Cân: 4, Tổng: 20, Phí: 24, Thiếu: 4, Số: 4, i: 3, Khóa: 1, say: 'Thiếu 4', list: '10,5,5' },
    criteria: [
      'Tem dán lần lượt 10, 5 rồi 5',
      'Phí bằng cân nặng nhân 6',
      'Thư hiện phần tem còn thiếu',
      'Thư đủ tem · cân thành 6',
      'Đổi cân từ 4 thành 6 để phí tăng và thiếu nhiều hơn.',
    ],
    hint: 'Cân thành 6:Đổi Cân từ 4 thành 6.',
  },
  {
    id: 'S283',
    pixar: [['mam-cay', 'ong', 'the-so', '@nuoc'], 'khu-vuon'],
    actors: ['Mầm cây', 'Ong', 'Thẻ số', 'Giọt nước'],
    positions: [[-20, -10], [120, 40], [150, -70], [40, 50]],
    sizes: [36, 36, 36, 55],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Khô', 'Ướt', 'Héo', 'Xanh', 'Mưa', 'Ẩm', 'i', 'Số'],
    hiddenVars: ['Khóa', 'i'],
    lists: { Dãy: [] },
    guide: 'Bấm Giọt nước để thêm ẩm 20, bấm Thẻ số để thêm ẩm 50, rồi bấm Mầm cây. Hai giọt và hai thẻ thì héo 2. Một giọt một thẻ thì chưa lại. Chưa chỉnh thì mầm nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: {
          x: -20,
          y: -10,
          startX: -20,
          Khô: 30,
          Ướt: 70,
          Héo: 2,
          Xanh: 2,
          Mưa: 0,
          Ẩm: 50,
          Số: 2,
          wear: 1,
          Khóa: 1,
          say: 'Héo 2',
          list: '20,20,50,50',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 2 }, { actor: 0 }],
        expect: {
          x: -20,
          y: -10,
          startX: -20,
          Héo: 1,
          Xanh: 1,
          Mưa: 0,
          Ẩm: 50,
          Số: 0,
          wear: 1,
          Khóa: 1,
          say: 'Chưa lại',
          list: '20,50',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          x: -20,
          y: -10,
          startX: -20,
          Héo: 0,
          Xanh: 0,
          Mưa: 0,
          Số: 0,
          wear: 1,
          Khóa: 0,
          say: 'Chưa chỉnh',
          list: '',
        },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Khô', 30],
        ['set', 'Ướt', 70],
        ['set', 'Héo', 0],
        ['set', 'Xanh', 0],
        ['set', 'Mưa', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['wear', 'Một'],
        ['say', 'Chỉnh độ ẩm'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Dãy'], 0],
          [['say', 'Chưa chỉnh']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Tưới']]]],
        ],
      ],
      [
        0,
        ['receive', 'Tưới'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Ẩm', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['<', ['var', 'Ẩm'], ['var', 'Khô']],
              [['wear', 'Ba'], ['add', 'Héo', 1]],
              [
                [
                  'either',
                  ['>', ['var', 'Ẩm'], ['var', 'Ướt']],
                  [['wear', 'Hai'], ['add', 'Mưa', 1]],
                  [['wear', 'Một'], ['add', 'Xanh', 1]],
                ],
              ],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['either', ['=', ['var', 'Xanh'], 2], [['send', 'Xanh']], [['say', 'Chưa lại']]],
      ],
      [1, ['receive', 'Xanh'], ['say', ['join', 'Héo ', ['var', 'Héo']]]],
      [2, ['receive', 'Xanh'], ['set', 'Số', ['var', 'Héo']]],
      [3, ['receive', 'Xanh'], ['wear', 'Hai']],
      [3, ['click'], ['push', 20, 'Dãy']],
      [2, ['click'], ['push', 50, 'Dãy']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Khô' && r[2] === 30),
      kind: 'variable',
      wrong: ['set', 'Khô', 60],
    }),
    expect: {
      x: -20,
      y: -10,
      startX: -20,
      Khô: 30,
      Ướt: 70,
      Héo: 2,
      Xanh: 2,
      Mưa: 0,
      Ẩm: 50,
      Số: 2,
      wear: 1,
      Khóa: 1,
      say: 'Héo 2',
      list: '20,20,50,50',
    },
    criteria: [
      'Dưới ngưỡng khô thì lá héo',
      'Trên ngưỡng ướt thì lá đổi dáng khác',
      'Khoảng giữa đưa lá về xanh và được đếm',
      'Ba màu lá · khô từ 60',
      'Đổi ngưỡng khô từ 30 thành 60 để lần xanh bị tính nhầm thành héo.',
    ],
    hint: 'Khô từ 60:Đổi Khô từ 30 thành 60.',
    dense: true,
    printBreak: { 2: 3 },
  },
  {
    id: 'S293',
    pixar: [['den', 'ban-nho', 'dong-ho', 'the-so', '@cong'], 'thanh-pho-dem'],
    actors: ['Đèn', 'Bạn nhỏ', 'Đồng hồ', 'Thẻ số', 'Công tắc'],
    positions: [[-40, 30], [40, -20], [-150, 90], [140, 90], [90, 20]],
    sizes: [36, 36, 36, 36, 65],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'Chế', 'Sáng', 'Cuối', 'Lý', 'i', 'T', 'N', 'H', 'Giờ', 'Số'],
    hiddenVars: ['Khóa', 'i', 'T', 'N', 'H'],
    lists: { Trời: [1, 0, 1, 1], Người: [1, 1, 0, 1], Tay: [1, 0, 0, 0], Dãy: [] },
    guide: 'Bấm Công tắc rồi bấm Đèn: chỉ một lúc trời tối, có người và không tắt tay. Bấm Bạn nhỏ rồi bấm Đèn thì bỏ qua tay, có hai lúc. Chưa chọn thì đèn nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 4 }, { actor: 0 }],
        expect: {
          x: -40,
          y: 30,
          startX: -40,
          Chế: 1,
          Sáng: 1,
          Cuối: 1,
          Lý: 1,
          Giờ: 1,
          Số: 1,
          wear: 2,
          list: '4,3,2,1',
          Khóa: 1,
          say: 'Tối và có người',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 0 }],
        expect: {
          x: -40,
          y: 30,
          startX: -40,
          Chế: 0,
          Sáng: 2,
          Cuối: 1,
          Lý: 1,
          Giờ: 0,
          Số: 0,
          wear: 2,
          list: '1,3,2,1',
          Khóa: 1,
          say: 'Hai lúc',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          x: -40,
          y: 30,
          startX: -40,
          Chế: -1,
          Sáng: 0,
          Cuối: 0,
          Giờ: 0,
          Số: 0,
          wear: 1,
          list: '',
          Khóa: 0,
          say: 'Chưa chọn',
        },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Chế', -1],
        ['set', 'Sáng', 0],
        ['set', 'Cuối', 0],
        ['set', 'Giờ', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['wear', 'Một'],
        ['say', 'Chọn chế độ'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['<', ['var', 'Chế'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Chạy']]]],
        ],
      ],
      [1, ['receive', 'Bảng'], ['say', 'Tối và có người']],
      [2, ['receive', 'Bảng'], ['set', 'Giờ', ['var', 'Sáng']]],
      [3, ['receive', 'Bảng'], ['set', 'Số', ['var', 'Cuối']]],
      [4, ['receive', 'Tắt'], ['say', 'Sai chế độ']],
      [
        0,
        ['receive', 'Chạy'],
        ['set', 'i', 1],
        [
          'repeat',
          4,
          [
            ['set', 'T', ['item', ['var', 'i'], 'Trời']],
            ['set', 'N', ['item', ['var', 'i'], 'Người']],
            ['set', 'H', ['item', ['var', 'i'], 'Tay']],
            ['set', 'Lý', 1],
            ['if', ['=', ['var', 'N'], 0], [['set', 'Lý', 2]]],
            ['if', ['=', ['var', 'T'], 0], [['set', 'Lý', 3]]],
            ['if', ['=', ['var', 'Chế'], 1], [['if', ['=', ['var', 'H'], 1], [['set', 'Lý', 4]]]]],
            ['if', ['=', ['var', 'Lý'], 1], [['add', 'Sáng', 1]]],
            ['set', 'Cuối', ['var', 'Lý']],
            ['push', ['var', 'Lý'], 'Dãy'],
            ['add', 'i', 1],
          ],
        ],
        [
          'either',
          ['=', ['var', 'Sáng'], 2],
          [['wear', 'Hai'], ['say', 'Hai lúc']],
          [
            [
              'either',
              ['=', ['var', 'Cuối'], 1],
              [['wear', 'Hai'], ['send', 'Bảng']],
              [['wear', 'Một'], ['send', 'Tắt']],
            ],
          ],
        ],
      ],
      [4, ['click'], ['set', 'Chế', 1]],
      [1, ['click'], ['set', 'Chế', 0]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '=' && Array.isArray(r[1]) && r[1][1] === 'Cuối' && r[2] === 1),
      kind: 'condition',
      wrong: ['=', ['var', 'Cuối'], 4],
    }),
    expect: {
      x: -40,
      y: 30,
      startX: -40,
      Chế: 1,
      Sáng: 1,
      Cuối: 1,
      Lý: 1,
      Giờ: 1,
      Số: 1,
      wear: 2,
      list: '4,3,2,1',
      Khóa: 1,
      say: 'Tối và có người',
    },
    criteria: [
      'Có kiểm tra tay thì tắt tay làm đèn không sáng',
      'Bỏ qua tay thì có hai lúc đèn sáng',
      'Chưa chọn chế độ thì đèn nhắc',
      'Mạch đèn · chốt cuối sai',
      'Đổi mốc cuối từ 1 thành 4 để lúc sáng đúng bị coi là tắt.',
    ],
    hint: 'Chốt cuối sai:Đổi mốc cuối từ 1 thành 4.',
    printBreak: { 6: 3 },
  },
  {
    id: 'S311',
    pixar: [['ech', 'ca', '@la'], 'ao-sen'],
    actors: ['Ếch', 'Cá', 'Lá sen'],
    positions: [[-40, -30], [120, -30], [-40, 70]],
    sizes: [36, 36, 80],
    layers: [3, 2, 1],
    vars: ['Gần', 'Xa'],
    hiddenVars: ['Gần', 'Xa'],
    guide: 'Bấm Lá sen nếu lá gần hơn cá: ếch so 100 với 160 rồi nhảy tới lá. Bấm Cá thì ếch đứng yên và nói chỉ lá gần.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { x: -40, y: 70, startX: -40, Gần: 0, Xa: 0, dir: 90, say: 'Tới gần' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }],
        expect: { x: -40, y: -30, startX: -40, Gần: 0, Xa: 0, dir: 90, say: 'Chỉ lá gần' },
      },
    ],
    scripts: [
      [0, ['flag'], ['go', -40, -30], ['say', 'Chọn lá']],
      [
        2,
        ['click'],
        ['either', ['<', 100, 160], [['send', 'Nhảy']], [['send', 'Chỉ']]],
      ],
      [1, ['click'], ['send', 'Chỉ']],
      [0, ['receive', 'Nhảy'], ['go', -40, 70], ['say', 'Tới gần']],
      [0, ['receive', 'Chỉ'], ['say', 'Chỉ lá gần']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '<' && r[1] === 100 && r[2] === 160),
      kind: 'condition',
      wrong: ['>', 100, 160],
    }),
    expect: { x: -40, y: 70, startX: -40, Gần: 0, Xa: 0, dir: 90, say: 'Tới gần' },
    criteria: [
      'Ếch so hai khoảng trước khi nhảy',
      'Ếch tới lá gần hơn khi so đúng',
      'Ếch đứng yên nếu chọn chỗ xa',
      'Chọn lá gần · đảo dấu',
      'Đổi so sánh nhỏ hơn thành lớn hơn để ếch chỉ lá mà không nhảy.',
    ],
    hint: 'Đảo dấu:Đổi nhỏ hơn thành lớn hơn.',
  },
  {
    id: 'S321',
    pixar: [['ban-nho', 'tho', '@bong'], 'san-choi'],
    actors: ['Bạn nhỏ', 'Thỏ', 'Bóng'],
    positions: [[-40, 20], [80, 40], [0, -30]],
    sizes: [36, 36, 55],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Sát', 'Lần', 'Giữ', 'Điểm'],
    hiddenVars: ['Khóa', 'Giữ'],
    dragActor: 2,
    guide: 'Giữ bóng rồi kéo ngang và thả. Thả ở x 4 thì lệch 4, điểm 6. Thả đúng tâm thì điểm 10. Thả ở x 30 thì điểm âm.',
    gestures: [
      {
        kind: 'drag',
        path: [[0, -30], [2, -30], [4, -30]],
        expect: { x: -40, y: 20, startX: -40, Sát: 4, Lần: 1, Điểm: 6, Giữ: 1, Khóa: 1, say: 'Điểm 6' },
      },
      {
        kind: 'drag',
        path: [[0, -30], [-2, -30], [0, -30]],
        expect: { x: -40, y: 20, startX: -40, Sát: 0, Lần: 1, Điểm: 10, Giữ: 1, Khóa: 1, say: 'Điểm 10' },
      },
      {
        kind: 'drag',
        path: [[0, -30], [10, -30], [30, -30]],
        expect: { x: -40, y: 20, startX: -40, Sát: 30, Lần: 1, Điểm: -20, Giữ: 1, Khóa: 1, say: 'Điểm -20' },
      },
    ],
    scripts: [
      [
        2,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giữ', 0],
        ['set', 'Lần', 0],
        ['go', 0, -30],
        ['say', 'Chạm tâm'],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [['go', ['mx'], -30], ['set', 'Giữ', 1]],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [
                        ['set', 'Khóa', 1],
                        ['set', 'Sát', ['math', 'abs', ['pos']]],
                        ['set', 'Điểm', ['-', 10, ['var', 'Sát']]],
                        ['set', 'Lần', 1],
                        ['say', ['join', 'Điểm ', ['var', 'Điểm']]],
                      ],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [0, ['flag']],
      [1, ['flag']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '-' && r[1] === 10),
      kind: 'variable',
      wrong: ['-', 0, ['var', 'Sát']],
    }),
    expect: { x: -40, y: 20, startX: -40, Sát: 4, Lần: 1, Điểm: 6, Giữ: 1, Khóa: 1, say: 'Điểm 6' },
    criteria: [
      'Độ lệch là khoảng từ bóng tới tâm',
      'Điểm bằng 10 trừ độ lệch đó',
      'Thả càng xa tâm thì điểm càng thấp',
      'Chạm đúng lúc · trừ nhầm không',
      'Đổi số trừ từ 10 thành 0 để điểm bị âm dù bóng ở gần tâm.',
    ],
    hint: 'Trừ nhầm không:Đổi số trừ từ 10 thành 0.',
  },
  {
    id: 'S328',
    pixar: [['gio-sao', '@qua', 'ban-nho'], 'khu-vuon'],
    actors: ['Giỏ sao', 'Quả', 'Bạn nhỏ'],
    positions: [[20, -30], [-40, 60], [110, 30]],
    sizes: [36, 50, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Gió', 'Giỏ', 'Chỗ', 'Bước', 'Hụt', 'Giữ', 'i'],
    hiddenVars: ['Khóa', 'Giữ', 'i'],
    dragActor: 0,
    guide: 'Kéo giỏ rồi thả. Quả đi từ -40, mỗi bước cộng gió 10, ba bước thì dừng ở -10. Thả giỏ ở -10 thì đỡ được. Thả ở 20 thì hụt 30. Thả ở 50 thì hụt 60.',
    gestures: [
      {
        kind: 'drag',
        path: [[20, -30], [0, -30], [-10, -30]],
        expect: { x: -10, y: -30, startX: 20, Gió: 10, Giỏ: -10, Chỗ: -10, Bước: 3, Hụt: 0, Giữ: 1, Khóa: 1, say: 'Đỡ được', other: -10 },
      },
      {
        kind: 'drag',
        path: [[20, -30], [0, -30], [20, -30]],
        expect: { x: 20, y: -30, startX: 20, Gió: 10, Giỏ: 20, Chỗ: -10, Bước: 3, Hụt: 30, Giữ: 1, Khóa: 1, say: 'Hụt 30', other: -10 },
      },
      {
        kind: 'drag',
        path: [[20, -30], [30, -30], [50, -30]],
        expect: { x: 50, y: -30, startX: 20, Gió: 10, Giỏ: 50, Chỗ: -10, Bước: 3, Hụt: 60, Giữ: 1, Khóa: 1, say: 'Hụt 60', other: -10 },
      },
    ],
    scripts: [
      [1, ['flag'], ['go', -40, 60]],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giữ', 0],
        ['set', 'Gió', 10],
        ['set', 'Chỗ', -40],
        ['set', 'Bước', 3],
        ['set', 'Hụt', 0],
        ['go', 20, -30],
        ['say', 'Đặt giỏ'],
        [
          'loop',
          [
            [
              'if',
              ['=', ['var', 'Khóa'], 0],
              [
                [
                  'either',
                  ['pressed'],
                  [['go', ['mx'], -30], ['set', 'Giữ', 1]],
                  [
                    [
                      'if',
                      ['=', ['var', 'Giữ'], 1],
                      [['set', 'Khóa', 1], ['set', 'Giỏ', ['pos']], ['send', 'Rơi']],
                    ],
                  ],
                ],
              ],
            ],
          ],
        ],
      ],
      [
        0,
        ['receive', 'Rơi'],
        ['set', 'i', 1],
        ['repeat', ['var', 'Bước'], [['add', 'Chỗ', ['var', 'Gió']], ['add', 'i', 1]]],
        ['set', 'Hụt', ['math', 'abs', ['-', ['var', 'Giỏ'], ['var', 'Chỗ']]]],
        ['send', 'Đến'],
        [
          'either',
          ['=', ['var', 'Hụt'], 0],
          [['say', 'Đỡ được']],
          [['send', 'Hụt']],
        ],
      ],
      [1, ['receive', 'Đến'], ['go', ['var', 'Chỗ'], 60]],
      [2, ['receive', 'Hụt'], ['say', ['join', 'Hụt ', ['var', 'Hụt']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Gió' && r[2] === 10),
      kind: 'variable',
      wrong: ['set', 'Gió', 20],
    }),
    expect: { x: -10, y: -30, startX: 20, Gió: 10, Giỏ: -10, Chỗ: -10, Bước: 3, Hụt: 0, Giữ: 1, Khóa: 1, say: 'Đỡ được', other: -10 },
    criteria: [
      'Mỗi bước quả trôi thêm một đoạn gió',
      'Giỏ đứng ở vị trí đã chọn',
      'Khoảng hụt là độ lệch giữa giỏ và quả',
      'Quả theo gió · gió thành 20',
      'Đổi gió từ 10 thành 20 để quả vượt giỏ đang thả ở -10.',
    ],
    hint: 'Gió mạnh hơn:Đổi gió từ 10 thành 20.',
  },
  {
    id: 'S337',
    pixar: [['tho', 'rua', 'dong-ho', '@dich'], 'duong-pho'],
    actors: ['Thỏ', 'Rùa', 'Đồng hồ', 'Vạch đích'],
    positions: [[-80, -50], [-140, 20], [150, 80], [150, 0]],
    sizes: [36, 36, 36, 28],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Làn', 'Chặn', 'Đổi', 'i', 'Kế', 'Ngang'],
    hiddenVars: ['Khóa', 'i', 'Kế'],
    lists: { Dãy: [] },
    guide: 'Bấm Đồng hồ, Rùa hoặc Vạch đích để xếp làn, rồi bấm Thỏ. Đồng hồ, Rùa, Vạch thì lần về làn cũ bị chặn và chỉ đổi được 2. Chỉ bấm Vạch thì đổi 1. Bấm Thỏ khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 1 }, { actor: 3 }, { actor: 0 }],
        expect: { Làn: 3, Chặn: 2, Đổi: 2, Kế: 3, Ngang: 0, Khóa: 1, x: 0, y: 50, startX: -80, otherY: 0, list: '2,1,3', say: 'Đổi 2' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 0 }],
        expect: { Làn: 3, Chặn: 1, Đổi: 1, Kế: 3, Ngang: -40, Khóa: 1, x: -40, y: 50, startX: -80, otherY: -50, list: '3', say: 'Đổi 1' },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Làn: 1, Chặn: 0, Đổi: 0, Kế: 0, Ngang: -80, Khóa: 0, x: -80, y: -50, startX: -80, otherY: 20, list: '', say: 'Chưa chọn' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Làn', 1],
        ['set', 'Chặn', 0],
        ['set', 'Đổi', 0],
        ['set', 'Ngang', -80],
        ['set', 'Kế', 0],
        ['wipe', 'Dãy'],
        ['go', -80, -50],
        ['say', 'Đổi làn'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Dãy'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Làn']]]],
        ],
      ],
      [
        0,
        ['receive', 'Làn'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Kế', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['=', ['var', 'Kế'], ['var', 'Chặn']],
              [['say', 'Vướng']],
              [
                ['set', 'Chặn', ['var', 'Làn']],
                ['set', 'Làn', ['var', 'Kế']],
                ['add', 'Đổi', 1],
                ['add', 'Ngang', 40],
                ['go', ['var', 'Ngang'], ['-', ['×', ['-', ['var', 'Làn'], 1], 50], 50]],
              ],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['send', 'Báo'],
      ],
      [
        1,
        ['receive', 'Báo'],
        ['go', -140, ['-', ['×', ['-', ['var', 'Chặn'], 1], 50], 50]],
      ],
      [2, ['receive', 'Báo'], ['say', ['join', 'Đổi ', ['var', 'Đổi']]]],
      [3, ['flag'], ['go', 150, 0]],
      [2, ['click'], ['push', 2, 'Dãy']],
      [1, ['click'], ['push', 1, 'Dãy']],
      [3, ['click'], ['push', 3, 'Dãy']],
      [1, ['flag'], ['go', -140, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Chặn' && Array.isArray(r[2]) && r[2][1] === 'Làn'),
      kind: 'variable',
      wrong: ['set', 'Chặn', ['var', 'Kế']],
    }),
    expect: {
      Làn: 3,
      Chặn: 2,
      Đổi: 2,
      Kế: 3,
      Ngang: 0,
      Khóa: 1,
      x: 0,
      y: 50,
      startX: -80,
      otherY: 0,
      list: '2,1,3',
      say: 'Đổi 2',
    },
    criteria: [
      'Rùa chặn làn vừa rời',
      'Trở lại làn đang chặn thì không được tính',
      'Mỗi lần sang làn khác thì tiến thêm một đoạn',
      'Bạn chắn đường · chặn làn mới',
      'Đổi chỗ lưu làn cũ thành làn vừa tới để rùa chặn nhầm.',
    ],
    hint: 'Chặn nhầm làn:Đổi làn cũ đang lưu thành làn vừa tới.',
    printBreak: { 2: 2 },
    dense: true,
  },
  {
    id: 'S343',
    pixar: [['ech', 'ca', 'the-so', 'dong-ho', '@la'], 'ao-sen'],
    actors: ['Ếch', 'Cá', 'Thẻ số', 'Đồng hồ', 'Lá sen'],
    positions: [[-30, 20], [100, 30], [-150, 80], [140, 80], [20, -40]],
    sizes: [36, 36, 36, 36, 70],
    layers: [5, 4, 2, 3, 1],
    vars: ['Khóa', 'Đích', 'Thẻ', 'Khớp', 'i', 'Mã', 'U', 'V', 'W', 'Giờ', 'Số'],
    hiddenVars: ['Khóa', 'i', 'Mã', 'U', 'V', 'W'],
    lists: { Dãy: [], Lượt: [] },
    guide: 'Bấm Đồng hồ để nhớ lá 3, hoặc bấm Cá để nhớ lá 1, rồi bấm Ếch. Cả hai cách đều đảo về chỗ cũ, nhưng số nhớ khác nhau. Bấm Ếch khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 0 }],
        expect: { Đích: 3, Thẻ: 4, Khớp: 3, Giờ: 3, Số: 4, Khóa: 1, list: '4,1,7', say: 'Về chỗ', x: -30, startX: -30 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 0 }],
        expect: { Đích: 1, Thẻ: 1, Khớp: 3, Giờ: 3, Số: 1, Khóa: 1, list: '4,1,7', say: 'Về chỗ', x: -30, startX: -30 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Đích: 0, Thẻ: 0, Khớp: 0, Giờ: 0, Số: 0, Khóa: 0, list: '4,1,7', say: 'Chưa chọn', x: -30, startX: -30 },
      },
    ],
    scripts: [
      [
        0,
        ['receive', 'Đảo'],
        ['set', 'i', 1],
        [
          'repeat',
          4,
          [
            ['set', 'Mã', ['item', ['var', 'i'], 'Lượt']],
            ['set', 'U', ['item', 1, 'Dãy']],
            ['set', 'V', ['item', 2, 'Dãy']],
            ['set', 'W', ['item', 3, 'Dãy']],
            ['wipe', 'Dãy'],
            [
              'either',
              ['=', ['var', 'Mã'], 1],
              [
                ['push', ['var', 'V'], 'Dãy'],
                ['push', ['var', 'U'], 'Dãy'],
                ['push', ['var', 'W'], 'Dãy'],
              ],
              [
                ['push', ['var', 'U'], 'Dãy'],
                ['push', ['var', 'W'], 'Dãy'],
                ['push', ['var', 'V'], 'Dãy'],
              ],
            ],
            ['if', ['=', ['var', 'i'], 2], [['set', 'Thẻ', ['item', ['var', 'Đích'], 'Dãy']]]],
            ['add', 'i', 1],
          ],
        ],
        ['if', ['=', ['item', 1, 'Dãy'], 4], [['add', 'Khớp', 1]]],
        ['if', ['=', ['item', 2, 'Dãy'], 1], [['add', 'Khớp', 1]]],
        ['if', ['=', ['item', 3, 'Dãy'], 7], [['add', 'Khớp', 1]]],
        [
          'either',
          ['=', ['var', 'Khớp'], 3],
          [['send', 'Về']],
          [['say', 'Lạc']],
        ],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Đích', 0],
        ['set', 'Thẻ', 0],
        ['set', 'Khớp', 0],
        ['set', 'Giờ', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Lượt'],
        ['push', 4, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 7, 'Dãy'],
        ['push', 1, 'Lượt'],
        ['push', 2, 'Lượt'],
        ['push', 2, 'Lượt'],
        ['push', 1, 'Lượt'],
        ['say', 'Chọn lá'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Đích'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đảo']]]],
        ],
      ],
      [3, ['click'], ['set', 'Đích', 3]],
      [1, ['click'], ['set', 'Đích', 1]],
      [1, ['receive', 'Về'], ['say', 'Về chỗ']],
      [2, ['receive', 'Về'], ['set', 'Số', ['var', 'Thẻ']]],
      [3, ['receive', 'Về'], ['set', 'Giờ', ['var', 'Khớp']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'push' && r[1] === 2 && r[2] === 'Lượt'),
      kind: 'variable',
      wrong: ['push', 1, 'Lượt'],
    }),
    expect: { Đích: 3, Thẻ: 4, Khớp: 3, Giờ: 3, Số: 4, Khóa: 1, list: '4,1,7', say: 'Về chỗ', x: -30, startX: -30 },
    criteria: [
      'Mỗi mã đổi chỗ hai lá',
      'Lá đích được nhớ trước khi đảo ngược',
      'Đảo đúng thứ tự thì ba lá về chỗ cũ',
      'Ao đổi chỗ · mã thứ hai',
      'Đổi mã thứ hai từ 2 thành 1 để lượt tiến bị lặp và không đảo về.',
    ],
    hint: 'Mã thứ hai:Đổi mã thứ hai từ 2 thành 1.',
  },
  {
    id: 'S361',
    pixar: [['tho', 'dong-ho', '@bac'], 'lop-hoc'],
    actors: ['Thỏ', 'Đồng hồ', 'Cầu thang'],
    positions: [[-60, -20], [120, 70], [80, -40]],
    sizes: [36, 36, 32],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Bậc'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Thỏ. Quỹ có bốn giây và mỗi bước tiêu một giây. Bậc cao nhất là số bước đi hết quỹ.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Bậc', 0], ['say', 'Bước đi']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Bước']]]],
      [0, ['receive', 'Bước'], ['repeat', 4, [['add', 'Bậc', 1]]], ['say', 'Hết giờ']],
      [1, ['flag']],
    ],
    bug: (scripts) => {
      const path = findPath(scripts, (r) => r[0] === 'repeat' && r[1] === 4);
      const row = path.reduce((a, i) => a[i], scripts);
      return { path, kind: 'variable', wrong: ['repeat', 2, row[2]] };
    },
    expect: { Bậc: 4, Khóa: 1, say: 'Hết giờ', x: -60, startX: -60 },
    criteria: [
      'Mỗi bước tiêu một giây trong quỹ',
      'Bậc tăng đúng một lần mỗi bước',
      'Hết quỹ thì dừng ở bậc cao nhất',
      'Bước tính giờ · quỹ còn hai',
      'Đổi số bước từ 4 thành 2 để quỹ hết sớm.',
    ],
    hint: 'Quỹ còn hai:Đổi số bước từ 4 thành 2.',
  },
  {
    id: 'S371',
    pixar: [['ech', 'vien-ngoc', '@la'], 'ao-sen'],
    actors: ['Ếch', 'Ngọc', 'Lá sen'],
    positions: [[-20, 10], [90, 20], [-80, -40]],
    sizes: [36, 36, 70],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Yêu', 'Tầng', 'i'],
    hiddenVars: ['Khóa', 'i'],
    lists: { Dãy: [] },
    guide: 'Màu yêu cầu bắt đầu là 1. Bấm Ngọc khi đang cần 1, bấm Lá sen khi đang cần 2. Đủ bốn lần xen màu thì tầng 4. Hai lần thì tầng 2. Bấm Lá sen ngay từ đầu thì sai màu. Bấm Ếch khi chưa nhặt thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 2 }, { actor: 1 }, { actor: 2 }],
        expect: { Yêu: 1, Tầng: 4, Khóa: 0, say: 'Tầng 4', x: -20, startX: -20 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 2 }],
        expect: { Yêu: 1, Tầng: 2, Khóa: 0, say: 'Tầng 2', x: -20, startX: -20 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { Yêu: 1, Tầng: 0, Khóa: 0, say: 'Sai màu', x: -20, startX: -20 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Yêu: 1, Tầng: 0, Khóa: 0, say: 'Chưa chọn', x: -20, startX: -20 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Yêu', 1], ['set', 'Tầng', 0], ['say', 'Chọn màu']],
      [
        1,
        ['click'],
        [
          'either',
          ['=', ['var', 'Yêu'], 1],
          [
            ['add', 'Tầng', 1],
            ['set', 'Yêu', ['-', 3, ['var', 'Yêu']]],
            ['say', ['join', 'Tầng ', ['var', 'Tầng']]],
          ],
          [['say', 'Sai màu']],
        ],
      ],
      [
        2,
        ['click'],
        [
          'either',
          ['=', ['var', 'Yêu'], 2],
          [
            ['add', 'Tầng', 1],
            ['set', 'Yêu', ['-', 3, ['var', 'Yêu']]],
            ['say', ['join', 'Tầng ', ['var', 'Tầng']]],
          ],
          [['say', 'Sai màu']],
        ],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Tầng'], 0], [['say', 'Chưa chọn']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Yêu' && Array.isArray(r[2])),
      kind: 'variable',
      wrong: ['set', 'Yêu', 1],
    }),
    expect: { Yêu: 1, Tầng: 4, Khóa: 0, say: 'Tầng 4', x: -20, startX: -20 },
    criteria: [
      'Chỉ nhặt đúng màu đang yêu cầu',
      'Màu yêu cầu đổi ngay sau lần nhặt đúng',
      'Tầng bằng số lần nhặt đúng',
      'Hai sắc ngọc · không đổi màu',
      'Đổi phép lật màu thành luôn đặt 1 để chuỗi xen không còn tác dụng.',
    ],
    hint: 'Không đổi màu:Đổi phép lật màu thành luôn đặt 1.',
  },
  {
    id: 'S379',
    pixar: [['gio-sao', '@nuoc', 'vien-ngoc'], 'khu-vuon'],
    actors: ['Giỏ sao', 'Giọt nước', 'Ngọc'],
    positions: [[-30, 20], [40, -80], [110, 40]],
    sizes: [36, 50, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Giỏ', 'Nước', 'Vạch'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Ngọc để hứng, bấm Giọt nước nếu bỏ lỡ. Ba ngọc và một giọt thì qua màn. Hai ngọc thì thiếu. Bấm Giỏ sao khi chưa hứng thì được nhắc. Nước tới vạch thì ngập.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 1 }, { actor: 0 }],
        expect: { Giỏ: 3, Nước: 1, Vạch: 2, Khóa: 1, say: 'Qua màn', x: -30, y: 20, startX: -30, otherY: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: { Giỏ: 2, Nước: 0, Vạch: 2, Khóa: 1, say: 'Thiếu', x: -30, y: 20, startX: -30, otherY: -80 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Giỏ: 0, Nước: 0, Vạch: 2, Khóa: 0, say: 'Chưa hứng', x: -30, y: 20, startX: -30, otherY: -80 },
      },
    ],
    scripts: [
      [1, ['flag'], ['go', 40, -80]],
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Giỏ', 0], ['set', 'Nước', 0], ['set', 'Vạch', 2], ['say', 'Hứng ngọc']],
      [2, ['click'], ['add', 'Giỏ', 1]],
      [1, ['click'], ['add', 'Nước', 1], ['go', 40, ['+', -80, ['×', ['var', 'Nước'], 40]]]],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Giỏ'], 0],
          [['say', 'Chưa hứng']],
          [
            ['set', 'Khóa', 1],
            [
              'either',
              ['<', ['var', 'Giỏ'], 3],
              [['say', 'Thiếu']],
              [
                [
                  'either',
                  ['<', ['var', 'Nước'], ['var', 'Vạch']],
                  [['say', 'Qua màn']],
                  [['say', 'Ngập']],
                ],
              ],
            ],
          ],
        ],
      ],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Vạch' && r[2] === 2),
      kind: 'condition',
      wrong: ['set', 'Vạch', 1],
    }),
    expect: { Giỏ: 3, Nước: 1, Vạch: 2, Khóa: 1, say: 'Qua màn', x: -30, y: 20, startX: -30, otherY: -40 },
    criteria: [
      'Ngọc hứng được thì giỏ tăng',
      'Ngọc rơi thì nước hồ dâng',
      'Qua màn khi giỏ đủ trước vạch ngập',
      'Mưa ngọc · vạch ngập sớm',
      'Đổi vạch ngập từ 2 thành 1 để hồ bị tính là ngập.',
    ],
    hint: 'Vạch ngập sớm:Đổi vạch ngập từ 2 thành 1.',
  },
  {
    id: 'S387',
    pixar: [['ech', '@moc', 'vien-ngoc', 'the-so'], 'thanh-pho-dem'],
    actors: ['Ếch', 'Mốc vàng', 'Ngọc', 'Thẻ số'],
    positions: [[-40, 10], [-120, 40], [100, 20], [140, 80]],
    sizes: [36, 90, 36, 36],
    layers: [4, 1, 3, 2],
    vars: ['Khóa', 'Mở', 'Ngọc', 'Giờ', 'Điểm', 'i', 'Nhánh', 'Số'],
    hiddenVars: ['Khóa', 'i', 'Nhánh'],
    lists: { Dãy: [] },
    guide: 'Bấm Thẻ số để đi nhánh thời gian, bấm Ngọc để lấy ngọc và đóng cửa, rồi bấm Ếch. Một lần thẻ rồi ngọc thì điểm 4. Bốn lần thẻ thì điểm 12. Bấm Ếch khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 2 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { Mở: 0, Ngọc: 1, Giờ: 1, Điểm: 4, Số: 4, Khóa: 1, list: '2,1,2,2', say: 'Điểm 4', x: -40, startX: -40, other: 40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { Mở: 1, Ngọc: 0, Giờ: 4, Điểm: 12, Số: 12, Khóa: 1, list: '2,2,2,2', say: 'Điểm 12', x: -40, startX: -40, other: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Mở: 1, Ngọc: 0, Giờ: 0, Điểm: 0, Số: 0, Khóa: 0, list: '', say: 'Chưa chọn', x: -40, startX: -40, other: -120 },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Mở', 1],
        ['set', 'Ngọc', 0],
        ['set', 'Giờ', 0],
        ['set', 'Điểm', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['say', 'Chọn nhánh'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Dãy'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Hang']]]],
        ],
      ],
      [
        0,
        ['receive', 'Hang'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Nhánh', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['=', ['var', 'Nhánh'], 1],
              [
                ['add', 'Ngọc', 1],
                ['set', 'Mở', 0],
              ],
              [['if', ['=', ['var', 'Mở'], 1], [['add', 'Giờ', 1]]]],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['set', 'Điểm', ['+', ['×', ['var', 'Giờ'], 3], ['var', 'Ngọc']]],
        ['send', 'Chốt'],
      ],
      [1, ['receive', 'Chốt'], ['go', ['-', 40, ['×', ['var', 'Mở'], 80]], 40]],
      [2, ['flag']],
      [3, ['receive', 'Chốt'], ['set', 'Số', ['var', 'Điểm']], ['say', ['join', 'Điểm ', ['var', 'Điểm']]]],
      [3, ['click'], ['push', 2, 'Dãy']],
      [2, ['click'], ['push', 1, 'Dãy']],
      [1, ['flag'], ['go', -120, 40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Mở' && r[2] === 0),
      kind: 'variable',
      wrong: ['set', 'Mở', 1],
    }),
    expect: { Mở: 0, Ngọc: 1, Giờ: 1, Điểm: 4, Số: 4, Khóa: 1, list: '2,1,2,2', say: 'Điểm 4', x: -40, startX: -40, other: 40 },
    criteria: [
      'Nhánh ngọc đóng cửa lấy thời gian',
      'Nhánh thời gian chỉ tính khi cửa còn mở',
      'Điểm bằng ba lần số giây dư cộng số ngọc',
      'Hang hai nhánh · cửa không đóng',
      'Đổi đặt Mở thành 0 sang thành 1 để cửa thời gian không đóng.',
    ],
    hint: 'Cửa không đóng:Đổi đặt Mở thành 0 sang thành 1.',
  },
  {
    id: 'S393',
    pixar: [['ban-nho', 'o-khoa', 'the-so', 'dong-ho', '@bac'], 'bang-lop-hoc'],
    actors: ['Bạn nhỏ', 'Ổ khóa', 'Thẻ số', 'Đồng hồ', 'Cầu thang'],
    positions: [[-40, -20], [-130, 30], [150, 70], [-150, 80], [120, -50]],
    sizes: [36, 36, 36, 36, 32],
    layers: [5, 4, 2, 3, 1],
    vars: ['Khóa', 'Tầng', 'Mốc', 'Cứu2', 'Cứu4', 'i', 'Kế', 'Số', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Kế'],
    lists: { Lượt: [], Dãy: [] },
    guide: 'Bấm Thẻ số khi làm đúng, bấm Cầu thang khi làm sai, rồi bấm Bạn nhỏ. Đúng đúng sai đúng đúng sai đúng thì về tầng 5 và mỗi mốc cứu một lần. Năm lần đúng thì không dùng mốc cứu. Bấm Bạn nhỏ khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 4 }, { actor: 2 }, { actor: 2 }, { actor: 4 }, { actor: 2 }, { actor: 0 }],
        expect: {
          Tầng: 5, Mốc: 4, Cứu2: 1, Cứu4: 1, Số: 2, Giờ: 5, Khóa: 1, wear: 2, x: 80, y: -20, startX: -40, list: '1,2,2,3,4,4,5', say: 'Tầng 5',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 0 }],
        expect: {
          Tầng: 5, Mốc: 4, Cứu2: 0, Cứu4: 0, Số: 0, Giờ: 5, Khóa: 1, wear: 2, x: 80, y: -20, startX: -40, list: '1,2,3,4,5', say: 'Tầng 5',
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          Tầng: 0, Mốc: 0, Cứu2: 0, Cứu4: 0, Số: 0, Giờ: 0, Khóa: 0, wear: 1, x: -40, y: -20, startX: -40, list: '', say: 'Chưa chọn',
        },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Tầng', 0],
        ['set', 'Mốc', 0],
        ['set', 'Cứu2', 0],
        ['set', 'Cứu4', 0],
        ['set', 'Giờ', 0],
        ['set', 'Số', 0],
        ['wipe', 'Lượt'],
        ['wipe', 'Dãy'],
        ['wear', 'Một'],
        ['go', -40, -20],
        ['say', 'Chọn tầng'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Lượt'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Leo']]]],
        ],
      ],
      [
        0,
        ['receive', 'Leo'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Lượt'],
          [
            ['set', 'Kế', ['item', ['var', 'i'], 'Lượt']],
            ['send', 'Bước'],
            ['go', ['-', ['×', ['var', 'Tầng'], 24], 40], -20],
            ['push', ['var', 'Tầng'], 'Dãy'],
            ['add', 'i', 1],
          ],
        ],
        ['if', ['>', ['var', 'Tầng'], 4], [['wear', 'Hai']]],
        ['send', 'Ghi'],
      ],
      [
        0,
        ['receive', 'Bước'],
        [
          'either',
          ['=', ['var', 'Kế'], 1],
          [
            ['add', 'Tầng', 1],
            ['if', ['=', ['var', 'Tầng'], 2], [['set', 'Mốc', 2]]],
            ['if', ['=', ['var', 'Tầng'], 4], [['set', 'Mốc', 4]]],
          ],
          [
            ['if', ['=', ['var', 'Mốc'], 2], [['add', 'Cứu2', 1]]],
            ['if', ['=', ['var', 'Mốc'], 4], [['add', 'Cứu4', 1]]],
            ['set', 'Tầng', ['var', 'Mốc']],
          ],
        ],
      ],
      [2, ['receive', 'Ghi'], ['set', 'Số', ['+', ['var', 'Cứu2'], ['var', 'Cứu4']]]],
      [3, ['receive', 'Ghi'], ['set', 'Giờ', ['var', 'Tầng']], ['say', ['join', 'Tầng ', ['var', 'Tầng']]]],
      [4, ['flag'], ['go', 120, -50]],
      [2, ['click'], ['push', 1, 'Lượt']],
      [4, ['click'], ['push', 0, 'Lượt']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Tầng' && Array.isArray(r[2]) && r[2][1] === 'Mốc'),
      kind: 'condition',
      wrong: ['set', 'Tầng', 0],
    }),
    expect: {
      Tầng: 5,
      Mốc: 4,
      Cứu2: 1,
      Cứu4: 1,
      Số: 2,
      Giờ: 5,
      Khóa: 1,
      wear: 2,
      x: 80,
      y: -20,
      startX: -40,
      list: '1,2,2,3,4,4,5',
      say: 'Tầng 5',
    },
    criteria: [
      'Đúng thì lên một tầng và gặp mốc thì lưu mốc',
      'Sai thì về mốc gần nhất chứ không về đầu',
      'Mỗi mốc đếm số lần được dùng để cứu',
      'Tháp thử thách · về đầu hang',
      'Đổi chỗ đặt tầng theo mốc thành đặt 0 để mọi lần sai đều về đầu.',
    ],
    hint: 'Về đầu hang:Đổi đặt tầng theo mốc thành đặt 0.',
  },
  {
    id: 'S411',
    pixar: [['mat-troi', 'mam-cay', '@moc'], 'khu-vuon'],
    actors: ['Mặt Trời', 'Mầm cây', 'Mốc vàng'],
    positions: [[-40, -50], [60, -10], [0, 0]],
    sizes: [36, 36, 70],
    layers: [3, 2, 1],
    vars: [],
    hiddenVars: [],
    dragActor: 0,
    guide: 'Giữ mặt trời kéo dọc. Thả ở y 40, trên chân trời, thì mặt trời nói ngày. Thả ở y -20 thì còn đêm. Mức 1 hết khối nên mầm không nói hộ và không đổi trang phục.',
    gestures: [
      {
        kind: 'drag',
        path: [[-40, -50], [-40, 10], [-40, 40]],
        expect: { x: -40, y: 40, startX: -40, wear: 1, say: 'Ngày' },
      },
      {
        kind: 'drag',
        path: [[-40, -50], [-40, -30], [-40, -20]],
        expect: { x: -40, y: -20, startX: -40, wear: 1, say: 'Còn đêm' },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['go', -40, -50],
        [
          'loop',
          [
            [
              'either',
              ['pressed'],
              [['go', -40, ['my']]],
              [['either', ['>', ['height'], 0], [['say', 'Ngày']], [['say', 'Còn đêm']]]],
            ],
          ],
        ],
      ],
      [1, ['flag']],
      [2, ['flag']],
      [0, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '>' && r[1][0] === 'height'),
      kind: 'condition',
      wrong: ['<', ['height'], 0],
    }),
    expect: { x: -40, y: 40, startX: -40, say: 'Ngày', wear: 1 },
    criteria: [
      'Mặt trời chỉ được tính khi vượt mốc',
      'Mặt trời nói ngày sau khi vượt mốc',
      'Dưới mốc thì trời vẫn là đêm',
      'Nắng đầu ngày · dưới mốc',
      'Đổi vượt mốc thành còn dưới mốc để trời không sang ngày.',
    ],
    hint: 'Dưới mốc:Đổi vượt chân trời thành còn ở dưới.',
  },
  {
    id: 'S418',
    pixar: [['ban-nho', 'ban-dong-hanh', '@hop'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Hòm'],
    positions: [[-50, 10], [50, 10], [0, -40]],
    sizes: [36, 36, 55],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Đã1', 'Đã2', 'Số'],
    hiddenVars: ['Khóa'],
    lists: { Dãy: [] },
    guide: 'Bấm Bạn nhỏ và Bạn đồng hành, mỗi người một lá. Bấm lại người đã bỏ thì lá không vào hòm. Rồi bấm Hòm. Đủ hai lá thì niêm. Một lá thì thừa. Chưa bấm ai thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 0 }, { actor: 0 }, { actor: 1 }, { actor: 2 }],
        expect: { Khóa: 0, Đã1: 1, Đã2: 1, Số: 2, list: '1,2', say: 'Niêm', x: -50, startX: -50 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 2 }],
        expect: { Khóa: 0, Đã1: 0, Đã2: 1, Số: 1, list: '2', say: 'Thừa', x: -50, startX: -50 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { Khóa: 0, Đã1: 0, Đã2: 0, Số: 0, list: '', say: 'Chưa đủ', x: -50, startX: -50 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Đã1', 0], ['set', 'Đã2', 0], ['set', 'Số', 0], ['wipe', 'Dãy'], ['say', 'Bỏ phiếu']],
      [0, ['click'], ['if', ['=', ['var', 'Đã1'], 0], [['set', 'Đã1', 1], ['push', 1, 'Dãy']]]],
      [1, ['click'], ['if', ['=', ['var', 'Đã2'], 0], [['set', 'Đã2', 1], ['push', 2, 'Dãy']]]],
      [
        2,
        ['click'],
        [
          'either',
          ['=', ['length', 'Dãy'], 0],
          [['say', 'Chưa đủ']],
          [
            ['set', 'Số', ['length', 'Dãy']],
            ['either', ['=', ['var', 'Số'], 2], [['wear', 'Hai'], ['say', 'Niêm']], [['say', 'Thừa']]],
          ],
        ],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Đã1' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Đã1', 0],
    }),
    expect: { Khóa: 0, Đã1: 1, Đã2: 1, Số: 2, list: '1,2', say: 'Niêm', x: -50, startX: -50 },
    criteria: [
      'Mỗi người có đúng một lá trong hòm',
      'Lá bỏ thêm của cùng một người không vào hòm',
      'Hòm niêm khi đủ hai lá hợp lệ',
      'Một lá phiếu · lá thứ hai',
      'Đổi dấu đã bỏ phiếu thành chưa bỏ để cùng một người bỏ hai lá.',
    ],
    hint: 'Lá thứ hai:Đổi dấu đã bỏ thành chưa bỏ.',
  },
  {
    id: 'S425',
    pixar: [['ban-nho', 'ro-bot-nho', '@binh'], 'khu-vuon'],
    actors: ['Bạn nhỏ', 'Rô-bốt', 'Bình'],
    positions: [[-40, 0], [90, 20], [10, -30]],
    sizes: [36, 36, 50],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Hạn', 'Lần', 'Tránh', 'Mới', 'i'],
    hiddenVars: ['Khóa', 'i'],
    guide: 'Bấm Bình mỗi lần dùng chai. Còn trong hạn 3 thì cộng số chai đã tránh. Lần thứ tư đổi chai mới và đếm lại từ một. Hai lần thì tránh 2. Bấm Bạn nhỏ khi chưa dùng thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 2 }, { actor: 2 }],
        expect: { Khóa: 0, Hạn: 3, Lần: 1, Tránh: 3, Mới: 1, say: 'Tránh 3', x: -40, startX: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }],
        expect: { Khóa: 0, Hạn: 3, Lần: 2, Tránh: 2, Mới: 0, say: 'Tránh 2', x: -40, startX: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Khóa: 0, Hạn: 3, Lần: 0, Tránh: 0, Mới: 0, say: 'Chưa chọn', x: -40, startX: -40 },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Hạn', 3],
        ['set', 'Lần', 0],
        ['set', 'Tránh', 0],
        ['set', 'Mới', 0],
        ['say', 'Chọn chai'],
      ],
      [
        2,
        ['click'],
        ['add', 'Lần', 1],
        [
          'either',
          ['>', ['var', 'Lần'], ['var', 'Hạn']],
          [['set', 'Lần', 1], ['add', 'Mới', 1], ['send', 'Đổi']],
          [['add', 'Tránh', 1]],
        ],
        ['say', ['join', 'Tránh ', ['var', 'Tránh']]],
      ],
      [
        0,
        ['click'],
        ['either', ['=', ['var', 'Tránh'], 0], [['say', 'Chưa chọn']], [['say', ['join', 'Tránh ', ['var', 'Tránh']]]]],
      ],
      [1, ['flag']],
      [2, ['flag'], ['wear', 'Một']],
      [2, ['receive', 'Đổi'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Hạn'),
      kind: 'variable',
      wrong: ['set', 'Hạn', 1],
    }),
    expect: { Khóa: 0, Hạn: 3, Lần: 1, Tránh: 3, Mới: 1, say: 'Tránh 3', x: -40, startX: -40 },
    criteria: [
      'Mỗi lần dùng tăng số lần của chai hiện tại',
      'Trong hạn thì cộng một chai đã tránh mua thêm',
      'Quá hạn thì đổi chai mới và đếm lại từ một',
      'Nhựa dùng lại · hạn còn một',
      'Đổi hạn dùng lại từ 3 thành 1 để phải đổi chai sớm.',
    ],
    hint: 'Hạn còn một:Đổi hạn dùng lại từ 3 thành 1.',
  },
  {
    id: 'S433',
    pixar: [['ban-nho', 'ro-bot-nho', '@giay', '@binh', '@qua'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Rô-bốt', 'Giấy', 'Bình', 'Quả'],
    positions: [[-30, -20], [110, 40], [-120, 20], [0, 30], [120, -40]],
    sizes: [36, 36, 40, 45, 40],
    layers: [5, 4, 2, 3, 1],
    vars: ['Khóa', 'Giấy', 'Bình', 'Quả', 'i', 'Vỏ', 'Ruột', 'Số'],
    hiddenVars: ['Khóa', 'i', 'Vỏ', 'Ruột'],
    lists: { Dãy: [] },
    guide: 'Bấm Giấy, Quả hoặc Bình để xếp từng phần. Giấy rồi quả, bình rồi quả, giấy rồi bình thì mỗi thùng được 2. Chỉ giấy rồi quả thì giấy 1 và quả 1. Bấm Bạn nhỏ khi chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 4 }, { actor: 3 }, { actor: 4 }, { actor: 2 }, { actor: 3 }, { actor: 0 }],
        expect: { Khóa: 1, Giấy: 2, Bình: 2, Quả: 2, Số: 6, list: '1,3,2,3,1,2', say: 'Giấy 2', x: -30, startX: -30 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 4 }, { actor: 0 }],
        expect: { Khóa: 1, Giấy: 1, Bình: 0, Quả: 1, Số: 2, list: '1,3', say: 'Giấy 1', x: -30, startX: -30 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Khóa: 0, Giấy: 0, Bình: 0, Quả: 0, Số: 0, list: '', say: 'Chưa chọn', x: -30, startX: -30 },
      },
    ],
    scripts: [
      [
        0,
        ['receive', 'Thùng'],
        ['set', 'i', 1],
        [
          'repeat',
          3,
          [
            [
              'either',
              ['>', ['var', 'i'], ['length', 'Dãy']],
              [['add', 'i', 0]],
              [
                ['set', 'Vỏ', ['item', ['var', 'i'], 'Dãy']],
                ['add', 'i', 1],
                ['set', 'Ruột', ['item', ['var', 'i'], 'Dãy']],
                ['add', 'i', 1],
                ['either', ['=', ['var', 'Vỏ'], 1], [['add', 'Giấy', 1]], [['add', 'Bình', 1]]],
                [
                  'either',
                  ['=', ['var', 'Ruột'], 3],
                  [['add', 'Quả', 1]],
                  [['either', ['=', ['var', 'Ruột'], 1], [['add', 'Giấy', 1]], [['add', 'Bình', 1]]]],
                ],
              ],
            ],
          ],
        ],
        ['set', 'Số', ['+', ['+', ['var', 'Giấy'], ['var', 'Bình']], ['var', 'Quả']]],
        ['send', 'Hiện'],
        ['say', ['join', 'Giấy ', ['var', 'Giấy']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giấy', 0],
        ['set', 'Bình', 0],
        ['set', 'Quả', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['say', 'Chọn thùng'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Dãy'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Thùng']]]],
        ],
      ],
      [2, ['click'], ['push', 1, 'Dãy']],
      [3, ['click'], ['push', 2, 'Dãy']],
      [4, ['click'], ['push', 3, 'Dãy']],
      [1, ['receive', 'Hiện'], ['set', 'Số', ['var', 'Số']]],
      [2, ['flag'], ['go', -120, 20]],
      [3, ['flag'], ['go', 0, 30]],
      [4, ['flag'], ['go', 120, -40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Ruột'),
      kind: 'variable',
      wrong: ['set', 'Ruột', ['var', 'Vỏ']],
    }),
    expect: { Khóa: 1, Giấy: 2, Bình: 2, Quả: 2, Số: 6, list: '1,3,2,3,1,2', say: 'Giấy 2', x: -30, startX: -30 },
    criteria: [
      'Mỗi món được tách thành vỏ và ruột',
      'Vỏ giấy và vỏ bình vào hai thùng khác nhau',
      'Ruột vào thùng của đúng loại',
      'Thùng ba màu · ruột thành vỏ',
      'Đổi phần ruột thành chính phần vỏ để ruột không vào thùng riêng.',
    ],
    hint: 'Ruột thành vỏ:Đổi phần ruột thành chính phần vỏ.',
    dense: true,
  },
  {
    id: 'S443',
    pixar: [['mam-cay', 'mat-troi', 'dong-ho', '@nuoc', '@hoa'], 'khu-vuon'],
    actors: ['Mầm cây', 'Mặt Trời', 'Đồng hồ', 'Giọt nước', 'Hoa'],
    positions: [[-20, -30], [100, 50], [-140, 70], [40, 20], [80, -40]],
    sizes: [36, 36, 36, 40, 40],
    layers: [5, 3, 4, 2, 1],
    vars: ['Khóa', 'Nước', 'Lớn', 'Thiếu', 'Nắng', 'i', 'Mưa', 'Giờ', 'Số'],
    hiddenVars: ['Khóa', 'i', 'Mưa'],
    lists: { Dãy: [], Mưa: [] },
    guide: 'Bấm Giọt nước cho ngày mưa, bấm Mặt Trời cho ngày nắng, rồi bấm Mầm cây. Mưa nắng mưa nắng nắng mưa nắng thì cây lớn 6 và thiếu 1. Ba ngày mưa thì không thiếu. Bấm Mầm cây khi chưa lập thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 1 }, { actor: 3 }, { actor: 1 }, { actor: 1 }, { actor: 3 }, { actor: 1 }, { actor: 0 }],
        expect: {
          Khóa: 1, Nước: 0, Lớn: 6, Thiếu: 1, Nắng: 4, Giờ: 1, Số: 4, other: 80, wear: 2, list: '1,0,1,0,0,1,0', say: 'Lớn 6', x: -20, startX: -20,
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: {
          Khóa: 1, Nước: 3, Lớn: 3, Thiếu: 0, Nắng: 0, Giờ: 0, Số: 0, other: 100, wear: 1, list: '1,2,3', say: 'Lớn 3', x: -20, startX: -20,
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          Khóa: 0, Nước: 0, Lớn: 0, Thiếu: 0, Nắng: 0, Giờ: 0, Số: 0, other: 100, wear: 1, list: '', say: 'Chưa lập', x: -20, startX: -20,
        },
      },
    ],
    scripts: [
      [
        0,
        ['receive', 'Ngày'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Mưa'],
          [
            ['set', 'Mưa', ['item', ['var', 'i'], 'Mưa']],
            ['either', ['=', ['var', 'Mưa'], 1], [['add', 'Nước', 2]], [['add', 'Nắng', 1]]],
            [
              'either',
              ['>', ['var', 'Nước'], 0],
              [['add', 'Nước', -1], ['add', 'Lớn', 1], ['push', ['var', 'Nước'], 'Dãy']],
              [['add', 'Thiếu', 1], ['push', 0, 'Dãy']],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['if', ['>', ['var', 'Lớn'], 4], [['wear', 'Hai']]],
        ['if', ['>', ['var', 'Nắng'], 0], [['set', 'Số', ['var', 'Nắng']]]],
        ['send', 'Chốt'],
        ['say', ['join', 'Lớn ', ['var', 'Lớn']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Nước', 0],
        ['set', 'Lớn', 0],
        ['set', 'Thiếu', 0],
        ['set', 'Nắng', 0],
        ['set', 'Giờ', 0],
        ['set', 'Số', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Mưa'],
        ['wear', 'Một'],
        ['go', -20, -30],
        ['say', 'Lập lịch'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Mưa'], 0],
          [['say', 'Chưa lập']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Ngày']]]],
        ],
      ],
      [3, ['click'], ['push', 1, 'Mưa']],
      [1, ['click'], ['push', 0, 'Mưa']],
      [1, ['flag'], ['go', 100, 50]],
      [1, ['receive', 'Chốt'], ['go', ['-', 100, ['×', ['var', 'Thiếu'], 20]], 50]],
      [2, ['receive', 'Chốt'], ['set', 'Giờ', ['var', 'Thiếu']]],
      [4, ['flag'], ['go', 80, -40]],
      [4, ['receive', 'Chốt'], ['go', 80, ['-', ['×', ['var', 'Lớn'], 6], 20]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'add' && r[1] === 'Nước' && r[2] === 2),
      kind: 'variable',
      wrong: ['add', 'Nước', 1],
    }),
    expect: {
      Khóa: 1,
      Nước: 0,
      Lớn: 6,
      Thiếu: 1,
      Nắng: 4,
      Giờ: 1,
      Số: 4,
      other: 80,
      wear: 2,
      list: '1,0,1,0,0,1,0',
      say: 'Lớn 6',
      x: -20,
      startX: -20,
    },
    criteria: [
      'Ngày mưa cộng nước và ngày nắng không cộng',
      'Nước dư được giữ sang ngày hôm sau',
      'Ngày không còn nước thì tính là thiếu',
      'Vườn một tháng · mưa chỉ một giọt',
      'Đổi mưa từ hai giọt thành một giọt để không còn nước dư.',
    ],
    hint: 'Mưa chỉ một giọt:Đổi mưa từ hai giọt thành một.',
  },
  {
    id: 'S461',
    pixar: [['ban-nho', 'o-khoa', '@ve-a'], 'nha-ga'],
    actors: ['Bạn nhỏ', 'Ổ khóa', 'Vé A'],
    positions: [[-40, 0], [70, 20], [-120, 30]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['In', 'Hôm'],
    hiddenVars: [],
    guide: 'Bấm Vé A để đặt vé trước cổng. Ngày in trùng ngày tham quan thì khóa báo hợp lệ. Bấm Bạn nhỏ khi chưa đặt thì được nhắc. Mức 1 hết khối nên vé không kéo tự do và khóa không trượt.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }],
        expect: { In: 5, Hôm: 5, say: 'Hợp lệ', x: -40, startX: -40, other: 70 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { In: 5, Hôm: 5, say: 'Chưa đặt', x: -40, startX: -40, other: 70 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'In', 5], ['set', 'Hôm', 5], ['say', 'Đặt vé']],
      [2, ['click'], ['send', 'So']],
      [0, ['click'], ['say', 'Chưa đặt']],
      [
        0,
        ['receive', 'So'],
        ['either', ['=', ['var', 'In'], ['var', 'Hôm']], [['send', 'Mở']], [['say', 'Vào ngày 5']]],
      ],
      [1, ['receive', 'Mở'], ['say', 'Hợp lệ']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Hôm'),
      kind: 'variable',
      wrong: ['set', 'Hôm', 6],
    }),
    expect: { In: 5, Hôm: 5, say: 'Hợp lệ', x: -40, startX: -40, other: 70 },
    criteria: [
      'Ngày in được so với ngày tham quan',
      'Trùng ngày thì khóa báo hợp lệ',
      'Lệch ngày thì vé nhắc ngày được vào',
      'Vé vào cổng · lệch một ngày',
      'Đổi ngày tham quan từ 5 thành 6 để vé không trùng.',
    ],
    hint: 'Lệch một ngày:Đổi ngày tham quan từ 5 thành 6.',
  },
  {
    id: 'S471',
    pixar: [['cu', 'ban-nho', '@sach'], 'thu-vien'],
    actors: ['Cú', 'Bạn nhỏ', 'Sách'],
    positions: [[-50, 10], [60, 20], [0, -40]],
    sizes: [36, 36, 45],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Kệ', 'Mượn', 'Ngưỡng'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Sách để mượn, bấm Bạn nhỏ để trả, rồi bấm Cú. Mượn một lần rồi trả thì kệ vẫn 3. Mượn hai lần rồi trả một thì kệ còn 2. Trả khi chưa mượn thì được nhắc thừa.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 1 }, { actor: 0 }],
        expect: { Khóa: 0, Kệ: 3, Mượn: 0, Ngưỡng: 0, say: 'Kệ 3', x: -50, startX: -50 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 2 }, { actor: 2 }, { actor: 1 }, { actor: 0 }],
        expect: { Khóa: 0, Kệ: 2, Mượn: 1, Ngưỡng: 0, say: 'Kệ 2', x: -50, startX: -50 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }],
        expect: { Khóa: 0, Kệ: 3, Mượn: 0, Ngưỡng: 0, say: 'Thừa', x: -50, startX: -50 },
      },
    ],
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Kệ', 3], ['set', 'Mượn', 0], ['set', 'Ngưỡng', 0], ['say', 'Nhập kho']],
      [2, ['click'], ['if', ['>', ['var', 'Kệ'], 0], [['add', 'Kệ', -1], ['add', 'Mượn', 1]]]],
      [
        1,
        ['click'],
        [
          'either',
          ['>', ['var', 'Mượn'], ['var', 'Ngưỡng']],
          [['add', 'Mượn', -1], ['add', 'Kệ', 1]],
          [['say', 'Thừa']],
        ],
      ],
      [0, ['click'], ['say', ['join', 'Kệ ', ['var', 'Kệ']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Ngưỡng'),
      kind: 'variable',
      wrong: ['set', 'Ngưỡng', 9],
    }),
    expect: { Khóa: 0, Kệ: 3, Mượn: 0, Ngưỡng: 0, say: 'Kệ 3', x: -50, startX: -50 },
    criteria: [
      'Mượn làm giảm sách trên kệ',
      'Trả chỉ chạy khi đang có sách mượn',
      'Trả thừa không làm tăng kệ',
      'Số sách còn · ngưỡng quá cao',
      'Đổi ngưỡng trả từ 0 thành 9 để lần trả đúng không chạy.',
    ],
    hint: 'Ngưỡng quá cao:Đổi ngưỡng trả từ 0 thành 9.',
  },
  {
    id: 'S481',
    pixar: [['ban-nho', 'dong-ho', '@sach'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Đồng hồ', 'Sách'],
    positions: [[-40, 0], [100, 50], [20, -40]],
    sizes: [36, 36, 45],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cần', 'Dài', 'Giờ', 'i', 'Ô'],
    hiddenVars: ['Khóa', 'i', 'Ô'],
    lists: { Dãy: [], Bạn: [] },
    guide: 'Bấm Đồng hồ cho giờ rảnh, bấm Sách cho giờ bận, rồi bấm Bạn nhỏ. Rảnh, bận, rảnh, rảnh thì gặp ở giờ 3. Bốn giờ rảnh thì gặp ở giờ 1. Chưa tô thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 2 }, { actor: 1 }, { actor: 1 }, { actor: 0 }],
        expect: { Khóa: 0, Cần: 2, Dài: 2, Giờ: 3, list: '1,0,1,1', say: 'Giờ 3', x: -40, startX: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 1 }, { actor: 0 }],
        expect: { Khóa: 0, Cần: 2, Dài: 4, Giờ: 1, list: '1,1,1,1', say: 'Giờ 1', x: -40, startX: -40 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Khóa: 0, Cần: 2, Dài: 0, Giờ: 0, list: '', say: 'Chưa tô', x: -40, startX: -40 },
      },
    ],
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Cần', 2],
        ['set', 'Dài', 0],
        ['set', 'Giờ', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Bạn'],
        ['say', 'Tô lịch'],
      ],
      [1, ['click'], ['push', 1, 'Dãy'], ['push', 1, 'Bạn']],
      [2, ['click'], ['push', 0, 'Dãy'], ['push', 0, 'Bạn']],
      [
        0,
        ['click'],
        ['either', ['=', ['length', 'Dãy'], 0], [['say', 'Chưa tô']], [['send', 'Giao']]],
      ],
      [
        0,
        ['receive', 'Giao'],
        ['set', 'Dài', 0],
        ['set', 'Giờ', 0],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Ô', ['+', ['item', ['var', 'i'], 'Dãy'], ['item', ['var', 'i'], 'Bạn']]],
            [
              'either',
              ['=', ['var', 'Ô'], 2],
              [
                ['add', 'Dài', 1],
                ['if', ['=', ['var', 'Dài'], ['var', 'Cần']], [['set', 'Giờ', ['+', ['-', ['var', 'i'], ['var', 'Cần']], 1]]]],
              ],
              [['set', 'Dài', 0]],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['either', ['>', ['var', 'Giờ'], 0], [['say', ['join', 'Giờ ', ['var', 'Giờ']]]], [['say', 'Không gặp']]],
      ],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Cần'),
      kind: 'variable',
      wrong: ['set', 'Cần', 3],
    }),
    expect: { Khóa: 0, Cần: 2, Dài: 2, Giờ: 3, list: '1,0,1,1', say: 'Giờ 3', x: -40, startX: -40 },
    criteria: [
      'Ô chung phải rảnh trên cả hai lịch',
      'Các ô chung phải đứng liền nhau',
      'Báo giờ bắt đầu của đoạn đủ dài sớm nhất',
      'Giao hai lịch · cần ba ô',
      'Đổi độ dài cần từ 2 thành 3 để không còn đoạn nào đủ.',
    ],
    hint: 'Cần ba ô:Đổi độ dài cần từ 2 thành 3.',
  },
  {
    id: 'S490',
    pixar: [['xe-nho', 'ro-bot-nho', '@truong', '@moc'], 'duong-pho'],
    actors: ['Xe nhỏ', 'Rô-bốt', 'Trường học', 'Mốc vàng'],
    positions: [[-80, -20], [40, 40], [140, -50], [20, 20]],
    sizes: [36, 36, 40, 70],
    layers: [4, 3, 1, 2],
    vars: ['Khóa', 'Còn', 'Đi', 'Cô', 'i', 'Ô', 'Trước'],
    hiddenVars: ['Khóa', 'i', 'Ô'],
    lists: { Dãy: [], Lối: [] },
    guide: 'Bấm Mốc vàng cho ô mở, bấm Rô-bốt cho ô chặn, rồi bấm Xe nhỏ. Hai ô mở rồi một ô chặn thì xe về 2. Bốn ô mở thì xe về 4. Chưa đặt thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 1 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { Khóa: 1, Còn: 0, Đi: 2, Cô: 3, Trước: 2, list: '0,1', say: 'Về 2', x: 0, startX: -80 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 3 }, { actor: 0 }],
        expect: { Khóa: 1, Còn: 1, Đi: 4, Cô: 0, Trước: 4, list: '0,1,2,3', say: 'Về 4', x: 80, startX: -80 },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: { Khóa: 0, Đi: 0, Cô: 0, Trước: 0, list: '', say: 'Chưa đặt', x: -80, startX: -80 },
      },
    ],
    scripts: [
      [
        0,
        ['receive', 'Về'],
        ['set', 'i', 1],
        ['set', 'Còn', 1],
        ['set', 'Đi', 0],
        ['set', 'Cô', 0],
        ['set', 'Trước', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          ['length', 'Lối'],
          [
            ['set', 'Ô', ['item', ['var', 'i'], 'Lối']],
            [
              'either',
              ['=', ['var', 'Còn'], 1],
              [
                [
                  'either',
                  ['=', ['var', 'Ô'], 1],
                  [['add', 'Đi', 1], ['push', ['var', 'Trước'], 'Dãy'], ['set', 'Trước', ['var', 'i']]],
                  [['set', 'Còn', 0], ['add', 'Cô', 1]],
                ],
              ],
              [['add', 'Cô', 1]],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['go', ['-', ['×', ['var', 'Đi'], 40], 80], -20],
        ['say', ['join', 'Về ', ['var', 'Đi']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Đi', 0],
        ['set', 'Cô', 0],
        ['set', 'Trước', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Lối'],
        ['go', -80, -20],
        ['say', 'Đặt chốt'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['length', 'Lối'], 0],
          [['say', 'Chưa đặt']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Về']]]],
        ],
      ],
      [3, ['click'], ['push', 1, 'Lối']],
      [1, ['click'], ['push', 0, 'Lối']],
      [2, ['flag'], ['go', 140, -50]],
      [3, ['flag'], ['go', 20, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Còn' && r[2] === 0),
      kind: 'variable',
      wrong: ['set', 'Còn', 1],
    }),
    expect: { Khóa: 1, Còn: 0, Đi: 2, Cô: 3, Trước: 2, list: '0,1', say: 'Về 2', x: 0, startX: -80 },
    criteria: [
      'Ô mở nối với trường thì được đánh dấu đi được',
      'Mỗi ô đi được nhớ ô ngay trước',
      'Gặp ô chặn thì phần còn lại bị cô lập',
      'Lối về an toàn · chốt không cắt',
      'Đổi đặt hết đường thành còn đi để xe vượt qua ô chặn.',
    ],
    hint: 'Chốt không cắt:Đổi đặt hết đường thành còn đi.',
  },
  {
    id: 'S497',
    pixar: [['ban-nho', 'ro-bot-nho', 'dong-ho', '@truong', '@sach'], 'bang-lop-hoc'],
    actors: ['Bạn nhỏ', 'Rô-bốt', 'Đồng hồ', 'Trường học', 'Sách'],
    positions: [[-40, -10], [90, 30], [-140, 70], [130, -40], [-20, 50]],
    sizes: [36, 36, 36, 40, 40],
    layers: [5, 4, 3, 1, 2],
    vars: ['Khóa', 'Còn', 'Xếp', 'Đổi', 'i', 'Lớp', 'Thầy', 'Trùng', 'Thầy1', 'Thầy2', 'Giờ', 'Món'],
    hiddenVars: ['Khóa', 'i', 'Lớp', 'Thầy', 'Trùng', 'Món'],
    lists: { Dãy: [], Đơn: [] },
    guide: 'Bấm Sách, Rô-bốt hoặc Trường học để gửi đơn, rồi bấm Bạn nhỏ. Sách cần 4 máy và thầy 1, rô-bốt cần 3 máy và thầy 2, trường cần 2 máy nhưng trùng thầy 1. Đủ máy và thầy chưa có tiết thì được xếp. Chưa chọn thì được nhắc.',
    gestures: [
      {
        kind: 'clicks',
        steps: [{ actor: 4 }, { actor: 1 }, { actor: 3 }, { actor: 0 }],
        expect: {
          Khóa: 1, Còn: 3, Xếp: 2, Đổi: 1, Thầy1: 1, Thầy2: 2, Giờ: 1, Món: 3, list: '1,1,0', say: 'Xếp 2', x: -40, startX: -40,
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 4 }, { actor: 1 }, { actor: 0 }],
        expect: {
          Khóa: 1, Còn: 3, Xếp: 2, Đổi: 0, Thầy1: 1, Thầy2: 2, Giờ: 0, Món: 2, list: '1,1', say: 'Xếp 2', x: -40, startX: -40,
        },
      },
      {
        kind: 'clicks',
        steps: [{ actor: 0 }],
        expect: {
          Khóa: 0, Còn: 10, Xếp: 0, Đổi: 0, Thầy1: 0, Thầy2: 0, Giờ: 0, Món: 0, list: '', say: 'Chưa chọn', x: -40, startX: -40,
        },
      },
    ],
    scripts: [
      [
        0,
        ['receive', 'Xếp'],
        ['set', 'i', 1],
        [
          'repeat',
          ['var', 'Món'],
          [
            ['set', 'Lớp', ['item', ['var', 'i'], 'Đơn']],
            ['add', 'i', 1],
            ['set', 'Thầy', ['item', ['var', 'i'], 'Đơn']],
            ['add', 'i', 1],
            ['set', 'Trùng', 0],
            ['if', ['=', ['var', 'Thầy'], ['var', 'Thầy1']], [['set', 'Trùng', 1]]],
            ['if', ['=', ['var', 'Thầy'], ['var', 'Thầy2']], [['set', 'Trùng', 1]]],
            [
              'either',
              ['=', ['var', 'Trùng'], 1],
              [['add', 'Đổi', 1], ['push', 0, 'Dãy']],
              [
                [
                  'either',
                  ['>', ['var', 'Lớp'], ['var', 'Còn']],
                  [['add', 'Đổi', 1], ['push', 0, 'Dãy']],
                  [
                    ['add', 'Xếp', 1],
                    ['add', 'Còn', ['-', 0, ['var', 'Lớp']]],
                    ['push', 1, 'Dãy'],
                    ['either', ['=', ['var', 'Thầy1'], 0], [['set', 'Thầy1', ['var', 'Thầy']]], [['set', 'Thầy2', ['var', 'Thầy']]]],
                  ],
                ],
              ],
            ],
          ],
        ],
        ['send', 'Chốt'],
        ['say', ['join', 'Xếp ', ['var', 'Xếp']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Còn', 10],
        ['set', 'Xếp', 0],
        ['set', 'Đổi', 0],
        ['set', 'Thầy1', 0],
        ['set', 'Thầy2', 0],
        ['set', 'Giờ', 0],
        ['set', 'Món', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Đơn'],
        ['go', -40, -10],
        ['say', 'Chọn lớp'],
      ],
      [
        0,
        ['click'],
        [
          'either',
          ['=', ['var', 'Món'], 0],
          [['say', 'Chưa chọn']],
          [['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Xếp']]]],
        ],
      ],
      [4, ['click'], ['push', 4, 'Đơn'], ['push', 1, 'Đơn'], ['add', 'Món', 1]],
      [1, ['click'], ['push', 3, 'Đơn'], ['push', 2, 'Đơn'], ['add', 'Món', 1]],
      [3, ['click'], ['push', 2, 'Đơn'], ['push', 1, 'Đơn'], ['add', 'Món', 1]],
      [2, ['receive', 'Chốt'], ['set', 'Giờ', ['var', 'Đổi']]],
      [3, ['flag'], ['go', 130, -40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Còn' && r[2] === 10),
      kind: 'variable',
      wrong: ['set', 'Còn', 6],
    }),
    expect: {
      Khóa: 1,
      Còn: 3,
      Xếp: 2,
      Đổi: 1,
      Thầy1: 1,
      Thầy2: 2,
      Giờ: 1,
      Món: 3,
      list: '1,1,0',
      say: 'Xếp 2',
      x: -40,
      startX: -40,
    },
    criteria: [
      'Đơn được nhận khi phòng còn đủ máy',
      'Giáo viên đã có tiết thì đơn bị trùng',
      'Đơn không xếp được thì cần đổi tiết',
      'Xếp lịch phòng máy · phòng còn sáu',
      'Đổi số máy của phòng từ 10 thành 6 để đơn thứ hai không còn chỗ.',
    ],
    hint: 'Phòng còn sáu:Đổi số máy của phòng từ 10 thành 6.',
    printBreak: { 1: 4 },
  },
  {
    id: 'S012',
    pixar: [['chim-se', 'buom', '@moc'], 'san-choi'],
    actors: ['Chim sẻ', 'Bướm', 'Mốc vàng'],
    positions: [[-80, 40], [80, -30], [0, 20]],
    sizes: [36, 36, 70],
    layers: [3, 2, 1],
    vars: [],
    hiddenVars: [],
    guide: 'Bấm Chim sẻ. Kéo cánh trái vào gần trục. Bướm sang phía đối diện và giữ đúng độ cao của cánh trái.',
    scripts: [
      [0, ['flag'], ['go', -80, 40], ['say', 'Kéo cánh']],
      [0, ['click'], ['send', 'Khép']],
      [0, ['receive', 'Khép'], ['go', -18, 20], ['say', 'Khép']],
      [1, ['flag'], ['go', 80, -30]],
      [1, ['receive', 'Khép'], ['go', 18, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'go' && r[1] === -18 && r[2] === 20),
      kind: 'variable',
      wrong: ['go', -18, -20],
    }),
    expect: { say: 'Khép', x: -18, y: 20, startX: -80, other: 18, otherY: 20 },
    criteria: [
      'Hai cánh cùng một độ cao',
      'Hai cánh nằm hai phía của trục',
      'Hai cánh khép sát trục giữa',
      'Bóng đôi · lệch độ cao',
      'Đổi độ cao cánh trái từ 20 thành âm 20 để hai cánh không còn ngang hàng.',
    ],
    hint: 'Lệch độ cao:Đổi độ cao cánh trái từ 20 thành âm 20.',
  },
  {
    id: 'S018',
    pixar: [['ban-nho', 'ban-dong-hanh', '@truong'], 'san-truong'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Trường học'],
    positions: [[-30, 0], [30, 0], [0, 40]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cuối'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Hai bạn tỏa về hai mép. Cổng chỉ khép sau khi bạn đi sau cùng đã ra khỏi sân.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Cuối', 0], ['go', -30, 0], ['say', 'Tan học']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Tỏa']]]],
      [0, ['receive', 'Tỏa'], ['go', -200, 10], ['send', 'Bạn']],
      [1, ['receive', 'Bạn'], ['go', 200, 10], ['set', 'Cuối', 1], ['send', 'Khép']],
      [2, ['receive', 'Khép'], ['go', 0, 90], ['say', 'Khép']],
      [1, ['flag'], ['go', 30, 0]],
      [2, ['flag'], ['go', 0, 40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'send' && r[1] === 'Khép'),
      kind: 'variable',
      wrong: ['say', 'Còn trong'],
    }),
    expect: { Khóa: 1, Cuối: 1, say: 'Khép', x: -200, y: 10, startX: -30, other: 200, otherY: 10 },
    criteria: [
      'Hai bạn đi về hai mép khác nhau',
      'Bạn thứ hai ra sau bạn thứ nhất',
      'Cổng khép khi bạn cuối đã ra',
      'Tan học · cổng khép sớm',
      'Bỏ tín hiệu khép cổng để cổng chưa đóng.',
    ],
    hint: 'Cổng khép sớm:Đổi tín hiệu khép cổng thành lời còn trong sân.',
  },
  {
    id: 'S025',
    pixar: [['ban-nho', '@bong', 'ban-dong-hanh'], 'san-choi'],
    actors: ['Bạn nhỏ', 'Bóng', 'Bạn đồng hành'],
    positions: [[-40, 0], [-60, 30], [40, -40]],
    sizes: [36, 48, 36],
    layers: [2, 3, 1],
    vars: ['Khóa', 'Hướng', 'Chạm', 'Chỗ', 'Bước'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Bóng đi theo hướng đã chọn. Chạm tường thì chỉ đổi chiều ngang, rồi bạn đồng hành đón đúng chỗ bóng dừng.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Hướng', 80],
        ['set', 'Chạm', 0],
        ['set', 'Chỗ', 0],
        ['set', 'Bước', 0],
        ['go', -40, 0],
        ['say', 'Chọn hướng'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Bật']]]],
      [
        1,
        ['receive', 'Bật'],
        [
          'repeat',
          3,
          [
            ['dx', ['var', 'Hướng']],
            ['add', 'Bước', 1],
            [
              'either',
              ['>', ['pos'], 100],
              [
                ['set', 'Hướng', ['-', 0, ['var', 'Hướng']]],
                ['dx', ['var', 'Hướng']],
                ['add', 'Chạm', 1],
              ],
              [['set', 'Chỗ', ['pos']]],
            ],
          ],
        ],
        ['set', 'Chỗ', ['pos']],
        ['either', ['>', ['var', 'Chạm'], 0], [['send', 'Đón'], ['say', ['join', 'Bật ', ['var', 'Chạm']]]], [['say', 'Hụt']]],
      ],
      [2, ['receive', 'Đón'], ['go', ['var', 'Chỗ'], 30]],
      [1, ['flag'], ['go', -60, 30]],
      [2, ['flag'], ['go', 40, -40]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Hướng' && r[2] === 80),
      kind: 'variable',
      wrong: ['set', 'Hướng', 20],
    }),
    expect: { Khóa: 1, Hướng: -80, Chạm: 1, Chỗ: 100, Bước: 3, say: 'Bật 1', x: -40, startX: -40, other: 100, otherY: 30 },
    criteria: [
      'Bóng đi theo hướng đã chọn',
      'Chạm tường chỉ đổi chiều ngang',
      'Bạn đón đúng chỗ sau một lần bật',
      'Bóng bật · hướng quá ngắn',
      'Đổi bước ngang từ 80 thành 20 để bóng chưa chạm tường.',
    ],
    hint: 'Hướng quá ngắn:Đổi bước ngang từ 80 thành 20.',
  },
  {
    id: 'S034',
    pixar: [['xe-nho', 'ro-bot-nho', 'the-so', '@moc'], 'duong-pho'],
    actors: ['Xe nhỏ', 'Rô-bốt', 'Thẻ số', 'Mốc vàng'],
    positions: [[-80, -20], [40, 40], [-140, 60], [20, 20]],
    sizes: [36, 36, 36, 70],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Cấm', 'Gần', 'Đi', 'Vòng', 'Quãng', 'Bù', 'i', 'Ô', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Ô'],
    lists: { Dãy: [], Ngã: [] },
    guide: 'Bấm Xe nhỏ. Phố bị chặn thì xe lùi về ngã rẽ gần nhất còn mở, đánh dấu phố đó, rồi vòng qua các ngã phía sau.',
    scripts: [
      [
        0,
        ['receive', 'Vòng'],
        ['set', 'i', 1],
        [
          'repeat',
          4,
          [
            ['set', 'Ô', ['item', ['var', 'i'], 'Ngã']],
            ['add', 'i', 1],
            [
              'either',
              ['<', ['var', 'Ô'], ['var', 'Cấm']],
              [['set', 'Gần', ['var', 'Ô']], ['add', 'Đi', 1]],
              [['add', 'Vòng', 1]],
            ],
          ],
        ],
        ['push', ['var', 'Cấm'], 'Dãy'],
        ['set', 'Quãng', ['-', ['var', 'Cấm'], ['var', 'Gần']]],
        ['set', 'Bù', ['-', 11, ['var', 'Cấm']]],
        ['go', ['-', ['×', ['var', 'Gần'], 20], 80], -20],
        ['send', 'Đánh'],
        ['say', ['join', 'Lùi ', ['var', 'Gần']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Cấm', 7],
        ['set', 'Gần', 0],
        ['set', 'Đi', 0],
        ['set', 'Vòng', 0],
        ['set', 'Quãng', 0],
        ['set', 'Bù', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Ngã'],
        ['push', 2, 'Ngã'],
        ['push', 5, 'Ngã'],
        ['push', 8, 'Ngã'],
        ['push', 11, 'Ngã'],
        ['go', -80, -20],
        ['say', 'Chặn phố'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Vòng']]]],
      [1, ['flag'], ['go', 40, 40]],
      [2, ['receive', 'Đánh'], ['set', 'Biển', ['var', 'Gần']]],
      [3, ['flag'], ['go', 20, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Cấm' && r[2] === 7),
      kind: 'variable',
      wrong: ['set', 'Cấm', 1],
    }),
    expect: {
      Khóa: 1,
      Cấm: 7,
      Gần: 5,
      Đi: 2,
      Vòng: 2,
      Quãng: 2,
      Bù: 4,
      Biển: 5,
      list: '7',
      say: 'Lùi 5',
      x: 20,
      startX: -80,
    },
    criteria: [
      'Xe lùi về ngã rẽ gần nhất trước phố cấm',
      'Phố bị chặn được đánh dấu',
      'Các ngã sau phố cấm tính vào đường vòng',
      'Phố cấm · chặn quá sớm',
      'Đổi phố bị chặn từ 7 thành 1 để không còn ngã rẽ phía trước.',
    ],
    hint: 'Chặn quá sớm:Đổi phố bị chặn từ 7 thành 1.',
  },
  {
    id: 'S044',
    pixar: [['chim-se', 'buom', 'the-so', 'dong-ho', '@moc'], 'phong-thi-nghiem'],
    actors: ['Chim sẻ', 'Bướm', 'Thẻ số', 'Đồng hồ', 'Mốc vàng'],
    positions: [[40, 20], [70, -10], [-140, 70], [-100, 40], [0, 0]],
    sizes: [36, 36, 36, 36, 70],
    layers: [4, 3, 2, 2, 1],
    vars: ['Khóa', 'TâmX', 'TâmY', 'i', 'Ngang', 'Dọc', 'ẢnhX', 'ẢnhY', 'Xoay', 'Lật', 'Khớp', 'Sai', 'Lệch', 'CuốiX', 'CuốiY', 'Giờ', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Ngang', 'Dọc', 'ẢnhX', 'ẢnhY', 'Xoay', 'Lật', 'Lệch'],
    lists: { Dãy: [], Đỉnh: [] },
    guide: 'Bấm Chim sẻ. Mỗi đỉnh lấy ảnh qua tâm mốc. Ảnh đúng thì trùng hình sau khi xoay nửa vòng quanh cùng tâm đó.',
    scripts: [
      [
        0,
        ['receive', 'Soi'],
        ['set', 'i', 1],
        ['set', 'Khớp', 0],
        ['set', 'Sai', 0],
        [
          'repeat',
          3,
          [
            ['set', 'Ngang', ['item', ['var', 'i'], 'Đỉnh']],
            ['add', 'i', 1],
            ['set', 'Dọc', ['item', ['var', 'i'], 'Đỉnh']],
            ['add', 'i', 1],
            ['set', 'ẢnhX', ['-', ['var', 'TâmX'], ['-', ['var', 'Ngang'], ['var', 'TâmX']]]],
            ['set', 'ẢnhY', ['-', ['var', 'TâmY'], ['-', ['var', 'Dọc'], ['var', 'TâmY']]]],
            ['push', ['var', 'ẢnhX'], 'Dãy'],
            ['push', ['var', 'ẢnhY'], 'Dãy'],
            ['set', 'Xoay', ['-', 0, ['var', 'Ngang']]],
            ['set', 'Lật', ['-', 0, ['var', 'Dọc']]],
            [
              'set',
              'Lệch',
              [
                '+',
                ['math', 'abs', ['-', ['var', 'ẢnhX'], ['var', 'Xoay']]],
                ['math', 'abs', ['-', ['var', 'ẢnhY'], ['var', 'Lật']]],
              ],
            ],
            ['either', ['=', ['var', 'Lệch'], 0], [['add', 'Khớp', 1]], [['add', 'Sai', 1]]],
            ['set', 'CuốiX', ['var', 'ẢnhX']],
            ['set', 'CuốiY', ['var', 'ẢnhY']],
          ],
        ],
        ['send', 'Chốt'],
        ['either', ['>', ['var', 'Khớp'], 2], [['go', -40, -20]], [['go', 40, 20]]],
        ['say', ['join', 'Khớp ', ['var', 'Khớp']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'TâmX', 0],
        ['set', 'TâmY', 0],
        ['set', 'Khớp', 0],
        ['set', 'Sai', 0],
        ['set', 'CuốiX', 0],
        ['set', 'CuốiY', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Đỉnh'],
        ['push', 40, 'Đỉnh'],
        ['push', 20, 'Đỉnh'],
        ['push', 70, 'Đỉnh'],
        ['push', -10, 'Đỉnh'],
        ['push', 20, 'Đỉnh'],
        ['push', 50, 'Đỉnh'],
        ['go', 40, 20],
        ['say', 'Kéo đỉnh'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Soi']]]],
      [1, ['receive', 'Chốt'], ['go', ['var', 'CuốiX'], ['var', 'CuốiY']]],
      [1, ['flag'], ['go', 70, -10]],
      [2, ['receive', 'Chốt'], ['set', 'Biển', ['var', 'Khớp']]],
      [3, ['receive', 'Chốt'], ['set', 'Giờ', ['var', 'Sai']]],
      [4, ['flag'], ['go', 0, 0]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'ẢnhX'),
      kind: 'variable',
      wrong: ['set', 'ẢnhX', ['var', 'Ngang']],
    }),
    expect: {
      Khóa: 1,
      TâmX: 0,
      TâmY: 0,
      Khớp: 3,
      Sai: 0,
      CuốiX: -20,
      CuốiY: -50,
      Biển: 3,
      Giờ: 0,
      list: '-40,-20,-70,10,-20,-50',
      say: 'Khớp 3',
      x: -40,
      y: -20,
      startX: 40,
      other: -20,
      otherY: -50,
    },
    criteria: [
      'Mỗi đỉnh có ảnh qua cùng một tâm',
      'Ảnh trùng phép xoay nửa vòng quanh tâm',
      'Ba đỉnh đều khớp thì hai hình trùng',
      'Hình phản chiếu · quên đối ngang',
      'Đổi ảnh ngang thành chính hoành độ gốc để nửa vòng không còn trùng.',
    ],
    hint: 'Quên đối ngang:Đổi ảnh ngang thành chính hoành độ gốc.',
  },
  {
    id: 'S062',
    pixar: [['cu', 'ban-nho', '@sach'], 'thu-vien'],
    actors: ['Cú', 'Bạn nhỏ', 'Sách'],
    positions: [[-40, 10], [50, 20], [0, -30]],
    sizes: [36, 36, 45],
    layers: [3, 2, 1],
    vars: ['Chữ'],
    hiddenVars: [],
    guide: 'Bấm Cú. Mở sách và hiện chữ từ trái qua phải. Đủ hai chữ thì Cú đọc tựa.',
    scripts: [
      [0, ['flag'], ['set', 'Chữ', 0], ['say', 'Mở sách']],
      [0, ['click'], ['send', 'Đọc']],
      [
        0,
        ['receive', 'Đọc'],
        ['set', 'Chữ', 1],
        ['set', 'Chữ', 2],
        ['either', ['=', ['var', 'Chữ'], 2], [['send', 'Đủ']], [['say', 'Thiếu']]],
      ],
      [2, ['receive', 'Đủ'], ['wear', 'Hai'], ['say', 'Tựa']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Chữ' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Chữ', 1],
    }),
    expect: { Chữ: 2, say: 'Tựa', x: -40, startX: -40 },
    criteria: [
      'Chữ hiện lần lượt từ trái qua phải',
      'Đủ số chữ thì mới đọc tựa',
      'Sách mở khi đã đủ chữ',
      'Trang đầu · thiếu một chữ',
      'Đổi số chữ cần hiện từ 2 thành 1 để chưa đủ tựa.',
    ],
    hint: 'Thiếu một chữ:Đổi lần gán chữ thứ hai từ 2 thành 1.',
  },
  {
    id: 'S068',
    pixar: [['ban-nho', 'ban-dong-hanh', '@thu'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Lá thư'],
    positions: [[-40, 0], [50, 10], [0, -40]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Lời', 'Nhận'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Chọn lời xin lỗi. Bạn chỉ mỉm cười khi lời đó nhận trách nhiệm. Lời khác thì cả hai thử nói lại.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Lời', 0], ['set', 'Nhận', 0], ['go', -40, 0], ['say', 'Chọn lời']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nói']]]],
      [
        0,
        ['receive', 'Nói'],
        ['set', 'Lời', 2],
        ['set', 'Nhận', 0],
        ['if', ['=', ['var', 'Lời'], 2], [['set', 'Nhận', 1]]],
        ['either', ['=', ['var', 'Nhận'], 1], [['send', 'Hòa']], [['say', 'Thử lại']]],
      ],
      [1, ['receive', 'Hòa'], ['wear', 'Hai'], ['say', 'Làm hòa']],
      [1, ['flag'], ['go', 50, 10]],
      [2, ['flag'], ['wear', 'Một']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Lời' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Lời', 1],
    }),
    expect: { Khóa: 1, Lời: 2, Nhận: 1, say: 'Làm hòa', x: -40, startX: -40, other: 50, otherY: 10 },
    criteria: [
      'Có một lời nhận trách nhiệm',
      'Bạn chỉ đổi dáng khi nghe lời đó',
      'Lời khác thì cả hai thử lại',
      'Lời xin lỗi · chọn lời đổ lỗi',
      'Đổi mã lời từ 2 thành 1 để bạn chưa nhận trách nhiệm.',
    ],
    hint: 'Chọn lời đổ lỗi:Đổi mã lời từ 2 thành 1.',
  },
  {
    id: 'S075',
    pixar: [['den', 'cu', '@dem'], 'thanh-pho-dem'],
    actors: ['Đèn', 'Cú', 'Cửa trăng'],
    positions: [[-80, 40], [120, 40], [0, 80]],
    sizes: [36, 36, 50],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Bán', 'Thấy', 'Chỗ', 'Cao', 'i', 'Ôx', 'Ôy', 'Lệch'],
    hiddenVars: ['Khóa', 'i', 'Ôx', 'Ôy', 'Lệch', 'Cao'],
    lists: { Mảng: [] },
    guide: 'Bấm Đèn. Đèn soi tới ô chữ. Chỉ mảng tranh nằm trong bán kính đèn mới hiện, rồi Cú đến đúng ô đó.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Bán', 24],
        ['set', 'Thấy', 0],
        ['wipe', 'Mảng'],
        ['push', -20, 'Mảng'],
        ['push', 40, 'Mảng'],
        ['push', 40, 'Mảng'],
        ['push', -20, 'Mảng'],
        ['push', 90, 'Mảng'],
        ['push', 10, 'Mảng'],
        ['go', -80, 40],
        ['say', 'Di đèn'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Soi']]]],
      [
        0,
        ['receive', 'Soi'],
        ['go', 30, -10],
        ['set', 'i', 1],
        [
          'repeat',
          3,
          [
            ['set', 'Ôx', ['item', ['var', 'i'], 'Mảng']],
            ['add', 'i', 1],
            ['set', 'Ôy', ['item', ['var', 'i'], 'Mảng']],
            ['add', 'i', 1],
            ['set', 'Lệch', ['math', 'abs', ['-', ['pos'], ['var', 'Ôx']]]],
            [
              'either',
              ['<', ['var', 'Lệch'], ['var', 'Bán']],
              [['add', 'Thấy', 1], ['set', 'Chỗ', ['var', 'Ôx']], ['set', 'Cao', ['var', 'Ôy']]],
              [['set', 'Lệch', ['var', 'Lệch']]],
            ],
          ],
        ],
        ['either', ['>', ['var', 'Thấy'], 0], [['send', 'Hiện'], ['say', 'Hiện']], [['say', 'Tối']]],
      ],
      [1, ['receive', 'Hiện'], ['go', ['var', 'Chỗ'], ['var', 'Cao']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Bán'),
      kind: 'variable',
      wrong: ['set', 'Bán', 8],
    }),
    expect: {
      Khóa: 1,
      Bán: 24,
      Thấy: 1,
      Chỗ: 40,
      Cao: -20,
      say: 'Hiện',
      x: 30,
      y: -10,
      startX: -80,
      other: 40,
      otherY: -20,
    },
    criteria: [
      'Đèn soi tới một vị trí trên tranh',
      'Chỉ mảng nằm trong bán kính được hiện',
      'Cú đến đúng ô chữ đã hiện',
      'Đốm sáng · đèn quá hẹp',
      'Đổi bán kính đèn từ 24 thành 8 để không mảng nào hiện.',
    ],
    hint: 'Đèn quá hẹp:Đổi bán kính đèn từ 24 thành 8.',
  },
  {
    id: 'S084',
    dense: true,
    pixar: [['ban-nho', 'ban-dong-hanh', 'the-so', '@thu'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Thẻ số', 'Lá thư'],
    positions: [[-40, 0], [80, 20], [-130, 60], [10, -40]],
    sizes: [36, 36, 36, 40],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Số', 'Khớp', 'Giờ', 'Tên', 'Lời', 'i', 'Mã', 'GiờTạm', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Mã', 'GiờTạm'],
    lists: { Dãy: [], Khách: [] },
    guide: 'Bấm Bạn nhỏ. Chọn một khách, ghép mã khách với giờ vào thư, rồi trao tận tay để khách xác nhận đúng lời mời.',
    scripts: [
      [
        0,
        ['receive', 'Viết'],
        ['set', 'i', 1],
        ['set', 'Khớp', 0],
        [
          'repeat',
          3,
          [
            ['set', 'Mã', ['item', ['var', 'i'], 'Khách']],
            ['add', 'i', 1],
            ['set', 'GiờTạm', ['item', ['var', 'i'], 'Khách']],
            ['add', 'i', 1],
            [
              'either',
              ['=', ['var', 'Mã'], ['var', 'Số']],
              [['set', 'Tên', ['var', 'Mã']], ['set', 'Giờ', ['var', 'GiờTạm']], ['add', 'Khớp', 1]],
              [['add', 'Khớp', 0]],
            ],
          ],
        ],
        [
          'either',
          ['=', ['var', 'Khớp'], 1],
          [['set', 'Lời', ['join', ['join', ['var', 'Tên'], ' giờ '], ['var', 'Giờ']]], ['send', 'Trao']],
          [['set', 'Lời', 0], ['say', 'Thiếu']],
        ],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Số', 2],
        ['set', 'Khớp', 0],
        ['set', 'Giờ', 0],
        ['set', 'Tên', 0],
        ['set', 'Lời', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Khách'],
        ['push', 1, 'Khách'],
        ['push', 9, 'Khách'],
        ['push', 2, 'Khách'],
        ['push', 10, 'Khách'],
        ['push', 3, 'Khách'],
        ['push', 14, 'Khách'],
        ['go', -40, 0],
        ['say', 'Chọn khách'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Viết']]]],
      [1, ['receive', 'Trao'], ['go', -30, 0], ['say', ['var', 'Lời']]],
      [2, ['receive', 'Trao'], ['set', 'Biển', ['var', 'Giờ']]],
      [3, ['receive', 'Trao'], ['wear', 'Hai'], ['push', ['var', 'Giờ'], 'Dãy']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Số' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Số', 4],
    }),
    expect: {
      Khóa: 1,
      Số: 2,
      Khớp: 1,
      Giờ: 10,
      Tên: 2,
      Lời: '2 giờ 10',
      Biển: 10,
      list: '10',
      say: '2 giờ 10',
      x: -40,
      startX: -40,
      other: -30,
      otherY: 0,
    },
    criteria: [
      'Tìm đúng khách đã chọn trong danh sách',
      'Thư ghép mã khách với giờ',
      'Khách xác nhận đúng lời mời khi nhận tận tay',
      'Thư mời hội · khách không có tên',
      'Đổi mã khách cần mời từ 2 thành 4 để không ghép được thư.',
    ],
    hint: 'Khách không có tên:Đổi mã khách cần mời từ 2 thành 4.',
  },
  {
    id: 'S094',
    pixar: [['cu', 'ban-nho', 'dong-ho', 'the-so', '@sach'], 'thu-vien'],
    actors: ['Cú', 'Bạn nhỏ', 'Đồng hồ', 'Thẻ số', 'Sách'],
    positions: [[-40, 10], [70, 20], [-140, 70], [-90, 50], [10, -40]],
    sizes: [36, 36, 36, 36, 45],
    layers: [5, 4, 2, 3, 1],
    vars: ['Khóa', 'Chọn', 'Vui', 'i', 'Số', 'Nv', 'Kết', 'j', 'Hợp', 'Loại', 'Tổng', 'Giờ', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Số', 'Nv', 'Kết', 'j'],
    lists: { Dãy: [], Đơn: [], Giữa: [], Máy: [] },
    guide: 'Bấm Cú. Gắn nhãn truyện bằng nhân vật và kết. Lọc nhân vật trước, rồi chỉ giữ truyện có kết vui. Cú giới thiệu những truyện qua cả hai lần lọc.',
    scripts: [
      [
        0,
        ['receive', 'Lọc'],
        ['set', 'i', 1],
        ['set', 'Số', 0],
        [
          'repeat',
          4,
          [
            ['add', 'Số', 1],
            ['set', 'Nv', ['item', ['var', 'i'], 'Đơn']],
            ['add', 'i', 1],
            ['set', 'Kết', ['item', ['var', 'i'], 'Đơn']],
            ['add', 'i', 1],
            [
              'either',
              ['=', ['var', 'Nv'], ['var', 'Chọn']],
              [['push', ['var', 'Số'], 'Giữa'], ['push', ['var', 'Kết'], 'Máy']],
              [['add', 'Loại', 1]],
            ],
          ],
        ],
        ['set', 'j', 1],
        ['set', 'Hợp', 0],
        [
          'repeat',
          ['length', 'Giữa'],
          [
            ['set', 'Kết', ['item', ['var', 'j'], 'Máy']],
            [
              'either',
              ['=', ['var', 'Kết'], ['var', 'Vui']],
              [['add', 'Hợp', 1], ['add', 'Tổng', ['item', ['var', 'j'], 'Giữa']], ['push', ['item', ['var', 'j'], 'Giữa'], 'Dãy']],
              [['add', 'Loại', 1]],
            ],
            ['add', 'j', 1],
          ],
        ],
        ['send', 'Chốt'],
        ['say', ['join', 'Hợp ', ['var', 'Hợp']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Chọn', 1],
        ['set', 'Vui', 1],
        ['set', 'Hợp', 0],
        ['set', 'Loại', 0],
        ['set', 'Tổng', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Đơn'],
        ['wipe', 'Giữa'],
        ['wipe', 'Máy'],
        ['push', 1, 'Đơn'],
        ['push', 1, 'Đơn'],
        ['push', 2, 'Đơn'],
        ['push', 0, 'Đơn'],
        ['push', 1, 'Đơn'],
        ['push', 0, 'Đơn'],
        ['push', 1, 'Đơn'],
        ['push', 1, 'Đơn'],
        ['go', -40, 10],
        ['say', 'Gắn nhãn'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Lọc']]]],
      [2, ['receive', 'Chốt'], ['set', 'Giờ', ['var', 'Hợp']]],
      [3, ['receive', 'Chốt'], ['set', 'Biển', ['var', 'Tổng']]],
      [4, ['receive', 'Chốt'], ['if', ['>', ['var', 'Hợp'], 0], [['wear', 'Hai']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Vui' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Vui', 0],
    }),
    expect: {
      Khóa: 1,
      Chọn: 1,
      Vui: 1,
      Hợp: 2,
      Loại: 2,
      Tổng: 5,
      Giờ: 2,
      Biển: 5,
      list: '1,4',
      say: 'Hợp 2',
      x: -40,
      startX: -40,
    },
    criteria: [
      'Mỗi truyện có nhãn nhân vật và kết',
      'Lọc nhân vật xong mới xét kết',
      'Cú chỉ giới thiệu truyện qua cả hai lần lọc',
      'Tủ truyện · giữ nhầm kết buồn',
      'Đổi kết cần giữ từ vui thành buồn để bộ lọc đổi nhóm truyện.',
    ],
    hint: 'Giữ nhầm kết buồn:Đổi kết cần giữ từ 1 thành 0.',
  },
  {
    id: 'S112',
    music: true,
    pixar: [['ban-nho', 'not-nhac', '@trong-nhac'], 'san-khau-nhac'],
    actors: ['Bạn nhỏ', 'Nốt nhạc', 'Trống'],
    positions: [[-50, 30], [80, 40], [0, -36]],
    sizes: [36, 36, 70],
    layers: [3, 2, 1],
    vars: ['Khóa'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Tiếng mạnh là nốt trầm, tiếng nhẹ là nốt cao. Bạn cúi đầu sau tiếng nhẹ.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['go', -50, 30], ['say', 'Gõ trống']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Chào']]]],
      [0, ['receive', 'Chào'], ['note', 48, 0.5], ['note', 72, 0.25], ['dy', -28], ['say', 'Cúi đầu']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'dy' && r[1] === -28),
      kind: 'variable',
      wrong: ['dy', 12],
    }),
    expect: { Khóa: 1, notes: 2, say: 'Cúi đầu', x: -50, y: 2, startX: -50 },
    criteria: [
      'Lời chào có một tiếng mạnh rồi một tiếng nhẹ',
      'Tiếng nhẹ cao hơn tiếng mạnh',
      'Bạn nhỏ cúi đầu khi tiếng nhẹ đã vang',
      'Trống chào · quên cúi',
      'Đổi độ cúi từ đi xuống 28 thành đi lên 12.',
    ],
    hint: 'Quên cúi:Đổi độ cúi từ trừ 28 thành cộng 12.',
  },
  {
    id: 'S118',
    music: true,
    pixar: [['thuyen-buom', 'chuong', '@phao'], 'nha-ga'],
    actors: ['Thuyền buồm', 'Chuông', 'Phao'],
    positions: [[-90, 10], [50, 60], [120, -24]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Mã', 'Tiếng'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Thuyền buồm. Mã 1 là một tiếng để rời bến. Mã 2 là hai tiếng để quay lại chỗ phao.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Mã', 2], ['set', 'Tiếng', 0], ['go', -90, 10], ['say', 'Chọn còi']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['tempo', 96], ['send', 'Còi']]]],
      [
        0,
        ['receive', 'Còi'],
        ['note', 70, 0.25],
        ['add', 'Tiếng', 1],
        [
          'either',
          ['=', ['var', 'Mã'], 2],
          [['note', 67, 0.25], ['add', 'Tiếng', 1], ['go', -90, 10], ['say', 'Quay lại']],
          [['dx', 140], ['say', 'Rời bến']],
        ],
      ],
      [1, ['receive', 'Còi'], ['wear', 'Hai']],
      [2, ['flag'], ['go', 120, -24]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Mã' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Mã', 1],
    }),
    expect: { Khóa: 1, Mã: 2, Tiếng: 2, notes: 2, tempo: 96, say: 'Quay lại', x: -90, y: 10, startX: -90 },
    criteria: [
      'Mã 2 phát đúng hai tiếng',
      'Hai tiếng giữ thuyền ở bến',
      'Một tiếng đưa thuyền rời bến',
      'Còi bến · chọn một tiếng',
      'Đổi mã còi từ 2 thành 1 để thuyền rời bến.',
    ],
    hint: 'Chọn một tiếng:Đổi mã còi từ 2 thành 1.',
  },
  {
    id: 'S125',
    music: true,
    pixar: [['not-nhac', 'chim-se', 'dong-ho'], 'phong-nhac'],
    actors: ['Nốt nhạc', 'Chim sẻ', 'Đồng hồ'],
    positions: [[-40, 20], [90, 30], [-140, 70]],
    sizes: [36, 36, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Đầu', 'Thử', 'Chọn', 'Nốt', 'i', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Nốt', 'Thử'],
    lists: { Dãy: [], Cuối: [] },
    guide: 'Bấm Nốt nhạc. Hát câu 60, 64, 67 rồi thử các nốt kết. Giữ nốt kết trùng nốt mở đầu để Chim sẻ nối hai câu.',
    scripts: [
      [
        0,
        ['receive', 'Nối'],
        ['set', 'i', 1],
        [
          'repeat',
          3,
          [
            ['set', 'Thử', ['item', ['var', 'i'], 'Cuối']],
            ['add', 'i', 1],
            ['if', ['=', ['var', 'Thử'], ['var', 'Đầu']], [['set', 'Chọn', ['var', 'Thử']]]],
          ],
        ],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Nốt', ['item', ['var', 'i'], 'Dãy']],
            ['note', ['var', 'Nốt'], 0.25],
            ['add', 'i', 1],
          ],
        ],
        ['note', ['var', 'Chọn'], 0.5],
        ['either', ['=', ['var', 'Chọn'], ['var', 'Đầu']], [['send', 'Liền'], ['say', 'Nối được']], [['say', 'Đứt câu']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Đầu', 60],
        ['set', 'Chọn', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Cuối'],
        ['push', 60, 'Dãy'],
        ['push', 64, 'Dãy'],
        ['push', 67, 'Dãy'],
        ['push', 67, 'Cuối'],
        ['push', 64, 'Cuối'],
        ['push', 60, 'Cuối'],
        ['go', -40, 20],
        ['say', 'Hát thử'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nối']]]],
      [1, ['receive', 'Liền'], ['wear', 'Hai']],
      [2, ['receive', 'Liền'], ['set', 'Giờ', ['var', 'Chọn']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Đầu' && r[2] === 60),
      kind: 'variable',
      wrong: ['set', 'Đầu', 61],
    }),
    expect: { Khóa: 1, Đầu: 60, Chọn: 60, Giờ: 60, notes: 4, say: 'Nối được', list: '60,64,67', x: -40, startX: -40 },
    criteria: [
      'Ba nốt kết được thử lần lượt',
      'Nốt kết được giữ khi trùng nốt mở đầu',
      'Chim sẻ nối câu khi nốt kết đúng',
      'Đuôi câu nhạc · lệch nốt mở đầu',
      'Đổi nốt mở đầu từ 60 thành 61 để không nốt kết nào khớp.',
    ],
    hint: 'Lệch nốt mở đầu:Đổi nốt mở đầu từ 60 thành 61.',
  },
  {
    id: 'S134',
    music: true,
    dense: true,
    pixar: [['xe-nho', 'chuong', 'dong-ho', '@tram'], 'duong-pho'],
    actors: ['Xe nhỏ', 'Chuông', 'Đồng hồ', 'Trạm nghỉ'],
    positions: [[-40, 20], [130, 60], [-150, 80], [160, -80]],
    sizes: [32, 36, 36, 36],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Nốt', 'Phải', 'Trái', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Nốt'],
    lists: { Dãy: [] },
    guide: 'Bấm Xe nhỏ. Nốt trên 70 rẽ phải 40 bước. Nốt từ 70 trở xuống rẽ trái 20 bước. Đủ hai lần rẽ phải thì xe ghé trạm.',
    scripts: [
      [
        0,
        ['receive', 'Lái'],
        ['set', 'i', 1],
        ['set', 'Phải', 0],
        ['set', 'Trái', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Nốt', ['item', ['var', 'i'], 'Dãy']],
            ['note', ['var', 'Nốt'], 0.25],
            ['add', 'i', 1],
            [
              'either',
              ['>', ['var', 'Nốt'], 70],
              [['dir', 90], ['move', 40], ['add', 'Phải', 1]],
              [['dir', -90], ['move', 20], ['add', 'Trái', 1]],
            ],
          ],
        ],
        ['either', ['=', ['var', 'Phải'], 2], [['send', 'Ghé'], ['say', 'Ghé trạm']], [['say', 'Lạc hướng']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Phải', 0],
        ['set', 'Trái', 0],
        ['wipe', 'Dãy'],
        ['push', 74, 'Dãy'],
        ['push', 55, 'Dãy'],
        ['push', 74, 'Dãy'],
        ['dir', 90],
        ['go', -40, 20],
        ['say', 'Chọn còi'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['tempo', 100], ['send', 'Lái']]]],
      [1, ['receive', 'Ghé'], ['wear', 'Hai']],
      [2, ['receive', 'Ghé'], ['set', 'Giờ', ['var', 'Phải']]],
      [3, ['flag'], ['go', 160, -80]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '>' && r[2] === 70),
      kind: 'variable',
      wrong: ['>', ['var', 'Nốt'], 80],
    }),
    expect: {
      Khóa: 1,
      Phải: 2,
      Trái: 1,
      Giờ: 2,
      notes: 3,
      tempo: 100,
      list: '74,55,74',
      say: 'Ghé trạm',
      x: 20,
      y: 20,
      startX: -40,
      dir: 90,
    },
    criteria: [
      'Nốt cao rẽ phải và đi 40 bước',
      'Nốt thấp rẽ trái và đi 20 bước',
      'Xe ghé trạm khi có đúng hai lần rẽ phải',
      'Đổi hướng theo còi · nâng ngưỡng cao',
      'Đổi ngưỡng nốt cao từ 70 thành 80 để mọi tiếng đều rẽ trái.',
    ],
    hint: 'Nâng ngưỡng cao:Đổi ngưỡng nốt cao từ 70 thành 80.',
  },
  {
    id: 'S144',
    music: true,
    pixar: [['ban-nho', 'ban-dong-hanh', 'the-so', 'dong-ho', '@trong-nhac'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Thẻ số', 'Đồng hồ', 'Trống'],
    positions: [[-30, 0], [80, 16], [-140, 70], [-80, 48], [16, -40]],
    sizes: [36, 36, 36, 36, 60],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'Số', 'i', 'Ô', 'Kia', 'Tổng', 'Sáng', 'Gõ', 'Giờ', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Ô', 'Kia', 'Tổng'],
    lists: { Dãy: [], Bè: [], Bạn: [] },
    guide: 'Bấm Bạn nhỏ. Chọn bè 1, điền ô gõ của hai hàng, rồi phát cùng một nhịp. Ô nào cả hai bè cùng gõ thì bảng sáng.',
    scripts: [
      [
        0,
        ['receive', 'Phối'],
        ['set', 'i', 1],
        ['set', 'Sáng', 0],
        ['set', 'Gõ', 0],
        [
          'repeat',
          4,
          [
            [
              'either',
              ['=', ['var', 'Số'], 1],
              [
                ['set', 'Ô', ['item', ['var', 'i'], 'Bè']],
                ['set', 'Kia', ['item', ['var', 'i'], 'Bạn']],
              ],
              [
                ['set', 'Ô', ['item', ['var', 'i'], 'Bạn']],
                ['set', 'Kia', ['item', ['var', 'i'], 'Bè']],
              ],
            ],
            ['set', 'Tổng', ['+', ['var', 'Ô'], ['var', 'Kia']]],
            ['if', ['=', ['var', 'Ô'], 1], [['note', 62, 0.25], ['add', 'Gõ', 1]]],
            ['if', ['=', ['var', 'Kia'], 1], [['note', 74, 0.25], ['add', 'Gõ', 1]]],
            [
              'either',
              ['>', ['var', 'Tổng'], 1],
              [['push', ['var', 'i'], 'Dãy'], ['add', 'Sáng', 1]],
              [['add', 'Sáng', 0]],
            ],
            ['add', 'i', 1],
          ],
        ],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Ô', ['item', ['var', 'i'], 'Dãy']],
            ['note', 67, 0.5],
            ['add', 'i', 1],
          ],
        ],
        ['send', 'Sáng'],
        ['say', ['join', 'Sáng ', ['var', 'Sáng']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Số', 1],
        ['set', 'Sáng', 0],
        ['set', 'Gõ', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Bè'],
        ['wipe', 'Bạn'],
        ['push', 1, 'Bè'],
        ['push', 0, 'Bè'],
        ['push', 1, 'Bè'],
        ['push', 0, 'Bè'],
        ['push', 1, 'Bạn'],
        ['push', 1, 'Bạn'],
        ['push', 0, 'Bạn'],
        ['push', 0, 'Bạn'],
        ['go', -30, 0],
        ['say', 'Chọn bè'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['tempo', 108], ['send', 'Phối']]]],
      [1, ['receive', 'Sáng'], ['wear', 'Hai']],
      [2, ['receive', 'Sáng'], ['set', 'Biển', ['var', 'Sáng']]],
      [3, ['receive', 'Sáng'], ['set', 'Giờ', ['var', 'Gõ']]],
      [4, ['receive', 'Sáng'], ['if', ['>', ['var', 'Sáng'], 0], [['wear', 'Hai']]]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '>' && r[1][1] === 'Tổng' && r[2] === 1),
      kind: 'variable',
      wrong: ['>', ['var', 'Tổng'], 2],
    }),
    expect: {
      Khóa: 1,
      Số: 1,
      Sáng: 1,
      Gõ: 4,
      Giờ: 4,
      Biển: 1,
      notes: 5,
      tempo: 108,
      list: '1',
      say: 'Sáng 1',
      x: -30,
      startX: -30,
    },
    criteria: [
      'Bè đã chọn quyết định hàng ô của bạn',
      'Hai hàng phát cùng một nhịp',
      'Chỉ ô cả hai bè cùng gõ thì bảng sáng',
      'Dàn trống lớp · đòi ba bè',
      'Đổi mức sáng từ hơn 1 thành hơn 2 để không ô nào sáng.',
    ],
    hint: 'Đòi ba bè:Đổi mức sáng từ hơn 1 thành hơn 2.',
  },
  {
    id: 'S162',
    pen: true,
    pixar: [['but-ve', 'buom', '@hoa'], 'khu-vuon'],
    actors: ['Bút vẽ', 'Bướm', 'Hoa'],
    positions: [[-20, 0], [100, 36], [0, -50]],
    sizes: [36, 36, 50],
    layers: [3, 2, 1],
    vars: ['Khóa'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bút vẽ. Vẽ cung đi qua đỉnh rồi cung về thẳng. Hai cung chung đầu gốc và đầu cánh thì một cánh khép.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['clear'], ['say', 'Kéo cánh']],
      [
        0,
        ['click'],
        [
          'if',
          ['=', ['var', 'Khóa'], 0],
          [['set', 'Khóa', 1], ['down'], ['go', 10, 40], ['go', 40, 0], ['go', -20, 0], ['say', 'Khép cánh']],
        ],
      ],
      [1, ['flag']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'go' && r[1] === -20 && r[2] === 0),
      kind: 'variable',
      wrong: ['go', 40, 0],
    }),
    expect: { Khóa: 1, x: -20, y: 0, startX: -20, lines: 3, say: 'Khép cánh' },
    criteria: [
      'Cung đi qua một đỉnh',
      'Cung về nối lại hai đầu',
      'Bút trở về gốc cánh',
      'Cánh đầu tiên · không khép đầu',
      'Đổi điểm khép từ gốc cánh sang đầu cánh bên kia.',
    ],
    hint: 'Không khép đầu:Đổi điểm khép từ x −20 thành x 40.',
  },
  {
    id: 'S169',
    pen: true,
    pixar: [['but-ve', 'cao', '@moc'], 'bang-lop-hoc'],
    actors: ['Bút vẽ', 'Cáo', 'Mốc vàng'],
    positions: [[-30, -20], [120, 40], [0, 80]],
    sizes: [36, 36, 70],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Cạnh', 'Dài'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bút vẽ. Chọn cạnh dài 50. Sau mỗi cạnh quay 120 độ, đúng một phần ba vòng, để khép khung ba cạnh.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Cạnh', 0], ['set', 'Dài', 50], ['clear'], ['dir', 90], ['go', -30, -20], ['say', 'Chọn cạnh']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Khung']]]],
      [
        0,
        ['receive', 'Khung'],
        ['down'],
        ['repeat', 3, [['move', ['var', 'Dài']], ['turn', 120], ['add', 'Cạnh', 1]]],
        ['up'],
        ['send', 'Xong'],
        ['say', 'Ba cạnh'],
      ],
      [1, ['receive', 'Xong'], ['wear', 'Hai']],
      [2, ['flag'], ['go', 0, 80]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'turn' && r[1] === 120),
      kind: 'variable',
      wrong: ['turn', 90],
    }),
    expect: { Khóa: 1, Cạnh: 3, Dài: 50, x: -30, y: -20, startX: -30, dir: 90, lines: 3, say: 'Ba cạnh' },
    criteria: [
      'Ba cạnh dài bằng nhau',
      'Mỗi góc là một phần ba vòng',
      'Bút khép khung tại điểm xuất phát',
      'Khung tam giác · quay thiếu',
      'Đổi góc quay từ 120 độ thành 90 độ để khung không khép.',
    ],
    hint: 'Quay thiếu:Đổi góc quay từ 120 thành 90.',
  },
  {
    id: 'S175',
    pen: true,
    pixar: [['but-ve', 'buom', '@moc'], 'phong-thi-nghiem'],
    actors: ['Bút vẽ', 'Bướm', 'Mốc vàng'],
    positions: [[0, 10], [120, 40], [0, 90]],
    sizes: [36, 36, 60],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Góc', 'Xoay', 'Nét'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bút vẽ. In mép cánh, rồi xoay thêm 20 độ và in lại. Ba lần xoay cho thấy độ mở của cánh.',
    scripts: [
      [
        0,
        ['receive', 'Mở'],
        ['set', 'Nét', 0],
        ['set', 'Xoay', 0],
        ['down'],
        ['move', 50],
        ['up'],
        ['move', -50],
        ['add', 'Nét', 1],
        [
          'repeat',
          3,
          [
            ['turn', ['var', 'Góc']],
            ['add', 'Xoay', ['var', 'Góc']],
            ['down'],
            ['move', 50],
            ['up'],
            ['move', -50],
            ['add', 'Nét', 1],
          ],
        ],
        ['either', ['>', ['var', 'Xoay'], 30], [['send', 'Hiện'], ['say', 'Mở cánh']], [['say', 'Khép mép']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Góc', 20],
        ['set', 'Xoay', 0],
        ['set', 'Nét', 0],
        ['clear'],
        ['up'],
        ['dir', 90],
        ['go', 0, 10],
        ['say', 'Chạm cánh'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Mở']]]],
      [1, ['receive', 'Hiện'], ['wear', 'Hai']],
      [2, ['flag'], ['go', 0, 90]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Góc' && r[2] === 20),
      kind: 'variable',
      wrong: ['set', 'Góc', 0],
    }),
    expect: { Khóa: 1, Góc: 20, Xoay: 60, Nét: 4, x: 0, y: 10, startX: 0, lines: 4, say: 'Mở cánh', dir: 150 },
    criteria: [
      'Mép cánh được in lại sau mỗi lần xoay',
      'Mỗi lần xoay một góc nhỏ',
      'Hình cho thấy cánh đã mở',
      'Cánh mở · bỏ góc xoay',
      'Đổi góc xoay từ 20 thành 0 để các mép chồng lên nhau.',
    ],
    hint: 'Bỏ góc xoay:Đổi góc xoay từ 20 thành 0.',
  },
  {
    id: 'S184',
    pen: true,
    dense: true,
    pixar: [['but-ve', 'ro-bot-nho', 'the-so', 'dong-ho'], 'phong-thi-nghiem'],
    actors: ['Bút vẽ', 'Rô-bốt', 'Thẻ số', 'Đồng hồ'],
    positions: [[0, 0], [140, -40], [-150, 80], [150, 80]],
    sizes: [36, 36, 36, 36],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Bx', 'By', 'CònX', 'CònY', 'Chéo', 'Thẳng', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'CònX', 'CònY'],
    lists: { Dãy: [] },
    guide: 'Bấm Bút vẽ. Nối ô (0, 0) với ô (2, 1). Khi còn lệch cả hai phía thì kẻ một đoạn chéo 40. Hết một phía thì đi thẳng. Đếm số đoạn chéo.',
    scripts: [
      [
        0,
        ['receive', 'Nối'],
        ['set', 'Chéo', 0],
        ['set', 'Thẳng', 0],
        ['up'],
        ['go', 0, 0],
        ['down'],
        [
          'repeat',
          2,
          [
            ['set', 'CònX', ['-', ['var', 'Bx'], ['pos']]],
            ['set', 'CònY', ['-', ['var', 'By'], ['height']]],
            [
              'either',
              ['=', ['var', 'CònX'], 0],
              [['dy', 40], ['add', 'Thẳng', 1]],
              [
                [
                  'either',
                  ['=', ['var', 'CònY'], 0],
                  [['dx', 40], ['add', 'Thẳng', 1]],
                  [['go', ['+', ['pos'], 40], ['+', ['height'], 40]], ['add', 'Chéo', 1]],
                ],
              ],
            ],
          ],
        ],
        ['up'],
        ['push', ['var', 'Chéo'], 'Dãy'],
        ['send', 'Đếm'],
        ['either', ['>', ['var', 'Chéo'], 0], [['say', ['join', 'Chéo ', ['var', 'Chéo']]]], [['say', 'Chưa chéo']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Bx', 80],
        ['set', 'By', 40],
        ['set', 'Chéo', 0],
        ['set', 'Thẳng', 0],
        ['wipe', 'Dãy'],
        ['clear'],
        ['up'],
        ['dir', 90],
        ['go', 0, 0],
        ['say', 'Chọn hai ô'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nối']]]],
      [1, ['receive', 'Đếm'], ['wear', 'Hai']],
      [2, ['receive', 'Đếm'], ['set', 'Biển', ['var', 'Chéo']]],
      [3, ['receive', 'Đếm'], ['set', 'Giờ', ['var', 'Thẳng']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'By' && r[2] === 40),
      kind: 'variable',
      wrong: ['set', 'By', 0],
    }),
    expect: {
      Khóa: 1,
      Bx: 80,
      By: 40,
      Chéo: 1,
      Thẳng: 1,
      Biển: 1,
      Giờ: 1,
      list: '1',
      lines: 2,
      say: 'Chéo 1',
      x: 80,
      y: 40,
      startX: 0,
    },
    criteria: [
      'Đoạn chéo được kẻ khi còn lệch cả hai phía',
      'Phần còn lại đi thẳng',
      'Số đoạn chéo được đếm',
      'Đường chéo ô · hạ ô đích',
      'Đưa tâm dọc của ô đích từ 40 về 0 để không còn đoạn chéo.',
    ],
    hint: 'Hạ ô đích:Đổi tâm dọc của ô đích từ 40 thành 0.',
  },
  {
    id: 'S194',
    pen: true,
    pixar: [['but-ve', 'mam-cay', '@hoa', 'the-so', 'dong-ho'], 'khu-vuon'],
    actors: ['Bút vẽ', 'Mầm cây', 'Hoa', 'Thẻ số', 'Đồng hồ'],
    positions: [[0, 0], [130, 40], [-50, -46], [-150, 90], [150, 90]],
    sizes: [36, 36, 52, 36, 36],
    layers: [5, 4, 1, 2, 3],
    vars: ['Khóa', 'Tầng', 'Cánh', 'R', 'Góc', 'Nửa', 'Lệch', 'Vòng', 'Nét', 'k', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'k', 'R', 'Nửa', 'Cánh', 'Góc'],
    lists: { Dãy: [] },
    guide: 'Bấm Bút vẽ. Chọn 3 tầng, mỗi tầng 5 cánh. Tầng sau giảm bán kính 14 và xoay lệch nửa góc cánh để không cánh nào che hết tầng trong.',
    scripts: [
      [
        0,
        ['receive', 'Nở'],
        ['set', 'R', 56],
        ['set', 'Nét', 0],
        ['set', 'Vòng', 0],
        ['set', 'Lệch', 0],
        ['width', 3],
        [
          'repeat',
          ['var', 'Tầng'],
          [
            ['set', 'R', ['-', ['var', 'R'], 14]],
            ['set', 'Nửa', ['/', ['var', 'Góc'], 2]],
            ['turn', ['var', 'Nửa']],
            ['add', 'Lệch', ['var', 'Nửa']],
            ['set', 'k', 0],
            [
              'repeat',
              ['var', 'Cánh'],
              [
                ['up'],
                ['go', 0, 0],
                ['down'],
                ['move', ['var', 'R']],
                ['up'],
                ['move', ['-', 0, ['var', 'R']]],
                ['turn', ['var', 'Góc']],
                ['add', 'Nét', 1],
                ['add', 'k', 1],
              ],
            ],
            ['add', 'Vòng', 1],
            ['push', ['var', 'R'], 'Dãy'],
          ],
        ],
        ['go', 0, 0],
        ['send', 'Hoa'],
        ['either', ['>', ['var', 'Lệch'], 1], [['say', 'Lệch tầng']], [['say', 'Che khuất']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Tầng', 3],
        ['set', 'Cánh', 5],
        ['set', 'Góc', 72],
        ['set', 'Lệch', 0],
        ['set', 'Nét', 0],
        ['set', 'Vòng', 0],
        ['wipe', 'Dãy'],
        ['clear'],
        ['up'],
        ['dir', 90],
        ['go', 0, 0],
        ['say', 'Chọn tầng'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nở']]]],
      [1, ['receive', 'Hoa'], ['wear', 'Hai']],
      [2, ['receive', 'Hoa'], ['if', ['>', ['var', 'Vòng'], 0], [['wear', 'Hai']]]],
      [3, ['receive', 'Hoa'], ['set', 'Biển', ['var', 'Nét']]],
      [4, ['receive', 'Hoa'], ['set', 'Giờ', ['var', 'Lệch']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Góc' && r[2] === 72),
      kind: 'variable',
      wrong: ['set', 'Góc', 0],
    }),
    expect: {
      Khóa: 1,
      Tầng: 3,
      Cánh: 5,
      Góc: 72,
      R: 14,
      Lệch: 108,
      Vòng: 3,
      Nét: 15,
      Biển: 15,
      Giờ: 108,
      list: '42,28,14',
      lines: 15,
      say: 'Lệch tầng',
      x: 0,
      y: 0,
      startX: 0,
      dir: -162,
    },
    criteria: [
      'Mỗi tầng giảm bán kính',
      'Mỗi tầng xoay lệch nửa góc cánh',
      'Đủ số cánh của mọi tầng được in',
      'Vườn hoa nhiều lớp · bỏ lệch tầng',
      'Đổi góc cánh từ 72 thành 0 để mọi tầng nằm chồng một hướng.',
    ],
    hint: 'Bỏ lệch tầng:Đổi góc cánh từ 72 thành 0.',
  },
  {
    id: 'S212',
    pixar: [['ban-nho', 'ban-dong-hanh', '@banh'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Bánh'],
    positions: [[-40, 0], [70, 10], [0, -30]],
    sizes: [36, 36, 60],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Bạn', 'Phần'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Chia 12 phần bánh cho số bạn đã chọn. Mỗi bạn nhận một phần bằng nhau.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Bạn', 4], ['say', 'Chọn bạn']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Chia']]]],
      [0, ['receive', 'Chia'], ['set', 'Phần', ['/', 12, ['var', 'Bạn']]], ['say', ['join', 'Phần ', ['var', 'Phần']]]],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Bạn' && r[2] === 4),
      kind: 'variable',
      wrong: ['set', 'Bạn', 6],
    }),
    expect: { Khóa: 1, Bạn: 4, Phần: 3, say: 'Phần 3', x: -40, startX: -40 },
    criteria: [
      'Bánh được chia theo số bạn',
      'Mỗi phần là một số nguyên bằng nhau',
      'Lời thoại nêu phần mỗi bạn nhận',
      'Chia bánh · thêm hai bạn',
      'Đổi số bạn từ 4 thành 6 để mỗi phần nhỏ đi.',
    ],
    hint: 'Thêm hai bạn:Đổi số bạn từ 4 thành 6.',
  },
  {
    id: 'S219',
    pixar: [['the-so', 'cao'], 'phong-thi-nghiem'],
    actors: ['Thẻ số', 'Cáo'],
    positions: [[-20, 10], [90, 20]],
    sizes: [36, 36],
    layers: [2, 1],
    vars: ['Khóa', 'A', 'B', 'C', 'D', 'Trái', 'Phải'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Thẻ số. Cộng chấm trên từng thẻ rồi so hai tổng. Hai tổng bằng nhau thì cân.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'A', 2], ['set', 'B', 5], ['set', 'C', 3], ['set', 'D', 4], ['go', -20, 10], ['say', 'Chọn thẻ']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'So']]]],
      [
        0,
        ['receive', 'So'],
        ['set', 'Trái', ['+', ['var', 'A'], ['var', 'B']]],
        ['set', 'Phải', ['+', ['var', 'C'], ['var', 'D']]],
        ['either', ['=', ['var', 'Trái'], ['var', 'Phải']], [['send', 'Cân'], ['say', 'Cân']], [['say', 'Lệch']]],
      ],
      [1, ['receive', 'Cân'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'B' && r[2] === 5),
      kind: 'variable',
      wrong: ['set', 'B', 6],
    }),
    expect: { Khóa: 1, A: 2, B: 5, C: 3, D: 4, Trái: 7, Phải: 7, say: 'Cân', x: -20, startX: -20 },
    criteria: [
      'Mỗi thẻ có tổng các chấm',
      'Hai tổng được so với nhau',
      'Cân khi hai tổng bằng nhau',
      'Cặp bằng nhau · thêm một chấm',
      'Đổi chấm thứ hai của thẻ trái từ 5 thành 6.',
    ],
    hint: 'Thêm một chấm:Đổi chấm B từ 5 thành 6.',
  },
  {
    id: 'S225',
    pixar: [['cu', 'ban-nho', '@sach'], 'thu-vien'],
    actors: ['Cú', 'Bạn nhỏ', 'Sách'],
    positions: [[-40, 10], [80, 20], [10, -36]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Chọn', 'Trang', 'Đối', 'i'],
    hiddenVars: ['Khóa', 'i', 'Trang'],
    lists: { Dãy: [] },
    guide: 'Bấm Cú. Trang chẵn ở bên trái thì trang đối diện là trang kế. Trang lẻ ở bên phải thì trang đối diện là trang liền trước.',
    scripts: [
      [
        0,
        ['receive', 'Mở'],
        ['set', 'i', 1],
        ['set', 'Đối', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Trang', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            [
              'if',
              ['=', ['var', 'Trang'], ['var', 'Chọn']],
              [
                [
                  'either',
                  ['=', ['mod', ['var', 'Trang'], 2], 0],
                  [['set', 'Đối', ['+', ['var', 'Trang'], 1]]],
                  [['set', 'Đối', ['-', ['var', 'Trang'], 1]]],
                ],
              ],
            ],
          ],
        ],
        ['either', ['>', ['var', 'Đối'], 0], [['send', 'Kề'], ['say', ['join', 'Mở ', ['var', 'Đối']]]], [['say', 'Thiếu trang']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Chọn', 7],
        ['set', 'Đối', 0],
        ['wipe', 'Dãy'],
        ['push', 5, 'Dãy'],
        ['push', 6, 'Dãy'],
        ['push', 7, 'Dãy'],
        ['push', 8, 'Dãy'],
        ['go', -40, 10],
        ['say', 'Chọn trang'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Mở']]]],
      [2, ['receive', 'Kề'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Chọn' && r[2] === 7),
      kind: 'variable',
      wrong: ['set', 'Chọn', 4],
    }),
    expect: { Khóa: 1, Chọn: 7, Đối: 6, list: '5,6,7,8', say: 'Mở 6', x: -40, startX: -40 },
    criteria: [
      'Trang chẵn và trang lẻ được xét khác nhau',
      'Trang đối diện kề đúng một bên',
      'Sách mở khi tìm được trang đối diện',
      'Trang đối diện · chọn trang ngoài sách',
      'Đổi trang chọn từ 7 thành 4 để trang đối diện đổi theo.',
    ],
    hint: 'Chọn trang ngoài sách:Đổi trang chọn từ 7 thành 4.',
  },
  {
    id: 'S234',
    dense: true,
    pixar: [['the-so', 'buom', 'dong-ho', '@hoa'], 'khu-vuon'],
    actors: ['Thẻ số', 'Bướm', 'Đồng hồ', 'Hoa'],
    positions: [[-20, 10], [90, 30], [-140, 70], [10, -40]],
    sizes: [36, 36, 36, 50],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Màu', 'i', 'Đỏ', 'Xanh', 'Giờ'],
    hiddenVars: ['Khóa', 'i'],
    lists: { Dãy: [] },
    guide: 'Bấm Thẻ số. Màu đầu 1 tô số lẻ. Số chẵn lấy màu còn lại. Đếm từng màu trong bảy vị trí.',
    scripts: [
      [
        0,
        ['receive', 'Tô'],
        ['set', 'i', 0],
        ['set', 'Đỏ', 0],
        ['set', 'Xanh', 0],
        [
          'repeat',
          7,
          [
            ['add', 'i', 1],
            [
              'either',
              ['=', ['mod', ['var', 'i'], 2], 1],
              [
                [
                  'either',
                  ['=', ['var', 'Màu'], 1],
                  [['add', 'Đỏ', 1], ['push', 1, 'Dãy']],
                  [['add', 'Xanh', 1], ['push', 2, 'Dãy']],
                ],
              ],
              [
                [
                  'either',
                  ['=', ['var', 'Màu'], 1],
                  [['add', 'Xanh', 1], ['push', 2, 'Dãy']],
                  [['add', 'Đỏ', 1], ['push', 1, 'Dãy']],
                ],
              ],
            ],
          ],
        ],
        ['send', 'Đếm'],
        ['say', ['join', 'Đỏ ', ['var', 'Đỏ']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Màu', 1],
        ['set', 'Đỏ', 0],
        ['set', 'Xanh', 0],
        ['wipe', 'Dãy'],
        ['go', -20, 10],
        ['say', 'Chọn màu'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Tô']]]],
      [1, ['receive', 'Đếm'], ['wear', 'Hai']],
      [2, ['receive', 'Đếm'], ['set', 'Giờ', ['var', 'Xanh']]],
      [3, ['receive', 'Đếm'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Màu' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Màu', 2],
    }),
    expect: { Khóa: 1, Màu: 1, Đỏ: 4, Xanh: 3, Giờ: 3, list: '1,2,1,2,1,2,1', say: 'Đỏ 4', x: -20, startX: -20 },
    criteria: [
      'Số lẻ và số chẵn lấy hai màu khác nhau',
      'Màu đầu quyết định màu của số lẻ',
      'Đếm đủ hai màu trong đoạn',
      'Dãy xen màu · đổi màu đầu',
      'Đổi màu đầu từ 1 thành 2 để số lẻ và số chẵn đổi màu.',
    ],
    hint: 'Đổi màu đầu:Đổi màu đầu từ 1 thành 2.',
  },
  {
    id: 'S244',
    pixar: [['gio-sao', 'ban-nho', 'the-so', 'dong-ho', '@qua'], 'san-choi'],
    actors: ['Giỏ sao', 'Bạn nhỏ', 'Thẻ số', 'Đồng hồ', 'Quả'],
    positions: [[-20, 0], [90, 20], [-140, 70], [140, 70], [20, -40]],
    sizes: [36, 36, 36, 36, 40],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'LôA', 'LôB', 'i', 'Cỡ', 'DưA', 'DưB', 'Hợp', 'Loại', 'Chọn', 'GiỏA', 'GiỏB', 'Kiểm', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Cỡ', 'DưA', 'DưB', 'Kiểm'],
    lists: { Dãy: [], Ứng: [] },
    guide: 'Bấm Giỏ sao. Thử các sức chứa với hai lô 12 và 18. Giữ những cỡ chia hết cả hai lô, rồi chọn cỡ lớn nhất.',
    scripts: [
      [
        0,
        ['receive', 'Thử'],
        ['set', 'i', 1],
        ['set', 'Hợp', 0],
        ['set', 'Loại', 0],
        ['set', 'Chọn', 0],
        [
          'repeat',
          ['length', 'Ứng'],
          [
            ['set', 'Cỡ', ['item', ['var', 'i'], 'Ứng']],
            ['add', 'i', 1],
            ['set', 'DưA', ['mod', ['var', 'LôA'], ['var', 'Cỡ']]],
            ['set', 'DưB', ['mod', ['var', 'LôB'], ['var', 'Cỡ']]],
            [
              'either',
              ['=', ['var', 'DưA'], 0],
              [
                [
                  'either',
                  ['=', ['var', 'DưB'], 0],
                  [['push', ['var', 'Cỡ'], 'Dãy'], ['add', 'Hợp', 1]],
                  [['add', 'Loại', 1]],
                ],
              ],
              [['add', 'Loại', 1]],
            ],
          ],
        ],
        ['send', 'Chọn'],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'LôA', 12],
        ['set', 'LôB', 18],
        ['set', 'Hợp', 0],
        ['set', 'Loại', 0],
        ['set', 'Chọn', 0],
        ['wipe', 'Dãy'],
        ['wipe', 'Ứng'],
        ['push', 9, 'Ứng'],
        ['push', 6, 'Ứng'],
        ['push', 4, 'Ứng'],
        ['push', 3, 'Ứng'],
        ['push', 2, 'Ứng'],
        ['go', -20, 0],
        ['say', 'Đổi cỡ'],
      ],
      [
        0,
        ['receive', 'Chọn'],
        ['set', 'i', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Cỡ', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            ['if', ['>', ['var', 'Cỡ'], ['var', 'Chọn']], [['set', 'Chọn', ['var', 'Cỡ']]]],
          ],
        ],
        ['set', 'GiỏA', ['/', ['var', 'LôA'], ['var', 'Chọn']]],
        ['set', 'GiỏB', ['/', ['var', 'LôB'], ['var', 'Chọn']]],
        ['set', 'Kiểm', ['×', ['var', 'GiỏA'], ['var', 'Chọn']]],
        [
          'either',
          ['=', ['var', 'Kiểm'], ['var', 'LôA']],
          [
            ['set', 'Kiểm', ['×', ['var', 'GiỏB'], ['var', 'Chọn']]],
            [
              'either',
              ['=', ['var', 'Kiểm'], ['var', 'LôB']],
              [['send', 'Chốt'], ['say', ['join', 'Cỡ ', ['var', 'Chọn']]]],
              [['say', 'Lệch lô']],
            ],
          ],
          [['say', 'Lệch lô']],
        ],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Thử']]]],
      [2, ['receive', 'Chốt'], ['set', 'Biển', ['var', 'Chọn']]],
      [3, ['receive', 'Chốt'], ['set', 'Giờ', ['var', 'Hợp']]],
      [4, ['receive', 'Chốt'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'LôA' && r[2] === 12),
      kind: 'variable',
      wrong: ['set', 'LôA', 10],
    }),
    expect: {
      Khóa: 1,
      LôA: 12,
      LôB: 18,
      Hợp: 3,
      Loại: 2,
      Chọn: 6,
      GiỏA: 2,
      GiỏB: 3,
      Biển: 6,
      Giờ: 3,
      list: '6,3,2',
      say: 'Cỡ 6',
      x: -20,
      startX: -20,
    },
    criteria: [
      'Chỉ cỡ chia hết cả hai lô được giữ',
      'Cỡ được chọn là cỡ chung lớn nhất',
      'Hai lô lắp vừa số giỏ theo cỡ đó',
      'Đổi cỡ giỏ · đổi lô thứ nhất',
      'Đổi lô thứ nhất từ 12 thành 10 để cỡ chung lớn nhất đổi.',
    ],
    hint: 'Đổi lô thứ nhất:Đổi lô thứ nhất từ 12 thành 10.',
  },
  {
    id: 'S262',
    pixar: [['o-khoa', 'the-so'], 'phong-thi-nghiem'],
    actors: ['Ổ khóa', 'Thẻ số'],
    positions: [[-10, 0], [90, 40]],
    sizes: [36, 36],
    layers: [2, 1],
    vars: ['A', 'Tổng'],
    guide: 'Bấm Ổ khóa. Cộng chữ số đã chọn với 5. Khóa mở khi tổng đúng mã 9.',
    scripts: [
      [0, ['flag'], ['set', 'A', 4], ['set', 'Tổng', 0], ['say', 'Chạm số']],
      [
        0,
        ['click'],
        ['set', 'Tổng', ['+', ['var', 'A'], 5]],
        ['either', ['=', ['var', 'Tổng'], 9], [['say', 'Mở'], ['send', 'Mở']], [['say', 'Lệch']]],
      ],
      [1, ['receive', 'Mở'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'A' && r[2] === 4),
      kind: 'variable',
      wrong: ['set', 'A', 2],
    }),
    expect: { A: 4, Tổng: 9, say: 'Mở', x: -10, startX: -10 },
    criteria: [
      'Hai chữ số được cộng lại',
      'Tổng được đối chiếu với mã',
      'Khóa mở khi tổng đúng mã',
      'Chìa số · hạ chữ số đầu',
      'Đổi chữ số đầu từ 4 thành 2 để tổng lệch mã.',
    ],
    hint: 'Hạ chữ số đầu:Đổi chữ số đầu từ 4 thành 2.',
  },
  {
    id: 'S269',
    pixar: [['cao', 'ro-bot-nho', '@moc'], 'san-truong'],
    actors: ['Cáo', 'Rô-bốt', 'Mốc vàng'],
    positions: [[-40, 10], [100, 30], [0, 70]],
    sizes: [36, 36, 50],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Vị', 'Bên'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Cáo. Điểm nhỏ hơn 0 là bên trái, lớn hơn 0 là bên phải. Điểm bằng 0 nằm trên vạch.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Vị', -40], ['set', 'Bên', 0], ['go', -40, 10], ['say', 'Chạm điểm']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Xét']]]],
      [
        0,
        ['receive', 'Xét'],
        [
          'either',
          ['<', ['var', 'Vị'], 0],
          [['set', 'Bên', 1], ['go', -120, 10], ['say', 'Trái']],
          [
            [
              'either',
              ['>', ['var', 'Vị'], 0],
              [['set', 'Bên', 2], ['go', 80, 10], ['say', 'Phải']],
              [['set', 'Bên', 0], ['go', 0, 10], ['say', 'Trên']],
            ],
          ],
        ],
      ],
      [1, ['receive', 'Xét'], ['wear', 'Hai']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Vị'),
      kind: 'variable',
      wrong: ['set', 'Vị', 0],
    }),
    expect: { Khóa: 1, Vị: -40, Bên: 1, say: 'Trái', x: -120, y: 10, startX: -40 },
    criteria: [
      'Điểm âm được đọc là bên trái',
      'Điểm dương được đọc là bên phải',
      'Điểm bằng không được đọc là trên vạch',
      'Ranh giới · đặt điểm lên vạch',
      'Đổi điểm từ âm 40 thành 0 để Cáo đứng trên vạch.',
    ],
    hint: 'Đặt điểm lên vạch:Đổi điểm từ âm 40 thành 0.',
  },
  {
    id: 'S275',
    pixar: [['ech', 'ca', '@binh', '@nuoc'], 'ao-sen'],
    actors: ['Ếch', 'Cá', 'Bình', 'Giọt nước'],
    positions: [[-50, 0], [90, 24], [16, -24], [-130, 40]],
    sizes: [36, 36, 50, 36],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Mực', 'Đáy', 'Miệng', 'Giọt'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Ếch. Rót 7 giọt. Dưới vạch 5 là non, trên vạch 9 là tràn, khoảng giữa là vừa đủ.',
    scripts: [
      [
        0,
        ['receive', 'Rót'],
        ['set', 'Mực', 0],
        ['set', 'Giọt', 0],
        ['repeat', 7, [['add', 'Mực', 1], ['add', 'Giọt', 1]]],
        [
          'either',
          ['<', ['var', 'Mực'], ['var', 'Đáy']],
          [['say', 'Non']],
          [
            [
              'either',
              ['>', ['var', 'Mực'], ['var', 'Miệng']],
              [['say', 'Tràn']],
              [['send', 'Vừa'], ['say', 'Vừa']],
            ],
          ],
        ],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Đáy', 5],
        ['set', 'Miệng', 9],
        ['set', 'Mực', 0],
        ['set', 'Giọt', 0],
        ['go', -50, 0],
        ['say', 'Giữ rót'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Rót']]]],
      [1, ['receive', 'Vừa'], ['wear', 'Hai']],
      [2, ['receive', 'Vừa'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'repeat' && r[1] === 7),
      kind: 'variable',
      wrong: ['repeat', 4, [['add', 'Mực', 1], ['add', 'Giọt', 1]]],
    }),
    expect: { Khóa: 1, Mực: 7, Đáy: 5, Miệng: 9, Giọt: 7, say: 'Vừa', x: -50, startX: -50 },
    criteria: [
      'Mỗi lần rót thêm một giọt',
      'Mực dưới vạch đáy được báo non',
      'Mực trong khoảng hai vạch được báo vừa',
      'Vừa đủ · rót thiếu giọt',
      'Đổi số giọt từ 7 thành 4 để mực xuống dưới vạch đáy.',
    ],
    hint: 'Rót thiếu giọt:Đổi số giọt từ 7 thành 4.',
  },
  {
    id: 'S284',
    dense: true,
    pixar: [['den', 'dong-ho', 'the-so', 'ban-nho'], 'thanh-pho-dem'],
    actors: ['Đèn', 'Đồng hồ', 'Thẻ số', 'Bạn nhỏ'],
    positions: [[-30, 20], [-140, 70], [120, 60], [70, -20]],
    sizes: [36, 36, 36, 36],
    layers: [4, 2, 3, 1],
    vars: ['Khóa', 'Hạn', 'Nháy', 'Chạm', 'Giờ', 'Thêm', 'Cảnh', 'Tắt', 'Biển'],
    hiddenVars: ['Khóa', 'Giờ'],
    lists: { Dãy: [] },
    guide: 'Bấm Đèn. Đèn nháy từ giây 4 đến trước hạn 6. Chạm trong lúc nháy thì hạn được kéo thêm 3 giây.',
    scripts: [
      [
        0,
        ['receive', 'Bật'],
        ['set', 'Giờ', 0],
        ['set', 'Thêm', 0],
        ['set', 'Cảnh', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          10,
          [
            ['add', 'Giờ', 1],
            [
              'either',
              ['=', ['var', 'Giờ'], ['var', 'Chạm']],
              [
                [
                  'either',
                  ['>', ['var', 'Giờ'], 3],
                  [['either', ['<', ['var', 'Giờ'], ['var', 'Hạn']], [['set', 'Thêm', 3]], [['set', 'Thêm', 0]]]],
                  [['set', 'Thêm', 0]],
                ],
              ],
              [['set', 'Thêm', ['var', 'Thêm']]],
            ],
            [
              'either',
              ['>', ['var', 'Giờ'], 3],
              [['either', ['<', ['var', 'Giờ'], ['var', 'Hạn']], [['push', ['var', 'Giờ'], 'Dãy'], ['add', 'Cảnh', 1]], [['add', 'Cảnh', 0]]]],
              [['add', 'Cảnh', 0]],
            ],
          ],
        ],
        ['set', 'Tắt', ['+', ['var', 'Hạn'], ['var', 'Thêm']]],
        ['send', 'Hết'],
        ['say', ['join', 'Hết ', ['var', 'Tắt']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Hạn', 6],
        ['set', 'Nháy', 4],
        ['set', 'Chạm', 5],
        ['set', 'Thêm', 0],
        ['set', 'Cảnh', 0],
        ['set', 'Tắt', 0],
        ['wipe', 'Dãy'],
        ['go', -30, 20],
        ['say', 'Bật đèn'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Bật']]]],
      [1, ['receive', 'Hết'], ['set', 'Biển', ['var', 'Tắt']]],
      [3, ['receive', 'Hết'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Chạm' && r[2] === 5),
      kind: 'variable',
      wrong: ['set', 'Chạm', 2],
    }),
    expect: {
      Khóa: 1,
      Hạn: 6,
      Nháy: 4,
      Chạm: 5,
      Thêm: 3,
      Cảnh: 2,
      Tắt: 9,
      Biển: 9,
      list: '4,5',
      say: 'Hết 9',
      x: -30,
      startX: -30,
    },
    criteria: [
      'Đèn nháy trong khoảng trước hạn',
      'Chạm trong lúc nháy thì được thêm giờ',
      'Giờ tắt bằng hạn cộng phần thêm',
      'Đèn sắp tắt · chạm trước lúc nháy',
      'Đổi giây chạm từ 5 thành 2 để chưa vào khoảng nháy.',
    ],
    hint: 'Chạm trước lúc nháy:Đổi giây chạm từ 5 thành 2.',
  },
  {
    id: 'S294',
    pixar: [['dong-ho', 'o-khoa', 'the-so', 'ban-nho', '@ngay'], 'nha-ga'],
    actors: ['Đồng hồ', 'Ổ khóa', 'Thẻ số', 'Bạn nhỏ', 'Cửa mặt trời'],
    positions: [[-20, 10], [100, 30], [-140, 70], [70, -30], [0, -50]],
    sizes: [36, 36, 36, 36, 40],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'Hẹn', 'Rộng', 'Lúc', 'Bước', 'D', 'Mở', 'Chờ', 'Trong', 'Giờ', 'Biển'],
    hiddenVars: ['Khóa', 'Bước', 'D', 'Lúc'],
    lists: { Dãy: [] },
    guide: 'Bấm Đồng hồ. Cửa mở từ giờ hẹn, kéo dài bốn giờ và được qua nửa đêm. Đồng hồ đếm số giờ từ lúc này tới lần mở.',
    scripts: [
      [
        0,
        ['receive', 'Đếm'],
        ['set', 'Lúc', 20],
        ['set', 'Bước', 0],
        ['set', 'Mở', 0],
        ['set', 'Chờ', 0],
        ['set', 'Trong', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          24,
          [
            ['set', 'D', ['mod', ['+', ['-', ['var', 'Lúc'], ['var', 'Hẹn']], 24], 24]],
            [
              'either',
              ['<', ['var', 'D'], ['var', 'Rộng']],
              [
                ['add', 'Trong', 1],
                ['push', ['var', 'Lúc'], 'Dãy'],
                ['if', ['=', ['var', 'Mở'], 0], [['set', 'Mở', ['var', 'Lúc']], ['set', 'Chờ', ['var', 'Bước']]]],
              ],
              [['add', 'Bước', 1]],
            ],
            ['add', 'Lúc', 1],
            ['if', ['=', ['var', 'Lúc'], 24], [['set', 'Lúc', 0]]],
          ],
        ],
        ['set', 'Giờ', ['mod', ['-', ['+', ['var', 'Mở'], ['var', 'Rộng']], 1], 24]],
        [
          'either',
          ['=', ['var', 'Trong'], ['var', 'Rộng']],
          [
            [
              'either',
              ['=', ['var', 'Giờ'], ['item', ['length', 'Dãy'], 'Dãy']],
              [['send', 'Mở'], ['say', ['join', 'Còn ', ['var', 'Chờ']]]],
              [['say', 'Lệch cửa']],
            ],
          ],
          [['say', 'Thiếu giờ']],
        ],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Hẹn', 23],
        ['set', 'Rộng', 4],
        ['set', 'Chờ', 0],
        ['set', 'Trong', 0],
        ['set', 'Mở', 0],
        ['wipe', 'Dãy'],
        ['go', -20, 10],
        ['say', 'Chọn giờ'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đếm']]]],
      [1, ['receive', 'Mở'], ['wear', 'Hai']],
      [2, ['receive', 'Mở'], ['set', 'Biển', ['var', 'Chờ']]],
      [4, ['receive', 'Mở'], ['if', ['>', ['var', 'Trong'], 0], [['wear', 'Hai']]]],
      [3, ['flag'], ['go', 70, -30]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Hẹn' && r[2] === 23),
      kind: 'variable',
      wrong: ['set', 'Hẹn', 1],
    }),
    expect: {
      Khóa: 1,
      Hẹn: 23,
      Rộng: 4,
      Mở: 23,
      Chờ: 3,
      Trong: 4,
      Biển: 3,
      list: '23,0,1,2',
      say: 'Còn 3',
      x: -20,
      startX: -20,
    },
    criteria: [
      'Khoảng mở được tính theo giờ hẹn',
      'Giờ sau nửa đêm vẫn nằm trong khoảng',
      'Đồng hồ đếm số giờ tới lần mở',
      'Cửa có hẹn · dời giờ hẹn',
      'Đổi giờ hẹn từ 23 thành 1 để lần mở kế đổi.',
    ],
    hint: 'Dời giờ hẹn:Đổi giờ hẹn từ 23 thành 1.',
  },
  {
    id: 'S312',
    pixar: [['gio-sao', 'ban-nho', '@qua'], 'san-choi'],
    actors: ['Giỏ sao', 'Bạn nhỏ', 'Quả'],
    positions: [[-40, 0], [80, 20], [10, -30]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['Màu'],
    guide: 'Bấm giỏ. Quả màu 1 là chín và được giữ. Quả màu 2 là xanh và bị bỏ.',
    scripts: [
      [0, ['flag'], ['set', 'Màu', 1], ['say', 'Kéo giỏ']],
      [
        0,
        ['click'],
        ['either', ['=', ['var', 'Màu'], 1], [['say', 'Chín'], ['send', 'Giữ']], [['say', 'Bỏ']]],
      ],
      [2, ['receive', 'Giữ'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Màu' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Màu', 2],
    }),
    expect: { Màu: 1, say: 'Chín', x: -40, startX: -40 },
    criteria: [
      'Quả chín được giữ trong giỏ',
      'Quả xanh bị bỏ ra ngoài',
      'Giỏ chỉ nhận quả chín đầu tiên',
      'Quả đầu tiên · đổi quả đầu',
      'Đổi màu quả từ 1 thành 2 để giỏ bỏ quả xanh.',
    ],
    hint: 'Đổi quả đầu:Đổi màu quả từ 1 thành 2.',
  },
  {
    id: 'S322',
    pixar: [['ong', 'buom', '@hoa'], 'khu-vuon'],
    actors: ['Ong', 'Bướm', 'Hoa'],
    positions: [[-40, 10], [90, 24], [10, -30]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['A1', 'A2', 'B1', 'B2', 'Số'],
    guide: 'Bấm Ong. Bông đổi từ đóng sang nở giữa hai lần nhìn là bông mới.',
    scripts: [
      [0, ['flag'], ['set', 'A1', 1], ['set', 'A2', 0], ['set', 'B1', 1], ['set', 'B2', 1], ['set', 'Số', 0], ['go', -40, 10], ['say', 'Nhìn vườn']],
      [0, ['click'], ['send', 'Xem']],
      [
        0,
        ['receive', 'Xem'],
        ['set', 'Số', 0],
        ['if', ['=', ['var', 'A1'], 0], [['if', ['=', ['var', 'B1'], 1], [['set', 'Số', 1]]]]],
        ['if', ['=', ['var', 'A2'], 0], [['if', ['=', ['var', 'B2'], 1], [['set', 'Số', 2]]]]],
        ['either', ['>', ['var', 'Số'], 0], [['say', ['join', 'Nở ', ['var', 'Số']]]], [['say', 'Chưa thấy']]],
      ],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'B2' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'B2', 0],
    }),
    expect: { A1: 1, A2: 0, B1: 1, B2: 1, Số: 2, say: 'Nở 2', x: -40, startX: -40 },
    criteria: [
      'Bông đã nở từ trước không được chọn',
      'Bông mới là bông đổi từ đóng sang nở',
      'Ong đọc đúng số của bông mới',
      'Bông nào vừa nở · bông chưa nở',
      'Đổi bông sau từ nở thành đóng để không còn bông mới.',
    ],
    hint: 'Bông chưa nở:Đổi bông sau từ 1 thành 0.',
  },
  {
    id: 'S329',
    pixar: [['ban-nho', 'tho', '@bong', '@moc'], 'san-choi'],
    actors: ['Bạn nhỏ', 'Thỏ', 'Bóng', 'Mốc vàng'],
    positions: [[-40, 10], [90, 20], [10, -24], [0, 70]],
    sizes: [36, 36, 48, 40],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Bước', 'Thành', 'Về'],
    hiddenVars: ['Khóa', 'i', 'Bước'],
    lists: { Dãy: [] },
    guide: 'Bấm Bạn nhỏ. Bóng phải chạm đúng một thành rồi mới về ô.',
    scripts: [
      [
        0,
        ['receive', 'Xét'],
        ['set', 'i', 1],
        ['set', 'Thành', 0],
        ['set', 'Về', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Bước', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            [
              'either',
              ['=', ['var', 'Bước'], 1],
              [['add', 'Thành', 1]],
              [['if', ['=', ['var', 'Bước'], 2], [['set', 'Về', ['var', 'Thành']]]]],
            ],
          ],
        ],
        ['either', ['=', ['var', 'Về'], 1], [['send', 'Đúng'], ['say', 'Về ô']], [['say', 'Sai thành']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Thành', 0],
        ['set', 'Về', 0],
        ['wipe', 'Dãy'],
        ['push', 0, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 0, 'Dãy'],
        ['push', 2, 'Dãy'],
        ['go', -40, 10],
        ['say', 'Vuốt bóng'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Xét']]]],
      [1, ['receive', 'Đúng'], ['wear', 'Hai']],
      [3, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'push' && r[1] === 1),
      kind: 'variable',
      wrong: ['push', 0, 'Dãy'],
    }),
    expect: { Khóa: 1, Thành: 1, Về: 1, list: '0,1,0,2', say: 'Về ô', x: -40, startX: -40 },
    criteria: [
      'Bóng đếm số lần chạm thành',
      'Về ô chỉ đúng khi chạm một thành',
      'Thỏ đổi dáng khi bóng về đúng ô',
      'Bóng về ô · bỏ lần chạm thành',
      'Đổi lần chạm thành thành bước thường để bóng về sai.',
    ],
    hint: 'Bỏ lần chạm thành:Đổi bước chạm thành từ 1 thành 0.',
  },
  {
    id: 'S338',
    pixar: [['ong', 'not-nhac', 'the-so', '@hoa'], 'khu-vuon'],
    actors: ['Ong', 'Nốt nhạc', 'Thẻ số', 'Hoa'],
    positions: [[-30, 10], [90, 30], [-140, 70], [10, -30]],
    sizes: [36, 36, 36, 48],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Nốt', 'Phải', 'Trái', 'Bỏ', 'Vị', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Nốt'],
    lists: { Dãy: [] },
    dense: true,
    guide: 'Bấm Ong. Nốt trên 60 và dưới 90 sang phải, nốt thấp sang trái. Ong đọc độ lệch.',
    scripts: [
      [
        0,
        ['receive', 'Đổi'],
        ['set', 'i', 1],
        ['set', 'Phải', 0],
        ['set', 'Trái', 0],
        ['set', 'Bỏ', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Nốt', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            [
              'either',
              ['>', ['var', 'Nốt'], 60],
              [
                [
                  'either',
                  ['<', ['var', 'Nốt'], 90],
                  [['add', 'Phải', 1]],
                  [['add', 'Bỏ', 1]],
                ],
              ],
              [['add', 'Trái', 1]],
            ],
          ],
        ],
        ['set', 'Vị', ['-', ['var', 'Phải'], ['var', 'Trái']]],
        [
          'either',
          ['>', ['var', 'Vị'], 0],
          [
            [
              'either',
              ['<', ['var', 'Vị'], 5],
              [['send', 'Sáng'], ['say', ['join', 'Phải ', ['var', 'Vị']]]],
              [['say', 'Quá biên']],
            ],
          ],
          [['say', 'Trái']],
        ],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['wipe', 'Dãy'],
        ['push', 70, 'Dãy'],
        ['push', 40, 'Dãy'],
        ['push', 70, 'Dãy'],
        ['push', 40, 'Dãy'],
        ['push', 70, 'Dãy'],
        ['go', -30, 10],
        ['say', 'Chạm nhịp'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đổi']]]],
      [1, ['receive', 'Sáng'], ['wear', 'Hai']],
      [3, ['receive', 'Sáng'], ['wear', 'Hai']],
      [2, ['receive', 'Sáng'], ['set', 'Biển', ['var', 'Vị']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === '>' && r[2] === 60),
      kind: 'variable',
      wrong: ['>', ['var', 'Nốt'], 80],
    }),
    expect: { Khóa: 1, Phải: 3, Trái: 2, Bỏ: 0, Vị: 1, Biển: 1, list: '70,40,70,40,70', say: 'Phải 1', x: -30, startX: -30 },
    criteria: [
      'Nốt cao hợp lệ được đếm sang phải',
      'Nốt thấp được đếm sang trái',
      'Ong đọc độ lệch khi còn trong vườn',
      'Đổi hoa đúng nhịp · nâng ngưỡng nốt',
      'Đổi ngưỡng nốt cao từ 60 thành 80 để Ong không sang phải.',
    ],
    hint: 'Nâng ngưỡng nốt:Đổi ngưỡng nốt cao từ 60 thành 80.',
  },
  {
    id: 'S344',
    pixar: [['gio-sao', 'ban-nho', 'the-so', 'dong-ho', '@qua'], 'san-choi'],
    actors: ['Giỏ sao', 'Bạn nhỏ', 'Thẻ số', 'Đồng hồ', 'Quả'],
    positions: [[-20, 0], [90, 20], [-140, 70], [140, 70], [16, -36]],
    sizes: [36, 36, 36, 36, 48],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Sắc', 'Chỗ1', 'Chỗ2', 'Đúng', 'Lẫn', 'Kiểm', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Sắc', 'Kiểm'],
    lists: { Dãy: [], Màu: [] },
    guide: 'Bấm giỏ. Mỗi quả rơi vào ngăn cùng màu khi ngăn còn chỗ. Quả thừa được đếm riêng.',
    scripts: [
      [
        0,
        ['receive', 'Rơi'],
        ['set', 'i', 0],
        ['set', 'Đúng', 0],
        ['set', 'Lẫn', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          ['length', 'Màu'],
          [
            ['add', 'i', 1],
            ['set', 'Sắc', ['item', ['var', 'i'], 'Màu']],
            [
              'either',
              ['=', ['var', 'Sắc'], 1],
              [
                [
                  'either',
                  ['>', ['var', 'Chỗ1'], 0],
                  [['add', 'Đúng', 1], ['add', 'Chỗ1', -1]],
                  [['add', 'Lẫn', 1], ['push', ['var', 'i'], 'Dãy']],
                ],
              ],
              [
                [
                  'either',
                  ['>', ['var', 'Chỗ2'], 0],
                  [['add', 'Đúng', 1], ['add', 'Chỗ2', -1]],
                  [['add', 'Lẫn', 1], ['push', ['var', 'i'], 'Dãy']],
                ],
              ],
            ],
          ],
        ],
        ['send', 'Đếm'],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Chỗ1', 2],
        ['set', 'Chỗ2', 2],
        ['wipe', 'Màu'],
        ['wipe', 'Dãy'],
        ['push', 1, 'Màu'],
        ['push', 1, 'Màu'],
        ['push', 2, 'Màu'],
        ['push', 2, 'Màu'],
        ['push', 1, 'Màu'],
        ['go', -20, 0],
        ['say', 'Xoay giỏ'],
      ],
      [
        0,
        ['receive', 'Đếm'],
        ['set', 'Kiểm', ['length', 'Dãy']],
        ['either', ['=', ['var', 'Kiểm'], ['var', 'Lẫn']], [['send', 'Xong'], ['say', ['join', 'Lẫn ', ['var', 'Lẫn']]]], [['say', 'Lệch ngăn']]],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Rơi']]]],
      [2, ['receive', 'Xong'], ['set', 'Biển', ['var', 'Lẫn']]],
      [3, ['receive', 'Xong'], ['set', 'Giờ', ['var', 'Đúng']]],
      [4, ['receive', 'Xong'], ['if', ['>', ['var', 'Đúng'], 0], [['wear', 'Hai']]]],
      [1, ['flag'], ['go', 90, 20]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Chỗ1' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Chỗ1', 1],
    }),
    expect: { Khóa: 1, Chỗ1: 0, Chỗ2: 0, Đúng: 4, Lẫn: 1, Kiểm: 1, Biển: 1, Giờ: 4, list: '5', say: 'Lẫn 1', x: -20, startX: -20 },
    criteria: [
      'Quả vào ngăn cùng màu khi còn chỗ',
      'Quả thừa được ghi riêng',
      'Số quả thừa khớp danh sách',
      'Giỏ chia ngăn · bớt chỗ ngăn đỏ',
      'Đổi chỗ ngăn đỏ từ 2 thành 1 để thêm một quả thừa.',
    ],
    hint: 'Bớt chỗ ngăn đỏ:Đổi chỗ ngăn đỏ từ 2 thành 1.',
  },
  {
    id: 'S362',
    pixar: [['ban-nho', 'o-khoa', '@ngay'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Ổ khóa', 'Cửa mặt trời'],
    positions: [[-20, 0], [90, 30], [10, -40]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Tầng', 'Sáng'],
    guide: 'Bấm Bạn nhỏ. Tầng một chỉ chào khi buổi là sáng.',
    scripts: [
      [0, ['flag'], ['set', 'Tầng', 1], ['set', 'Sáng', 1], ['say', 'Chạm cửa']],
      [
        0,
        ['click'],
        ['either', ['=', ['var', 'Sáng'], ['var', 'Tầng']], [['say', 'Chào'], ['send', 'Mở']], [['say', 'Nhầm']]],
      ],
      [2, ['receive', 'Mở'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Sáng' && r[2] === 1),
      kind: 'variable',
      wrong: ['set', 'Sáng', 2],
    }),
    expect: { Tầng: 1, Sáng: 1, say: 'Chào', x: -20, startX: -20 },
    criteria: [
      'Buổi sáng khớp tầng thì cửa chào',
      'Buổi lệch tầng thì lời chào bị nhầm',
      'Cửa đổi dáng khi lời chào đúng',
      'Cửa chào · đổi buổi',
      'Đổi buổi từ 1 thành 2 để lời chào bị nhầm.',
    ],
    hint: 'Đổi buổi:Đổi buổi từ 1 thành 2.',
  },
  {
    id: 'S372',
    pixar: [['ong', 'buom', '@hoa'], 'khu-vuon'],
    actors: ['Ong', 'Bướm', 'Hoa'],
    positions: [[-40, 10], [90, 24], [8, -30]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['Khóa', 'A', 'B', 'Rộng', 'Lệch'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Ong. Hai bông sinh hạt khi lúc nở cách nhau chưa tới hai nhịp.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'A', 3], ['set', 'B', 4], ['set', 'Rộng', 2], ['go', -40, 10], ['say', 'Chạm hoa']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'So']]]],
      [
        0,
        ['receive', 'So'],
        ['set', 'Lệch', ['math', 'abs', ['-', ['var', 'A'], ['var', 'B']]]],
        ['either', ['<', ['var', 'Lệch'], ['var', 'Rộng']], [['send', 'Nở'], ['say', 'Hạt']], [['say', 'Lệch']]],
      ],
      [2, ['receive', 'Nở'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'B' && r[2] === 4),
      kind: 'variable',
      wrong: ['set', 'B', 6],
    }),
    expect: { Khóa: 1, A: 3, B: 4, Rộng: 2, Lệch: 1, say: 'Hạt', x: -40, startX: -40 },
    criteria: [
      'Khoảng cách hai lúc nở được tính',
      'Hạt chỉ sinh khi khoảng nhỏ hơn bề rộng',
      'Hoa đổi dáng khi có hạt',
      'Cặp hoa mở · đổi bông sau',
      'Đổi lúc nở của bông sau từ 4 thành 6 để hai bông lệch khoảng.',
    ],
    hint: 'Đổi bông sau:Đổi lúc nở của bông sau từ 4 thành 6.',
  },
  {
    id: 'S380',
    pixar: [['ong', 'buom', '@hoa'], 'khu-vuon'],
    actors: ['Ong', 'Bướm', 'Hoa'],
    positions: [[-36, 8], [88, 26], [6, -28]],
    sizes: [36, 36, 48],
    layers: [3, 2, 1],
    vars: ['Khóa', 'i', 'Giọt', 'Thưởng', 'Mật', 'Đôi', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Giọt'],
    lists: { Dãy: [] },
    guide: 'Bấm Ong. Lượt được thưởng nhân đôi mật, lượt sau thưởng hết hiệu lực.',
    scripts: [
      [
        0,
        ['receive', 'Hái'],
        ['set', 'i', 0],
        ['set', 'Mật', 0],
        ['set', 'Đôi', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['add', 'i', 1],
            ['set', 'Giọt', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['=', ['var', 'i'], ['var', 'Thưởng']],
              [['add', 'Mật', ['var', 'Giọt']], ['add', 'Mật', ['var', 'Giọt']], ['set', 'Đôi', 1]],
              [['add', 'Mật', ['var', 'Giọt']]],
            ],
          ],
        ],
        ['either', ['=', ['var', 'Đôi'], 1], [['send', 'Báo'], ['say', ['join', 'Mật ', ['var', 'Mật']]]], [['say', 'Chưa thưởng']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Thưởng', 2],
        ['wipe', 'Dãy'],
        ['push', 2, 'Dãy'],
        ['push', 3, 'Dãy'],
        ['push', 4, 'Dãy'],
        ['go', -36, 8],
        ['say', 'Chọn bông'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Hái']]]],
      [1, ['receive', 'Báo'], ['set', 'Biển', ['var', 'Đôi']]],
      [2, ['receive', 'Báo'], ['wear', 'Hai']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Thưởng' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Thưởng', 1],
    }),
    expect: { Khóa: 1, Thưởng: 2, Mật: 12, Đôi: 1, Biển: 1, list: '2,3,4', say: 'Mật 12', x: -36, startX: -36 },
    criteria: [
      'Lượt thưởng được cộng mật hai lần',
      'Các lượt khác chỉ cộng một lần',
      'Thưởng không còn ở lượt sau',
      'Bông may mắn · dời lượt thưởng',
      'Đổi lượt thưởng từ 2 thành 1 để mật tổng đổi.',
    ],
    hint: 'Dời lượt thưởng:Đổi lượt thưởng từ 2 thành 1.',
  },
  {
    id: 'S388',
    pixar: [['ong', 'buom', 'the-so', '@hoa'], 'khu-vuon'],
    actors: ['Ong', 'Bướm', 'Thẻ số', 'Hoa'],
    positions: [[-30, 10], [90, 28], [-140, 70], [8, -30]],
    sizes: [36, 36, 36, 48],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Nghỉ', 'Ngưỡng', 'Nay', 'Dài', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Nghỉ'],
    lists: { Dãy: [] },
    dense: true,
    guide: 'Bấm Ong. Chuỗi hoa tiếp tục khi khoảng nghỉ nhỏ hơn hoặc bằng ngưỡng. Ong giữ chuỗi dài nhất.',
    scripts: [
      [
        0,
        ['receive', 'Nối'],
        ['set', 'i', 1],
        ['set', 'Nay', 1],
        ['set', 'Dài', 1],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Nghỉ', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            [
              'either',
              ['hoặc', ['<', ['var', 'Nghỉ'], ['var', 'Ngưỡng']], ['=', ['var', 'Nghỉ'], ['var', 'Ngưỡng']]],
              [['add', 'Nay', 1], ['if', ['>', ['var', 'Nay'], ['var', 'Dài']], [['set', 'Dài', ['var', 'Nay']]]]],
              [['set', 'Nay', 1]],
            ],
          ],
        ],
        ['either', ['>', ['var', 'Dài'], 1], [['send', 'Giữ'], ['say', ['join', 'Chuỗi ', ['var', 'Dài']]]], [['say', 'Đứt']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Ngưỡng', 2],
        ['wipe', 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 4, 'Dãy'],
        ['push', 2, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 5, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['go', -30, 10],
        ['say', 'Nối bông'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nối']]]],
      [1, ['receive', 'Giữ'], ['wear', 'Hai']],
      [3, ['receive', 'Giữ'], ['wear', 'Hai']],
      [2, ['receive', 'Giữ'], ['set', 'Biển', ['var', 'Dài']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'push' && r[1] === 2),
      kind: 'variable',
      wrong: ['push', 4, 'Dãy'],
    }),
    expect: { Khóa: 1, Ngưỡng: 2, Nay: 2, Dài: 3, Biển: 3, list: '1,4,2,1,5,1', say: 'Chuỗi 3', x: -30, startX: -30 },
    criteria: [
      'Khoảng nghỉ đủ ngắn nối dài chuỗi',
      'Khoảng nghỉ dài làm chuỗi về một',
      'Ong giữ chuỗi dài nhất',
      'Vòng hoa liên tục · kéo dài một khoảng nghỉ',
      'Đổi khoảng nghỉ 2 thành 4 để chuỗi dài nhất ngắn lại.',
    ],
    hint: 'Kéo dài một khoảng nghỉ:Đổi khoảng nghỉ từ 2 thành 4.',
  },
  {
    id: 'S394',
    pixar: [['tho', 'rua', 'the-so', 'dong-ho', '@co'], 'san-truong'],
    actors: ['Thỏ', 'Rùa', 'Thẻ số', 'Đồng hồ', 'Cờ đỉnh'],
    positions: [[-30, 0], [90, 16], [-140, 70], [140, 70], [20, -40]],
    sizes: [36, 36, 36, 36, 36],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Ngã', 'Sai', 'Đúng', 'Tổng', 'Chỗ', 'Khớp', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Ngã', 'Chỗ', 'Tổng'],
    lists: { Dãy: [], Lối: [] },
    guide: 'Bấm Thỏ. Lượt về chỉ cắm cờ ở ngã đã rẽ sai. Thỏ đếm số cờ.',
    scripts: [
      [
        0,
        ['receive', 'Đi'],
        ['set', 'i', 0],
        ['set', 'Sai', 0],
        ['set', 'Đúng', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          ['length', 'Lối'],
          [
            ['add', 'i', 1],
            ['set', 'Ngã', ['item', ['var', 'i'], 'Lối']],
            ['either', ['=', ['var', 'Ngã'], 1], [['add', 'Sai', 1], ['push', ['var', 'i'], 'Dãy']], [['add', 'Đúng', 1]]],
          ],
        ],
        ['set', 'Tổng', ['+', ['var', 'Sai'], ['var', 'Đúng']]],
        ['either', ['=', ['var', 'Tổng'], ['length', 'Lối']], [['send', 'Về']], [['say', 'Thiếu ngã']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['wipe', 'Lối'],
        ['wipe', 'Dãy'],
        ['push', 0, 'Lối'],
        ['push', 1, 'Lối'],
        ['push', 0, 'Lối'],
        ['push', 1, 'Lối'],
        ['push', 0, 'Lối'],
        ['go', -30, 0],
        ['say', 'Đánh dấu'],
      ],
      [
        0,
        ['receive', 'Về'],
        ['set', 'i', 1],
        ['set', 'Khớp', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['set', 'Chỗ', ['item', ['var', 'i'], 'Dãy']],
            ['add', 'i', 1],
            ['set', 'Ngã', ['item', ['var', 'Chỗ'], 'Lối']],
            ['if', ['=', ['var', 'Ngã'], 1], [['add', 'Khớp', 1]]],
          ],
        ],
        ['either', ['=', ['var', 'Khớp'], ['var', 'Sai']], [['send', 'Cắm'], ['say', ['join', 'Cờ ', ['var', 'Sai']]]], [['say', 'Lạc']]],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đi']]]],
      [2, ['receive', 'Cắm'], ['set', 'Biển', ['var', 'Sai']]],
      [3, ['receive', 'Cắm'], ['set', 'Giờ', ['var', 'Khớp']]],
      [4, ['flag']],
      [1, ['flag'], ['go', 90, 16]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'push' && r[1] === 1),
      kind: 'variable',
      wrong: ['push', 0, 'Lối'],
    }),
    expect: { Khóa: 1, Sai: 2, Đúng: 3, Tổng: 5, Khớp: 2, Biển: 2, Giờ: 2, list: '2,4', say: 'Cờ 2', x: -30, startX: -30 },
    criteria: [
      'Ngã rẽ sai được ghi lại',
      'Lượt về kiểm từng ngã đã ghi',
      'Số cờ khớp số ngã sai',
      'Cung đường về · sửa một ngã sai',
      'Đổi một ngã sai thành ngã đúng để bớt một cờ.',
    ],
    hint: 'Sửa một ngã sai:Đổi ngã sai đầu từ 1 thành 0.',
  },
  {
    id: 'S412',
    pixar: [['ban-nho', 'ban-dong-hanh', '@thuoc', '@ban'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Thước', 'Bàn'],
    positions: [[-30, 0], [80, 20], [0, -20], [0, 40]],
    sizes: [36, 36, 50, 70],
    layers: [4, 3, 2, 1],
    vars: ['Dài', 'Còn', 'Trọn', 'Dư'],
    guide: 'Bấm Bạn nhỏ. Gang tay dài 3, đặt liền nhau trên cạnh bàn dài 10. Phần dư ngắn hơn một gang.',
    scripts: [
      [0, ['flag'], ['set', 'Dài', 10], ['say', 'Đặt gang']],
      [0, ['click'], ['send', 'Đo']],
      [
        0,
        ['receive', 'Đo'],
        ['set', 'Trọn', 0],
        ['set', 'Còn', ['var', 'Dài']],
        ['repeat', 3, [['add', 'Trọn', 1], ['add', 'Còn', -3]]],
        ['set', 'Dư', ['var', 'Còn']],
        ['say', ['join', 'Gang ', ['var', 'Trọn']]],
      ],
      [1, ['flag']],
    ],
    bug: (scripts) => {
      const path = findPath(scripts, (r) => r[0] === 'repeat' && r[1] === 3);
      const row = path.reduce((a, i) => a[i], scripts);
      return { path, kind: 'variable', wrong: ['repeat', 2, row[2]] };
    },
    expect: { Dài: 10, Còn: 1, Trọn: 3, Dư: 1, say: 'Gang 3', x: -30, startX: -30 },
    criteria: [
      'Ba gang trọn được đếm dọc cạnh bàn',
      'Phần còn lại ngắn hơn một gang',
      'Lời nói ghi đúng số gang trọn',
      'Một gang tay · bớt một gang',
      'Đổi số gang lặp từ 3 thành 2 để phần dư dài hơn.',
    ],
    hint: 'Bớt một gang:Đổi số gang lặp từ 3 thành 2.',
  },
  {
    id: 'S419',
    pixar: [['mat-troi', 'mam-cay', '@nuoc'], 'khu-vuon'],
    actors: ['Mặt Trời', 'Mầm cây', 'Giọt nước'],
    positions: [[-40, 10], [80, 20], [10, -30]],
    sizes: [40, 36, 36],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Giọt', 'Giờ', 'Còn'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Mặt Trời. Mỗi giờ lấy đi một giọt. Khi hết giọt, đọc giờ lá khô hẳn.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Giọt', 5], ['set', 'Giờ', 0], ['go', -40, 10], ['say', 'Chọn nắng']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Nắng']]]],
      [
        0,
        ['receive', 'Nắng'],
        ['set', 'Giờ', 0],
        ['set', 'Còn', ['var', 'Giọt']],
        ['repeat', ['var', 'Còn'], [['add', 'Giờ', 1], ['add', 'Giọt', -1]]],
        [
          'either',
          ['=', ['var', 'Giọt'], 0],
          [['send', 'Hết'], ['say', ['join', 'Khô ', ['var', 'Giờ']]]],
          [['say', ['join', 'Còn ', ['var', 'Giọt']]]],
        ],
      ],
      [1, ['receive', 'Hết'], ['wear', 'Hai']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'add' && r[1] === 'Giọt' && r[2] === -1),
      kind: 'variable',
      wrong: ['add', 'Giọt', 0],
    }),
    expect: { Khóa: 1, Giọt: 0, Giờ: 5, Còn: 5, say: 'Khô 5', x: -40, startX: -40 },
    criteria: [
      'Mỗi giờ lấy đi đúng một giọt',
      'Lá khô hẳn khi không còn giọt',
      'Giờ đọc được là lúc giọt cuối biến mất',
      'Ngày khô · quên lấy giọt',
      'Đổi giọt mỗi giờ từ âm 1 thành 0 để lá không khô.',
    ],
    hint: 'Quên lấy giọt:Đổi giọt mỗi giờ từ âm 1 thành 0.',
  },
  {
    id: 'S426',
    pixar: [['ban-nho', 'ban-dong-hanh', '@qua'], 'san-choi'],
    actors: ['Bạn nhỏ', 'Bạn đồng hành', 'Quả'],
    positions: [[-36, 8], [88, 20], [8, -28]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Khóa', 'Trái', 'Phải', 'A', 'B', 'Đôi'],
    hiddenVars: ['Khóa'],
    guide: 'Bấm Bạn nhỏ. Ghép từng đôi quả đối diện. Bên còn quả lẻ là bên nhiều hơn.',
    scripts: [
      [0, ['flag'], ['set', 'Khóa', 0], ['set', 'Trái', 5], ['set', 'Phải', 3], ['go', -36, 8], ['say', 'Chia quả']],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Ghép']]]],
      [
        0,
        ['receive', 'Ghép'],
        ['set', 'Đôi', 0],
        ['set', 'A', ['var', 'Trái']],
        ['set', 'B', ['var', 'Phải']],
        [
          'repeat',
          5,
          [
            [
              'if',
              ['>', ['var', 'A'], 0],
              [
                [
                  'if',
                  ['>', ['var', 'B'], 0],
                  [['add', 'Đôi', 1], ['add', 'A', -1], ['add', 'B', -1]],
                ],
              ],
            ],
          ],
        ],
        [
          'either',
          ['>', ['var', 'A'], 0],
          [['say', ['join', 'Trái ', ['var', 'A']]], ['send', 'Lẻ']],
          [
            [
              'either',
              ['>', ['var', 'B'], 0],
              [['say', ['join', 'Phải ', ['var', 'B']]]],
              [['say', 'Đều']],
            ],
          ],
        ],
      ],
      [2, ['receive', 'Lẻ'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Trái' && r[2] === 5),
      kind: 'variable',
      wrong: ['set', 'Trái', 3],
    }),
    expect: { Khóa: 1, Trái: 5, Phải: 3, A: 2, B: 0, Đôi: 3, say: 'Trái 2', x: -36, startX: -36 },
    criteria: [
      'Mỗi đôi lấy một quả mỗi bên',
      'Bên nhiều hơn là bên còn quả lẻ',
      'Hai bên bằng nhau thì không bên nào thừa',
      'Bên nào nhiều · san đều hai bên',
      'Đổi bên trái từ 5 thành 3 để hai bên hết quả lẻ.',
    ],
    hint: 'San đều hai bên:Đổi bên trái từ 5 thành 3.',
  },
  {
    id: 'S434',
    pixar: [['ban-nho', 'but-ve', 'the-so', 'dong-ho'], 'bang-lop-hoc'],
    actors: ['Bạn nhỏ', 'Bút vẽ', 'Thẻ số', 'Đồng hồ'],
    positions: [[-30, 10], [90, 20], [-140, 70], [140, 70]],
    sizes: [36, 36, 36, 36],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'Ô', 'SốA', 'SốB', 'CaoA', 'CaoB', 'Chênh', 'Kiểm', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'Kiểm'],
    dense: true,
    guide: 'Bấm Bạn nhỏ. Mỗi ô là số bạn. Dựng hai cột từ cùng vạch gốc rồi đọc độ chênh.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Ô', 2],
        ['set', 'SốA', 3],
        ['set', 'SốB', 5],
        ['set', 'CaoA', 0],
        ['set', 'CaoB', 0],
        ['go', -30, 10],
        ['say', 'Kéo thẻ'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Dựng']]]],
      [
        0,
        ['receive', 'Dựng'],
        ['set', 'CaoA', 0],
        ['set', 'CaoB', 0],
        ['set', 'Chênh', 0],
        ['repeat', ['var', 'SốA'], [['add', 'CaoA', ['var', 'Ô']]]],
        ['repeat', ['var', 'SốB'], [['add', 'CaoB', ['var', 'Ô']]]],
        [
          'either',
          ['>', ['var', 'CaoB'], ['var', 'CaoA']],
          [['set', 'Chênh', ['-', ['var', 'CaoB'], ['var', 'CaoA']]]],
          [['set', 'Chênh', 0]],
        ],
        ['set', 'Kiểm', ['+', ['var', 'Chênh'], ['var', 'CaoA']]],
        [
          'either',
          ['=', ['var', 'Kiểm'], ['var', 'CaoB']],
          [['send', 'Xong'], ['say', ['join', 'Chênh ', ['var', 'Chênh']]]],
          [['say', 'Lệch gốc']],
        ],
      ],
      [2, ['receive', 'Xong'], ['set', 'Biển', ['var', 'Chênh']]],
      [3, ['receive', 'Xong'], ['set', 'Giờ', ['var', 'CaoB']]],
      [1, ['receive', 'Xong'], ['go', 90, ['var', 'Chênh']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Ô' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Ô', 1],
    }),
    expect: {
      Khóa: 1,
      Ô: 2,
      SốA: 3,
      SốB: 5,
      CaoA: 6,
      CaoB: 10,
      Chênh: 4,
      Kiểm: 10,
      Biển: 4,
      Giờ: 10,
      say: 'Chênh 4',
      x: -30,
      startX: -30,
    },
    criteria: [
      'Hai cột được dựng từ cùng một ô',
      'Độ chênh là phần cột cao hơn cột thấp',
      'Cộng chênh với cột thấp thì khớp cột cao',
      'Cột cao thấp · hạ ô',
      'Đổi số bạn mỗi ô từ 2 thành 1 để hai cột thấp đi.',
    ],
    hint: 'Hạ ô:Đổi số bạn mỗi ô từ 2 thành 1.',
  },
  {
    id: 'S444',
    pixar: [['ban-nho', 'ro-bot-nho', '@truong', '@thuoc', '@ban'], 'lop-hoc'],
    actors: ['Bạn nhỏ', 'Rô-bốt', 'Trường học', 'Thước', 'Bàn'],
    positions: [[-24, 0], [90, 16], [20, -50], [-150, 40], [40, 40]],
    sizes: [36, 36, 50, 40, 60],
    layers: [5, 4, 1, 3, 2],
    vars: ['Khóa', 'i', 'Ô', 'Ghế', 'Kẹt', 'Mở', 'Thiếu', 'Tổng', 'Khớp', 'Cửa', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Ô', 'Tổng', 'Khớp', 'Cửa'],
    lists: { Dãy: [], Lối: [] },
    guide: 'Bấm Bạn nhỏ. Dãy bị chặn không có lối ra. Mỗi dãy chặn có 3 ghế. Nếu cửa cũng bị chặn thì mọi ghế đều kẹt.',
    scripts: [
      [
        0,
        ['receive', 'Sơ'],
        ['set', 'i', 0],
        ['set', 'Kẹt', 0],
        ['set', 'Mở', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          ['length', 'Lối'],
          [
            ['add', 'i', 1],
            ['set', 'Ô', ['item', ['var', 'i'], 'Lối']],
            [
              'either',
              ['=', ['var', 'Ô'], 1],
              [['add', 'Kẹt', 1], ['push', ['var', 'i'], 'Dãy']],
              [['add', 'Mở', 1]],
            ],
          ],
        ],
        ['set', 'Thiếu', ['×', ['var', 'Kẹt'], ['var', 'Ghế']]],
        ['set', 'Tổng', ['+', ['var', 'Kẹt'], ['var', 'Mở']]],
        ['either', ['=', ['var', 'Tổng'], ['length', 'Lối']], [['send', 'Đếm']], [['say', 'Thiếu dãy']]],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Ghế', 3],
        ['set', 'Kẹt', 0],
        ['set', 'Mở', 0],
        ['wipe', 'Lối'],
        ['wipe', 'Dãy'],
        ['push', 0, 'Lối'],
        ['push', 1, 'Lối'],
        ['push', 0, 'Lối'],
        ['push', 1, 'Lối'],
        ['go', -24, 0],
        ['say', 'Kéo bàn'],
      ],
      [
        0,
        ['receive', 'Đếm'],
        ['set', 'Cửa', ['item', 1, 'Lối']],
        [
          'if',
          ['=', ['var', 'Cửa'], 1],
          [['set', 'Thiếu', ['×', ['+', ['var', 'Kẹt'], ['var', 'Mở']], ['var', 'Ghế']]]],
        ],
        ['set', 'Khớp', ['length', 'Dãy']],
        [
          'either',
          ['=', ['var', 'Khớp'], ['var', 'Kẹt']],
          [['send', 'Đánh'], ['say', ['join', 'Thiếu ', ['var', 'Thiếu']]]],
          [['say', 'Lệch lối']],
        ],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Sơ']]]],
      [1, ['flag'], ['go', 90, 16]],
      [3, ['receive', 'Đánh'], ['set', 'Biển', ['var', 'Thiếu']]],
      [4, ['receive', 'Đánh'], ['set', 'Giờ', ['var', 'Kẹt']]],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'push' && r[1] === 0),
      kind: 'variable',
      wrong: ['push', 1, 'Lối'],
    }),
    expect: {
      Khóa: 1,
      Ghế: 3,
      Kẹt: 2,
      Mở: 2,
      Thiếu: 6,
      Tổng: 4,
      Khớp: 2,
      Cửa: 0,
      Biển: 6,
      Giờ: 2,
      list: '2,4',
      say: 'Thiếu 6',
      x: -24,
      startX: -24,
    },
    criteria: [
      'Dãy bị chặn được ghi lại',
      'Số ghế thiếu bằng số dãy chặn nhân số ghế mỗi dãy',
      'Cửa bị chặn thì mọi ghế đều không có lối ra',
      'Bản đồ lớp · đóng một lối',
      'Đổi lối mở đầu từ 0 thành 1 để cửa bị chặn và thêm ghế kẹt.',
    ],
    hint: 'Đóng một lối:Đổi lối mở đầu từ 0 thành 1.',
  },
  {
    id: 'S462',
    pixar: [['tho', 'rua', '@dich'], 'san-truong'],
    actors: ['Thỏ', 'Rùa', 'Vạch đích'],
    positions: [[-40, 0], [80, 16], [20, -40]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Bước', 'Dài', 'Quãng', 'Vượt'],
    guide: 'Bấm Thỏ. Bốn bước, mỗi bước dài 30. Vạch ở mốc 100. Đọc đoạn vượt quá.',
    scripts: [
      [0, ['flag'], ['set', 'Bước', 4], ['set', 'Dài', 30], ['say', 'Bấm bước']],
      [
        0,
        ['click'],
        ['set', 'Quãng', ['×', ['var', 'Bước'], ['var', 'Dài']]],
        ['set', 'Vượt', ['-', ['var', 'Quãng'], 100]],
        ['say', ['join', 'Vượt ', ['var', 'Vượt']]],
        ['send', 'Tới'],
      ],
      [1, ['receive', 'Tới'], ['wear', 'Hai']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Dài' && r[2] === 30),
      kind: 'variable',
      wrong: ['set', 'Dài', 40],
    }),
    expect: { Bước: 4, Dài: 30, Quãng: 120, Vượt: 20, say: 'Vượt 20', x: -40, startX: -40 },
    criteria: [
      'Quãng đi bằng số bước nhân chiều dài mỗi bước',
      'Đoạn vượt quá là phần qua mốc 100',
      'Rùa đổi dáng khi Thỏ tới vạch',
      'Chạm đích · dài thêm một bước',
      'Đổi mỗi bước từ 30 thành 40 để đoạn vượt quá dài hơn.',
    ],
    hint: 'Dài thêm một bước:Đổi mỗi bước từ 30 thành 40.',
  },
  {
    id: 'S472',
    pixar: [['gio-sao', 'ban-nho', '@qua'], 'san-choi'],
    actors: ['Giỏ sao', 'Bạn nhỏ', 'Quả'],
    positions: [[-40, 8], [86, 20], [6, -30]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['A', 'B', 'Nặng', 'MớiA', 'MớiB', 'Cũ', 'Mới'],
    guide: 'Bấm Giỏ sao. Chuyển quả nặng 2 từ giỏ 8 sang giỏ 3. Độ lệch mới phải nhỏ hơn độ lệch cũ.',
    scripts: [
      [0, ['flag'], ['set', 'A', 8], ['set', 'B', 3], ['set', 'Nặng', 2], ['go', -40, 8], ['say', 'Chọn quả']],
      [0, ['click'], ['send', 'Cân']],
      [
        0,
        ['receive', 'Cân'],
        ['set', 'MớiA', ['-', ['var', 'A'], ['var', 'Nặng']]],
        ['set', 'MớiB', ['+', ['var', 'B'], ['var', 'Nặng']]],
        ['set', 'Cũ', ['-', ['var', 'A'], ['var', 'B']]],
        ['set', 'Mới', ['math', 'abs', ['-', ['var', 'MớiA'], ['var', 'MớiB']]]],
        [
          'either',
          ['<', ['var', 'Mới'], ['var', 'Cũ']],
          [['send', 'Nhẹ'], ['say', ['join', 'Lệch ', ['var', 'Mới']]]],
          [['say', 'Nặng thêm']],
        ],
      ],
      [2, ['receive', 'Nhẹ'], ['wear', 'Hai']],
      [1, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Nặng' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Nặng', 6],
    }),
    expect: { A: 8, B: 3, Nặng: 2, MớiA: 6, MớiB: 5, Cũ: 5, Mới: 1, say: 'Lệch 1', x: -40, startX: -40 },
    criteria: [
      'Quả chuyển làm một giỏ nhẹ và giỏ kia nặng thêm',
      'Độ lệch mới nhỏ hơn thì quả đó nên chuyển',
      'Quả quá nặng làm hai giỏ lệch thêm',
      'Giỏ nhẹ hơn · chuyển quả nặng hơn',
      'Đổi quả chuyển từ 2 thành 6 để độ lệch mới lớn hơn.',
    ],
    hint: 'Chuyển quả nặng hơn:Đổi quả chuyển từ 2 thành 6.',
  },
  {
    id: 'S482',
    pixar: [['xe-nho', 'ro-bot-nho', '@moc'], 'duong-pho'],
    actors: ['Xe nhỏ', 'Rô-bốt', 'Mốc vàng'],
    positions: [[-36, 6], [90, 18], [10, -36]],
    sizes: [36, 36, 40],
    layers: [3, 2, 1],
    vars: ['Khóa', 'i', 'Đi', 'Chờ', 'Vòng', 'ChờT'],
    hiddenVars: ['Khóa', 'i'],
    lists: { Dãy: [] },
    guide: 'Bấm Xe nhỏ. Cộng thời gian từng đoạn rồi cộng thêm lúc chờ. Nếu đường phụ ngắn hơn thì đi vòng.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Chờ', 6],
        ['set', 'Vòng', 11],
        ['set', 'Đi', 0],
        ['wipe', 'Dãy'],
        ['push', 2, 'Dãy'],
        ['push', 3, 'Dãy'],
        ['push', 4, 'Dãy'],
        ['go', -36, 6],
        ['say', 'Chọn đường'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đi']]]],
      [
        0,
        ['receive', 'Đi'],
        ['set', 'i', 1],
        ['set', 'Đi', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [['add', 'Đi', ['item', ['var', 'i'], 'Dãy']], ['add', 'i', 1]],
        ],
        ['set', 'ChờT', ['+', ['var', 'Đi'], ['var', 'Chờ']]],
        [
          'either',
          ['<', ['var', 'Vòng'], ['var', 'ChờT']],
          [['send', 'Rẽ'], ['say', ['join', 'Vòng ', ['var', 'Vòng']]]],
          [['say', ['join', 'Chờ ', ['var', 'ChờT']]]],
        ],
      ],
      [1, ['receive', 'Rẽ'], ['wear', 'Hai']],
      [2, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Vòng' && r[2] === 11),
      kind: 'variable',
      wrong: ['set', 'Vòng', 16],
    }),
    expect: { Khóa: 1, Chờ: 6, Vòng: 11, Đi: 9, ChờT: 15, i: 4, list: '2,3,4', say: 'Vòng 11', x: -36, startX: -36 },
    criteria: [
      'Thời gian đi là tổng các đoạn',
      'Thời gian chờ được cộng thêm vào đường đang chắn',
      'Đường phụ ngắn hơn thì xe đi vòng',
      'Đường có chắn · đường phụ dài hơn',
      'Đổi đường phụ từ 11 thành 16 để chờ ngắn hơn đi vòng.',
    ],
    hint: 'Đường phụ dài hơn:Đổi đường phụ từ 11 thành 16.',
  },
  {
    id: 'S491',
    pixar: [['thuyen-buom', 'ca', 'dong-ho', '@phao'], 'ao-sen'],
    actors: ['Thuyền buồm', 'Cá', 'Đồng hồ', 'Phao'],
    positions: [[-30, 8], [88, 24], [140, 70], [8, -36]],
    sizes: [40, 36, 36, 40],
    layers: [4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Sóng', 'Giới', 'Nay', 'Dài', 'Đầu', 'Biển'],
    hiddenVars: ['Khóa', 'i', 'Sóng'],
    lists: { Dãy: [] },
    dense: true,
    guide: 'Bấm Thuyền buồm. Lần đo êm khi sóng không vượt giới hạn. Giữ đoạn êm dài nhất và nhớ lần đo đầu của đoạn đó.',
    scripts: [
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Giới', 2],
        ['set', 'Nay', 0],
        ['set', 'Dài', 0],
        ['set', 'Đầu', 0],
        ['wipe', 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 4, 'Dãy'],
        ['push', 2, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 1, 'Dãy'],
        ['push', 5, 'Dãy'],
        ['go', -30, 8],
        ['say', 'Chọn sóng'],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Đo']]]],
      [
        0,
        ['receive', 'Đo'],
        ['set', 'i', 0],
        ['set', 'Nay', 0],
        ['set', 'Dài', 0],
        ['set', 'Đầu', 0],
        [
          'repeat',
          ['length', 'Dãy'],
          [
            ['add', 'i', 1],
            ['set', 'Sóng', ['item', ['var', 'i'], 'Dãy']],
            [
              'either',
              ['hoặc', ['<', ['var', 'Sóng'], ['var', 'Giới']], ['=', ['var', 'Sóng'], ['var', 'Giới']]],
              [
                ['add', 'Nay', 1],
                ['if', ['=', ['var', 'Nay'], 1], [['set', 'Đầu', ['var', 'i']]]],
                ['if', ['>', ['var', 'Nay'], ['var', 'Dài']], [['set', 'Dài', ['var', 'Nay']]]],
              ],
              [['set', 'Nay', 0]],
            ],
          ],
        ],
        [
          'either',
          ['>', ['var', 'Dài'], 1],
          [['send', 'Êm'], ['say', ['join', 'Êm ', ['var', 'Dài']]]],
          [['say', 'Gợn']],
        ],
      ],
      [1, ['receive', 'Êm'], ['wear', 'Hai']],
      [2, ['receive', 'Êm'], ['set', 'Biển', ['var', 'Đầu']]],
      [3, ['flag']],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Giới' && r[2] === 2),
      kind: 'variable',
      wrong: ['set', 'Giới', 1],
    }),
    expect: {
      Khóa: 1,
      Giới: 2,
      Nay: 0,
      Dài: 3,
      Đầu: 3,
      Biển: 3,
      i: 6,
      list: '1,4,2,1,1,5',
      say: 'Êm 3',
      x: -30,
      startX: -30,
    },
    criteria: [
      'Lần đo trong giới hạn được nối vào đoạn êm',
      'Lần đo vượt giới hạn làm đoạn đang nối về không',
      'Đoạn dài nhất giữ lại lần đo đầu của nó',
      'Sóng êm · siết sóng',
      'Đổi giới hạn sóng từ 2 thành 1 để đoạn êm dài nhất ngắn lại.',
    ],
    hint: 'Siết sóng:Đổi giới hạn sóng từ 2 thành 1.',
  },
  {
    id: 'S498',
    pixar: [['ban-nho', 'xe-nho', 'dong-ho', 'the-so', '@tram'], 'nha-ga'],
    actors: ['Bạn nhỏ', 'Xe nhỏ', 'Đồng hồ', 'Thẻ số', 'Trạm nghỉ'],
    positions: [[-28, 0], [86, 16], [140, 70], [-140, 70], [16, -40]],
    sizes: [36, 36, 36, 36, 40],
    layers: [5, 4, 3, 2, 1],
    vars: ['Khóa', 'i', 'Người', 'Lúc', 'Hạn', 'Chỗ', 'Lên', 'Còn', 'Trễ', 'Kín', 'Kiểm', 'Biển', 'Giờ'],
    hiddenVars: ['Khóa', 'i', 'Người', 'Lúc', 'Kín', 'Kiểm'],
    lists: { Dãy: [], Khách: [], Lịch: [] },
    guide: 'Bấm Bạn nhỏ. Điểm còn kịp giờ và còn ghế thì đón. Đọc giờ xe qua và số ghế còn.',
    scripts: [
      [
        0,
        ['receive', 'Ghép'],
        ['set', 'i', 0],
        ['set', 'Lên', 0],
        ['set', 'Còn', ['var', 'Chỗ']],
        ['set', 'Trễ', 0],
        ['set', 'Kín', 0],
        ['wipe', 'Dãy'],
        [
          'repeat',
          ['length', 'Khách'],
          [
            ['add', 'i', 1],
            ['set', 'Người', ['item', ['var', 'i'], 'Khách']],
            ['set', 'Lúc', ['item', ['var', 'i'], 'Lịch']],
            [
              'either',
              ['hoặc', ['<', ['var', 'Lúc'], ['var', 'Hạn']], ['=', ['var', 'Lúc'], ['var', 'Hạn']]],
              [
                [
                  'either',
                  ['hoặc', ['>', ['var', 'Còn'], ['var', 'Người']], ['=', ['var', 'Còn'], ['var', 'Người']]],
                  [
                    ['add', 'Lên', ['var', 'Người']],
                    ['add', 'Còn', ['-', 0, ['var', 'Người']]],
                    ['push', ['var', 'Lúc'], 'Dãy'],
                  ],
                  [['add', 'Kín', 1]],
                ],
              ],
              [['add', 'Trễ', 1]],
            ],
          ],
        ],
        ['send', 'Đếm'],
      ],
      [
        0,
        ['flag'],
        ['set', 'Khóa', 0],
        ['set', 'Hạn', 10],
        ['set', 'Chỗ', 4],
        ['wipe', 'Khách'],
        ['wipe', 'Lịch'],
        ['wipe', 'Dãy'],
        ['push', 2, 'Khách'],
        ['push', 1, 'Khách'],
        ['push', 2, 'Khách'],
        ['push', 3, 'Lịch'],
        ['push', 6, 'Lịch'],
        ['push', 12, 'Lịch'],
        ['go', -28, 0],
        ['say', 'Chọn điểm'],
      ],
      [
        0,
        ['receive', 'Đếm'],
        ['set', 'Kiểm', ['+', ['var', 'Lên'], ['var', 'Còn']]],
        [
          'either',
          ['=', ['var', 'Kiểm'], ['var', 'Chỗ']],
          [['send', 'Xong'], ['say', ['join', 'Còn ', ['var', 'Còn']]]],
          [['say', 'Lệch ghế']],
        ],
      ],
      [0, ['click'], ['if', ['=', ['var', 'Khóa'], 0], [['set', 'Khóa', 1], ['send', 'Ghép']]]],
      [2, ['receive', 'Xong'], ['set', 'Giờ', ['var', 'Trễ']]],
      [3, ['receive', 'Xong'], ['set', 'Biển', ['var', 'Còn']]],
    ],
    bug: (scripts) => ({
      path: findPath(scripts, (r) => r[0] === 'set' && r[1] === 'Hạn' && r[2] === 10),
      kind: 'variable',
      wrong: ['set', 'Hạn', 5],
    }),
    expect: {
      Khóa: 1,
      Hạn: 10,
      Chỗ: 4,
      Lên: 3,
      Còn: 1,
      Trễ: 1,
      Kín: 0,
      Kiểm: 4,
      Biển: 1,
      Giờ: 1,
      i: 3,
      list: '3,6',
      say: 'Còn 1',
      x: -28,
      startX: -28,
    },
    criteria: [
      'Điểm kịp giờ và còn ghế thì khách lên xe',
      'Điểm trễ giờ không được đón',
      'Số ghế còn cộng số khách đã lên thì khớp số chỗ',
      'Xe đưa đón · siết giờ đón',
      'Đổi hạn từ 10 thành 5 để điểm giữa bị trễ.',
    ],
    hint: 'Siết giờ đón:Đổi hạn từ 10 thành 5.',
  },
);

function planRows() {
  return Object.fromEntries(
    fs
      .readFileSync('KE_HOACH_500.md', 'utf8')
      .split('\n')
      .filter((s) => s.startsWith('| S'))
      .map((line) => {
        const c = line.split('|').slice(1, -1).map((s) => s.trim());
        return [c[0], c];
      }),
  );
}
function labelsOf(text) {
  if (text === '—') return [];
  return text.split(', ').map((s) => s.replace(/ (?:\([^)]+\)|\[dự kiến [a-z0-9-]+\])$/, ''));
}
function codesOf(text) {
  return [...text.matchAll(/\(([a-z0-9-]+)\)|\[dự kiến ([a-z0-9-]+)\]/g)].map((m) => '@' + (m[1] || m[2]));
}

const castExtra = {
  S033: ['Thẻ số'],
  S043: ['Thẻ số', 'Đồng hồ'],
  S083: ['Bạn nhỏ'],
  S093: ['Đồng hồ', 'Thẻ số'],
  S133: ['Thẻ số'],
  S143: ['Đồng hồ', 'Rô-bốt'],
  S183: ['Thẻ số'],
  S193: ['Thẻ số', 'Đồng hồ'],
  S233: ['Đồng hồ', 'Bạn nhỏ'],
  S243: ['Đồng hồ', 'Bạn nhỏ', 'Rô-bốt'],
  S283: ['Thẻ số'],
  S293: ['Đồng hồ', 'Thẻ số'],
  S337: ['Đồng hồ'],
  S343: ['Thẻ số', 'Đồng hồ'],
  S387: ['Thẻ số'],
  S393: ['Thẻ số', 'Đồng hồ'],
  S443: ['Đồng hồ'],
  S497: ['Đồng hồ'],
  S034: ['Thẻ số'],
  S044: ['Thẻ số', 'Đồng hồ'],
  S084: ['Thẻ số'],
  S094: ['Đồng hồ', 'Thẻ số'],
  S125: ['Đồng hồ'],
  S134: ['Đồng hồ'],
  S144: ['Thẻ số', 'Đồng hồ'],
  S184: ['Đồng hồ'],
  S194: ['Thẻ số', 'Đồng hồ'],
  S234: ['Đồng hồ'],
  S244: ['Thẻ số', 'Đồng hồ'],
  S284: ['Thẻ số', 'Bạn nhỏ'],
  S294: ['Thẻ số', 'Bạn nhỏ'],
  S338: ['Thẻ số'],
  S344: ['Thẻ số', 'Đồng hồ'],
  S388: ['Thẻ số'],
  S394: ['Thẻ số', 'Đồng hồ'],
  S434: ['Đồng hồ'],
  S491: ['Đồng hồ'],
  S498: ['Đồng hồ', 'Thẻ số'],
};

function patchPlan() {
  const lines = fs.readFileSync('KE_HOACH_500.md', 'utf8').split('\n');
  for (const [id, extras] of Object.entries(castExtra)) {
    if (!LOT.includes(id)) continue;
    const i = lines.findIndex((l) => l.startsWith('| ' + id + ' |'));
    const cells = lines[i].split('|');
    let cast = cells[6].trim().split(', ').filter(Boolean);
    for (const name of extras) if (!cast.includes(name)) cast.push(name);
    cells[6] = ' ' + cast.join(', ') + ' ';
    lines[i] = cells.join('|');
  }
  fs.writeFileSync('KE_HOACH_500.md', lines.join('\n'));
}

function checkLesson(lesson) {
  const bugs = [lesson.bug(lesson.scripts)];
  if (!bugs[0].path) throw new Error(lesson.id + ' không thấy chỗ cài lỗi');
  const count = blockCount(lesson.scripts);
  const [min, max] = bounds[lesson.level || 0] || [];
  const row = planRows()[lesson.id];
  lesson.level = +row[3];
  const [lo, hi] = bounds[lesson.level];
  if (count < lo || count > hi) throw new Error(lesson.id + ' có ' + count + ' khối, cần ' + lo + '–' + hi);
  const names = [...row[5].split(', '), ...labelsOf(row[6])].sort();
  const got = lesson.actors.slice().sort();
  if (JSON.stringify(names) !== JSON.stringify(got))
    throw new Error(lesson.id + ' tên ' + got.join(', ') + ' khác kế hoạch ' + names.join(', '));
  const codes = codesOf(row[6]);
  const have = lesson.pixar[0].filter((n) => n.startsWith('@'));
  if (JSON.stringify(codes) !== JSON.stringify(have))
    throw new Error(lesson.id + ' mã vật thể ' + have.join(', ') + ' khác ' + codes.join(', '));
  if (lesson.scripts.length < (lesson.id==='S312'?2:['S261','S411','S162','S262','S462'].includes(lesson.id) ? 3 : 4) || lesson.scripts.length > 10)
    throw new Error(lesson.id + ' có ' + lesson.scripts.length + ' chồng lệnh');
  if (lesson.gestures?.some(g => g.kind === 'timeline')) {
    // Concurrent hats and glide timing are tested by test.cjs on actual generated SB3.
    // Source generator still enforces block budget, actor names, bug paths and nonempty test cases.
    if (lesson.gestures.length < 3 || lesson.gestures.some(g => !g.steps.length || !Object.keys(g.expect).length)) throw new Error(lesson.id + ' thiếu ca kiểm timeline');
    lesson._count = count; lesson._bugs = bugs; lesson._changed = ['Kiểm VM timeline'];
    return count;
  }
  const { first, second } = play(lesson);
  for (const [k, v] of Object.entries(lesson.expect)) {
    if (String(first[k]) !== String(v) || String(second[k]) !== String(v))
      throw new Error(lesson.id + ' ' + k + ' được ' + first[k] + ' / ' + second[k] + ' muốn ' + v);
  }
  if (lesson.gestures) {
    lesson.gestures.forEach((g, n) => {
      const got = playGesture(lesson, lesson.scripts, g);
      for (const [k, v] of Object.entries(g.expect)) {
        if (String(got.first[k]) !== String(v) || String(got.second[k]) !== String(v))
          throw new Error(
            lesson.id + ' lần ' + n + ' ' + k + ' được ' + got.first[k] + ' / ' + got.second[k] + ' muốn ' + v,
          );
      }
    });
  }
  const broken = play(lesson, distort(lesson.scripts, bugs)).first;
  const changed = Object.keys(lesson.expect).filter((k) => String(broken[k]) !== String(lesson.expect[k]));
  if (!changed.length) throw new Error(lesson.id + ' lỗi cài sẵn không đổi kết quả');
  lesson._count = count;
  lesson._bugs = bugs;
  lesson._changed = changed;
  return count;
}

function emit() {
  patchPlan();
  for (const lesson of lessons) {
    if (!LOT.includes(lesson.id)) continue;
    checkLesson(lesson);
  }
  const used = new Set();
  for (const lesson of lessons) if (LOT.includes(lesson.id)) for (const name of lesson.pixar[0]) if (name.startsWith('@') && standInSpec[name.slice(1)]) used.add(name.slice(1));
  fs.mkdirSync('do-hoa/pixar3d/dot-2', { recursive: true });
  const standIns = {};
  for (const code of [...used].sort()) {
    const made = standIn(code);
    standIns['@' + code] = made;
    made.poses.forEach((text, i) => fs.writeFileSync('do-hoa/pixar3d/dot-2/' + code + '-' + (i + 1) + '.svg', text));
  }
  const rows = planRows();
  const catalog = [];
  const criteria = {};
  const art = {};
  for (const lesson of lessons) {
    if (!LOT.includes(lesson.id)) continue;
    const row = rows[lesson.id];
    const [grade, time] = scale[+row[3]];
    catalog.push({
      id: lesson.id,
      index: +row[2] - 1,
      n: 11,
      batch: 2,
      title: row[1],
      level: +row[3],
      grade,
      time,
      topics: row[7].split(', '),
      goal: row[4],
      actors: lesson.actors,
      color: false,
      control: row[8],
    });
    criteria[lesson.id] = lesson.criteria;
    art[lesson.id] = lesson.pixar;
    const body = {
      scripts: lesson.scripts,
      vars: lesson.vars,
      lists: lesson.lists || {},
      hiddenVars: lesson.hiddenVars,
      bugs: lesson._bugs,
      count: 1,
      tests: lesson.expect,
      hint: lesson.hint,
      positions: lesson.positions,
      upright: true,
      sizes: lesson.sizes,
      layers: lesson.layers,
      round: lesson.gestures
        ? {
            mode: 'gesture',
            target: lesson.dragActor || 0,
            taps: 1,
            guide: lesson.guide,
            call: row[9],
            alt: 4,
            gestures: lesson.gestures,
          }
        : { mode: 'click', target: 0, taps: 2, guide: lesson.guide, call: row[9], alt: 4 },
    };
    if (lesson.visibleLists) body.visibleLists = lesson.visibleLists;
    if (lesson.printBreak) body.printBreak = lesson.printBreak;
    if (lesson.dense) body.dense = true;
    if (lesson.printCompact) body.printCompact = true;
    if (lesson.music) body.music = true;
    if (lesson.pen) body.pen = true;
    fs.writeFileSync('data/' + lesson.id + '.js', 'makeLesson(' + JSON.stringify(lesson.id) + ', ' + JSON.stringify(body, null, 2) + ');\n');
  }
  const standText = JSON.stringify(standIns);
  const file =
    '// Vật thể tạm Đợt 2. An/M thay hình sau. Chưa nghiệm thu đồ họa.\n' +
    'const standIns = ' +
    standText +
    ';\n' +
    'for (const [code, obj] of Object.entries(standIns))\n' +
    '  obj.poses.forEach((art, i) => {\n' +
    "    pixarCache['do-hoa/pixar3d/dot-2/' + code.slice(1) + '-' + (i + 1) + '.svg'] = art;\n" +
    '  });\n' +
    'const dotTwoLessons = ' +
    JSON.stringify(catalog, null, 2) +
    ';\n' +
    'for (const lesson of dotTwoLessons) catalog.push(lesson);\n' +
    "catalog.sort((a, b) => a.id.localeCompare(b.id));\n" +
    'Object.assign(pixarArt, ' +
    JSON.stringify(art, null, 2) +
    ');\n' +
    'Object.assign(criteria, ' +
    JSON.stringify(criteria, null, 2) +
    ');\n';
  fs.writeFileSync('dot2.js', file);
  const bang = [
    '# Vật thể tạm Đợt 2',
    '',
    'Bản tạm để bài chạy đúng khung, tâm và vùng chạm. An/M thay hình sau. Đây chưa phải đồ họa đã nghiệm thu.',
    '',
    '| Mã | Tên | Khung | Tâm | Trạng thái | Bài | Tình trạng |',
    '|---|---|---|---|---|---|---|',
  ];
  for (const code of [...used].sort()) {
    const [w, h, label, , , a, b] = standInSpec[code];
    const ids = lessons.filter((l) => LOT.includes(l.id) && l.pixar[0].includes('@' + code)).map((l) => l.id);
    bang.push(
      `| ${code} | ${label} | ${w}×${h} | ${w / 2}, ${h / 2} | ${a} / ${b} | ${ids.join(', ')} | Tạm — An/M thay hình, chưa nghiệm thu |`,
    );
  }
  bang.push('');
  fs.writeFileSync('do-hoa/BANG_VAT_THE_TAM_DOT_2.md', bang.join('\n'));
  for (const lesson of lessons.filter((l) => LOT.includes(l.id)))
    console.log(lesson.id, lesson._count, 'khối, lỗi lộ', lesson._changed.join(', '));
}

// D: keep the planned educational mechanism, not merely a successful canned action.
const fixesD = {
 S025:{
  positions:[[-40,0],[-60,30],[0,-30]],
  vars:['Hướng','Chạm','Chỗ','Cao'],hiddenVars:[],
  guide:'Bấm Bạn nhỏ để chọn trái, hoặc Bạn đồng hành để chọn phải. Bấm Bóng: bóng chạy chéo lên, tới tường x=100 hay -100 thì đảo riêng bước ngang, vẫn lên cao. Sau ba bước bạn đón tại vị trí bóng. Chưa chọn thì bóng nhắc.',
  scripts:[
   [0,['flag'],['set','Hướng',0],['set','Chạm',0],['say','Chọn hướng']],
   [0,['click'],['set','Hướng',-80]],[1,['click'],['set','Hướng',80]],
   [2,['flag'],['go',0,-30]],
   [2,['click'],['either',['=',['var','Hướng'],0],[['say','Chọn hướng']],[['set','Chạm',0],['go',0,-30],['repeat',3,[['dx',['var','Hướng']],['dy',12],['if',['>',['math','abs',['pos']],100],[['x',['×',100,['/',['var','Hướng'],80]]],['set','Hướng',['-',0,['var','Hướng']]],['add','Chạm',1]]],['wait',0.12]]],['set','Chỗ',['pos']],['set','Cao',['height']],['send','Đón'],['say',['join','Bật ',['var','Chạm']]]]]],
   [1,['receive','Đón'],['go',['var','Chỗ'],['var','Cao']]],
   [1,['flag'],['go',-60,30]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:2}],expect:{Hướng:-80,Chạm:1,Chỗ:20,Cao:6,other:20,otherY:6,thirdX:20,thirdY:6,say:'Bật 1'}},
   {kind:'clicks',steps:[{actor:0},{actor:2}],expect:{Hướng:80,Chạm:1,Chỗ:-20,Cao:6,other:-20,otherY:6,thirdX:-20,thirdY:6,say:'Bật 1'}},
   {kind:'clicks',steps:[{actor:2}],expect:{Hướng:0,Chạm:0,say:'Chọn hướng',thirdX:0,thirdY:-30}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='-'&&r[1]===0&&Array.isArray(r[2])&&r[2][1]==='Hướng'),kind:'variable',wrong:['+',0,['var','Hướng']]}),
  criteria:['Chọn được trái hoặc phải trước khi bóng đi','Đổi riêng chiều ngang khi tới tường; chiều đứng vẫn tăng','Bạn đón đúng vị trí dừng ở hai hướng','Bóng bật · không đảo chiều','Đổi phép lấy số đối thành giữ nguyên hướng.'],
  hint:'Không đảo chiều:Giữ nguyên Hướng sau va tường.'
 },
 S034:{
  vars:['Khóa','Cấm','Gần','Đi','Vòng','i','Ô'],hiddenVars:['Khóa','i','Ô'],
  lists:{Dãy:[],Ngã:[2,5,8,11]},
  guide:'Bấm Rô-bốt, Thẻ số hoặc Mốc vàng để chặn phố 4, 7 hoặc 10; bấm Xe nhỏ. Xe tới chỗ cấm, lùi tới ngã cuối còn mở, đi vòng phía trên rồi tới đích. Chưa chọn phố thì xe nhắc.',
  scripts:[
   [0,['flag'],['set','Khóa',0],['set','Cấm',0],['set','Gần',0],['set','Đi',0],['set','Vòng',0],['wipe','Dãy'],['go',-80,-20],['say','Chặn phố']],
   [1,['click'],['set','Cấm',4]],[2,['click'],['set','Cấm',7]],[3,['click'],['set','Cấm',10]],
   [0,['click'],['either',['=',['var','Cấm'],0],[['say','Chọn phố']],[['if',['=',['var','Khóa'],0],[['set','Khóa',1],['send','Vòng']]]]]],
   [0,['receive','Vòng'],['set','i',1],['repeat',4,[['set','Ô',['item',['var','i'],'Ngã']],['add','i',1],['either',['<',['var','Ô'],['var','Cấm']],[['set','Gần',['var','Ô']],['add','Đi',1]],[['add','Vòng',1]]]]],['push',['var','Cấm'],'Dãy'],['go',['-',['×',['var','Cấm'],20],80],-20],['glide',0.25,['-',['×',['var','Gần'],20],80],-20],['send','Đánh'],['glide',0.25,['pos'],40],['glide',0.25,140,40],['glide',0.25,140,-20],['say',['join','Lùi ',['var','Gần']]]],
   [3,['receive','Đánh'],['go',['-',['×',['var','Gần'],20],80],20]],
   [3,['flag'],['go',20,20]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{Khóa:1,Cấm:4,Gần:2,Đi:1,Vòng:3,list:'4',say:'Lùi 2',x:140,y:-20}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Khóa:1,Cấm:7,Gần:5,Đi:2,Vòng:2,list:'7',say:'Lùi 5',x:140,y:-20}},
   {kind:'clicks',steps:[{actor:3},{actor:0}],expect:{Khóa:1,Cấm:10,Gần:8,Đi:3,Vòng:1,list:'10',say:'Lùi 8',x:140,y:-20}},
   {kind:'clicks',steps:[{actor:0}],expect:{Khóa:0,Cấm:0,Gần:0,say:'Chọn phố',x:-80}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='<'&&r[1][0]==='var'&&r[1][1]==='Ô'),kind:'condition',wrong:['>',['var','Ô'],['var','Cấm']]}),
  criteria:['Chọn phố cấm từ ba vị trí khác nhau','Tìm ngã còn mở gần nhất ở trước phố cấm','Xe lùi thật rồi lướt theo đường vòng và đánh dấu ngã; chưa chọn thì chờ','Phố cấm · lấy ngã phía sau','Đảo nhỏ hơn thành lớn hơn khiến xe chọn sai ngã gần.'],
  hint:'Sai ngã gần:Đảo điều kiện Ô nhỏ hơn Cấm.'
 },
 S075:{
  positions:[[-80,40],[120,40],[40,-20]],
  vars:['Bán','Thấy'],hiddenVars:[],
  guide:'Giữ và kéo Đèn tự do trên sân khấu. Khi tâm đèn cách Cửa trăng dưới 24 đơn vị thì mảng tranh hiện và Cú bay tới. Kéo ra xa, mảng và Cú trở về chỗ chờ; cờ xanh đặt lại.',
  scripts:[
   [0,['flag'],['set','Bán',24],['set','Thấy',0],['go',-80,40]],
   [1,['flag'],['go',120,40]],
   [0,['flag'],['loop',[['if',['pressed'],[['go',['mx'],['my']]]]]]],
   [2,['flag'],['go',40,-20],['loop',[['either',['<',['distance','Đèn'],['var','Bán']],[['show'],['set','Thấy',1],['send','Hiện']],[['hide'],['set','Thấy',0],['send','Tối']]]]]],
   [1,['receive','Hiện'],['go',40,-20]],
   [1,['receive','Tối'],['go',120,40]]
  ],
  gestures:[
   {kind:'drag',path:[[-80,40],[-20,10],[30,-10]],expect:{Bán:24,Thấy:1,x:30,y:-10,other:40,otherY:-20,thirdVisible:1}},
   {kind:'drag',path:[[-80,40],[-10,0],[40,-20]],expect:{Bán:24,Thấy:1,x:40,y:-20,other:40,otherY:-20,thirdVisible:1}},
   {kind:'drag',path:[[-80,40],[40,-20],[90,10]],expect:{Bán:24,Thấy:0,x:90,y:10,other:120,otherY:40,thirdVisible:0}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='set'&&r[1]==='Bán'),kind:'variable',wrong:['set','Bán',5]}),
  criteria:['Đèn di theo chuột cả ngang và dọc','Chỉ mảng trong bán kính mới nhìn thấy, Cú tới đúng tâm','Ra xa thì mảng ẩn và Cú về chỗ chờ','Đốm sáng · bán kính nhỏ','Đổi bán kính 24 thành 5 để tại điểm 30,-10 không thấy mảng.'],
  hint:'Bán kính quá nhỏ:Đổi 24 thành 5.'
 },
 S084:{
  vars:['Khóa','Số','Khớp','Giờ','Tên','Lời','i','Mã','GiờTạm','Biển'],hiddenVars:['Khóa','i','Mã','GiờTạm'],
  lists:{Dãy:[],Khách:[1,9,2,10,3,14],Tên:['An','Bình','Hà']},
  guide:'Bấm Thẻ số để chọn lần lượt khách 1 An, 2 Bình, 3 Hà. Bấm Bạn nhỏ: tra giờ tương ứng 9, 10, 14, ghép tên thật trên thư. Lá thư lướt tới khách, người nhận xác nhận. Chưa chọn thì nhắc.',
  scripts:[
   [0,['receive','Viết'],['set','i',1],['set','Khớp',0],['repeat',3,[['set','Mã',['item',['var','i'],'Khách']],['add','i',1],['set','GiờTạm',['item',['var','i'],'Khách']],['add','i',1],['if',['=',['var','Mã'],['var','Số']],[['set','Tên',['item',['var','Mã'],'Tên']],['set','Giờ',['var','GiờTạm']],['add','Khớp',1]]]]],['if',['=',['var','Khớp'],1],[['set','Lời',['join',['join',['var','Tên'],' giờ '],['var','Giờ']]],['send','Trao']]]],
   [0,['flag'],['set','Khóa',0],['set','Số',0],['set','Khớp',0],['set','Giờ',0],['set','Tên',''],['set','Lời',''],['set','Biển',0],['wipe','Dãy'],['say','Chọn khách']],
   [2,['click'],['set','Số',['+',1,['mod',['var','Số'],3]]],['say',['item',['var','Số'],'Tên']]],
   [0,['click'],['either',['=',['var','Số'],0],[['say','Chưa chọn']],[['if',['=',['var','Khóa'],0],[['set','Khóa',1],['send','Viết']]]]]],
   [3,['flag'],['go',10,-40],['wear','Một']],
   [3,['receive','Trao'],['wear','Hai'],['glide',0.4,80,20],['push',['var','Giờ'],'Dãy'],['send','Nhận']],
   [1,['receive','Nhận'],['say',['var','Lời']]],
   [2,['receive','Nhận'],['set','Biển',['var','Giờ']]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:0}],expect:{Khóa:1,Số:2,Khớp:1,Giờ:10,Tên:'Bình',Lời:'Bình giờ 10',Biển:10,list:'10',say:'Bình giờ 10'}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Khóa:1,Số:1,Khớp:1,Giờ:9,Tên:'An',Lời:'An giờ 9',Biển:9,list:'9',say:'An giờ 9'}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:0}],expect:{Khóa:1,Số:3,Khớp:1,Giờ:14,Tên:'Hà',Lời:'Hà giờ 14',Biển:14,list:'14',say:'Hà giờ 14'}},
   {kind:'clicks',steps:[{actor:0}],expect:{Số:0,Khóa:0,Giờ:0,say:'Chưa chọn'}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='set'&&r[1]==='Giờ'&&Array.isArray(r[2])),kind:'variable',wrong:['set','Giờ',9]}),
  criteria:['Chọn một trong ba khách; tra giờ của khách ấy','Ghép đúng tên và giờ từ danh sách vào lời mời','Lá thư di chuyển tới người nhận, đúng người xác nhận','Thư mời hội · giờ cố định','Đặt giờ thành 9 khiến thư Bình và Hà sai.'],
  hint:'Giờ cố định:Đặt Giờ bằng 9 thay vì giờ tìm được.'
 },
 S094:{
  vars:['Khóa','Chọn','Vui','i','Số','Nv','Kết','j','Hợp','Loại','Tổng','Giờ','Biển'],hiddenVars:['Khóa','i','Số','Nv','Kết','j'],
  lists:{Dãy:[],Đơn:[1,1,2,0,1,0,1,1],Giữa:[],Máy:[]},printCompact:true,
  guide:'Tủ có 4 truyện: nhân vật 1 vui, nhân vật 2 buồn, nhân vật 1 buồn, nhân vật 1 vui. Bấm Thẻ số để chọn nhân vật 1 hoặc 2; bấm Bạn nhỏ để đổi kết vui/buồn. Bấm Cú lọc hai lần và đọc số truyện phù hợp. Chưa chọn nhân vật thì nhắc.',
  scripts:[
   [0,['receive','Lọc'],['set','i',1],['set','Số',0],['set','Hợp',0],['set','Loại',0],['set','Tổng',0],['wipe','Dãy'],['wipe','Giữa'],['wipe','Máy'],['repeat',4,[['add','Số',1],['set','Nv',['item',['var','i'],'Đơn']],['add','i',1],['set','Kết',['item',['var','i'],'Đơn']],['add','i',1],['either',['=',['var','Nv'],['var','Chọn']],[['push',['var','Số'],'Giữa'],['push',['var','Kết'],'Máy']],[['add','Loại',1]]]]],['set','j',1],['repeat',['length','Giữa'],[['set','Kết',['item',['var','j'],'Máy']],['either',['=',['var','Kết'],['var','Vui']],[['add','Hợp',1],['add','Tổng',['item',['var','j'],'Giữa']],['push',['item',['var','j'],'Giữa'],'Dãy']],[['add','Loại',1]]],['add','j',1]]],['send','Chốt'],['say',['join','Hợp ',['var','Hợp']]]],
   [0,['flag'],['set','Chọn',0],['set','Vui',1],['set','Hợp',0],['set','Loại',0],['set','Tổng',0],['set','Giờ',0],['set','Biển',0],['wipe','Dãy'],['wipe','Giữa'],['wipe','Máy'],['say','Gắn nhãn']],
   [3,['click'],['set','Chọn',['+',1,['mod',['var','Chọn'],2]]],['say',['join','Nhân vật ',['var','Chọn']]]],
   [1,['click'],['set','Vui',['-',1,['var','Vui']]],['either',['=',['var','Vui'],1],[['say','Kết vui']],[['say','Kết buồn']]]],
   [0,['click'],['either',['=',['var','Chọn'],0],[['say','Chọn nhân vật']],[['send','Lọc']]]],
   [2,['receive','Chốt'],['set','Giờ',['var','Hợp']]],
   [3,['receive','Chốt'],['set','Biển',['var','Tổng']]],
   [4,['receive','Chốt'],['either',['>',['var','Hợp'],0],[['wear','Hai']],[['wear','Một']]]],
   [4,['flag'],['wear','Một']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:3},{actor:0}],expect:{Chọn:1,Vui:1,Hợp:2,Loại:2,Tổng:5,Giờ:2,Biển:5,list:'1,4',say:'Hợp 2'}},
   {kind:'clicks',steps:[{actor:3},{actor:1},{actor:0}],expect:{Chọn:1,Vui:0,Hợp:1,Loại:3,Tổng:3,Giờ:1,Biển:3,list:'3',say:'Hợp 1'}},
   {kind:'clicks',steps:[{actor:3},{actor:3},{actor:0}],expect:{Chọn:2,Vui:1,Hợp:0,Loại:4,Tổng:0,Giờ:0,Biển:0,list:'',say:'Hợp 0'}},
   {kind:'clicks',steps:[{actor:3},{actor:0},{actor:1},{actor:0}],expect:{Chọn:1,Vui:0,Hợp:1,Loại:3,Tổng:3,Giờ:1,Biển:3,list:'3',say:'Hợp 1'}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='='&&r[1][0]==='var'&&r[1][1]==='Kết'&&r[2][1]==='Vui'),kind:'condition',wrong:['=',['var','Kết'],0]}),
  criteria:['Chọn nhân vật và vui/buồn độc lập','Lọc nhân vật trước rồi giữ kết phù hợp; đưa mã truyện vào danh sách','Lọc lại không cộng dồn; nếu không có truyện thì trả rỗng','Tủ truyện · bỏ qua kết','Luôn lọc kết buồn, kể cả khi chọn vui.'],
  hint:'Bỏ qua kết:Thay biến Vui bằng 0.'
 },

 S012:{
  positions:[[-80,40],[80,40],[0,20]],
  guide:'Kéo Chim sẻ ngang theo chuột. Bướm tự đi sang phía đối diện trục x=0; giữ chung độ cao y=40. Thả tay để cả hai giữ chỗ. Cờ xanh đưa hai bạn về vị trí ban đầu.',
  scripts:[
   [0,['flag'],['go',-80,40]],
   [1,['flag'],['go',80,40]],
   [0,['flag'],['loop',[['if',['pressed'],[['go',['mx'],40],['send','Đối']]]]]],
   [1,['receive','Đối'],['go',['-',0,['mx']],40]]
  ],
  gestures:[
   {kind:'drag',path:[[-80,40],[-50,40],[-20,40]],expect:{x:-20,y:40,other:20,otherY:40,startX:-80}},
   {kind:'drag',path:[[-80,40],[-30,40],[-50,40]],expect:{x:-50,y:40,other:50,otherY:40,startX:-80}},
   {kind:'drag',path:[[-80,40],[-20,40],[30,40]],expect:{x:30,y:40,other:-30,otherY:40,startX:-80}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='-'&&r[1]===0&&Array.isArray(r[2])&&r[2][0]==='mx'),kind:'variable',wrong:['+',0,['mx']]}),
  criteria:['Kéo Chim sẻ theo vị trí ngang thực tế','Bướm ở tọa độ x đối dấu, cùng y','Thả tay giữ vị trí và cờ xanh đặt lại','Bóng đôi · sai phía','Đổi phép đổi dấu x thành giữ nguyên x để hai bạn cùng phía.'],
  hint:'Sai phía:Bướm không đổi dấu tọa độ x.'
 },
 S018:{
  guide:'Bấm Trường học (cổng) để hai bạn lần lượt đi ra hai mép trái và phải. Chỉ khi bạn đi sau đã ra mép, cổng mới khép. Bấm một bạn thay vì cổng thì chưa tan học.',
  scripts:[
   [0,['flag'],['set','Khóa',0],['set','Cuối',0],['go',-30,0],['say','Tan học']],
   [2,['click'],['if',['=',['var','Khóa'],0],[['set','Khóa',1],['send','Tỏa']]]],
   [0,['receive','Tỏa'],['go',-200,10],['send','Bạn']],
   [1,['receive','Bạn'],['go',200,10],['set','Cuối',1],['send','Khép']],
   [2,['receive','Khép'],['go',0,90],['say','Khép']],
   [1,['flag'],['go',30,0]], [2,['flag'],['go',0,40]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2}],expect:{Khóa:1,Cuối:1,say:'Khép',x:-200,y:10,startX:-30,other:200,otherY:10}},
   {kind:'clicks',steps:[{actor:2},{actor:2}],expect:{Khóa:1,Cuối:1,say:'Khép',x:-200,y:10,startX:-30,other:200,otherY:10}},
   {kind:'clicks',steps:[{actor:0}],expect:{Khóa:0,Cuối:0,say:'Tan học',x:-30,y:0,startX:-30,other:30,otherY:0}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='go'&&r[1]===200),kind:'variable',wrong:['go',30,0]}),
  criteria:['Bấm cổng thay vì bấm nhân vật','Hai bạn tới hai mép đối diện','Khép cổng sau người sau cùng; không chạy lại khi bấm lần hai','Tan học · bạn chưa ra mép','Đổi x của bạn thứ hai về 30 để bạn chưa ra khỏi cổng.'],
  hint:'Bạn thứ hai chưa ra:Đổi x 200 thành 30.'
 },
 S062:{
  guide:'Bấm Sách để mở. Cú đọc “Tin” trước, rồi “Tin học” sau nửa giây, từ trái sang phải. Bấm Bạn nhỏ khi chưa mở sách không làm chữ xuất hiện. Cờ xanh đóng sách.',
  scripts:[
   [0,['flag'],['set','Chữ',0]],
   [2,['flag'],['wear','Một']],
   [2,['click'],['wear','Hai'],['send','Đọc']],
   [0,['receive','Đọc'],['set','Chữ',1],['say','Tin'],['wait',0.5],['set','Chữ',2],['say','Tin học']]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:2},{waitVar:{Chữ:1}},{waitVar:{Chữ:2}}],expect:{Chữ:2,say:'Tin học',x:-40,startX:-40}},
   {kind:'timeline',steps:[{actor:1}],expect:{Chữ:0,say:'',x:-40,startX:-40}},
   {kind:'timeline',steps:[{actor:1},{actor:2},{waitVar:{Chữ:2}}],expect:{Chữ:2,say:'Tin học',x:-40,startX:-40}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='set'&&r[1]==='Chữ'&&r[2]===2),kind:'variable',wrong:['set','Chữ',1]}),
  criteria:['Bấm đúng Sách để mở','Hiện Tin trước, Tin học sau','Cờ xanh đưa chữ về 0 và đóng sách','Trang đầu · thiếu một chữ','Đổi số chữ cuối từ 2 thành 1.'],
  hint:'Thiếu một chữ:Đổi Chữ cuối từ 2 thành 1.'
 },
 S068:{
  vars:['Lời','Nhận'],hiddenVars:[],
  guide:'Bấm Lá thư lần 1 chọn “Tại bạn”; lần 2 chọn “Mình xin lỗi vì đã làm sai”. Bấm Bạn nhỏ để gửi lời. Bạn đồng hành chỉ mỉm cười với lời nhận trách nhiệm. Cờ xanh thử lại.',
  scripts:[
   [0,['flag'],['set','Lời',0],['set','Nhận',0],['say','Chọn lời']],
   [2,['click'],['set','Lời',['+',1,['mod',['var','Lời'],2]]],['either',['=',['var','Lời'],2],[['say','Mình xin lỗi vì đã làm sai']],[['say','Tại bạn']]]],
   [0,['click'],['send','Nói']],
   [1,['flag'],['wear','Một']],
   [1,['receive','Nói'],['either',['=',['var','Lời'],2],[['set','Nhận',1],['wear','Hai'],['say','Làm hòa']],[['set','Nhận',0],['wear','Một'],['say','Thử lại']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:0}],expect:{Lời:2,Nhận:1,say:'Làm hòa',otherWear:2,x:-40,startX:-40}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Lời:1,Nhận:0,say:'Thử lại',otherWear:1,x:-40,startX:-40}},
   {kind:'clicks',steps:[{actor:0}],expect:{Lời:0,Nhận:0,say:'Thử lại',otherWear:1,x:-40,startX:-40}}
  ],
  bug:scripts=>({path:[4,2,1],kind:'condition',wrong:['=',['var','Lời'],1]}),
  criteria:['Có hai lời xin lỗi thật để lựa chọn','Chỉ lời nhận trách nhiệm khiến bạn đổi dáng và làm hòa','Lời khác hoặc chưa chọn thì đề nghị thử lại','Lời xin lỗi · nhận sai lời','Đổi điều kiện chọn lời 2 thành lời 1.'],
  hint:'Nhận sai lời:Đổi điều kiện Làm hòa từ lời 2 thành lời 1.'
 },

 S321: {
  positions:[[-40,20],[80,40],[-80,-30]],
  vars:['Sát','Điểm','Kỷ lục'],
  hiddenVars:[],
  guide:'Bóng tự chạy ngang qua tâm. Chạm Bóng đang chạy: lệch mỗi 8 đơn vị mất một điểm. Tâm được 10 điểm, rìa 0 điểm. Chạm nhiều lần, giữ điểm cao nhất. Cờ xanh chơi lại.',
  scripts:[
   [2,['flag'],['set','Sát',0],['set','Điểm',0],['set','Kỷ lục',0],['go',-80,-30],['loop',[['dx',8],['if',['>',['pos'],80],[['x',-80]]],['wait',0.22]]]],
   [2,['click'],['set','Sát',['math','abs',['pos']]],['set','Điểm',['-',10,['/', ['var','Sát'],8]]],['if',['>',['var','Điểm'],['var','Kỷ lục']],[['set','Kỷ lục',['var','Điểm']]]],['say',['join','Điểm ',['var','Điểm']]]],
   [0,['flag']], [1,['flag']]
  ],
  gestures:[
   {kind:'timeline',steps:[{waitX:{actor:2,x:-48}},{actor:2},{waitX:{actor:2,x:0}},{actor:2}],expect:{Sát:0,Điểm:10,'Kỷ lục':10,say:'Điểm 10'}},
   {kind:'timeline',steps:[{waitX:{actor:2,x:48}},{actor:2}],expect:{Sát:48,Điểm:4,'Kỷ lục':4,say:'Điểm 4'}},
   {kind:'timeline',steps:[{waitX:{actor:2,x:-72}},{actor:2},{waitX:{actor:2,x:0}},{actor:2},{waitX:{actor:2,x:64}},{actor:2}],expect:{Sát:64,Điểm:2,'Kỷ lục':10,say:'Điểm 2'}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='-'&&r[1]===10),kind:'variable',wrong:['-',0,['/',['var','Sát'],8]]}),
  criteria:['Bóng tự đi qua tâm sân','Chạm ở tâm đạt điểm tối đa; càng lệch càng ít điểm','Kỷ lục không giảm khi lần chạm sau xa tâm','Chạm đúng lúc · thang điểm sai','Đổi 10 thành 0 để mọi lần chạm bị tính thiếu 10 điểm.'],
  hint:'Thang điểm sai:Đổi số trừ từ 10 thành 0.'
 },
 S379: {
  positions:[[-30,-100],[40,-80],[80,130]],
  vars:['Giỏ','Nước'],
  hiddenVars:[],
  guide:'Ngọc tự rơi luân phiên hai phía. Di chuyển con trỏ để đưa giỏ ngay dưới Ngọc khi chạm đáy; hứng được cộng 1, bỏ lỡ làm nước dâng. Hứng đủ 3 trước khi bỏ lỡ 2 thì qua màn; nếu nước lên vạch thì ngập. Cờ xanh chơi lại.',
  scripts:[
   [0,['flag'],['loop',[['go',['mx'],-100]]]],
   [2,['flag'],['set','Giỏ',0],['set','Nước',0],['go',80,130],
    ['until',['hoặc',['>',['var','Giỏ'],2],['>',['var','Nước'],1]],
     [['go',['-',0,['pos']],130],['glide',1.2,['pos'],-100],
      ['either',['<',['distance','Giỏ sao'],25],[['add','Giỏ',1]],[['add','Nước',1]]]]],
    ['either',['>',['var','Giỏ'],2],[['say','Qua màn']],[['say','Ngập']]]],
   [1,['flag'],['loop',[['go',40,['+',-80,['×',['var','Nước'],40]]]]]],
   [0,['flag']]
  ],
  gestures:[
   {kind:'timeline',steps:[{mouse:[-70,-100]},{waitVar:{Giỏ:1}},{mouse:[70,-100]},{waitVar:{Giỏ:2}},{mouse:[-70,-100]},{waitVar:{Giỏ:3}}],expect:{Giỏ:3,Nước:0,say:'Qua màn',otherY:-80}},
   {kind:'timeline',steps:[{mouse:[0,-100]},{waitVar:{Nước:1}},{mouse:[70,-100]},{waitVar:{Giỏ:1}},{mouse:[-70,-100]},{waitVar:{Giỏ:2}},{mouse:[70,-100]},{waitVar:{Giỏ:3}}],expect:{Giỏ:3,Nước:1,say:'Qua màn',otherY:-40}},
   {kind:'timeline',steps:[{mouse:[0,-100]},{waitVar:{Nước:2}}],expect:{Giỏ:0,Nước:2,say:'Ngập',otherY:0}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='<'&&r[2]===25),kind:'condition',wrong:['<',['distance','Giỏ sao'],5]}),
  criteria:['Ngọc tự rơi từ trên xuống luân phiên trái phải','Hứng thật khi giỏ dưới Ngọc, hụt khi giỏ ở xa','Mỗi lần hụt nước dâng, đạt 3 ngọc trước 2 lần hụt mới thắng','Mưa ngọc · vùng hứng quá nhỏ','Đổi vùng hứng 25 thành 5 để giỏ bị hụt khi lệch 10.'],
  hint:'Vùng hứng quá nhỏ:Đổi khoảng cách 25 thành 5.'
 },

 S261: {
  positions: [[-30,40],[20,40],[20,40]],
  guide: 'Giữ và kéo Đèn tới Bạn nhỏ. Bạn nhỏ chỉ hiện khi đèn cách tâm bạn dưới 25; kéo xa thì bạn ẩn. Cờ xanh đặt lại đèn ngoài vùng.',
  scripts: [
   [0,['flag'],['go',-30,40]],
   [0,['flag'],['loop',[['if',['pressed'],[['go',['mx'],40]]]]]],
   [1,['flag'],['loop',[['either',['<',['distance','Đèn'],25],[['show']],[['hide']]]]]]
  ],
  gestures: [
   {kind:'drag',path:[[-30,40],[-10,40],[10,40]],expect:{x:10,y:40,startX:-30,otherVisible:1}},
   {kind:'drag',path:[[-30,40],[0,40],[20,40]],expect:{x:20,y:40,startX:-30,otherVisible:1}},
   {kind:'drag',path:[[-30,40],[10,40],[50,40]],expect:{x:50,y:40,startX:-30,otherVisible:0}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='<'&&r[2]===25),kind:'variable',wrong:['<',['distance','Đèn'],5]}),
  criteria:['Kéo đèn gần tâm bạn thì bạn hiện','Kéo xa thì bạn ẩn','Cờ xanh đặt đèn về ngoài vùng sáng','Vùng sáng · thu nhỏ bán kính','Đổi bán kính từ 25 thành 5 để bạn không hiện ở điểm x 10.'],
  hint:'Thu nhỏ bán kính:Đổi bán kính từ 25 thành 5.'
 },
 S411: {
  guide:'Giữ mặt trời kéo dọc. Khi lên qua đường chân trời, mầm đổi sang dáng hướng về nắng và giữ dáng đến khi bấm cờ xanh. Nếu chưa vượt mốc, mầm vẫn ở dáng ban đầu.',
  scripts:[
   [1,['flag'],['wear','Một']],
   [0,['flag'],['go',-40,-50],['loop',[['if',['pressed'],[['go',-40,['my']]]],['if',['>',['height'],0],[['send','Nắng']]]]]],
   [1,['receive','Nắng'],['wear','Hai']]
  ],
  gestures:[
   {kind:'drag',path:[[-40,-50],[-40,10],[-40,40]],expect:{x:-40,y:40,startX:-40,otherWear:2}},
   {kind:'drag',path:[[-40,-50],[-40,-30],[-40,-20]],expect:{x:-40,y:-20,startX:-40,otherWear:1}},
   {kind:'drag',path:[[-40,-50],[-40,40],[-40,-20]],expect:{x:-40,y:-20,startX:-40,otherWear:2}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='>'&&r[1][0]==='height'),kind:'condition',wrong:['>',['height'],100]}),
  criteria:['Mặt trời vượt mốc thì mầm đổi dáng','Dưới mốc thì mầm ở dáng ban đầu','Mầm giữ dáng sau lần đầu vượt mốc; cờ xanh đặt lại','Nắng đầu ngày · mốc quá cao','Đổi mốc 0 thành 100 để mầm không đổi dáng khi mặt trời vừa lên.'],
  hint:'Mốc quá cao:Đổi mốc 0 thành 100.'
 },
 S461: {
  guide:'Cờ xanh: ngày in và ngày tham quan đều là 5. Bấm Bạn nhỏ để đổi ngày tham quan thêm 1; bấm Vé A để so ngày. Khóa báo hợp lệ khi trùng, vé nhắc ngày được vào khi lệch.',
  scripts:[
   [0,['flag'],['set','In',5],['set','Hôm',5]],
   [0,['click'],['add','Hôm',1]],
   [2,['click'],['either',['=',['var','In'],['var','Hôm']],[['send','Mở']],[['say',['join','Vào ngày ',['var','In']]]]]],
   [1,['receive','Mở'],['say','Hợp lệ']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2}],expect:{In:5,Hôm:5,say:'Hợp lệ',x:-40,startX:-40,other:70}},
   {kind:'clicks',steps:[{actor:0},{actor:2}],expect:{In:5,Hôm:6,say:'Vào ngày 5',x:-40,startX:-40,other:70}},
   {kind:'clicks',steps:[{actor:0},{actor:0},{actor:2}],expect:{In:5,Hôm:7,say:'Vào ngày 5',x:-40,startX:-40,other:70}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='set'&&r[1]==='Hôm'),kind:'variable',wrong:['set','Hôm',6]}),
  criteria:['Ngày in được so với ngày tham quan do người chơi thay đổi','Trùng ngày thì khóa báo hợp lệ','Lệch ngày thì vé nhắc ngày được vào','Vé vào cổng · lệch một ngày','Đổi ngày tham quan ban đầu từ 5 thành 6 để vé không trùng.'],
  hint:'Lệch một ngày:Đổi ngày tham quan ban đầu từ 5 thành 6.'
 }
};

// Three interactive vertices with an exclusive drag owner. The Scratch VM senses
// the real mouse coordinates; the pen traces the original triangle and the image.
{
 const old = lessons.find(l=>l.id==='S044');
 const starts = [[-90,55],[65,-30],[0,100]];
 const xy = (n,axis)=>['var',axis+n];
 const neg = e=>['-',0,e];
 const verts = [];
 for (let i=0;i<3;i++) {
  const n=i+1;
  verts.push([i,['flag'],['go',...starts[i]],['loop',[
   ['either',['pressed'],[
    ['if',['=',['var','Chọn'],0],[['if',['<',['distance','_mouse_'],25],[['set','Chọn',n]]]]],
    ['if',['=',['var','Chọn'],n],[['go',['mx'],['my']]]]
   ],[['set','Chọn',0]]]
  ]]]);
  verts.push([i,['receive','Soi'],['set','X'+n,['pos']],['set','Y'+n,['height']],['go',neg(xy(n,'X')),neg(xy(n,'Y'))],
   ['add','Xoay',1]]);
 }
 const trace = (sign)=>[
  ['up'],['go',sign(xy(1,'X')),sign(xy(1,'Y'))],
  ['down'],['go',sign(xy(2,'X')),sign(xy(2,'Y'))],['go',sign(xy(3,'X')),sign(xy(3,'Y'))],['go',sign(xy(1,'X')),sign(xy(1,'Y'))],['up']
 ];
 fixesD.S044={
  positions:[...starts,[-140,-80],[0,0]],
  vars:['Chọn','Xoay','X1','Y1','X2','Y2','X3','Y3','Dấu'],hiddenVars:['Chọn','X1','Y1','X2','Y2','X3','Y3','Dấu'],lists:{},pen:true,printCompact:true,
  guide:'Kéo từng đỉnh Chim sẻ, Bướm và Thẻ số theo chuột, thả ở vị trí mới. Bấm Đồng hồ để giữ ba tọa độ và lấy ảnh đối diện qua tâm (0,0). Nét bút giữ hình ban đầu và hình sau xoay nửa vòng. Ba đỉnh đã được xoay; quan sát chúng có nằm trên hình ảnh đối xứng hay không.',
  scripts:[
   [3,['flag'],['set','Chọn',0],['set','Xoay',0],['say','Kéo đỉnh']],
   ...verts,
   [3,['click'],['set','Xoay',0],['send','Soi'],['send','Vẽ'],['say',['join','Đã xoay ',['var','Xoay']]]],
   [0,['receive','Vẽ'],['clear'],['set','Dấu',1],['repeat',2,[...trace(e=>['×',['var','Dấu'],e]),['set','Dấu',['-',0,['var','Dấu']]]]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{drag:[[-90,55],[-60,35],[-40,20]]},{drag:[[65,-30],[68,-25],[70,-10]]},{drag:[[0,100],[10,80],[20,50]]},{actor:3}],expect:{Xoay:3,X1:-40,Y1:20,X2:70,Y2:-10,X3:20,Y3:50,x:40,y:-20,other:-70,otherY:10,thirdX:-20,thirdY:-50,say:'Đã xoay 3'}},
   {kind:'timeline',steps:[{drag:[[-90,55],[-80,60],[-60,80]]},{drag:[[65,-30],[70,-50],[90,-60]]},{drag:[[0,100],[0,80],[0,35]]},{actor:3}],expect:{Xoay:3,X1:-60,Y1:80,X2:90,Y2:-60,X3:0,Y3:35,x:60,y:-80,other:-90,otherY:60,thirdX:0,thirdY:-35,say:'Đã xoay 3'}},
   {kind:'timeline',steps:[{actor:3}],expect:{Xoay:3,X1:-90,Y1:55,X2:65,Y2:-30,X3:0,Y3:100,x:90,y:-55,other:-65,otherY:30,thirdX:0,thirdY:-100,say:'Đã xoay 3'}}
  ],
  bug:scripts=>({path:findPath(scripts,r=>r[0]==='-'&&r[1]===0&&r[2][0]==='var'&&r[2][1]==='X2'),kind:'variable',wrong:['+',0,['var','X2']]}),
  criteria:['Ba đỉnh có thể kéo độc lập, không đổi đỉnh khác','Đối xứng qua tâm: tọa độ x và y đều đổi dấu','Nét bút tạo hai tam giác, ba đỉnh nằm trên ảnh thật sau nửa vòng','Hình phản chiếu · sai dấu của đỉnh 2','Đổi x đỉnh 2 thành giữ nguyên dấu để hình không khớp.'],
  hint:'Sai dấu đỉnh 2:Đổi phép lấy số đối x2 thành giữ nguyên.'
 };
}
// D: interactive geometry, groups 3–4. All existing artwork is retained.
Object.assign(fixesD,{
 S162:{
  positions:[[-20,0],[100,36],[0,-80]],
  vars:[],hiddenVars:[],
  guide:'Giữ chuột trên Bút vẽ, kéo qua một đỉnh đến đầu cánh rồi vòng về gần gốc ở phía kia. Khi thả, bút khép nét về gốc (-20,0). Bấm Hoa để xóa và thử cánh khác.',
  scripts:[
   [0,['flag'],['clear'],['loop',[['either',['pressed'],[['down'],['go',['mx'],['my']]],[['go',-20,0],['up']]]]]],
   [2,['click'],['clear']],
   [1,['flag'],['say','Kéo rồi thả']]
  ],
  gestures:[
   {kind:'timeline',steps:[{drag:[[-20,0],[10,40],[70,0],[10,-30]]}],expect:{x:-20,y:0,say:'Kéo rồi thả'}},
   {kind:'timeline',steps:[{drag:[[-20,0],[0,55],[100,0],[0,-45]]}],expect:{x:-20,y:0,say:'Kéo rồi thả'}},
   {kind:'timeline',steps:[{drag:[[-20,0],[0,20],[40,0],[0,-20]]},{actor:2}],expect:{x:-20,y:0}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='either'),kind:'condition',wrong:['if',['pressed'],[['down'],['go',['mx'],['my']]]]}),
  criteria:['Nét theo đường kéo thật của con trỏ','Vẽ cung đi và cung về, tự khép ở gốc khi thả','Xóa để tạo hình thứ hai khác','Cánh đầu tiên · không khép','Bỏ nhánh khi thả chuột, bút không về gốc.'],
  hint:'Không khép:Thiếu nhánh khi thả chuột.'
 },
 S169:{
  guide:'Bấm Mốc vàng để đổi độ dài 30 hoặc 60; bấm Bút vẽ để xóa và vẽ tam giác ba cạnh bằng nhau. Sau mỗi cạnh quay 120 độ. Bấm chọn lại rồi vẽ khung khác.',
  scripts:[
   [0,['flag'],['set','Dài',30],['set','Cạnh',0],['clear'],['go',-30,-20],['say','Chọn cạnh']],
   [2,['click'],['set','Dài',['-',90,['var','Dài']]]],
   [0,['click'],['clear'],['up'],['go',-30,-20],['dir',90],['set','Cạnh',0],['down'],['repeat',3,[['move',['var','Dài']],['turn',120],['add','Cạnh',1]]],['up'],['send','Xong']],
   [1,['receive','Xong'],['say','Ba cạnh']]
  ],
  vars:['Dài','Cạnh'],hiddenVars:[],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Dài:60,Cạnh:3,x:-30,y:-20,dir:90,lines:3,say:'Ba cạnh'}},
   {kind:'clicks',steps:[{actor:0}],expect:{Dài:30,Cạnh:3,x:-30,y:-20,dir:90,lines:3,say:'Ba cạnh'}},
   {kind:'clicks',steps:[{actor:2},{actor:0},{actor:2},{actor:0}],expect:{Dài:30,Cạnh:3,x:-30,y:-20,dir:90,lines:3,say:'Ba cạnh'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='turn'),kind:'variable',wrong:['turn',90]}),
  criteria:['Đổi từ cạnh 30 sang 60 và ngược lại','Ba cạnh cùng độ dài, quay đúng 120 độ','Khung khép gốc ở cả hai kích thước','Khung tam giác · quay thiếu','Đổi 120 thành 90.'],hint:'Quay thiếu:Đổi 120 thành 90.'
 },
 S175:{
  vars:['Góc','Xoay','Nét'],hiddenVars:[],
  guide:'Bấm Mốc vàng để đổi góc 10 hoặc 20. Mỗi lần bấm Bướm, bút xoay đúng một góc rồi in thêm một mép cánh, không tự xoay hết ba lần. Cờ xanh xóa hình và vẽ mép ban đầu.',
  scripts:[
   [0,['flag'],['set','Góc',20],['set','Xoay',0],['set','Nét',1],['clear'],['up'],['go',0,10],['dir',90],['down'],['move',50],['up'],['move',-50],['go',-65,-80]],
   [2,['click'],['set','Góc',['-',30,['var','Góc']]]],
   [1,['click'],['send','Mở']],
   [0,['receive','Mở'],['go',0,10],['turn',['var','Góc']],['add','Xoay',['var','Góc']],['down'],['move',50],['up'],['move',-50],['add','Nét',1],['go',-65,-80],['either',['>',['var','Xoay'],30],[['say','Mở cánh']],[['say','Khép mép']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:1}],expect:{Góc:20,Xoay:40,Nét:3,x:-65,y:-80,lines:3,dir:130,say:'Mở cánh'}},
   {kind:'clicks',steps:[{actor:2},{actor:1},{actor:1}],expect:{Góc:10,Xoay:20,Nét:3,x:-65,y:-80,lines:3,dir:110,say:'Khép mép'}},
   {kind:'clicks',steps:[{actor:1}],expect:{Góc:20,Xoay:20,Nét:2,x:-65,y:-80,lines:2,dir:110,say:'Khép mép'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='turn'),kind:'variable',wrong:['turn',0]}),
  criteria:['Mỗi cú bấm Bướm thêm đúng một nét','Chọn góc 10 hoặc 20, mép mới xoay đúng góc','Sau hai lần góc 20 mở hơn góc 10','Cánh mở · bỏ góc xoay','Thay góc xoay bằng 0 để nét chồng.'],hint:'Bỏ góc xoay:Đổi khối xoay thành 0.'
 },
 S184:{
  vars:['Ax','Ay','Bx','By','Chéo','Thẳng','Biển','Giờ','CònX','CònY'],hiddenVars:['CònX','CònY'], lists:{Dãy:[]},
  positions:[[0,0],[140,-40],[-150,80],[150,80]],
  guide:'Bấm Thẻ số để đổi ô đầu giữa (0,0) và (40,0); bấm Đồng hồ đổi ô đích giữa (80,40) và (120,80). Bấm Bút vẽ để nối. Lúc còn lệch cả hai phía, đi chéo 40; sau đó đi thẳng và đếm.',
  scripts:[
   [0,['flag'],['set','Ax',0],['set','Ay',0],['set','Bx',80],['set','By',40],['set','Chéo',0],['set','Thẳng',0],['clear'],['up'],['go',0,0]],
   [2,['click'],['set','Ax',['-',40,['var','Ax']]],['say',['join','Đầu x=', ['var','Ax']]]],
   [3,['click'],['set','Bx',['-',200,['var','Bx']]],['set','By',['-',120,['var','By']]],['say',['join','Đích x=', ['var','Bx']]]],
   [0,['click'],['clear'],['up'],['go',['var','Ax'],['var','Ay']],['set','Chéo',0],['set','Thẳng',0],['wipe','Dãy'],['down'],['repeat',['/',['-',['var','Bx'],['var','Ax']],40],[
    ['set','CònY',['-',['var','By'],['height']]],['either',['>',['var','CònY'],0],[['go',['+',['pos'],40],['+',['height'],40]],['add','Chéo',1]],[['dx',40],['add','Thẳng',1]]]
   ]],['up'],['push',['var','Chéo'],'Dãy'],['send','Đếm'],['say',['join','Chéo ',['var','Chéo']]]],
   [1,['receive','Đếm'],['wear','Hai']],
   [2,['receive','Đếm'],['set','Biển',['var','Chéo']]],
   [3,['receive','Đếm'],['set','Giờ',['var','Thẳng']]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:3},{actor:0}],expect:{Ax:0,Bx:120,By:80,Chéo:2,Thẳng:1,Biển:2,Giờ:1,x:120,y:80,lines:3,list:'2',say:'Chéo 2'}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Ax:40,Bx:80,By:40,Chéo:1,Thẳng:0,Biển:1,Giờ:0,x:80,y:40,lines:1,list:'1',say:'Chéo 1'}},
   {kind:'clicks',steps:[{actor:2},{actor:3},{actor:0}],expect:{Ax:40,Bx:120,By:80,Chéo:2,Thẳng:0,Biển:2,Giờ:0,x:120,y:80,lines:2,list:'2',say:'Chéo 2'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='CònY'),kind:'condition',wrong:['<',['var','CònY'],0]}),
  criteria:['Chọn đầu và đích riêng biệt','Khi còn lệch hai phía, nối chéo trước, còn lại ngang','Đếm đúng đoạn vẽ ở ba cặp ô','Đường chéo ô · đảo điều kiện','Đổi còn y >0 thành <0.'],hint:'Sai hướng:Đảo dấu so sánh CònY.'
 },
 S194:{
  vars:['Tầng','Cánh','R','Góc','Nửa','Lệch','Vòng','Nét','Biển','Giờ'],hiddenVars:['R','Nửa','Cánh','Góc'],lists:{Dãy:[]}, printCompact:true,
  guide:'Bấm Thẻ số để chọn 1, 2 hoặc 3 tầng. Bấm Bút vẽ để xóa và vẽ năm cánh hình thoi mỗi tầng. Tầng trong giảm bán kính 14, xoay 36 độ giữa tầng; một cánh có bốn cạnh. Đếm tổng cánh và xem bán kính từng tầng.',
  scripts:[
   [0,['flag'],['set','Tầng',1],['set','Cánh',5],['set','Góc',72],['set','Vòng',0],['set','Nét',0],['set','Lệch',0],['clear'],['up'],['go',0,0],['say','Chọn tầng']],
   [3,['click'],['set','Tầng',['+',1,['mod',['var','Tầng'],3]]],['say',['join','Tầng ',['var','Tầng']]]],
   [0,['click'],['clear'],['up'],['go',0,0],['dir',90],['set','R',70],['set','Vòng',0],['set','Nét',0],['set','Lệch',0],['wipe','Dãy'],['width',3],
    ['repeat',['var','Tầng'],[
     ['set','R',['-',['var','R'],14]],['set','Nửa',['/',['var','Góc'],2]],['turn',['var','Nửa']],['add','Lệch',['var','Nửa']],
     ['repeat',['var','Cánh'],[['down'],['turn',-25],['move',['var','R']],['turn',50],['move',['var','R']],['turn',130],['move',['var','R']],['turn',50],['move',['var','R']],['turn',155],['up'],['turn',['var','Góc']],['add','Nét',1]]],
     ['add','Vòng',1],['push',['var','R'],'Dãy']
    ]],['go',-100,-95],['send','Hoa'],['say',['join','Cánh ',['var','Nét']]]],
   [1,['receive','Hoa'],['wear','Hai']],
   [3,['receive','Hoa'],['set','Biển',['var','Nét']]],
   [4,['receive','Hoa'],['set','Giờ',['var','Lệch']]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:3},{actor:3},{actor:0}],expect:{Tầng:3,Vòng:3,R:28,Nét:15,Lệch:108,Biển:15,Giờ:108,lines:60,list:'56,42,28',x:-100,y:-95,say:'Cánh 15'}},
   {kind:'clicks',steps:[{actor:0}],expect:{Tầng:1,Vòng:1,R:56,Nét:5,Lệch:36,Biển:5,Giờ:36,lines:20,list:'56',x:-100,y:-95,say:'Cánh 5'}},
   {kind:'clicks',steps:[{actor:3},{actor:0}],expect:{Tầng:2,Vòng:2,R:42,Nét:10,Lệch:72,Biển:10,Giờ:72,lines:40,list:'56,42',x:-100,y:-95,say:'Cánh 10'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Nửa'),kind:'variable',wrong:['set','Nửa',0]}),
  criteria:['Chọn số tầng 1–3 và vẽ lại từ gốc','Năm cánh hình khép mỗi tầng, bán kính giảm 14','Tầng sau lệch 36 độ, thấy rõ tầng trong','Vườn hoa nhiều lớp · bỏ lệch tầng','Đặt Nửa bằng 0 làm tầng mới trùng hướng.'],hint:'Bỏ lệch tầng:Đặt Nửa thành 0.'
 }
});

// Existing source pitches/beat lengths only; input is a note-recognition or
// rhythmic-slot exercise, never a newly authored melody.
Object.assign(fixesD,{
 S112:{
  vars:[],hiddenVars:[],
  guide:'Bấm Trống để nghe đúng hai tiếng có sẵn: tiếng đầu mạnh, tiếng sau nhẹ. Bạn nhỏ trở về tư thế đứng trước khi gõ, chỉ cúi sau tiếng nhẹ. Bấm Nốt nhạc hay Bạn nhỏ không gõ trống.',
  scripts:[
   [0,['flag'],['go',-50,30],['say','Gõ trống']],
   [2,['click'],['send','Chào']],
   [0,['receive','Chào'],['go',-50,30],['volume',100],['note',48,0.5],['volume',35],['note',72,0.25],['dy',-28],['say','Cúi đầu']],
   [1,['flag']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2}],expect:{notes:2,x:-50,y:2,say:'Cúi đầu'}},
   {kind:'clicks',steps:[{actor:1}],expect:{notes:0,x:-50,y:30,say:'Gõ trống'}},
   {kind:'clicks',steps:[{actor:0}],expect:{notes:0,x:-50,y:30,say:'Gõ trống'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='dy'),kind:'variable',wrong:['dy',12]}),
  criteria:['Bấm đúng Trống, không phải nhân vật','Hai tiếng gốc có âm lượng 100 và 35','Cúi đầu sau tiếng nhẹ','Trống chào · quên cúi','Thay đi xuống 28 thành đi lên 12.'],hint:'Quên cúi:Đổi -28 thành 12.'
 },
 S118:{
  positions:[[50,10],[50,60],[120,-24]],
  vars:['Mã','Tiếng'],hiddenVars:[],
  guide:'Bấm Chuông để đổi mã 1 hoặc 2; bấm Thuyền để thử hiệu lệnh. Mã 1 phát một tiếng gốc và rời bến sang phải. Mã 2 phát hai tiếng gốc và trở về bến bên trái. Thử cả hai mã.',
  scripts:[
   [0,['flag'],['set','Mã',1],['set','Tiếng',0],['go',50,10],['say','Chọn còi']],
   [1,['click'],['set','Mã',['-',3,['var','Mã']]],['say',['join','Mã ',['var','Mã']]]],
   [0,['click'],['set','Tiếng',1],['note',70,0.25],['either',['=',['var','Mã'],2],[['note',67,0.25],['add','Tiếng',1],['go',-90,10],['say','Quay lại']],[['go',110,10],['say','Rời bến']]]],
   [2,['flag'],['go',120,-24]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{Mã:2,Tiếng:2,notes:2,x:-90,y:10,say:'Quay lại'}},
   {kind:'clicks',steps:[{actor:0}],expect:{Mã:1,Tiếng:1,notes:1,x:110,y:10,say:'Rời bến'}},
   {kind:'clicks',steps:[{actor:1},{actor:1},{actor:0}],expect:{Mã:1,Tiếng:1,notes:1,x:110,y:10,say:'Rời bến'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][1]==='Mã'),kind:'condition',wrong:['=',['var','Mã'],1]}),
  criteria:['Chọn 1 hoặc 2 bằng Chuông','Mã 1 phát đúng một tiếng; mã 2 hai tiếng','Đi đúng hai hướng theo hiệu lệnh','Còi bến · đảo mã','Đổi điều kiện mã 2 thành mã 1.'],hint:'Đảo mã:Thay 2 thành 1.'
 },
 S125:{
  vars:['Đầu','Chọn','i','Nốt','Giờ','Vị'],hiddenVars:['i','Nốt','Vị'],lists:{Dãy:[60,64,67],Cuối:[67,64,60]},
  guide:'Bấm Đồng hồ để chọn một trong ba nốt kết đã có (67,64,60). Bấm Nốt nhạc để nghe câu gốc 60,64,67, rồi kiểm nốt đã chọn. Chim sẻ chỉ đổi trang phục nếu nốt kết trùng nốt mở đầu. Thử cả đúng và sai.',
  scripts:[
   [0,['flag'],['set','Đầu',60],['set','Chọn',0],['set','Vị',0],['set','Giờ',0],['say','Chọn nốt']],
   [2,['click'],['set','Vị',['+',1,['mod',['var','Vị'],3]]],['set','Chọn',['item',['var','Vị'],'Cuối']],['say',['join','Nốt ',['var','Chọn']]]],
   [0,['click'],['either',['=',['var','Chọn'],0],[['say','Chọn nốt']],[['set','i',1],['repeat',['length','Dãy'],[['set','Nốt',['item',['var','i'],'Dãy']],['note',['var','Nốt'],0.25],['add','i',1]]],['note',['var','Chọn'],0.5],['either',['=',['var','Chọn'],['var','Đầu']],[['send','Liền'],['say','Nối được']],[['send','Đứt'],['say','Đứt câu']]]]]],
   [1,['flag'],['wear','Một']],
   [1,['receive','Liền'],['wear','Hai'],['set','Giờ',['var','Chọn']]],
   [1,['receive','Đứt'],['wear','Một'],['set','Giờ',0]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:0}],expect:{Đầu:60,Chọn:60,Giờ:60,otherWear:2,notes:4,say:'Nối được'}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Đầu:60,Chọn:67,Giờ:0,otherWear:1,notes:4,say:'Đứt câu'}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:0}],expect:{Đầu:60,Chọn:64,Giờ:0,otherWear:1,notes:4,say:'Đứt câu'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Đầu'),kind:'variable',wrong:['set','Đầu',61]}),
  criteria:['Chọn nốt kết thật từ ba nốt có sẵn','Nghe câu gốc rồi nốt đã chọn','Chim sẻ chỉ nối nếu nốt mở đầu bằng nốt kết','Đuôi câu nhạc · lệch nốt mở đầu','Đặt nốt mở đầu bằng 61.'],hint:'Lệch nốt:Đổi Đầu 60 thành 61.'
 },
 S134:{
  positions:[[-40,20],[130,60],[-130,-90],[160,-80]],
  vars:['Khóa','i','Nốt','Phải','Trái','Giờ','Số'],hiddenVars:['Khóa','i','Nốt'],lists:{Dãy:[]},
  guide:'Bấm Chuông để thêm còi cao (74), Đồng hồ thêm còi thấp (55). Chọn đúng ba hiệu lệnh rồi bấm Xe nhỏ để thử: cao đi phải 40, thấp đi trái 20. Hai phải và một trái thì ghé trạm. Cờ xanh thử tổ hợp khác.',
  scripts:[
   [0,['flag'],['set','Khóa',0],['set','Số',0],['set','Phải',0],['set','Trái',0],['set','Giờ',0],['wipe','Dãy'],['go',-40,20],['say','Chọn còi']],
   [1,['click'],['if',['<',['var','Số'],3],[['push',74,'Dãy'],['add','Số',1],['say','Cao']]]],
   [2,['click'],['if',['<',['var','Số'],3],[['push',55,'Dãy'],['add','Số',1],['say','Thấp']]]],
   [0,['click'],['either',['=',['var','Số'],3],[['if',['=',['var','Khóa'],0],[['set','Khóa',1],['tempo',100],['send','Lái']]]],[['say','Chọn đủ 3 còi']]]],
   [0,['receive','Lái'],['set','i',1],['repeat',['length','Dãy'],[['set','Nốt',['item',['var','i'],'Dãy']],['note',['var','Nốt'],0.25],['add','i',1],['either',['>',['var','Nốt'],70],[['dir',90],['move',40],['add','Phải',1]],[['dir',-90],['move',20],['add','Trái',1]]]]],['either',['=',['var','Phải'],2],[['send','Ghé'],['say','Ghé trạm']],[['say','Lạc hướng']]]],
   [3,['flag'],['go',160,-80]],
   [3,['receive','Ghé'],['go',20,-10]],
   [2,['receive','Ghé'],['set','Giờ',['var','Phải']]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:2},{actor:1},{actor:0}],expect:{Khóa:1,Phải:2,Trái:1,Giờ:2,Số:3,notes:3,x:20,y:20,say:'Ghé trạm',list:'74,55,74'}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:1},{actor:0}],expect:{Khóa:1,Phải:1,Trái:2,Giờ:0,Số:3,notes:3,x:-40,y:20,say:'Lạc hướng',list:'55,55,74'}},
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{Khóa:0,Phải:0,Trái:0,Số:1,notes:0,x:-40,y:20,say:'Chọn đủ 3 còi',list:'74'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='Nốt'),kind:'variable',wrong:['>',['var','Nốt'],80]}),
  criteria:['Chọn từng còi cao/thấp thật, giới hạn ba','Xe phản ứng đúng với cao/thấp','Chỉ tổ hợp có đúng hai còi cao tới trạm','Đổi hướng theo còi · ngưỡng sai','Đổi ngưỡng nốt cao 70 thành 80.'],hint:'Ngưỡng sai:Đổi 70 thành 80.'
 },
 S144:{
  positions:[[100,75],[170,20],[-125,-90],[140,-90],[25,-70]],
  vars:['Khóa','Số','i','Ô','Kia','Tổng','Sáng','Gõ','Giờ','Biển'],hiddenVars:['Khóa','Số','i','Ô','Kia','Tổng','Giờ','Biển'],lists:{Dãy:[],Bè:[],Bạn:[]}, visibleLists:{Bè:[6,5,86,148],Bạn:[100,5,86,148],Dãy:[194,5,86,148]}, printCompact:true,
  guide:'Bấm Thẻ số chọn hàng 1 hoặc 2. Bấm Trống để điền 1 (gõ), Đồng hồ để điền 0 (nghỉ), mỗi hàng đủ bốn ô. Chuyển hàng và điền tiếp. Bấm Bạn nhỏ phát từng ô cùng đồng hồ; ô hai hàng cùng gõ có số thứ tự trong Dãy. Cờ xanh thử mẫu khác.',
  scripts:[
   [0,['flag'],['set','Khóa',0],['set','Số',1],['set','Sáng',0],['set','Gõ',0],['set','Giờ',0],['set','Biển',0],['wipe','Dãy'],['wipe','Bè'],['wipe','Bạn'],['say','Điền hàng']],
   [2,['click'],['set','Số',['-',3,['var','Số']]],['say',['join','Hàng ',['var','Số']]]],
   [4,['click'],['either',['=',['var','Số'],1],[['if',['<',['length','Bè'],4],[['push',1,'Bè']]]],[['if',['<',['length','Bạn'],4],[['push',1,'Bạn']]]]]],
   [3,['click'],['either',['=',['var','Số'],1],[['if',['<',['length','Bè'],4],[['push',0,'Bè']]]],[['if',['<',['length','Bạn'],4],[['push',0,'Bạn']]]]]],
   [0,['click'],['if',['=',['var','Khóa'],0],[['either',['=',['+',['length','Bè'],['length','Bạn']],8],[['set','Khóa',1],['tempo',108],['send','Phối']],[['say','Điền đủ 8 ô']]]]]],
   [0,['receive','Phối'],['set','i',1],['repeat',4,[['set','Ô',['item',['var','i'],'Bè']],['set','Kia',['item',['var','i'],'Bạn']],['set','Tổng',['+',['var','Ô'],['var','Kia']]],['add','Gõ',['var','Tổng']],['send','Nhịp'],['if',['>',['var','Tổng'],1],[['push',['var','i'],'Dãy'],['add','Sáng',1]]],['add','i',1]]],['set','Giờ',['var','Gõ']],['set','Biển',['var','Sáng']],['say',['join','Sáng ',['var','Sáng']]]],
   [1,['receive','Nhịp'],['either',['=',['var','Ô'],1],[['note',62,0.25]],[['rest',0.25]]]],
   [4,['receive','Nhịp'],['either',['=',['var','Kia'],1],[['wear','Hai'],['note',74,0.25]],[['wear','Một'],['rest',0.25]]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:4},{actor:3},{actor:4},{actor:3},{actor:2},{actor:4},{actor:4},{actor:3},{actor:3},{actor:0}],expect:{Khóa:1,Số:2,Sáng:1,Gõ:4,Giờ:4,Biển:1,notes:4,tempo:108,list:'1',say:'Sáng 1'}},
   {kind:'clicks',steps:[{actor:4},{actor:4},{actor:3},{actor:3},{actor:2},{actor:3},{actor:3},{actor:4},{actor:4},{actor:0}],expect:{Khóa:1,Số:2,Sáng:0,Gõ:4,Giờ:4,Biển:0,notes:4,tempo:108,list:'',say:'Sáng 0'}},
   {kind:'clicks',steps:[{actor:4},{actor:0}],expect:{Khóa:0,Số:1,Sáng:0,Gõ:0,notes:0,list:'',say:'Điền đủ 8 ô'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='Tổng'),kind:'variable',wrong:['>',['var','Tổng'],2]}),
  criteria:['Chọn hàng và điền bốn ô thật cho từng hàng','Hai bè phát cùng một nhịp đồng hồ, gõ hoặc nghỉ','Chỉ ô cả hai gõ được đánh dấu trong Dãy','Dàn trống lớp · đòi ba bè','Đổi Tổng lớn hơn 1 thành lớn hơn 2.'],hint:'Đòi ba bè:Đổi ngưỡng 1 thành 2.'
 }
});

// Checkpoint 3: groups 5–6; real inputs, visible arithmetic and temporal state.
Object.assign(fixesD,{
 S212:{
  positions:[[-90,15],[110,20],[0,-55]],
  vars:['Bạn','Phần'],hiddenVars:[],
  guide:'Có 12 miếng bánh. Bấm Bạn đồng hành để đổi số bạn 2, 4 hoặc 6. Bấm Bánh để chia; đọc số miếng mỗi bạn nhận. Thử cả ba số bạn.',
  scripts:[
   [0,['flag'],['set','Bạn',2],['set','Phần',0],['say','Chọn số bạn']],
   [1,['click'],['set','Bạn',['+',2,['mod',['var','Bạn'],6]]]],
   [2,['click'],['set','Phần',['/',12,['var','Bạn']]],['say',['join','Phần ',['var','Phần']]]],
   [2,['flag']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:2}],expect:{Bạn:4,Phần:3,say:'Phần 3'}},
   {kind:'clicks',steps:[{actor:2}],expect:{Bạn:2,Phần:6,say:'Phần 6'}},
   {kind:'clicks',steps:[{actor:1},{actor:1},{actor:2}],expect:{Bạn:6,Phần:2,say:'Phần 2'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='/'),kind:'variable',wrong:['/',12,2]}),
  criteria:['Thay đổi số bạn 2, 4, 6 bằng cú bấm','Chia 12 miếng theo đúng số bạn','Hiện đúng phần của mỗi bạn, số bạn được đổi thật','Chia bánh · chia cố định','Chia 12 cho 2 thay vì Bạn.'],hint:'Chia cố định:Thay biến Bạn bằng số 2.'
 },
 S219:{
  vars:['B','D','Trái','Phải'],hiddenVars:[],
  positions:[[-70,10],[80,10]],
  guide:'Thẻ trái có 2 chấm và B chấm, thẻ phải có 3 chấm và D chấm. Bấm Thẻ số để đổi B (5/6); bấm Cáo để đổi D (4/5). Mỗi lựa chọn đều tính lại tổng. Cáo nâng/hạ theo độ lệch; hai tổng bằng nhau thì hai thẻ ngang nhau.',
  scripts:[
   [0,['flag'],['set','B',5],['set','D',4],['send','So']],
   [0,['click'],['set','B',['-',11,['var','B']]],['send','So']],
   [1,['click'],['set','D',['-',9,['var','D']]],['send','So']],
   [1,['receive','So'],['set','Trái',['+',2,['var','B']]],['set','Phải',['+',3,['var','D']]],['go',80,['+',10,['×',25,['-', ['var','Trái'],['var','Phải']]]]],['either',['=',['var','Trái'],['var','Phải']],[['wear','Hai'],['say','Cân']],[['wear','Một'],['say','Lệch']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:0},{actor:1}],expect:{B:6,D:5,Trái:8,Phải:8,otherWear:2,otherY:10,say:'Cân'}},
   {kind:'clicks',steps:[{actor:0}],expect:{B:6,D:4,Trái:8,Phải:7,otherY:35,otherWear:1,say:'Lệch'}},
   {kind:'clicks',steps:[{actor:1}],expect:{B:5,D:5,Trái:7,Phải:8,otherY:-15,otherWear:1,say:'Lệch'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='+'&&r[1]===3),kind:'variable',wrong:['+',4,['var','D']]}),
  criteria:['Chọn độc lập hai thẻ số','Tính tổng chấm của mỗi thẻ sau mỗi thao tác','Cáo báo cân hoặc lệch đúng hai tổng','Cặp bằng nhau · thêm chấm','Đổi 3 thành 4 khi cộng tổng bên phải.'],hint:'Thêm chấm:Đổi 3 thành 4 ở tổng phải.'
 },
 S225:{
  vars:['Chọn','Đối','Trái','Phải'],hiddenVars:[],lists:{Dãy:[5,6,7,8]},
  positions:[[-40,10],[100,-65],[20,-45]],
  guide:'Bấm Bạn nhỏ để chọn trang 5, 6, 7 hoặc 8. Bấm Cú: trang chẵn nằm trái, trang lẻ nằm phải; tìm trang kề và kiểm có trong sách. Nếu thiếu trang (5 hoặc 8), sách đóng. Nếu có thì hiện số trái/phải.',
  scripts:[
   [0,['flag'],['set','Chọn',5],['set','Đối',0],['set','Trái',0],['set','Phải',0],['say','Chọn trang']],
   [1,['click'],['set','Chọn',['+',5,['mod',['-', ['var','Chọn'],4],4]]],['say',['join','Trang ',['var','Chọn']]]],
   [0,['click'],['either',['=',['mod',['var','Chọn'],2],0],[['set','Đối',['+',['var','Chọn'],1]],['set','Trái',['var','Chọn']],['set','Phải',['var','Đối']]],[['set','Đối',['-',['var','Chọn'],1]],['set','Phải',['var','Chọn']],['set','Trái',['var','Đối']]]],['either',['hoặc',['<',['var','Đối'],5],['>',['var','Đối'],8]],[['send','Đóng'],['say','Thiếu trang']],[['send','Mở'],['say',['join','Mở ',['var','Đối']]]]]],
   [2,['flag'],['wear','Một']],
   [2,['receive','Đóng'],['wear','Một']],
   [2,['receive','Mở'],['wear','Hai']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{Chọn:6,Đối:7,Trái:6,Phải:7,thirdWear:2,say:'Mở 7'}},
   {kind:'clicks',steps:[{actor:1},{actor:1},{actor:0}],expect:{Chọn:7,Đối:6,Trái:6,Phải:7,thirdWear:2,say:'Mở 6'}},
   {kind:'clicks',steps:[{actor:0}],expect:{Chọn:5,Đối:4,thirdWear:1,say:'Thiếu trang'}},
   {kind:'clicks',steps:[{actor:1},{actor:1},{actor:1},{actor:0}],expect:{Chọn:8,Đối:9,thirdWear:1,say:'Thiếu trang'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Đối'&&Array.isArray(r[2])&&r[2][0]==='+'),kind:'variable',wrong:['set','Đối',['-',['var','Chọn'],1]]}),
  criteria:['Chọn trang tùy ý trong 5–8','Trang chẵn tìm bên phải, trang lẻ tìm bên trái','Sách mở đúng cặp, báo thiếu trang ở biên','Trang đối diện · trừ nhầm','Trang chẵn phải cộng 1, không trừ 1.'],hint:'Trừ nhầm:Đổi cộng thành trừ ở nhánh chẵn.'
 },
 S234:{
  vars:['Màu','Dài','i','Đỏ','Xanh','Giờ','Mã'],hiddenVars:['i','Mã','Giờ'],lists:{Dãy:[]}, visibleLists:{Dãy:[238,5,105,248]},
  positions:[[-45,-80],[-130,-65],[140,-90],[165,70]],
  guide:'Bấm Bướm để chọn đỏ hoặc xanh cho vị trí đầu. Bấm Đồng hồ để chọn đoạn 5, 7 hoặc 9 vị trí. Bấm Thẻ số tạo dãy; vị trí lẻ dùng màu đã chọn, vị trí chẵn dùng màu kia. Danh sách và hai bộ đếm hiển thị kết quả.',
  scripts:[
   [0,['flag'],['set','Màu',1],['set','Dài',5],['set','Đỏ',0],['set','Xanh',0],['wipe','Dãy'],['say','Chọn màu và đoạn']],
   [1,['click'],['set','Màu',['-',3,['var','Màu']]],['either',['=',['var','Màu'],1],[['say','Đỏ đầu']],[['say','Xanh đầu']]]],
   [2,['click'],['set','Dài',['+',5,['mod',['-', ['var','Dài'],3],6]]],['say',['join','Đoạn ',['var','Dài']]]],
   [0,['click'],['set','i',0],['set','Đỏ',0],['set','Xanh',0],['wipe','Dãy'],['repeat',['var','Dài'],[['add','i',1],['either',['=',['mod',['var','i'],2],1],[['set','Mã',['var','Màu']]],[['set','Mã',['-',3,['var','Màu']]]]],['either',['=',['var','Mã'],1],[['add','Đỏ',1],['push','Đỏ','Dãy']],[['add','Xanh',1],['push','Xanh','Dãy']]]]],['send','Đếm'],['say',['join','Đỏ ',['var','Đỏ']]]],
   [2,['receive','Đếm'],['set','Giờ',['var','Xanh']]],
   [3,['receive','Đếm'],['either',['=',['var','Màu'],1],[['wear','Một']],[['wear','Hai']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{Màu:1,Dài:7,Đỏ:4,Xanh:3,Giờ:3,list:'Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ',say:'Đỏ 4'}},
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{Màu:2,Dài:5,Đỏ:2,Xanh:3,Giờ:3,list:'Xanh,Đỏ,Xanh,Đỏ,Xanh',say:'Đỏ 2'}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:1},{actor:0}],expect:{Màu:2,Dài:9,Đỏ:4,Xanh:5,Giờ:5,list:'Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh,Đỏ,Xanh',say:'Đỏ 4'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][0]==='mod'),kind:'condition',wrong:['=',['mod',['var','i'],2],0]}),
  criteria:['Chọn màu đầu và độ dài độc lập','Dãy luân phiên đúng lẻ/chẵn','Tổng đỏ/xanh đúng số vị trí ở các đoạn','Dãy xen màu · đảo lẻ/chẵn','Đổi phần dư 1 thành 0 trong nhánh lẻ.'],hint:'Đảo lẻ/chẵn:Đổi 1 thành 0.'
 },
 S244:{
  vars:['LôA','LôB','Cỡ','DưA','DưB','Chọn','GiỏA','GiỏB','Vị','i'],hiddenVars:['Vị','i'],lists:{Dãy:[],Ứng:[1,2,3,4,6,8,9,12]},visibleLists:{Dãy:[315,5,94,150]},printCompact:true,
  positions:[[-8,-35],[120,-125],[-110,-95],[170,-35],[-20,80]],
  guide:'Bấm Bạn nhỏ để đổi cặp lô 12–18 hoặc 16–24. Bấm Thẻ số chọn sức chứa 1,2,3,4,6,8,9,12; bấm Giỏ sao để thử cỡ đó, đọc phần dư. Bấm Đồng hồ thử tất cả cỡ và chọn cỡ lớn nhất chia hết cả hai lô. Danh sách lưu cỡ hợp lệ, số giỏ mỗi lô hiện trên bảng.',
  scripts:[
   [0,['flag'],['set','LôA',12],['set','LôB',18],['set','Vị',1],['set','Cỡ',1],['set','DưA',0],['set','DưB',0],['set','Chọn',0],['set','GiỏA',0],['set','GiỏB',0],['wipe','Dãy'],['say','Đổi cỡ giỏ']],
   [1,['click'],['set','LôA',['-',28,['var','LôA']]],['set','LôB',['-',42,['var','LôB']]],['set','Chọn',0],['set','GiỏA',0],['set','GiỏB',0],['wipe','Dãy']],
   [2,['click'],['set','Vị',['+',1,['mod',['var','Vị'],['length','Ứng']]]],['set','Cỡ',['item',['var','Vị'],'Ứng']],['say',['join','Cỡ ',['var','Cỡ']]]],
   [0,['click'],['set','DưA',['mod',['var','LôA'],['var','Cỡ']]],['set','DưB',['mod',['var','LôB'],['var','Cỡ']]],['either',['hoặc',['>',['var','DưA'],0],['>',['var','DưB'],0]],[['say','Không chia hết']],[['say','Cỡ hợp lệ']]]],
   [3,['click'],['send','Thử']],
   [0,['receive','Thử'],['set','i',0],['set','Chọn',0],['wipe','Dãy'],['repeat',['length','Ứng'],[['add','i',1],['set','Cỡ',['item',['var','i'],'Ứng']],['set','DưA',['mod',['var','LôA'],['var','Cỡ']]],['set','DưB',['mod',['var','LôB'],['var','Cỡ']]],['if',['=',['+',['var','DưA'],['var','DưB']],0],[['push',['var','Cỡ'],'Dãy'],['if',['>',['var','Cỡ'],['var','Chọn']],[['set','Chọn',['var','Cỡ']]]]]]]],['set','Cỡ',['var','Chọn']],['set','DưA',0],['set','DưB',0],['set','GiỏA',['/',['var','LôA'],['var','Chọn']]],['set','GiỏB',['/',['var','LôB'],['var','Chọn']]],['send','Chốt'],['say',['join','Cỡ ',['var','Chọn']]]],
   [2,['receive','Chốt'],['say',['join','Cỡ ',['var','Chọn']]]],
   [4,['receive','Chốt'],['wear','Hai']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:0},{actor:3}],expect:{LôA:12,LôB:18,Chọn:6,Cỡ:6,GiỏA:2,GiỏB:3,list:'1,2,3,6',say:'Cỡ 6'}},
   {kind:'clicks',steps:[{actor:1},{actor:3}],expect:{LôA:16,LôB:24,Chọn:8,Cỡ:8,GiỏA:2,GiỏB:3,list:'1,2,4,8',say:'Cỡ 8'}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:0}],expect:{LôA:12,LôB:18,Cỡ:4,DưA:0,DưB:2,Chọn:0,say:'Không chia hết'}},
   {kind:'clicks',steps:[{actor:2},{actor:0}],expect:{LôA:12,LôB:18,Cỡ:2,DưA:0,DưB:0,Chọn:0,say:'Cỡ hợp lệ'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='Cỡ'&&Array.isArray(r[2])&&r[2][1]==='Chọn'),kind:'condition',wrong:['<',['var','Cỡ'],3]}),
  criteria:['Chọn sức chứa và thử phần dư thật','Đổi hai lô, duyệt các ứng viên và giữ các ước chung','Tìm cỡ lớn nhất, số giỏ hai lô đúng','Đổi cỡ giỏ · chọn cỡ nhỏ','Đảo điều kiện tìm cỡ lớn nhất.'],hint:'Chọn sai cỡ:Đảo lớn hơn thành nhỏ hơn.'
 }
});

Object.assign(fixesD,{
 S262:{
  vars:['A','Tổng'],hiddenVars:[],
  guide:'Bấm Thẻ số để đổi chữ số 3 hoặc 4. Bấm Ổ khóa để cộng với 5. Mã là 9; nếu tổng bằng mã, khóa đổi dáng mở. Tổng 8 thì còn thiếu 1.',
  scripts:[
   [0,['flag'],['set','A',3],['wear','Một']],
   [1,['click'],['set','A',['-',7,['var','A']]]],
   [0,['click'],['set','Tổng',['+',['var','A'],5]],['either',['=',['var','Tổng'],9],[['wear','Hai'],['say','Mở']],[['wear','Một'],['say','Lệch']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:1},{actor:0}],expect:{A:4,Tổng:9,wear:2,say:'Mở'}},
   {kind:'clicks',steps:[{actor:0}],expect:{A:3,Tổng:8,wear:1,say:'Lệch'}},
   {kind:'clicks',steps:[{actor:1},{actor:0},{actor:1},{actor:0}],expect:{A:3,Tổng:8,wear:1,say:'Lệch'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][1]==='Tổng'),kind:'condition',wrong:['=',['var','Tổng'],8]}),
  criteria:['Chọn chữ số 3 hoặc 4, không gán sẵn kết quả','Tính tổng với 5 và so mã 9','Khóa mở đúng tổng, đóng lại khi tổng lệch','Chìa số · sai mã','So tổng với 8 thay cho 9.'],hint:'Sai mã:Đổi 9 thành 8.'
 },
 S269:{
  vars:['Vị','Bên'],hiddenVars:[],
  positions:[[-40,-60],[100,0],[0,70]],
  guide:'Chạm hoặc kéo điểm Rô-bốt ngang sang trái, phải hoặc đúng x=0 (mốc vàng). Cáo đọc tọa độ x và phân biệt ba trường hợp. Thả chuột ở điểm mới để đọc lại.',
  scripts:[
   [0,['flag'],['set','Vị',100],['set','Bên',2],['say','Chạm điểm']],
   [1,['flag'],['go',100,0],['loop',[['if',['pressed'],[['go',['mx'],0],['set','Vị',['pos']],['send','Xét']]]]]],
   [0,['receive','Xét'],['either',['<',['var','Vị'],0],[['set','Bên',1],['say','Trái']],[['either',['>',['var','Vị'],0],[['set','Bên',2],['say','Phải']],[['set','Bên',0],['say','Trên']]]]]],
   [2,['flag']]
  ],
  gestures:[
   {kind:'drag',path:[[100,0],[35,0],[-60,0]],expect:{Vị:-60,Bên:1,other:-60,otherY:0,say:'Trái'}},
   {kind:'drag',path:[[100,0],[65,0],[50,0]],expect:{Vị:50,Bên:2,other:50,otherY:0,say:'Phải'}},
   {kind:'drag',path:[[100,0],[20,0],[0,0]],expect:{Vị:0,Bên:0,other:0,otherY:0,say:'Trên'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][1]==='Vị'),kind:'condition',wrong:['>',['var','Vị'],0]}),
  criteria:['Chạm/kéo tọa độ x thật trên sân khấu','Tách điểm âm, dương và bằng 0','Cáo đọc đúng vị trí, thả giữ điểm','Ranh giới · đảo dấu','Đổi nhỏ hơn 0 thành lớn hơn 0.'],hint:'Đảo dấu:Đổi nhỏ hơn thành lớn hơn.'
 },
 S275:{
  vars:['Mực','Đáy','Miệng','Kết'],hiddenVars:[],
  positions:[[-40,30],[125,25],[20,-55],[-90,-75]],
  guide:'Giữ chuột trên Giọt nước để rót từng giọt, mỗi 0,2 giây. Quan sát Mực. Thả khi 5–9 thì vừa đủ, dưới 5 là non, trên 9 là tràn. Mỗi lượt giữ mới đặt lại Mực.',
  scripts:[
   [0,['flag'],['set','Đáy',5],['set','Miệng',9],['set','Mực',0],['set','Kết',0],['say','Giữ giọt nước']],
   [3,['flag'],['loop',[['waitFor',['pressed']],['if',['<',['distance','_mouse_'],40],[['set','Mực',0],['send','Bắt đầu'],['until',['not',['pressed']],[['wait',0.2],['if',['pressed'],[['add','Mực',1]]]]],['send','Xét']]],['waitFor',['not',['pressed']]]]]],
   [0,['receive','Xét'],['either',['<',['var','Mực'],['var','Đáy']],[['set','Kết',1],['say','Non']],[['either',['>',['var','Mực'],['var','Miệng']],[['set','Kết',3],['say','Tràn']],[['set','Kết',2],['say','Vừa']]]]],['send','Hiện']],
   [2,['receive','Bắt đầu'],['wear','Một']],
   [2,['receive','Hiện'],['either',['=',['var','Kết'],2],[['wear','Hai']],[['wear','Một']]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{hold:{x:-90,y:-75,until:{Mực:7}}},{waitVar:{Kết:2}}],expect:{Mực:7,Đáy:5,Miệng:9,Kết:2,thirdWear:2,say:'Vừa'}},
   {kind:'timeline',steps:[{hold:{x:-90,y:-75,until:{Mực:3}}},{waitVar:{Kết:1}}],expect:{Mực:3,Kết:1,thirdWear:1,say:'Non'}},
   {kind:'timeline',steps:[{hold:{x:-90,y:-75,until:{Mực:11}}},{waitVar:{Kết:3}}],expect:{Mực:11,Kết:3,thirdWear:1,say:'Tràn'}},
   {kind:'timeline',steps:[{hold:{x:-90,y:-75,until:{Mực:5}}},{waitVar:{Kết:2}}],expect:{Mực:5,Kết:2,thirdWear:2,say:'Vừa'}},
   {kind:'timeline',steps:[{hold:{x:-90,y:-75,until:{Mực:9}}},{waitVar:{Kết:2}}],expect:{Mực:9,Kết:2,thirdWear:2,say:'Vừa'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Đáy'),kind:'variable',wrong:['set','Đáy',8]}),
  criteria:['Giữ và thả chuột quyết định lượng nước thật','So mực với hai vạch gồm hai đầu 5–9','Bình và lời báo phân biệt non/vừa/tràn','Vừa đủ · nâng vạch đáy','Đổi vạch dưới 5 thành 8 làm 7 giọt bị báo non.'],hint:'Nâng vạch đáy:Đổi 5 thành 8.'
 },
 S284:{
  vars:['Bật','Hạn','Giờ','Nháy','Thêm','Tắt','Cảnh'],hiddenVars:['Bật'],
  positions:[[-20,-10],[-125,-85],[145,55],[115,-65]], lists:{Dãy:[]},
  guide:'Bấm Đèn để bật. Đồng hồ đếm từng giây; ở hai giây trước hạn đèn nháy và báo. Bấm Đèn đúng lúc đang nháy để kéo dài 3 giây (chỉ một lần); bấm sớm thì không kéo dài. Chờ tới hạn, đèn tự tắt.',
  scripts:[
   [0,['flag'],['set','Bật',0],['set','Hạn',6],['set','Giờ',0],['set','Nháy',0],['set','Thêm',0],['set','Tắt',0],['set','Cảnh',0],['wipe','Dãy'],['effect','BRIGHTNESS',-65],['say','Bật đèn']],
   [0,['click'],['either',['=',['var','Bật'],0],[['set','Bật',1],['set','Giờ',0],['set','Hạn',6],['set','Tắt',0],['set','Thêm',0],['set','Cảnh',0],['wipe','Dãy'],['effect','BRIGHTNESS',0],['send','Đếm']],[['if',['=',['var','Nháy'],1],[['if',['=',['var','Thêm'],0],[['set','Thêm',3],['add','Hạn',3],['set','Nháy',0],['effect','BRIGHTNESS',0],['say','Thêm 3']]]]]]]],
   [1,['receive','Đếm'],['until',['=',['var','Giờ'],['var','Hạn']],[['wait',1],['add','Giờ',1],['if',['>',['var','Giờ'],['-',['var','Hạn'],3]],[['if',['<',['var','Giờ'],['var','Hạn']],[['set','Nháy',1],['add','Cảnh',1],['push',['var','Giờ'],'Dãy'],['together','Nháy']]]]]]],['set','Nháy',0],['set','Tắt',['var','Giờ']],['set','Bật',0],['send','Hết']],
   [0,['receive','Nháy'],['effect','BRIGHTNESS',-35],['say','Sắp tắt'],['wait',0.18],['effect','BRIGHTNESS',0]],
   [0,['receive','Hết'],['effect','BRIGHTNESS',-65],['say',['join','Hết ',['var','Tắt']]]],
   [3,['receive','Hết'],['wear','Hai']]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:0},{waitVar:{Nháy:1}},{actor:0},{waitVar:{Tắt:9}}],expect:{Bật:0,Hạn:9,Giờ:9,Nháy:0,Thêm:3,Tắt:9,Cảnh:3,list:'4,7,8',brightness:-65,say:'Hết 9'}},
   {kind:'timeline',steps:[{actor:0},{waitVar:{Giờ:2}},{actor:0},{waitVar:{Tắt:6}}],expect:{Bật:0,Hạn:6,Giờ:6,Nháy:0,Thêm:0,Tắt:6,Cảnh:2,list:'4,5',brightness:-65,say:'Hết 6'}},
   {kind:'timeline',steps:[{actor:0},{waitVar:{Tắt:6}}],expect:{Bật:0,Hạn:6,Giờ:6,Nháy:0,Thêm:0,Tắt:6,Cảnh:2,list:'4,5',brightness:-65,say:'Hết 6'}},
   {kind:'timeline',steps:[{actor:0},{waitVar:{Nháy:1}},{actor:0},{waitVar:{Giờ:7,Nháy:1}},{actor:0},{waitVar:{Tắt:9}}],expect:{Bật:0,Hạn:9,Giờ:9,Nháy:0,Thêm:3,Tắt:9,Cảnh:3,list:'4,7,8',brightness:-65,say:'Hết 9'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='add'&&r[1]==='Hạn'),kind:'variable',wrong:['add','Hạn',0]}),
  criteria:['Đếm thời gian thật và nháy ở hai giây trước hạn','Chạm khi nháy kéo dài 3 giây; chạm sớm không kéo dài','Đèn tắt tại hạn thực tế mới hoặc cũ','Đèn sắp tắt · không cộng hạn','Bỏ phần cộng 3 vào Hạn.'],hint:'Không cộng hạn:Đổi cộng 3 thành cộng 0.'
 },
 S294:{
  vars:['Hẹn','Rộng','Lúc','Mở','Chờ','Giờ','Vị','VịH','D','Trong','i'],hiddenVars:['Vị','VịH','D','i','Trong'],lists:{Dãy:[],Hẹn:[23,0,22],Giờ:[20,0,3,23]},visibleLists:{Dãy:[300,5,95,145]},
  positions:[[-10,-55],[140,-35],[-110,-90],[120,-125],[20,25]], printCompact:true,
  guide:'Bấm Thẻ số để chọn giờ hẹn 23, 0 hoặc 22. Bấm Bạn nhỏ để chọn giờ hiện tại 20, 0, 3 hoặc 23. Bấm Đồng hồ để tính bốn giờ được mở, kể cả qua nửa đêm. Bấm Ổ khóa để thử cửa tại giờ đã chọn. Chờ = 0 nếu đang trong khoảng, nếu ngoài khoảng thì số giờ đến hẹn tiếp theo.',
  scripts:[
   [0,['flag'],['set','Hẹn',23],['set','Rộng',4],['set','Lúc',20],['set','Vị',1],['set','VịH',1],['set','Chờ',0],['set','Mở',0],['set','Trong',0],['wipe','Dãy'],['say','Chọn giờ']],
   [2,['click'],['set','VịH',['+',1,['mod',['var','VịH'],['length','Hẹn']]]],['set','Hẹn',['item',['var','VịH'],'Hẹn']],['send','Đặt lại']],
   [3,['click'],['set','Vị',['+',1,['mod',['var','Vị'],['length','Giờ']]]],['set','Lúc',['item',['var','Vị'],'Giờ']],['send','Đặt lại']],
   [0,['receive','Đặt lại'],['wipe','Dãy'],['set','Mở',0],['set','Chờ',0]],
   [0,['click'],['wipe','Dãy'],['set','i',0],['repeat',['var','Rộng'],[['push',['mod',['+',['var','Hẹn'],['var','i']],24],'Dãy'],['add','i',1]]],['set','D',['mod',['-',['var','Lúc'],['var','Hẹn']],24]],['either',['<',['var','D'],['var','Rộng']],[['set','Trong',1],['set','Chờ',0]],[['set','Trong',0],['set','Chờ',['mod',['-',['var','Hẹn'],['var','Lúc']],24]]]],['set','Giờ',['item',['length','Dãy'],'Dãy']],['say',['join','Còn ',['var','Chờ']]]],
   [1,['click'],['either',['=',['length','Dãy'],0],[['say','Bấm đồng hồ']],[['either',['=',['var','Trong'],1],[['set','Mở',1],['send','Mở'],['say','Mở cửa']],[['set','Mở',0],['send','Đóng'],['say',['join','Chờ ',['var','Chờ']]]]]]]],
   [4,['receive','Mở'],['go',170,25]],
   [4,['receive','Đóng'],['go',20,25]],
   [4,['receive','Đặt lại'],['go',20,25]],
   [4,['flag'],['go',20,25]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:0},{actor:1}],expect:{Hẹn:23,Lúc:20,Trong:0,Chờ:3,Mở:0,fifthX:20,Giờ:2,list:'23,0,1,2',say:'Chờ 3'}},
   {kind:'clicks',steps:[{actor:3},{actor:0},{actor:1}],expect:{Hẹn:23,Lúc:0,Trong:1,Chờ:0,Mở:1,fifthX:170,Giờ:2,list:'23,0,1,2',say:'Mở cửa'}},
   {kind:'clicks',steps:[{actor:3},{actor:3},{actor:0},{actor:1}],expect:{Hẹn:23,Lúc:3,Trong:0,Chờ:20,Mở:0,fifthX:20,Giờ:2,list:'23,0,1,2',say:'Chờ 20'}},
   {kind:'clicks',steps:[{actor:2},{actor:3},{actor:0},{actor:1}],expect:{Hẹn:0,Lúc:0,Trong:1,Chờ:0,Mở:1,fifthX:170,Giờ:3,list:'0,1,2,3',say:'Mở cửa'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='D'),kind:'variable',wrong:['set','D',['-',['var','Lúc'],['var','Hẹn']]]}),
  criteria:['Chọn giờ hẹn và giờ hiện tại độc lập','Lập đúng 4 giờ mở, chuẩn hóa qua nửa đêm','Thử cửa thực tế, tính giờ chờ cả khi hẹn = 0','Cửa có hẹn · quên modulo','Bỏ modulo 24 của D khiến giờ trước hẹn bị hiểu sai.'],hint:'Quên modulo:Chỉ trừ Lúc cho Hẹn.'
 }
});

// Checkpoint 4: real gesture, memory, bounce and reaction games.
Object.assign(fixesD,{
 S312:{
  vars:['Màu'],hiddenVars:[],positions:[[-100,-30],[115,65],[50,-30]],
  guide:'Máy chọn ngẫu nhiên Màu 1 (chín) hoặc 0 (xanh) khi bấm cờ xanh. Giữ chuột kéo Giỏ ngang dưới Quả. Quả chín biến mất vào giỏ khi Giỏ chạm; quả xanh vẫn ở ngoài. Cờ xanh thử lượt mới.',
  scripts:[
   [0,['flag'],['go',-100,-30],['loop',[['if',['pressed'],[['go',['mx'],-30]]]]]],
   [2,['flag'],['set','Màu',['random',0,1]],['show'],['waitFor',['touch','Giỏ sao']],['if',['var','Màu'],[['hide']]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{flagUntil:{var:'Màu',value:1}},{drag:[[-100,-30],[-40,-30],[50,-30]]}],expect:{Màu:1,x:50,y:-30,thirdVisible:0}},
   {kind:'timeline',steps:[{flagUntil:{var:'Màu',value:0}},{drag:[[-100,-30],[-40,-30],[50,-30]]}],expect:{Màu:0,x:50,y:-30,thirdVisible:1}},
   {kind:'timeline',steps:[{flagUntil:{var:'Màu',value:1}},{drag:[[-100,-30],[-80,-30],[-65,-30]]}],expect:{Màu:1,x:-65,y:-30,thirdVisible:1}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='if'&&Array.isArray(r[1])&&r[1][1]==='Màu'),kind:'condition',wrong:['if',['not',['var','Màu']],[['hide']]]}),
  criteria:['Giỏ di chuyển ngang theo chuột thật','Chạm quả chín thì quả vào giỏ (ẩn)','Chạm quả xanh hay chưa chạm thì quả vẫn hiện','Quả đầu tiên · đảo màu','Đảo điều kiện có màu chín.'],hint:'Đảo màu:Thêm không phải Màu.'
 },
 S322:{
  vars:['Mới','Đúng'],hiddenVars:['Mới'],positions:[[-130,-75],[130,-75],[-60,30]],
  guide:'Nhìn bông đã nở ở trái hoặc phải. Sau khoảng che cảnh, cả hai bông hiện, bông cũ mờ hơn; bông mới nằm ở phía còn lại. Bấm Ong nếu mới bên trái, Bướm nếu mới bên phải. Bảng Đúng hiện true (đúng) hoặc false (sai). Cờ xanh đổi ngẫu nhiên vị trí.',
  scripts:[
   [2,['flag'],['set','Mới',['-', ['×',120,['random',1,2]],180]],['set','Đúng','?'],['go',['-',0,['var','Mới']],30],['show'],['wear','Hai'],['clone','_myself_'],['wait',1],['hide'],['wait',0.6],['go',['var','Mới'],30],['show']],
   [2,['start'],['wait',1],['hide'],['wait',0.6],['show'],['effect','GHOST',55]],
   [0,['click'],['set','Đúng',['=',['var','Mới'],-60]]],
   [1,['click'],['set','Đúng',['=',['var','Mới'],60]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{flagUntil:{var:'Mới',value:-60}},{delay:2},{actor:0}],expect:{Đúng:true,thirdX:-60,flowerCount:2,oldGhost:55}},
   {kind:'timeline',steps:[{flagUntil:{var:'Mới',value:60}},{delay:2},{actor:0}],expect:{Đúng:false,thirdX:60,flowerCount:2,oldGhost:55}},
   {kind:'timeline',steps:[{flagUntil:{var:'Mới',value:60}},{delay:2},{actor:1}],expect:{Đúng:true,thirdX:60,flowerCount:2,oldGhost:55}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][1]==='Mới'&&r[2]===-60),kind:'condition',wrong:['=', ['var','Mới'],60]}),
  criteria:['Quan sát bông cũ, che cảnh, hiện lại hai vị trí','Chọn bên mới nở sau khi nhìn hai cảnh','Đúng/sai tính từ vị trí mới, không chọn cứng','Bông nào vừa nở · đảo đáp án trái','Đổi Mới = -60 thành Mới = 60 ở Ong.'],hint:'Đảo đáp án:Ong phải xét bên trái, không phải bên phải.'
 },
 S329:{
  vars:['Bước','Thành','Về'],hiddenVars:[],positions:[[-150,-55],[155,-40],[0,-90],[0,70]],
  guide:'Giữ chuột từ Bóng ở (0,-90), vuốt ngang rồi thả. Độ vuốt quyết định bước ngang bằng x chuột/2. Bóng chạy lên 8 nhịp; chạm thành x=±120 thì đảo chiều. Chỉ khi chạm đúng một thành và về gần mốc x=0 mới đạt.',
  scripts:[
   [0,['flag'],['set','Thành',0],['set','Về',0],['say','Vuốt bóng']],
   [2,['flag'],['go',0,-90],['waitFor',['pressed']],['waitFor',['not',['pressed']]],['set','Bước',['/',['mx'],2]],['repeat',8,[['dx',['var','Bước']],['dy',20],['if',['not',['<',['math','abs',['pos']],120]],[['x',['-', ['×',240,['/',['var','Bước'],['math','abs',['var','Bước']]]],['pos']]],['set','Bước',['-',0,['var','Bước']]],['add','Thành',1]]],['wait',0.15]]],['send','Xét']],
   [2,['receive','Xét'],['if',['=',['var','Thành'],1],[['if',['<',['math','abs',['pos']],20],[['set','Về',1],['send','Đúng']]]]]],
   [1,['receive','Đúng'],['wear','Hai'],['say','Về ô']]
  ],
  gestures:[
   {kind:'timeline',steps:[{drag:[[0,-90],[30,-90],[60,-90]]},{waitVar:{Về:1}}],expect:{Thành:1,Về:1,thirdX:0,thirdY:70,otherWear:2,say:'Về ô'}},
   {kind:'timeline',steps:[{drag:[[0,-90],[60,-90],[120,-90]]},{waitVar:{Thành:2}},{delay:1}],expect:{Thành:2,Về:0,thirdX:0,thirdY:70}},
   {kind:'timeline',steps:[{drag:[[0,-90],[15,-90],[30,-90]]},{delay:1.8}],expect:{Thành:1,Về:0,thirdX:120,thirdY:70}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Bước'&&Array.isArray(r[2])&&r[2][0]==='-'),kind:'variable',wrong:['set','Bước',['var','Bước']]}),
  criteria:['Vuốt thật quyết định tốc độ ngang','Bóng bật thành, đếm từng lần chạm','Đạt chỉ khi một lần chạm và gần mốc đích','Bóng về ô · không đảo chiều','Bỏ phép đổi dấu Bước khi chạm thành.'],hint:'Không đảo chiều:Giữ nguyên Bước.'
 },
 S338:{
  vars:['i','Nốt','Chọn','Đúng','Sai','Vị','Đang'],hiddenVars:['Chọn','Đang'],lists:{Đề:[70,40,70,40,70],Dãy:[]},visibleLists:{Dãy:[355,5,100,178]},
  positions:[[0,25],[-75,95],[-140,-90],[140,-90]],
  guide:'Bấm Nốt nhạc để bắt đầu. Mỗi lượt hiện tín hiệu 70 (cao/phải) hoặc 40 (thấp/trái) trong tối đa 3 giây; nhịp chốt ngay khi chọn; không cần loa. Bấm Thẻ số cho trái, Hoa cho phải trong thời gian đó. Ong chỉ đổi vị trí khi đúng. Danh sách đánh dấu đáp án theo lượt.',
  scripts:[
   [0,['flag'],['set','Đang',0],['set','i',0],['set','Đúng',0],['set','Sai',0],['set','Vị',0],['wipe','Dãy'],['go',0,25]],
   [2,['click'],['set','Chọn',1]],
   [3,['click'],['set','Chọn',2]],
   [1,['click'],['if',['=',['var','Đang'],0],[['set','Đang',1],['send','Đổi']]]],
   [0,['receive','Đổi'],['set','i',0],['set','Vị',0],['set','Đúng',0],['set','Sai',0],['wipe','Dãy'],['go',0,25],['repeat',5,[['add','i',1],['set','Chọn',0],['set','Nốt',['item',['var','i'],'Đề']],['reset'],['waitFor',['hoặc',['>',['var','Chọn'],0],['>',['timer'],3]]],['either',['=', ['var','Chọn'], ['+',1,['>',['var','Nốt'],60]]],[['add','Đúng',1],['push',['var','Chọn'],'Dãy'],['dx',['×',30,['-', ['×',2,['var','Chọn']],3]]],['set','Vị',['pos']],['together','Sáng']],[['add','Sai',1],['push',0,'Dãy']]]]],['set','Đang',0],['say',['join','Đúng ',['var','Đúng']]]],
   [3,['receive','Sáng'],['wear','Hai'],['wait',0.2],['wear','Một']]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:1},{waitVar:{i:1,Nốt:70,Chọn:0}},{actor:3},{waitVar:{i:2,Nốt:40,Chọn:0}},{actor:2},{waitVar:{i:3,Nốt:70,Chọn:0}},{actor:3},{waitVar:{i:4,Nốt:40,Chọn:0}},{actor:2},{waitVar:{i:5,Nốt:70,Chọn:0}},{actor:3},{waitVar:{Đang:0}}],expect:{Đúng:5,Sai:0,Vị:30,x:30,i:5,list:'2,1,2,1,2',say:'Đúng 5'}},
   {kind:'timeline',steps:[{actor:1},{waitVar:{i:1,Nốt:70,Chọn:0}},{actor:2},{waitVar:{i:2,Nốt:40,Chọn:0}},{actor:2},{waitVar:{i:3,Nốt:70,Chọn:0}},{actor:3},{waitVar:{i:4,Nốt:40,Chọn:0}},{actor:2},{waitVar:{i:5,Nốt:70,Chọn:0}},{actor:3},{waitVar:{Đang:0}}],expect:{Đúng:4,Sai:1,Vị:0,x:0,i:5,list:'0,1,2,1,2',say:'Đúng 4'}},
   {kind:'timeline',steps:[{actor:1},{waitVar:{Đang:0}}],expect:{Đúng:0,Sai:5,Vị:0,x:0,i:5,list:'0,0,0,0,0',say:'Đúng 0'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='Nốt'),kind:'variable',wrong:['>',['var','Nốt'],80]}),
  criteria:['Hiển thị từng tín hiệu cao/thấp với thời hạn thật','Bấm trái/phải đúng tín hiệu mới di chuyển Ong','Ghi đáp án đúng, sai hoặc bỏ lỡ từng lượt','Đổi hoa đúng nhịp · ngưỡng sai','Đổi ngưỡng từ 60 thành 80.'],hint:'Ngưỡng sai:Đổi 60 thành 80.'
 },
 S344:{
  vars:['Ngăn','i','Sắc','Chỗ1','Chỗ2','Đúng','Lẫn','Lẫn1','Lẫn2','Đang','Biển'],hiddenVars:['Đang','Biển'],lists:{Màu:[1,1,2,2,1],Dãy:[]},visibleLists:{Dãy:[300,5,95,178]},printCompact:true,
  positions:[[-65,-65],[-72,60],[140,-90],[185,25],[0,100]],
  guide:'Bấm Đồng hồ để bắt đầu năm quả rơi từng lượt. Màu 1/2 hiện trên bảng và Quả đổi dáng. Bấm Giỏ sao để xoay ngăn 1 hoặc 2 vào vị trí nhận; mỗi ngăn chỉ còn hai chỗ. Khi quả xuống đáy, chỉ ngăn đúng màu còn chỗ mới nhận. Dãy ghi lượt sai hoặc thừa; Lẫn1/Lẫn2 ghi riêng từng ngăn.',
  scripts:[
   [0,['flag'],['set','Ngăn',1],['set','Chỗ1',2],['set','Chỗ2',2],['set','Đúng',0],['set','Lẫn',0],['set','Lẫn1',0],['set','Lẫn2',0],['set','Đang',0],['set','i',0],['wipe','Dãy'],['go',-65,-65],['wear','Một']],
   [0,['click'],['set','Ngăn',['-',3,['var','Ngăn']]],['either',['=',['var','Ngăn'],1],[['go',-65,-65],['wear','Một']],[['go',65,-65],['wear','Hai']]]],
   [3,['click'],['if',['=',['var','Đang'],0],[['set','Đang',1],['send','Rơi']]]],
   [4,['receive','Rơi'],['set','i',0],['set','Chỗ1',2],['set','Chỗ2',2],['set','Đúng',0],['set','Lẫn',0],['set','Lẫn1',0],['set','Lẫn2',0],['wipe','Dãy'],['repeat',5,[['add','i',1],['set','Sắc',['item',['var','i'],'Màu']],['either',['=',['var','Sắc'],1],[['wear','Một']],[['wear','Hai']]],['go',0,110],['glide',2,0,-45],['send','Nhận'],['wait',0.2]]],['set','Đang',0],['send','Xong']],
   [0,['receive','Nhận'],['either',['=',['var','Ngăn'],['var','Sắc']],[['either',['=',['var','Ngăn'],1],[['either',['>',['var','Chỗ1'],0],[['add','Chỗ1',-1],['add','Đúng',1]],[['send','Sai ngăn']]]],[['either',['>',['var','Chỗ2'],0],[['add','Chỗ2',-1],['add','Đúng',1]],[['send','Sai ngăn']]]]]],[['send','Sai ngăn']]]],
   [0,['receive','Sai ngăn'],['add','Lẫn',1],['push',['var','i'],'Dãy'],['either',['=',['var','Ngăn'],1],[['add','Lẫn1',1]],[['add','Lẫn2',1]]]],
   [2,['receive','Xong'],['set','Biển',['var','Lẫn']],['say',['join','Lẫn ',['var','Lẫn']]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:3},{waitVar:{i:3}},{actor:0},{waitVar:{i:5}},{actor:0},{waitVar:{Đang:0}}],expect:{Ngăn:1,i:5,Chỗ1:0,Chỗ2:0,Đúng:4,Lẫn:1,Lẫn1:1,Lẫn2:0,Biển:1,list:'5',say:'Lẫn 1'}},
   {kind:'timeline',steps:[{actor:3},{waitVar:{Đang:0}}],expect:{Ngăn:1,i:5,Chỗ1:0,Chỗ2:2,Đúng:2,Lẫn:3,Lẫn1:3,Lẫn2:0,Biển:3,list:'3,4,5',say:'Lẫn 3'}},
   {kind:'timeline',steps:[{actor:0},{actor:3},{waitVar:{Đang:0}}],expect:{Ngăn:2,i:5,Chỗ1:2,Chỗ2:0,Đúng:2,Lẫn:3,Lẫn1:0,Lẫn2:3,Biển:3,list:'1,2,5',say:'Lẫn 3'}}
  ],
  bug:s=>{let n=0;return {path:findPath(s,r=>r[0]==='set'&&r[1]==='Chỗ1'&&++n===2),kind:'variable',wrong:['set','Chỗ1',1]}},
  criteria:['Quả rơi từng lượt, người chơi xoay ngăn thật','Chỉ nhận khi đúng màu và ngăn còn chỗ','Đúng/lẫn và danh sách sai khớp với từng quả','Giỏ chia ngăn · giảm sức chứa','Đổi Chỗ1 từ 2 thành 1.'],hint:'Giảm sức chứa:Đổi 2 thành 1.'
 }
});

Object.assign(fixesD,{
 S362:{
  vars:['Tầng','Buổi'],hiddenVars:[],lists:{Lời:['Chào buổi sáng','Chào buổi chiều']},positions:[[-100,-50],[140,20],[20,-20]],
  guide:'Tầng 1 cần lời chào sáng (buổi 1), tầng 2 cần lời chào chiều (buổi 2). Bấm Bạn nhỏ đổi buổi. Bấm Cửa mặt trời để thử lời chào; đúng thì lên tầng sau, sai thì giữ tầng. Tầng 3 nghĩa là đã chào cả hai buổi.',
  scripts:[
   [0,['flag'],['set','Tầng',1],['set','Buổi',1]],
   [0,['click'],['set','Buổi',['-',3,['var','Buổi']]]],
   [2,['click'],['either',['=',['var','Buổi'],['var','Tầng']],[['say',['item',['var','Buổi'],'Lời']],['add','Tầng',1]],[['say','Nhầm']]]],
   [1,['flag']]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:0},{actor:2}],expect:{Tầng:3,Buổi:2,say:'Chào buổi chiều'}},
   {kind:'clicks',steps:[{actor:0},{actor:2}],expect:{Tầng:1,Buổi:2,say:'Nhầm'}},
   {kind:'clicks',steps:[{actor:2},{actor:2}],expect:{Tầng:2,Buổi:1,say:'Nhầm'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='='&&Array.isArray(r[1])&&r[1][1]==='Buổi'),kind:'condition',wrong:['=',['var','Buổi'],1]}),
  criteria:['Đổi được lời chào sáng/chiều bằng thao tác','Đúng buổi mới lên tầng kế, sai giữ nguyên','Hoàn thành hai tầng khi chọn đúng cả hai lời','Cửa chào · chỉ nhận sáng','So buổi với 1 thay vì tầng hiện tại.'],hint:'Chỉ nhận sáng:Thay tầng hiện tại bằng 1.'
 },
 S372:{
  vars:['A','B','Lệch'],hiddenVars:[],positions:[[-115,-45],[115,-45],[0,30]],
  guide:'Bấm Ong và Bướm (hai bông) theo thứ tự bất kỳ. Đồng hồ ghi thời gian thật; hai lần chạm cách nhau dưới 2 giây thì Hoa đổi dáng và báo Hạt. Nếu nghỉ 2 giây trở lên thì báo Lệch.',
  scripts:[
   [0,['flag'],['set','A',-100],['set','B',-100],['set','Lệch',0],['reset']],
   [0,['click'],['set','A',['timer']],['send','So']],
   [1,['click'],['set','B',['timer']],['send','So']],
   [2,['receive','So'],['either',['hoặc',['<',['var','A'],0],['<',['var','B'],0]],[['say','Chờ bông kia']],[['set','Lệch',['math','abs',['-', ['var','A'],['var','B']]]],['either',['<',['var','Lệch'],2],[['wear','Hai'],['say','Hạt']],[['wear','Một'],['say','Lệch']]]]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:0},{delay:0.35},{actor:1}],expect:{thirdWear:2,say:'Hạt'}},
   {kind:'timeline',steps:[{actor:0},{delay:2.6},{actor:1}],expect:{thirdWear:1,say:'Lệch'}},
   {kind:'timeline',steps:[{actor:1},{delay:0.35},{actor:0}],expect:{thirdWear:2,say:'Hạt'}},
   {kind:'timeline',steps:[{actor:0}],expect:{Lệch:0,say:'Chờ bông kia'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][1]==='Lệch'),kind:'condition',wrong:['<',['var','Lệch'],0]}),
  criteria:['Hai thời điểm đến từ hai lần chạm thực','Khoảng cách tuyệt đối dưới 2 giây mới sinh hạt','Đổi dáng và lời báo đúng khi nhanh/chậm và đảo thứ tự','Cặp hoa mở · ngưỡng bằng 0','Đổi ngưỡng 2 giây thành 0.'],hint:'Ngưỡng bằng 0:Thay 2 bằng 0.'
 },
 S380:{
  vars:['Thưởng','Mật','Giọt','Đôi','Lượt'],hiddenVars:['Giọt'],positions:[[-30,30],[120,-60],[-100,-55]],
  guide:'Bấm Hoa để lấy 2 mật hoặc Bướm để lấy 3 mật. Sau lượt thường, máy chọn ngẫu nhiên có/không thưởng cho lượt kế. Khi Thưởng=1, lượt tiếp được nhân đôi rồi thưởng về 0. Bảng Đôi ghi riêng mật cộng thêm; Lượt là mật vừa nhận.',
  scripts:[
   [0,['flag'],['set','Thưởng',0],['set','Mật',0],['set','Đôi',0],['set','Lượt',0],['say','Chọn bông']],
   [2,['click'],['set','Giọt',2],['send','Hái']],
   [1,['click'],['set','Giọt',3],['send','Hái']],
   [0,['receive','Hái'],['set','Đôi',0],['either',['=',['var','Thưởng'],1],[['set','Đôi',['var','Giọt']],['set','Thưởng',0]],[['set','Thưởng',['random',0,1]]]],['set','Lượt',['+',['var','Giọt'],['var','Đôi']]],['add','Mật',['var','Lượt']],['send','Báo'],['say',['join','Mật ',['var','Lượt']]]],
   [2,['receive','Báo'],['either',['>',['var','Đôi'],0],[['wear','Hai']],[['wear','Một']]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{seek:{actor:2,var:'Thưởng',value:1}},{actor:1}],expect:{Thưởng:0,Đôi:3,Lượt:6,say:'Mật 6',thirdWear:2}},
   {kind:'timeline',steps:[{seek:{actor:1,var:'Thưởng',value:1}},{actor:2}],expect:{Thưởng:0,Đôi:2,Lượt:4,say:'Mật 4',thirdWear:2}},
   {kind:'timeline',steps:[{seek:{actor:2,var:'Thưởng',value:1}},{actor:1},{actor:2}],expect:{Đôi:0,Lượt:2,say:'Mật 2',thirdWear:1}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Đôi'&&Array.isArray(r[2])),kind:'variable',wrong:['set','Đôi',0]}),
  criteria:['Chọn bông 2/3 mật, máy trao thưởng ngẫu nhiên','Chỉ lượt sau khi có thưởng được gấp đôi','Thưởng bị tiêu đúng một lượt, phần thêm hiển thị riêng','Bông may mắn · không nhân đôi','Bỏ mật cộng thêm khi đang có thưởng.'],hint:'Không nhân đôi:Đặt Đôi thành 0 trong nhánh thưởng.'
 },
 S388:{
  vars:['Ngưỡng','Nghỉ','Nay','Dài','Chọn','Trước'],hiddenVars:['Chọn'],positions:[[-120,-65],[120,-65],[155,65],[0,15]],
  guide:'Bấm Thẻ số chọn ngưỡng 1 hoặc 2 giây. Bấm Ong và Bướm luân phiên để nối bông; nếu khoảng nghỉ không vượt ngưỡng thì tăng chuỗi, nghỉ lâu thì bắt đầu lại từ 1. Không tính hai lần bấm cùng bông. Giữ kỷ lục Dài.',
  scripts:[
   [0,['flag'],['set','Ngưỡng',2],['set','Nghỉ',0],['set','Nay',0],['set','Dài',0],['set','Trước',0],['reset']],
   [2,['click'],['set','Ngưỡng',['-',3,['var','Ngưỡng']]],['say',['join','Ngưỡng ',['var','Ngưỡng']]]],
   [0,['click'],['set','Chọn',1],['send','Nối']],
   [1,['click'],['set','Chọn',2],['send','Nối']],
   [3,['receive','Nối'],['either',['=',['var','Chọn'],['var','Trước']],[['say','Chọn bông khác']],[['set','Nghỉ',['timer']],['reset'],['either',['=',['var','Nay'],0],[['set','Nay',1]],[['either',['>',['var','Nghỉ'],['var','Ngưỡng']],[['set','Nay',1]],[['add','Nay',1]]]]],['set','Trước',['var','Chọn']],['if',['>',['var','Nay'],['var','Dài']],[['set','Dài',['var','Nay']]]],['either',['=',['var','Chọn'],1],[['go',-70,15],['wear','Một']],[['go',70,15],['wear','Hai']]],['say',['join','Chuỗi ',['var','Nay']]]]]]
  ],
  gestures:[
   {kind:'timeline',steps:[{actor:0},{delay:0.4},{actor:1},{delay:0.4},{actor:0},{delay:2.6},{actor:1}],expect:{Ngưỡng:2,Nay:1,Dài:3,Trước:2,fourthX:70,say:'Chuỗi 1'}},
   {kind:'timeline',steps:[{actor:0},{delay:0.3},{actor:0},{delay:0.3},{actor:1}],expect:{Ngưỡng:2,Nay:2,Dài:2,Trước:2,fourthX:70,say:'Chuỗi 2'}},
   {kind:'timeline',steps:[{actor:2},{actor:0},{delay:1.4},{actor:1}],expect:{Ngưỡng:1,Nay:1,Dài:1,Trước:2,fourthX:70,say:'Chuỗi 1'}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='>'&&Array.isArray(r[1])&&r[1][1]==='Nghỉ'),kind:'condition',wrong:['<',['var','Nghỉ'],['var','Ngưỡng']]}),
  criteria:['Bấm luân phiên hai bông, đo khoảng cách thật','Nghỉ đủ ngắn nối chuỗi; quá ngưỡng thì về 1','Không tính bấm lặp cùng bông, lưu kỷ lục dài nhất','Vòng hoa liên tục · đảo ngưỡng','Đổi lớn hơn thành nhỏ hơn.'],hint:'Đảo ngưỡng:Đổi > thành <.'
 },
 S394:{
  vars:['Ngã','Sai','Đúng','Về','Cờ','Thu','Chọn'],hiddenVars:['Chọn'],lists:{Đường:[1,2,1,2,1],Lối:[],Dãy:[]},visibleLists:{Dãy:[385,5,90,178]},printCompact:true,
  positions:[[-130,10],[70,-120],[-130,-100],[175,-45],[0,95]],
  guide:'Thẻ số là rẽ trái (1), Đồng hồ là rẽ phải (2). Thỏ đi năm ngã; đường đúng 1,2,1,2,1. Mỗi lần rẽ sai ghi số ngã vào Dãy. Bấm Rùa để quay về khi đi đủ năm ngã. Bấm Thỏ để lùi từng ngã. Cờ chỉ hiện ở ngã đã sai, phải bấm Cờ trước khi lùi tiếp; hết đường thì đếm số cờ đã thu.',
  scripts:[
   [0,['flag'],['set','Ngã',0],['set','Sai',0],['set','Đúng',0],['set','Thu',0],['set','Về',0],['set','Cờ',0],['wipe','Lối'],['wipe','Dãy'],['go',-130,10],['say','Chọn lối']],
   [2,['click'],['set','Chọn',1],['send','Đi']],
   [3,['click'],['set','Chọn',2],['send','Đi']],
   [0,['receive','Đi'],['if',['=',['var','Về'],0],[['if',['<',['var','Ngã'],5],[['add','Ngã',1],['push',['var','Chọn'],'Lối'],['either',['=',['var','Chọn'],['item',['var','Ngã'],'Đường']],[['add','Đúng',1]],[['add','Sai',1],['push',['var','Ngã'],'Dãy']]],['go',['-', ['×',50,['var','Ngã']],130],['×',35,['-', ['×',2,['var','Chọn']],3]]],['say',['join','Ngã ',['var','Ngã']]]]]]]],
   [1,['click'],['if',['=',['var','Về'],0],[['if',['=',['var','Ngã'],5],[['set','Về',1],['set','Ngã',6],['send','Lùi']]]]]],
   [0,['click'],['if',['=',['var','Về'],1],[['either',['=',['var','Cờ'],1],[['say','Nhặt cờ']],[['send','Lùi']]]]]],
   [0,['receive','Lùi'],['if',['>',['var','Ngã'],0],[['add','Ngã',-1],['go',['-', ['×',50,['var','Ngã']],130],10],['set','Cờ',0],['if',['>',['var','Ngã'],0],[['if',['not',['=',['item',['var','Ngã'],'Lối'],['item',['var','Ngã'],'Đường']]],[['set','Cờ',1]]]]],['send','Hiện'],['either',['=',['var','Ngã'],0],[['set','Về',2],['say',['join','Cờ ',['var','Thu']]]],[['say',['join','Về ',['var','Ngã']]]]]]]],
   [4,['flag'],['hide']],
   [4,['receive','Hiện'],['either',['=',['var','Cờ'],1],[['go',['-', ['×',50,['var','Ngã']],130],95],['show']],[['hide']]]],
   [4,['click'],['if',['=',['var','Cờ'],1],[['add','Thu',1],['set','Cờ',0],['hide']]]]
  ],
  gestures:[
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:2},{actor:2},{actor:1},{actor:0},{actor:4},{actor:0},{actor:0},{actor:4},{actor:0},{actor:0}],expect:{Ngã:0,Sai:2,Đúng:3,Về:2,Cờ:0,Thu:2,list:'2,4',x:-130,say:'Cờ 2',fifthVisible:0}},
   {kind:'clicks',steps:[{actor:2},{actor:3},{actor:2},{actor:3},{actor:2},{actor:1},{actor:0},{actor:0},{actor:0},{actor:0},{actor:0}],expect:{Ngã:0,Sai:0,Đúng:5,Về:2,Cờ:0,Thu:0,list:'',x:-130,say:'Cờ 0',fifthVisible:0}},
   {kind:'clicks',steps:[{actor:2},{actor:2},{actor:2},{actor:2},{actor:2},{actor:1},{actor:0},{actor:0}],expect:{Ngã:4,Sai:2,Đúng:3,Về:1,Cờ:1,Thu:0,list:'2,4',x:70,say:'Nhặt cờ',fifthVisible:1}}
  ],
  bug:s=>({path:findPath(s,r=>r[0]==='add'&&r[1]==='Thu'),kind:'variable',wrong:['add','Thu',0]}),
  criteria:['Chọn thực từng ngã trên đường đi và ghi lại ngã sai','Lượt về chỉ hiện cờ ở ngã đã rẽ sai','Bấm cờ mới được lùi tiếp, cuối đường đếm đủ','Cung đường về · quên đếm cờ','Đổi cộng Thu 1 thành 0.'],hint:'Quên đếm cờ:Đổi Thu cộng 1 thành 0.'
 }
});

// Checkpoint 5: the planned measuring, data and routing mechanisms.
{
const V=n=>['var',n], E=(a,b)=>['=',a,b], L=(a,b)=>['<',a,b], G=(a,b)=>['>',a,b], A=(a,b)=>['+',a,b], M=(a,b)=>['-',a,b], X=(a,b)=>['×',a,b], abs=a=>['math','abs',a], J=(a,b)=>['join',a,b], S=(n,v)=>['set',n,v], C=(n,v)=>['add',n,v], I=(i,l)=>['item',i,l], H=(actor)=>({actor}), T=(steps,expect)=>({kind:'timeline',steps,expect}), K=(actors,expect)=>({kind:'clicks',steps:actors.map(H),expect});
Object.assign(fixesD,{
 S412:{
  vars:['Trọn','Còn'],hiddenVars:[],positions:[[-100,95],[100,95],[-117.5,-20],[-20,-50]],sizes:[32,32,46.875,125],
  guide:'Bàn dài 10 đơn vị. Bấm Thước (một gang dài 3) để đặt thêm một gang liền cạnh bàn. Mỗi lần thước dịch 45 pixel, số gang trọn tăng 1, phần còn giảm 3. Khi còn ít hơn 3 thì không đặt thêm. Cờ xanh đo lại.',
  scripts:[
   [2,['flag'],S('Trọn',0),S('Còn',10),['go',-117.5,-20]],
   [2,['click'],['if',G(V('Còn'),2),[C('Trọn',1),C('Còn',-3),['dx',45]]]],
   [0,['click'],['say','Bàn 10']],
   [1,['click'],['say','Gang 3']]
  ],
  gestures:[K([2,2,2],{Trọn:3,Còn:1,thirdX:17.5}),K([2,2],{Trọn:2,Còn:4,thirdX:-27.5}),K([2,2,2,2],{Trọn:3,Còn:1,thirdX:17.5})],
  bug:s=>({path:findPath(s,r=>r[0]==='add'&&r[1]==='Còn'),kind:'variable',wrong:C('Còn',-2)}),
  criteria:['Đặt một gang thực bằng mỗi lần bấm Thước','Thước dịch dọc cạnh bàn, đếm chính xác gang và phần dư','Không đặt thêm gang khi còn dưới 3','Một gang tay · bớt sai độ dài','Trừ 2 thay vì 3.'],hint:'Bớt sai độ dài:Đổi Còn trừ 3 thành trừ 2.'
 },
 S419:{
  vars:['Giọt','Giờ','Trời'],hiddenVars:[],positions:[[-65,80],[115,-45],[0,-35]],
  guide:'Bấm Giọt nước trước khi phơi để đổi 3/5 giọt. Bấm Mặt Trời: mỗi nửa giây mô phỏng một giờ, mất đúng một giọt. Bộ đếm giọt giảm dần; giọt ẩn và lá đổi dáng khi hết giọt. Cờ xanh làm lại.',
  scripts:[
   [0,['flag'],S('Giọt',3),S('Giờ',0),S('Trời',0)],
   [2,['click'],['if',E(V('Trời'),0),[S('Giọt',M(8,V('Giọt')))]]],
   [0,['click'],['if',E(V('Trời'),0),[S('Trời',1),['repeat',V('Giọt'),[['wait',0.5],C('Giờ',1),C('Giọt',-1)]],['send','Khô']]]],
   [2,['flag'],['show']],
   [2,['receive','Khô'],['hide']],
   [1,['flag'],['wear','Một']],
   [1,['receive','Khô'],['wear','Hai'],['say',J('Khô ',V('Giờ'))]]
  ],
  gestures:[T([H(0),{delay:2.4}],{Giọt:0,Giờ:3,otherWear:2,say:'Khô 3'}),T([H(2),H(0),{delay:3.3}],{Giọt:0,Giờ:5,otherWear:2,say:'Khô 5'}),T([H(2)],{Giọt:5,Giờ:0,Trời:0,otherWear:1})],
  bug:s=>({path:findPath(s,r=>r[0]==='add'&&r[1]==='Giọt'),kind:'variable',wrong:C('Giọt',0)}),
  criteria:['Chọn 3 hoặc 5 giọt trước khi bật nắng','Mỗi nhịp mới giảm một giọt và tăng một giờ','Đổi dáng lá, báo đúng giờ khi hết giọt','Ngày khô · quên bay hơi','Giọt không giảm mỗi giờ.'],hint:'Quên bay hơi:Đổi -1 thành 0.'
 },
 S426:{
  vars:['Trái','Phải','Đôi','A','B'],hiddenVars:[],positions:[[-90,80],[60,80],[0,-65]],lists:{Dãy:[]},visibleLists:{Dãy:[335,130,140,145]},
  guide:'Bấm Bạn nhỏ để chia một quả sang trái, Bạn đồng hành chia sang phải, tối đa 6 quả. Bấm Quả để ghép từng đôi đối diện, bảng Dãy ghi từng đôi. Phần A/B còn lại chỉ bên nhiều hơn; chia thêm rồi ghép lại được.',
  scripts:[
   [0,['flag'],S('Trái',0),S('Phải',0),S('Đôi',0),S('A',0),S('B',0),['wipe','Dãy']],
   [0,['click'],['if',L(A(V('Trái'),V('Phải')),6),[C('Trái',1)]]],
   [1,['click'],['if',L(A(V('Trái'),V('Phải')),6),[C('Phải',1)]]],
   [2,['click'],S('A',V('Trái')),S('B',V('Phải')),S('Đôi',0),['wipe','Dãy'],['until',['hoặc',E(V('A'),0),E(V('B'),0)],[C('A',-1),C('B',-1),C('Đôi',1),['push','● — ●','Dãy']]],['either',G(V('A'),0),[['say',J('Trái ',V('A'))]],[['either',G(V('B'),0),[['say',J('Phải ',V('B'))]],[['say','Đều']]]]]]
  ],
  gestures:[T([H(0),H(0),H(0),H(1),H(1),H(2),{delay:0.6}],{Trái:3,Phải:2,A:1,B:0,Đôi:2,list:'● — ●,● — ●',say:'Trái 1'}),T([H(0),H(1),H(1),H(1),H(2),{delay:0.6}],{Trái:1,Phải:3,A:0,B:2,Đôi:1,say:'Phải 2'}),T([H(0),H(1),H(2),{delay:0.5}],{A:0,B:0,Đôi:1,say:'Đều'})],
  bug:s=>({path:findPath(s,r=>r[0]==='add'&&r[1]==='A'),kind:'variable',wrong:C('A',0)}),
  criteria:['Từng lần bấm chia một quả về một bên','Ghép đến khi một bên hết; mỗi đôi có hai quả','Đọc quả lẻ, đúng ba trường hợp trái/phải/đều','Bên nào nhiều · quên lấy quả trái','Không trừ A khi ghép.'],hint:'Quên lấy quả trái:Đổi A trừ 1 thành 0.'
 },
 S434:{
  vars:['Ô','A','B','CaoA','CaoB','Chênh','Kéo'],hiddenVars:['Kéo'],positions:[[160,-100],[0,-110],[-10,130],[130,130]],pen:true,printCompact:true,
  guide:'Bấm Đồng hồ để chọn mỗi ô 1 hay 2 bạn. Kéo Thẻ số từ trên xuống vùng trái (cột A) hoặc phải (cột B); thả ở y dưới 0 chọn 3 ô, y từ 0 trở lên chọn 5 ô. Hai cột cùng gốc y=-65; Bút vẽ dựng lại và ghi chênh số bạn. Kéo lại để đổi dữ liệu.',
  scripts:[
   [0,['flag'],S('Ô',1),S('A',0),S('B',0),S('CaoA',0),S('CaoB',0),S('Chênh',0)],
   [3,['click'],S('Ô',M(3,V('Ô'))),['send','Vẽ']],
   [2,['flag'],['go',-10,130],['loop',[['waitFor',['pressed']],['if',L(['distance','_mouse_'],28),[['until',['not',['pressed']],[['go',['mx'],['my']]]],['either',L(['height'],0),[S('Kéo',3)],[S('Kéo',5)]],['either',L(['pos'],0),[S('A',V('Kéo'))],[S('B',V('Kéo'))]],['go',-10,130],['send','Vẽ']]],['waitFor',['not',['pressed']]]]]],
   [1,['receive','Vẽ'],['clear'],['up'],['width',4],['go',-85,-65],['down'],['go',85,-65],['up'],['width',25],S('CaoA',X(V('A'),V('Ô'))),S('CaoB',X(V('B'),V('Ô'))),['go',-55,-65],['if',G(V('A'),0),[['down'],['dy',X(V('A'),22)],['up']]],['go',55,-65],['if',G(V('B'),0),[['down'],['dy',X(V('B'),22)],['up']]],['go',0,-110],S('Chênh',abs(M(V('CaoA'),V('CaoB'))))]
  ],
  gestures:[T([{drag:[[-10,130],[-60,30],[-65,-25]]},{drag:[[-10,130],[60,60],[65,25]]},{delay:0.4}],{Ô:1,A:3,B:5,CaoA:3,CaoB:5,Chênh:2,lines:3}),T([H(3),{drag:[[-10,130],[-65,60],[-65,25]]},{drag:[[-10,130],[65,20],[65,-25]]},{delay:0.4}],{Ô:2,A:5,B:3,CaoA:10,CaoB:6,Chênh:4,lines:3}),T([{drag:[[-10,130],[-65,30],[-65,-25]]},{drag:[[-10,130],[65,30],[65,-25]]},{delay:0.4}],{A:3,B:3,Chênh:0,lines:3})],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Chênh'&&Array.isArray(r[2])),kind:'variable',wrong:S('Chênh',0)}),
  criteria:['Thẻ số theo chuột thật; đặt dữ liệu cột trái/phải','Hai cột có vạch gốc chung, số bạn tính theo ô đã chọn','Chênh tuyệt đối đúng cả hai thứ tự và bằng nhau','Cột cao thấp · bỏ tính chênh','Đặt Chênh bằng 0.'],hint:'Bỏ tính chênh:Đổi phép hiệu tuyệt đối thành 0.'
 },
 S444:{
  vars:['Rộng','Kẹt','Ghế','i','Hàng','BX','BY','Bán','Chặn'],hiddenVars:['i','Hàng','BX','BY','Bán','Chặn'],positions:[[160,-120],[-110,-100],[-125,-10],[145,125],[0,105]],sizes:[34,36,40,45,50],pen:true,lists:{Dãy:[],Hàng:[-60,0,60]},visibleLists:{Dãy:[344,70,130,130]},printCompact:true,
  guide:'Ba dãy ghế có lối ngang từ cửa bên trái, tại y=-60,0,60. Kéo Bàn đến vị trí muốn thử (giới hạn x từ -20 đến 40 để chừa hành lang dọc), bấm Thước đổi ngang 60/120 pixel. Bấm Bạn nhỏ kiểm sơ đồ: bàn chắn lối nếu chạm đường ngang (x từ -100 đến 100). Rô-bốt vẽ các lối còn thông; bảng Dãy chỉ số dãy bị chặn và mỗi dãy 3 ghế. Kéo/đổi cỡ rồi kiểm lại.',
  scripts:[
   [0,['flag'],S('Rộng',60),S('Kẹt',0),S('Ghế',0),S('BX',0),S('BY',105),['wipe','Dãy']],
   [4,['flag'],['go',0,105],['size',50],['loop',[['waitFor',['pressed']],['if',L(abs(M(['mx'],['pos'])),35),[['if',L(abs(M(['my'],['height'])),24),[['until',['not',['pressed']],[['go',['mx'],['my']]]],['if',L(['pos'],-20),[['x',-20]]],['if',G(['pos'],40),[['x',40]]],S('BX',['pos']),S('BY',['height'])]]]],['waitFor',['not',['pressed']]]]]],
   [3,['click'],S('Rộng',M(180,V('Rộng'))),['send','Cỡ']],
   [4,['receive','Cỡ'],['size',['/',V('Rộng'),1.2]]],
   [0,['click'],S('Bán',['/',V('Rộng'),2]),S('Kẹt',0),['wipe','Dãy'],['send','Kiểm'],S('Ghế',X(V('Kẹt'),3))],
   [1,['receive','Kiểm'],['clear'],['up'],['width',4],['go',-125,-10],['down'],['go',-100,-10],['go',-100,-60],['go',-100,60],['up'],S('i',0),['repeat',3,[C('i',1),S('Hàng',I(V('i'),'Hàng')),S('Chặn',0),['if',L(abs(M(V('BY'),V('Hàng'))),X(V('Rộng'),['/',32,120])),[['if',L(abs(V('BX')),A(100,V('Bán'))),[S('Chặn',1)]]]],['either',E(V('Chặn'),1),[C('Kẹt',1),['push',V('i'),'Dãy']],[['go',-100,V('Hàng')],['down'],['go',100,V('Hàng')],['up']]]]],['go',-110,-100]]
  ],
  gestures:[T([{drag:[[0,105],[0,30],[0,0]]},H(0),{delay:0.5}],{Rộng:60,BX:0,BY:0,Kẹt:1,Ghế:3,list:'2',lines:5}),T([H(3),{drag:[[0,105],[-10,70],[0,30]]},H(0),{delay:0.5}],{Rộng:120,Kẹt:2,Ghế:6,list:'2,3',lines:4}),T([{drag:[[0,105],[20,110],[35,120]]},H(0),{delay:0.5}],{Rộng:60,BX:35,BY:120,Kẹt:0,Ghế:0,list:'',lines:6})],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Chặn'&&r[2]===1),kind:'variable',wrong:S('Chặn',0)}),
  criteria:['Kéo bàn đến chỗ thực, đổi cỡ bằng thước','Kiểm cả ba lối ngang dựa vào vị trí và kích thước bàn','Vẽ lối còn thông, liệt kê dãy tắc và đếm ghế','Bản đồ lớp · bỏ chặn','Luôn coi lối thông.'],hint:'Bỏ chặn:Đổi Chặn 1 thành 0.'
 },
 S462:{
  vars:['Bước','Vượt'],hiddenVars:[],positions:[[-100,-20],[105,85],[20,-20]],
  guide:'Bấm cờ xanh. Thỏ từ x=-100 đi bốn bước, mỗi bước 35 pixel. Rùa đếm từng bước. Vạch ở x=20. Đọc độ vượt sau bước cuối. Cờ xanh bắt đầu lại.',
  scripts:[
   [0,['flag'],S('Bước',0),S('Vượt',0),['go',-100,-20],['wait',1.2],['repeat',4,[['dx',35],['send','Đếm'],['wait',0.6]]],S('Vượt',M(['pos'],20))],
   [1,['receive','Đếm'],C('Bước',1)],
   [2,['flag']]
  ],
  gestures:[T([{delay:4.1}],{Bước:4,Vượt:20,x:40}),T([{waitVar:{Bước:2}}],{Bước:2,Vượt:0,x:-30}),T([{waitVar:{Bước:1}}],{Bước:1,Vượt:0,x:-65})],
  bug:s=>({path:findPath(s,r=>r[0]==='dx'&&r[1]===35),kind:'variable',wrong:['dx',30]}),
  criteria:['Cờ xanh thực hiện từng bước dịch chuyển','Rùa đếm đúng bốn bước, cả ở giữa lượt','Tính vượt từ tọa độ cuối trừ tọa độ vạch','Chạm đích · bước ngắn','Đổi mỗi bước 35 thành 30.'],hint:'Bước ngắn:Đổi 35 thành 30.'
 },
 S472:{
  vars:['QuảNặng','A','B','Mới'],hiddenVars:[],positions:[[-65,-25],[120,-25],[0,75]],layers:[2,1,3],
  guide:'Hai giỏ đang nặng 8 và 3. Bấm Quả để đổi khối lượng 2/4/6; bấm Giỏ sao thử chuyển. A/B hiện số cân thử. Quả dịch qua bên Bạn nhỏ chỉ khi độ lệch mới nhỏ hơn 5. Nếu không, quả trở lại giỏ cũ. Bấm cờ xanh thử lại.',
  scripts:[
   [0,['flag'],S('A',8),S('B',3),S('QuảNặng',2),S('Mới',5)],
   [2,['flag'],['go',0,75]],
   [2,['click'],S('QuảNặng',A(2,['mod',V('QuảNặng'),6])),['go',0,75]],
   [0,['click'],S('A',M(8,V('QuảNặng'))),S('B',A(3,V('QuảNặng'))),S('Mới',abs(M(V('A'),V('B')))),['send','Cân']],
   [2,['receive','Cân'],['either',L(V('Mới'),5),[['go',120,5]],[['go',-65,5]]]]
  ],
  gestures:[K([0],{QuảNặng:2,A:6,B:5,Mới:1,thirdX:120}),K([2,0],{QuảNặng:4,A:4,B:7,Mới:3,thirdX:120}),K([2,2,0],{QuảNặng:6,A:2,B:9,Mới:7,thirdX:-65})],
  bug:s=>({path:findPath(s,r=>r[0]==='<'&&Array.isArray(r[1])&&r[1][1]==='Mới'),kind:'condition',wrong:G(V('Mới'),5)}),
  criteria:['Chọn quả nặng 2/4/6 bằng click thật','Tính độ lệch giả định khi chuyển quả','Chỉ chuyển quả thật nếu lệch nhỏ hơn ban đầu','Giỏ nhẹ hơn · chọn ngược','Đổi nhỏ hơn thành lớn hơn.'],hint:'Chọn ngược:Đổi < thành >.'
 },
 S482:{
  vars:['Mở','ChờT','Vòng','Tổng','Chọn'],hiddenVars:[],positions:[[-120,-60],[-75,95],[100,95]],
  guide:'Bấm Xe nhỏ đổi giờ mở chắn 4 hoặc 8. Đến chắn ở giờ 2, đi nốt 4 giờ; đường vòng mất 10 giờ. Bấm Rô-bốt chọn chờ, hoặc Mốc vàng chọn đi vòng. Xe chạy theo đúng lựa chọn; đọc Tổng và so ChờT/Vòng; cờ xanh thử tuyến khác, có trường hợp chờ tốt hơn, có trường hợp vòng tốt hơn.',
  scripts:[
   [0,['flag'],S('Mở',4),S('Vòng',10),S('ChờT',8),S('Tổng',0),S('Chọn',0),['go',-120,-60]],
   [0,['click'],['if',E(V('Chọn'),0),[S('Mở',M(12,V('Mở'))),S('ChờT',A(V('Mở'),4))]]],
   [1,['click'],['if',E(V('Chọn'),0),[S('Chọn',1),['send','Tuyến']]]],
   [2,['click'],['if',E(V('Chọn'),0),[S('Chọn',2),['send','Tuyến']]]],
   [0,['receive','Tuyến'],['either',E(V('Chọn'),1),[['glide',0.3,-30,-60],['wait',['/',M(V('Mở'),2),5]],['glide',0.3,120,-60],S('Tổng',V('ChờT'))], [['glide',0.3,-30,20],['glide',0.3,80,20],['glide',0.3,120,-60],S('Tổng',V('Vòng'))]],['either',G(V('ChờT'),V('Vòng')),[['say','Vòng nhanh hơn']],[['say','Chờ nhanh hơn']]]]
  ],
  gestures:[T([H(1),{delay:1.5}],{Mở:4,ChờT:8,Tổng:8,Chọn:1,x:120,say:'Chờ nhanh hơn'}),T([H(2),{delay:1.5}],{Mở:4,Tổng:10,Chọn:2,x:120,say:'Chờ nhanh hơn'}),T([H(0),H(2),{delay:1.5}],{Mở:8,ChờT:12,Tổng:10,Chọn:2,x:120,say:'Vòng nhanh hơn'}),T([H(0),H(1),{delay:2.7}],{Mở:8,ChờT:12,Tổng:12,Chọn:1,x:120,say:'Vòng nhanh hơn'})],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Tổng'&&Array.isArray(r[2])&&r[2][1]==='ChờT'),kind:'variable',wrong:S('Tổng',6)}),
  criteria:['Chọn được giờ mở và tuyến chờ/vòng độc lập','Xe đi thật từng tuyến; thời gian chờ tính từ lúc đến chắn','So tổng thời gian với tuyến kia, chọn tốt ở từng trường hợp','Đường có chắn · quên thời gian chờ','Tổng chỉ gồm thời gian chạy.'],hint:'Quên thời gian chờ:Đổi Tổng thành Đi.'
 },
 S491:{
  vars:['Giới','Nay','Dài','Đầu','i','Sóng'],hiddenVars:['i'],lists:{Dãy:[1,4,2,1,1,5,1,1]},visibleLists:{Dãy:[350,8,125,245]},positions:[[-65,-60],[120,-125],[30,105],[-35,70]],printCompact:true,
  guide:'Đồng hồ chọn giới hạn 1/2/4, mặc định 2. Bấm Thuyền: đọc 8 lần đo trong Dãy; mỗi giá trị ≤ Giới nối tiếp chuỗi, lớn hơn thì ngắt. Chỉ cập nhật Dài và Đầu khi tìm thấy chuỗi dài hơn; nếu bằng nhau giữ đoạn đầu tiên. Cá đổi dáng theo nhịp sóng.',
  scripts:[
   [0,['flag'],S('Giới',2),S('Nay',0),S('Dài',0),S('Đầu',0),['go',-65,-60]],
   [2,['click'],['either',E(V('Giới'),4),[S('Giới',1)],[S('Giới',X(V('Giới'),2))]]],
   [0,['click'],S('i',0),S('Nay',0),S('Dài',0),S('Đầu',0),['repeat',['length','Dãy'],[C('i',1),S('Sóng',I(V('i'),'Dãy')),['either',G(V('Sóng'),V('Giới')),[S('Nay',0),['send','Gợn']],[C('Nay',1),['send','Êm'],['if',G(V('Nay'),V('Dài')),[S('Dài',V('Nay')),S('Đầu',A(M(V('i'),V('Nay')),1))]]]],['go',M(X(25,V('i')),130),M(70,X(12,V('Sóng')))],['wait',0.12]]],['go',-65,-60],['say',J(J('Đầu ',V('Đầu')),J(' dài ',V('Dài')))]],
   [1,['flag'],['wear','Một']],
   [1,['receive','Êm'],['wear','Hai']],
   [1,['receive','Gợn'],['wear','Một']]
  ],
  gestures:[T([H(0),{delay:2.5}],{Giới:2,Dài:3,Đầu:3,Nay:2,say:'Đầu 3 dài 3'}),T([H(2),H(0),{delay:2.5}],{Giới:4,Dài:5,Đầu:1,Nay:2,say:'Đầu 1 dài 5'}),T([H(2),H(2),H(0),{delay:2.5}],{Giới:1,Dài:2,Đầu:4,Nay:2,say:'Đầu 4 dài 2'})],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Đầu'&&Array.isArray(r[2])),kind:'variable',wrong:S('Đầu',V('i'))}),
  criteria:['Chọn ngưỡng 1/2/4, đọc từng giá trị danh sách','Chuỗi qua ngưỡng bị ngắt; sóng bằng ngưỡng vẫn êm','Giữ đúng cả độ dài và vị trí đầu chuỗi dài nhất','Sóng êm · lưu điểm cuối','Lưu i thay cho i - Nay + 1.'],hint:'Lưu điểm cuối:Đổi Đầu thành i.'
 },
 S498:{
  vars:['Giờ','Còn','Điểm','Báo','Chọn','Đích','KháchN','Hạn','Tới','i','Trùng','Bận'],hiddenVars:['Chọn','Đích','KháchN','Hạn','Tới','i','Trùng','Bận'],positions:[[-120,-115],[-120,-30],[0,125],[-80,125],[90,125]],lists:{Dãy:[],Đón:[],Chỗ:[2,1,2],Vị:[-80,-20,40],Hạn:[6,6,10]},visibleLists:{Dãy:[330,90,145,165]},printCompact:true,
  guide:'Xe có 4 ghế, xuất phát x=-120 lúc giờ 0. Chọn Đồng hồ (điểm 1: 2 khách, x=-80, hạn 6), Thẻ số (điểm 2: 1 khách, x=-20, hạn 6), Trạm nghỉ (điểm 3: 2 khách, x=40, hạn 10). Mỗi 20 pixel mất 1 giờ. Tính giờ tới từ vị trí xe hiện tại; chỉ đón nếu không trễ/đủ ghế/chưa đón. Dãy ghi điểm, giờ và ghế còn. Thử nhiều thứ tự.',
  scripts:[
   [0,['flag'],S('Giờ',0),S('Còn',4),S('Điểm',0),S('Báo','Chọn điểm'),S('Bận',0),['wipe','Dãy'],['wipe','Đón']],
   [1,['flag'],['go',-120,-30]],
   [2,['click'],['if',E(V('Bận'),0),[S('Chọn',1),['together','Xét']]]],
   [3,['click'],['if',E(V('Bận'),0),[S('Chọn',2),['together','Xét']]]],
   [4,['click'],['if',E(V('Bận'),0),[S('Chọn',3),['together','Xét']]]],
   [1,['receive','Xét'],['if',E(V('Bận'),0),[S('Bận',1),S('Đích',I(V('Chọn'),'Vị')),S('KháchN',I(V('Chọn'),'Chỗ')),S('Hạn',I(V('Chọn'),'Hạn')),S('Tới',A(V('Giờ'),['/',abs(M(V('Đích'),['pos'])),20])),S('Trùng',0),S('i',0),['repeat',['length','Đón'],[C('i',1),['if',E(I(V('i'),'Đón'),V('Chọn')),[S('Trùng',1)]]]],['either',E(V('Trùng'),1),[S('Báo','Đã đón')],[['either',G(V('KháchN'),V('Còn')),[S('Báo','Hết ghế')],[['either',G(V('Tới'),V('Hạn')),[S('Báo','Trễ giờ')],[['glide',0.4,V('Đích'),-30],S('Giờ',V('Tới')),C('Còn',M(0,V('KháchN'))),S('Điểm',V('Chọn')),['push',V('Chọn'),'Đón'],['push',J(J(J(J('P',V('Chọn')),' giờ '),V('Giờ')),J(' ghế ',V('Còn'))),'Dãy'],S('Báo',J('Còn ',V('Còn')))]]]]]],S('Bận',0)]]]
  ],
  gestures:[T([H(2),{delay:0.8},H(4),{delay:0.8}],{Giờ:8,Còn:0,Điểm:3,other:40,list:'P1 giờ 2 ghế 2,P3 giờ 8 ghế 0',Báo:'Còn 0'}),T([H(3),{delay:0.8},H(2),{delay:0.8}],{Giờ:5,Còn:3,Điểm:2,other:-20,list:'P2 giờ 5 ghế 3',Báo:'Trễ giờ'}),T([H(2),{delay:0.8},H(2),{delay:0.8}],{Giờ:2,Còn:2,Điểm:1,other:-80,Báo:'Đã đón'}),T([H(2),{delay:0.8},H(4),{delay:0.8},H(3),{delay:0.5}],{Giờ:8,Còn:0,Điểm:3,Báo:'Hết ghế'})],
  bug:s=>({path:findPath(s,r=>r[0]==='set'&&r[1]==='Tới'),kind:'variable',wrong:S('Tới',V('Giờ'))}),
  criteria:['Chọn từng điểm đón thay đổi thứ tự tuyến','Tính giờ tới theo vị trí hiện tại, không đón khi trễ/thiếu ghế hoặc lặp','Xe tới đúng điểm được chấp nhận, bảng ghi giờ và ghế còn','Xe đưa đón · quên thời gian đi','Giờ tới không cộng quãng đường.'],hint:'Quên thời gian đi:Đổi Tới thành Giờ.'
 }
});
}

for (const lesson of lessons) if (fixesD[lesson.id]) {
 Object.assign(lesson, fixesD[lesson.id]);
 lesson.expect = lesson.gestures[0].expect;
 console.log('D count',lesson.id,blockCount(lesson.scripts));
}

emit();
