const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  crypto = require('node:crypto');
const VM = require('scratch-vm'),
  { ScratchStorage } = require('scratch-storage'),
  Zip = require('jszip');
process.chdir(__dirname);
if (!process.env.DEBUG_TEST) require('minilog').disable();
const read = (f) => fs.readFileSync(f, 'utf8');
const load = (f) => require('node:vm').runInThisContext(read(f), { filename: f });
for (const f of [
  'zip.js',
  'generator.js',
  'do-hoa/pixar3d/vat-the/index.js',
  'art.js',
  'catalog.js',
  'criteria.js',
  'dot2.js',
  'dot3.js',
])
  load(f);
const expectedExpansion=JSON.parse(read('tests/expected-expansions.json'));
assert.deepEqual(Object.fromEntries([...new Set(catalog.filter(p=>p.batch>2).map(p=>p.batch))].map(b=>[b,catalog.filter(p=>p.batch===b).map(p=>p.id).sort()])),expectedExpansion);
const pilot = new Set('S002 S059 S102 S152 S207 S253 S305 S352 S410 S460'.split(' '));
const plan = read('KE_HOACH_500.md')
  .split('\n')
  .filter((s) => s.startsWith('| S'))
  .map((row) =>
    row
      .split('|')
      .slice(1, -1)
      .map((s) => s.trim()),
  );
assert.equal(plan.length, 500);
assert.equal(new Set(plan.map((r) => r[1])).size, 500);
for (let i = 0; i < 500; i++) {
  const row = plan[i];
  assert(row.length === 10 && row.every(Boolean));
  assert.equal(row[0], 'S' + String(i + 1).padStart(3, '0'));
  assert.equal(+row[2], Math.floor(i / 50) + 1);
}
for (let i = 0; i < 10; i++)
  assert.deepEqual(
    [1, 2, 3, 4, 5].map((l) => plan.filter((r) => +r[2] === i + 1 && +r[3] === l).length),
    [10, 10, 12, 10, 8],
  );
// Dò mã trong bảng vật thể và đối chiếu cả tệp nhúng lẫn các SVG gốc.
const inventory = read('do-hoa/NHU_CAU_VAT_THE.md')
  .split('\n')
  .filter((line) => /^\| [a-z]/.test(line))
  .map((line) =>
    line
      .split('|')
      .slice(1, -1)
      .map((v) => v.trim()),
  );
const existing = inventory.filter((row) => row.length === 8);
const temporary = inventory.filter((r) => r.length === 7);
assert.equal(temporary.length, 51);
assert.equal(
  fs.readdirSync('do-hoa/pixar3d/dot-1').filter((f) => f.endsWith('.svg')).length,
  temporary.reduce((n, r) => n + r[4].split(' / ').length, 0),
);
assert.equal(Object.keys(objects).length, existing.length + temporary.length);
for (const [code, title, size, center, states, area, ids] of temporary) {
  const obj = objects['@' + code];
  assert.equal(obj.title, title);
  assert.equal(obj.poses.length, states.split(' / ').length);
  assert.equal(size, obj.w + '×' + obj.h);
  assert.equal(center, obj.w / 2 + ', ' + obj.h / 2);
  assert(area);
  assert.deepEqual(
    ids.split(', ').sort(),
    Object.keys(roundOne)
      .filter((id) => pixarArt[id][0].includes('@' + code))
      .sort(),
  );
}
assert.equal(Object.keys(roundOne).length, 80);
const forecast = inventory.filter((row) => row.length === 4);
assert.equal(existing.length, 19);
assert.equal(
  existing.reduce((n, r) => n + Number(r[6]), 0),
  22,
);
assert.equal(Object.values(objects).filter((o) => !o.title).length, existing.length);
for (const [code, o] of Object.entries(objects))
  if (o.title)
    o.poses.forEach((svg, i) =>
      assert.equal(read('do-hoa/pixar3d/dot-1/' + code.slice(1) + '-' + (i + 1) + '.svg').trim(), svg),
    );
if (typeof standIns !== 'undefined')
  for (const [code, o] of Object.entries(standIns))
    o.poses.forEach((svg, i) =>
      assert.equal(read('do-hoa/pixar3d/' + (o.dir || 'dot-2') + '/' + code.slice(1) + '-' + (i + 1) + '.svg').trim(), svg.trim(), code),
    );
for (const [id, , , size, center, , count, project] of existing) {
  const obj = objects['@' + id];
  assert(obj, id);
  assert.equal(obj.poses.length, +count);
  assert.equal(size, obj.w + '×' + obj.h);
  assert.equal(center, obj.w / 2 + ', ' + obj.h / 2);
  assert(pixarArt[project][0].includes('@' + id));
}
const roles = new Map(
  read('do-hoa/NHU_CAU_VAT_THE.md')
    .split('\n')
    .filter((line) => /^\| [^|]+ \| [a-z-]+ \|$/.test(line))
    .map((line) =>
      line
        .split('|')
        .slice(1, -1)
        .map((s) => s.trim()),
    ),
);
assert.equal(roles.size, 25);
for (const name of roles.values()) assert(fs.existsSync('do-hoa/pixar3d/nhan-vat/' + name + '.js'));
const plannedRows = plan.filter((_, i) => i % 50 >= 10);
for (const i of [4, 9]) {
  const normalized = plannedRows.map((row) => foldRule(row[i]));
  assert.equal(new Set(normalized).size, 400);
}
function foldRule(text) {
  return text.toLowerCase().replace(/\d+/g, '#').replace(/[.,!]/g, '').trim();
}
const refs = new Map();
for (const [id, , , , , cast, items] of plannedRows) {
  for (const name of cast.split(', ')) assert(roles.has(name.replace(/ [AB]$/, '')), id + ' ' + name);
  if (items === '—') continue;
  for (const name of items.split(', ')) {
    const match = name.match(/^(.+?) (?:\(([a-z-]+)\)|\[dự kiến ([a-z-]+)\])$/);
    assert(match, name);
    const code = match[2] || match[3];
    assert.equal(Boolean(objects['@' + code]), Boolean(match[2]), id + ' ' + code);
    if (!refs.has(code)) refs.set(code, []);
    refs.get(code).push(id);
    assert(
      forecast.some(([k, v]) => k === code && v === match[1]),
      name,
    );
  }
}
assert.equal(refs.size, forecast.length);
for (const [code, , state, list] of forecast) {
  assert.equal(state, objects['@' + code] ? 'Đã có' : 'Chưa có');
  assert.deepEqual(refs.get(code), list.split(', '));
}
assert.deepEqual(upgraded, pilot);
const firstIds = new Set('S001 S051 S101 S151 S201 S251 S301 S351 S401 S451'.split(' '));
assert.equal(completionBatch.size, 100);
for (const id of firstIds) {
  assert.equal(completionBatch.get(id), '1b', id);
  assert(!roundOne[id] && !pixarArt[id], id);
}
for (const id of pilot) assert.equal(completionBatch.get(id), 'sample', id);
for (const id of Object.keys(roundOne)) assert.equal(completionBatch.get(id), '1', id);

const spaceUsers = [];

const shapes = new Map(),
  frames = {},
  quiet = new Set();
function scan(text) {
  const words =
    text
      .normalize()
      .toLowerCase()
      .match(/[\p{L}\p{M}]+/gu) || [];
  const banned = 'đập hot game lậu ném trộm bắn'.split(' ');
  for (const w of words) assert(!banned.includes(w), w);
  assert.doesNotMatch(
    ' ' + words.join(' ') + ' ',
    / (sữa lỗi|chương chình|di chuyễn|kiễm tra|điều kiên|kích thướt|xữ lý|khối lênh|thữ thách|nhân vât|lập chình|trò trơi) /,
  );
}
async function inspect(bytes, p) {
  const zip = await Zip.loadAsync(bytes, { checkCRC32: true });
  const json = await zip.file('project.json').async('string');
  scan(json);
  const { targets } = JSON.parse(json);
  const stage = targets[0],
    shape = [];
  for (const t of targets) {
    if (prop(p, targets.indexOf(t) - 1))
      assert.equal(t.costumes.length, prop(p, targets.indexOf(t) - 1).poses.length);
    else {
      assert(t.costumes.length >= (p.n ? 2 : 1));
      if (p.n && !t.isStage)
        assert.deepEqual(
          t.costumes.map((a) => a.name),
          ['Một', 'Hai', 'Ba'],
        );
      if (p.n && t.isStage)
        assert.deepEqual(
          t.costumes.map((a) => a.name),
          ['Ngày', 'Đêm'],
        );
    }
    const procedures = Object.values(t.blocks).filter((b) => b.opcode === 'procedures_prototype');
    for (const proto of procedures) {
      for (const field of JSON.parse(proto.mutation.argumentids)) assert(proto.inputs[field]);
    }
    for (const a of [...t.costumes, ...t.sounds]) {
      const data = await zip.file(a.md5ext).async('nodebuffer');
      assert.equal(crypto.createHash('md5').update(data).digest('hex'), a.assetId);
      if (a.dataFormat === 'wav') {
        assert.equal(data.toString('ascii', 8, 12), 'WAVE');
        assert.equal(data.length, 44 + 2 * a.sampleCount);
        assert(data.slice(44).some((n) => n));
      } else assert.match(data.toString(), /^<svg.*<\/svg>$/s);
    }
    const seen = new Set();
    function visit(id, parent) {
      const b = t.blocks[id];
      assert(b && !seen.has(id), id);
      seen.add(id);
      assert.equal(b.parent, parent);
      shape.push(b.opcode);
      if (b.opcode === 'procedures_call') {
        const definition = procedures.find((d) => d.mutation.proccode === b.mutation.proccode);
        assert(definition);
        for (const field of JSON.parse(definition.mutation.argumentids)) assert(b.inputs[field]);
      }
      for (const [k, values] of Object.entries(b.fields)) {
        const [name, ref] = values;
        if (k === 'COSTUME') assert(t.costumes.some((a) => a.name === name));
        if (k === 'BACKDROP') assert(stage.costumes.some((a) => a.name === name));
        if (k === 'TOUCHINGOBJECTMENU' && !name.startsWith('_')) assert(targets.some((a) => a.name === name));
        if (k === 'VARIABLE') assert.equal(stage.variables[ref][0], name);
        if (k === 'LIST') assert.equal(stage.lists[ref][0], name);
        if (k === 'SOUND_MENU') assert(t.sounds.some((a) => a.name === name));
        if (k === 'BROADCAST_OPTION') assert.equal(stage.broadcasts[ref], name);
      }
      for (const [slot, [, value]] of Object.entries(b.inputs)) {
        shape.push(slot);
        if (slot === 'SOUND_MENU') assert.equal(t.blocks[value].opcode, 'sound_sounds_menu');
        if (typeof value === 'string') visit(value, id);
        else if (value[0] === 12) assert.equal(stage.variables[value[2]][0], value[1]);
      }
      if (b.next) visit(b.next, id);
    }
    for (const [id, b] of Object.entries(t.blocks))
      if (b.topLevel) {
        assert.match(b.opcode, /^(event_when|procedures_definition|control_start_as_clone)/);
        visit(id, null);
      }
    assert.equal(seen.size, Object.keys(t.blocks).length);
  }
  return { shape, targets };
}
async function run(p, bytes, capture = false, twice = false, starter = false) {
  const vm = new VM(),
    r = vm.runtime;
  vm.attachStorage(new ScratchStorage());
  if (p.n && p.index === 2) {
    r.audioEngine = { decodeSoundPlayer: async () => ({}) };
    await vm.extensionManager.loadExtensionURL('music');
    r.audioEngine = null;
  }
  await vm.loadProject(bytes);
  if (starter) {
    vm.quit();
    return;
  }
  const [stage, a, b] = r.targets;
  let notes = 0,
    maxList = 0;
  const proto = r._primitives.music_playNoteForBeats;
  if (proto)
    r._primitives.music_playNoteForBeats = (...args) => {
      if (!args[1].stackFrame.timer) notes++;
      return proto(...args);
    };
  const addToList = r._primitives.data_addtolist;
  r._primitives.data_addtolist = (...args) => {
    const result = addToList(...args);
    maxList = Math.max(maxList, stage.variables[listId('Dãy')]?.value.length || 0);
    return result;
  };
  const value = (name) => stage.variables[variableId(name)].value;
  let time = Date.now(),
    last = '',
    sounds = 0;
  const lines = [],
    lineStyles = [],
    log = [];
  const trueLineStyle = (Number(p.id.slice(1)) >= 151 && Number(p.id.slice(1)) <= 200) || ['S027','S050','S147','S179','S180','S181','S188','S189','S297','S196','S242'].includes(p.id);
  let awayMoves=0;
  if(p.id==='S296'){const f=r._primitives.motion_movesteps;r._primitives.motion_movesteps=(args,util)=>{if(/^Cá theo /.test(util.target.getName())&&Number(args.STEPS)===15)awayMoves++;return f(args,util);};}
  r.on('SAY', (_, type, s) => {
    if (s) {
      last = String(s);
      log.push(last);
    }
  });
  // Mô phỏng riêng kích thước trang phục, ghi nhận yêu cầu phát âm và nét vẽ.
  if (['S051','S401','S069','S085','S313'].includes(p.id))
    for(const idx of p.id==='S085'?[1,3,4]:[['S401','S313'].includes(p.id)?3:1])r.targets[idx].renderer = {
      getCurrentSkinSize: () => [80, 80],
      getFencedPositionOfDrawable: (_,xy)=>xy,
      updateDrawablePosition() {},updateDrawableVisible() {},updateDrawableSkinId() {},destroyDrawable(){},
      updateDrawableDirectionScale() {},
      updateDrawableEffect() {},
    };
  if (p.index === 2 || p.id === 'S002')
    a.sprite.soundBank = {
      playSound() {
        sounds++;
      },
      stopAllSounds() {},
      setEffects() {},
      stop() {},
    };
  for (const t of r.targets)
    t.getBoundsForBubble = () => ({ left: t.x - 25, right: t.x + 25, top: t.y + 25, bottom: t.y - 25 });
  if (p.index === 3 || lessons[p.id]?.pen || ['S381','S238','S414','S121','S197','S299','S098','S099','S137','S320','S368','S424','S066'].includes(p.id))
    r.renderer = {
      pick: () => null,
      createTextSkin: () => 1,
      updateTextSkin() {},
      getBoundsForBubble: () => ({ left: -20, right: 20, top: 20, bottom: -20 }),
      getNativeSize: () => [480, 360],
      getCurrentSkinSize: () => [40, 24],
      getFencedPositionOfDrawable:(_,xy)=>xy,
      getDrawableOrder:()=>0,setDrawableOrder:()=>0,
      updateDrawableVisible(){},updateDrawableEffect(){},updateDrawableDirectionScale(){},
      updateDrawablePosition() {},
      destroyDrawable() {},
      destroySkin() {},
      createPenSkin: () => 1,
      createDrawable: () => 1,
      updateDrawableSkinId() {},
      penPoint() {},
      penClear() {
        lines.length = 0; lineStyles.length = 0;
      },
      penLine(...args) {
        lines.push(args.slice(2));
        if (trueLineStyle) {
          const c = Array.from(args[1].color4f).slice(0,3).map(n=>Math.max(0,Math.min(255,Math.round(n*255))).toString(16).padStart(2,'0')).join('');
          lineStyles.push(['#'+c,args[1].diameter]);
        }
      },
      draw() {},
    };

  if(['S381','S238','S414','S121','S197','S299','S098','S099','S137','S320','S368','S424','S066'].includes(p.id)) for(const t of r.targets) t.renderer=r.renderer;
  // Đồng hồ ảo tăng 34 ms mỗi khung. Trong khung vẫn tăng nhẹ để bộ lập lịch có thể nhường lượt.
  const realNow = Date.now;
  Date.now = () => (time += 0.003);
  r.updateCurrentMSecs = () => {
    r.currentMSecs = time;
  };
  r.currentStepTime = 1;
  function tick(n = 1) {
    for (let i = 0; i < n; i++) {
      time += 34;
      r._step();
    }
  }
  function mouse(x, y = 0) {
    vm.postIOData('mouse', { isDown: true, canvasWidth: 480, canvasHeight: 360, x: x + 240, y: 180 - y });
    tick(5);
  }
  const lesson = lessons[p.id];
  const sprites = r.targets.slice(1);
  const [, , c, d, e, f] = sprites;
  // Geometry-only stub for VM without renderer. Real costume hitbox is tested in Scratch GUI.
  if(p.id==='S267') c.isTouchingObject = name => name==='Mầm cây' && Math.hypot(c.x-a.x,c.y-a.y)<35;
  if(p.id==='S312') c.isTouchingObject = name => name==='Giỏ sao' && Math.hypot(c.x-a.x,c.y-a.y)<35;
  const click = (t = a, n = 4) => {
    r.startHats('event_whenthisspriteclicked', null, t);
    tick(n);
  };
  const frame = () => ({
    back: stage.currentCostume,
    actors: r.targets
      .slice(1)
      .filter((t) => t.visible)
      .map((t) => [
        p.actors.indexOf(t.getName()),
        Math.round(t.x),
        Math.round(t.y),
        t.currentCostume,
        t.size,
        lesson.upright ? 0 : t.direction - 90,
        t.effects.color,
      ]),
    lines: lines.map((row) => row.map(Math.round)),
    ...(trueLineStyle ? {lineStyles: lineStyles.map(row=>row.slice())} : {}),
    note: p.id==='S146'||/^(Bấm|Chuẩn bị)|[?]$/.test(last) ? '' : last,
    vars: (p.id==='S146' ? (lesson.vars||[]).filter(v=>!(lesson.hiddenVars||[]).includes(v)) : (lesson.vars || []))
      .slice(0, 3)
      .map((k) => k + ' ' + (+value(k) === +value(k) ? Math.round(value(k) * 100) / 100 : value(k))),
  });
  const saveFrame = (i) => {
    if (capture) {
      const shot = frame();
      if (i === 2 && !shot.note && !shot.vars.length) shot.note = lesson.score[3];
      if (i === 1 && !lesson.guide && p.n) shot.note = lesson.score[1];
      if (i === 2 && p.n && !lesson.guide && /^\d+$/.test(shot.note))
        shot.note = lesson.score[3] + ' · ' + shot.note;
      if (i === 1 && p.id === 'S253') shot.note = last;
      if (i === 1 && !shot.note && !shot.vars.length) shot.note = lesson.score[1];
      (frames[p.id] ??= [])[i] = shot;
    }
  };
  async function play() {
    notes = 0;
    maxList = 0;
    sounds = 0;
    // S151 phải tự xóa nét của lượt trước bằng lệnh Bút vẽ.
    if (p.id !== 'S151') {lines.length = 0; lineStyles.length = 0;}
    last = '';
    log.length = 0;
    const before = frame();
    if (p.n && lessons[p.id]?.round?.mode === 'gesture')
      vm.postIOData('mouse', { isDown: false, canvasWidth: 480, canvasHeight: 360, x: 240, y: 180 });
    vm.greenFlag();
    tick(5);
    if (capture && ['S342','S377','S500'].includes(p.id)) { tick(20); saveFrame(0); }
    saveFrame(1);
    if (capture && !log.length && !sounds && JSON.stringify(before) === JSON.stringify(frame())) {
      tick(20);
      saveFrame(1);
      if (!log.length && !sounds && JSON.stringify(before) === JSON.stringify(frame())) quiet.add(p.id);
    }
    if (lesson.guide) {
      switch (p.id) {
        case 'S002':
          click(a, 32);
          saveFrame(1);
          tick(130);
          return [
            a.x === 100,
            a.y === 58,
            sounds === 4,
            a.currentCostume === 0,
            last === 'Mình lên tới cờ rồi!',
          ];
        case 'S059': {
          click(c, 16);
          click(c, 4);
          saveFrame(1);
          const follows = Math.abs(c.x - a.x - 38) < 2 && Math.abs(c.y - a.y + 26) < 2;
          tick(110);
          return [
            follows,
            c.x === 113,
            c.currentCostume === 1,
            stage.currentCostume === 1,
            log.includes('Cảm ơn bạn, mai mình gặp nhé!'),
            last === 'Hẹn mai nhé!',
          ];
        }
        case 'S102':
          click(a, 8);
          saveFrame(1);
          tick(30);
          return [sounds === 3, b.y === 50, last === 'Mình nghe đủ rồi!'];
        case 'S152':
          click(a, 7);
          saveFrame(1);
          tick(25);
          return [
            lines.length === 2,
            Math.abs(a.x - 84) < 0.01,
            Math.abs(a.y + 95) < 0.01,
            a.direction === 180,
            last === 'Tìm thấy ngọc rồi!',
          ];
        case 'S207': {
          click(d);
          const rejected = log.includes('Thẻ trống! Chọn thẻ có số nhé.') && +value('Thẻ') === 0;
          click(b);
          saveFrame(1);
          const small = +value('Lớn') === 9 && last === 'Số lớn là 9';
          click(c);
          return [rejected, small, +value('Lớn') === 12, last === 'Số lớn là 12'];
        }
        case 'S253': {
          const dark = stage.currentCostume === 1;
          saveFrame(1);
          click();
          const lit = stage.currentCostume === 0 && last === 'Đọc được rồi!';
          click();
          const slept = stage.currentCostume === 1 && last === 'Mình ngủ đây!';
          click();
          return [dark, lit, slept, stage.currentCostume === 0];
        }
        case 'S305': {
          tick(235);
          const lost = last === 'Rùa thắng! Thử lại nhé!' && b.x >= 144;
          vm.greenFlag();
          tick(36);
          for (let n = 0; n < 7; n++) {
            click(d, 5);
            if (n === 3) saveFrame(1);
          }
          tick(16);
          return [
            lost,
            a.x >= 144,
            b.x < 144,
            +value('Giây') > 0,
            +value('Đang đua') === 0,
            last === 'Thỏ thắng!',
          ];
        }
        case 'S352': {
          click(c);
          const wrong = +value('Điểm') === 0 && last === 'Chờ qua cửa mặt trời trước nhé!';
          for (let i = 0; i < 5; i++) {
            click(b, 1);
            click(c, 1);
          }
          const locked = +value('Điểm') === 0 && stage.currentCostume === 0;
          tick(20);
          saveFrame(1);
          click(b);
          const first = +value('Điểm') === 1 && stage.currentCostume === 1;
          click(c, 38);
          click(c, 1);
          return [wrong, locked, first, +value('Điểm') === 2, a.x === 66, log.includes('Đủ hai điểm rồi!')];
        }
        case 'S410': {
          click(f);
          const invalid = last === 'Chọn quãng đường lớn hơn 0 nhé!' && a.x === -165;
          click(d, 5);
          click(e, 5);
          click(d, 5);
          tick(27);
          const held = +value('Km') === 3 && a.x === 0 && +value('Phút') === 15;
          click(e, 2);
          saveFrame(1);
          tick(60);
          const short = +value('Phút') === 20 && log.includes('Nghỉ 5 phút');
          click(e, 110);
          return [
            invalid,
            held,
            short,
            +value('Phút') === 45,
            a.x === 164,
            last === 'Đến trường sau 45 phút!',
          ];
        }
        case 'S460':
          click(a, 87);
          saveFrame(1);
          tick(170);
          return [
            stage.variables[listId('Dãy')].value.join() === 'B,A,C',
            +value('Trùng') === 1,
            c.y === 100 && d.y === 100 && e.y === -113 && f.y === 100,
            last === '3 vé mới, 1 vé trùng',
          ];
      }
    }

    if (p.n) {
      const l = lessons[p.id];
      if (l.round?.mode === 'gesture') {
        const judge = (state, expect) =>
          Object.entries(expect).map(([k, v]) => {
            v = String(v).replaceAll('_', ' ');
            const ok = String(state[k]) === v || Math.abs(+state[k] - Number(v)) < 0.01;
            if (!ok && process.env.DEBUG_TEST) console.log(p.id, k, v, state[k]);
            return ok;
          });
        const snap = (initial) => {
          const state = {
            ...initial,
            awayMoves,
            maxList,
            notes,
            x: a.x,
            y: a.y,
            dir: a.direction,
            otherY: b?.y, size:a.size, otherSize:b?.size, thirdSize:c?.size, fourthWear:d?.currentCostume+1,
            otherVisible: Number(b?.visible),
            otherWear: b?.currentCostume + 1,
            petalCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Cánh đếm'&&t.visible).length,markedPetals:r.targets.filter(t=>!t.isStage&&t.getName()==='Cánh đếm'&&t.visible&&t.currentCostume===1).length,petals:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).length,petalDirs:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).map(t=>t.direction).sort((a,b)=>a-b).join(','),thirdVisible: Number(c?.visible), visible:Number(a.visible), thirdDir:c?.direction,
            previousList:stage.variables[listId('Trước')]?.value?.join(','),bookCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Sách'&&t.visible).length,bookCards:r.targets.filter(t=>!t.isStage&&t.getName()==='Sách'&&t.visible).sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(','),stepCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Bậc'&&t.visible).length, thirdX: c?.x, thirdY: c?.y, thirdWear:c?.currentCostume+1,fifthWear:e?.currentCostume+1,otherBrightness:b?.effects?.brightness, fifthX:e?.x, fourthX:d?.x,fourthDir:d?.direction,fourthSize:d?.size,fifthSize:e?.size,sixthSize:f?.size,fifthY:e?.y,sixthY:f?.y,fifthDir:e?.direction,fourthVisible:Number(d?.visible),fifthVisible:Number(e?.visible), cloudCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Mây'&&t.visible).length,cloudSmall:r.targets.filter(t=>!t.isStage&&t.getName()==='Mây'&&t.visible&&Math.abs(t.size-52)<.1).length,leafCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Lá sen'&&t.visible).length,flowerCount:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.visible).length,oldGhost:r.targets.find(t=>!t.isOriginal&&t.getName()==='Hoa')?.effects?.ghost, brightness:a.effects?.brightness,bookBrightness:d?.effects?.brightness,fifthBrightness:e?.effects?.brightness,bloomedFlowers:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.effects?.brightness===35).map(t=>t.x).sort((a,b)=>a-b).join(','),markedFlowers:r.targets.filter(t=>!t.isStage&&t.getName()==='Hoa'&&t.effects?.color===75&&Math.abs(t.size-100)<.1).map(t=>t.x).sort((a,b)=>a-b).join(','),cards:r.targets.filter(t=>!t.isStage&&t.getName()==='Bộ số').sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(','),
            otherColor:b?.effects?.color, roadList:stage.variables[listId('Đường')]?.value?.join(','),missingList:stage.variables[listId('Còn')]?.value?.join(','),ghost:a.effects?.ghost, otherGhost:b?.effects?.ghost, layerAhead:Number(r.executableTargets.indexOf(d)>r.executableTargets.indexOf(e)), other: b?.x, otherDir:b?.direction, fourthY:d?.y, seventhX:sprites[6]?.x,seventhY:sprites[6]?.y,seventhVisible:Number(sprites[6]?.visible),
            wear: a.currentCostume + 1,
            back: stage.currentCostume + 1,
            say: last,
            lines: lines.length,
            penLength:lines.reduce((n,l)=>n+Math.hypot(l[2]-l[0],l[3]-l[1]),0),
            minY:Math.min(...lines.flatMap(l=>[l[1],l[3]])),maxY:Math.max(...lines.flatMap(l=>[l[1],l[3]])),maxX:Math.max(...lines.flatMap(l=>[l[0],l[2]])),
            sounds,
            tempo: stage.tempo,
            list: stage.variables[listId('Dãy')]?.value?.join(','),mauList:stage.variables[listId('Mẫu')]?.value?.join(','),tripList:stage.variables[listId('Chuyến')]?.value?.join(','),scoreList:stage.variables[listId('ĐiểmL')]?.value?.join(','),priorityList:stage.variables[listId('Ưu')]?.value?.join(','),normalList:stage.variables[listId('Thường')]?.value?.join(','),rankCards:r.targets.filter(t=>!t.isStage&&t.getName()==='Bộ thẻ hạng').sort((a,b)=>a.x-b.x).map(t=>t.x+':'+(t.currentCostume+1)).join(','),
          };
          for (const v of l.vars) state[v] = value(v);
          if(p.id==='S470'){state.timeSign=Math.sign(Number(state['Cải thiện']));state.firstRecorded=Number(Number(state.Trước)>.3);}
          return state;
        };
        const pointer = (x, y, down) => {
          vm.postIOData('mouse', {
            isDown: down,
            canvasWidth: 480,
            canvasHeight: 360,
            x: x + 240,
            y: 180 - y,
          });
          tick(1);
        };
        const act = async (g, shot) => {
          if (g.kind === 'drag') {
            for (let i = 0; i < g.path.length; i++) {
              pointer(g.path[i][0], g.path[i][1], true);
              if (shot && i === 1) saveFrame(1);
            }
            const end = g.path.at(-1);
            pointer(end[0], end[1], false);
            tick(48);
          } else if (g.kind === 'timeline') {
            // Drive time and real Scratch VM input; never mutate game variables/positions.
            for (let i = 0; i < g.steps.length; i++) {
              const step = g.steps[i];
              if (step.drag) {
                if(step.startActor!==undefined) { pointer(...step.drag[0],true);r.startHats('event_whenthisspriteclicked',null,sprites[step.startActor]);tick(1); }
                for (const xy of step.drag) { pointer(xy[0],xy[1],true);if(['S167','S264','S320','S488','S042','S072','S173','S267','S280','S281','S341'].includes(p.id))tick(5); }
                const lastPoint=step.drag.at(-1); pointer(lastPoint[0],lastPoint[1],false); tick(5);
              } else if(step.point) {
                const [px,py]=step.point;
                const targets=r.targets.filter(t=>!t.isStage && t.visible && t.getName()===step.name);
                targets.sort((a,b)=>Math.hypot(a.x-px,a.y-py)-Math.hypot(b.x-px,b.y-py));
                if(['S165','S166'].includes(p.id)){
                  assert(targets[0]&&Math.abs(px-targets[0].x)<=46&&Math.abs(py-targets[0].y)<=35,p.id+' point target '+step.name);
                  pointer(px,py,true);r.startHats('event_whenthisspriteclicked',null,targets[0]);tick(1);pointer(px,py,false);tick(12);
                }else if(['S191','S198','S400','S048','S199','S200','S335','S500'].includes(p.id)){
                  const t=targets[0];assert(t&&(p.id==='S191'?Math.abs(px-t.x)<75&&Math.abs(py-t.y)<75:p.id==='S400'?Math.abs(px-t.x)<80&&Math.abs(py-t.y)<100:p.id==='S048'?Math.abs(px-t.x)<180&&Math.abs(py-t.y)<39:p.id==='S199'?Math.abs(px-t.x)<103&&Math.abs(py-t.y)<75:p.id==='S200'?Math.abs(px-t.x)<105&&Math.abs(py-t.y)<70:p.id==='S335'?Math.abs(px-t.x)<140&&Math.abs(py-t.y)<90:p.id==='S500'?Math.abs(px-t.x)<120&&Math.abs(py-t.y)<90:Math.abs(px-t.x)<135&&Math.abs(py-t.y)<105),p.id+' point on panel');
                  pointer(px,py,true);r.startHats('event_whenthisspriteclicked',null,t);tick(1);pointer(px,py,false);tick(12);
                }else if(['S466','S480'].includes(p.id)){
                  const t=targets[0];assert(t&&Math.abs(px-t.x)<(p.id==='S466'?120:180)&&Math.abs(py-t.y)<(p.id==='S466'?120:46),p.id+' point in grid');
                  pointer(px,py,true);r.startHats('event_whenthisspriteclicked',null,t);tick(1);pointer(px,py,false);tick(12);
                }else if(['S366','S384'].includes(p.id)){
                  const t=targets[0], allowed=p.id==='S366'?[0,60,120,180]:[-100,0,100];
                  assert(t&&allowed.includes(px)&&Math.abs(py-t.y)<1,p.id+' point on numbered card');
                  pointer(px,py,true);r.startHats('event_whenthisspriteclicked',null,t);tick(1);pointer(px,py,false);tick(12);
                }else if(p.id==='S315'){
                  assert(targets[0]&&Math.abs(px)===75&&py===0&&targets[0].currentCostume!==2,'S315 đúng vùng thẻ');
                  pointer(px,py,true);r.startHats('event_whenthisspriteclicked',null,targets[0]);tick(1);pointer(px,py,false);tick(12);
                }else{
                  assert(targets[0]&&Math.hypot(targets[0].x-px,targets[0].y-py)<30,p.id+' point target '+step.name);
                  click(targets[0],12);
                }
              } else if(step.delay!==undefined) {
                tick(Math.ceil(step.delay*1000/34));
              } else if(step.flagUntil) {
                const h=step.flagUntil;
                for(let k=0;k<40&&Number(value(h.var))!==h.value;k++){vm.greenFlag();tick(5);}
                assert.equal(Number(value(h.var)),h.value,p.id+' random flag draw');
              } else if(step.seek) {
                const h=step.seek;
                for(let k=0;k<40&&Number(value(h.var))!==h.value;k++){
                  const before=Number(value('Mật'));click(sprites[h.actor],12);
                  assert.equal(Number(value('Mật'))-before,Number(value('Lượt')),p.id+' actual turn total');
                }
                assert.equal(Number(value(h.var)),h.value,p.id+' random award');
              } else if(step.hold) {
                const h=step.hold;pointer(h.x,h.y,true);
                if(h.actor!==undefined)r.startHats('event_whenthisspriteclicked',null,sprites[h.actor]);
                for(let k=0;k<500;k++){
                  if(Object.entries(h.until).every(([name,want])=>Number(value(name))===want))break;
                  tick(1);
                }
                pointer(h.x,h.y,false);tick(10);
              } else if (step.mouse) pointer(step.mouse[0],step.mouse[1],false);
              else if (step.waitX) {
                for (let k=0;k<500;k++) {
                  if (Math.abs(sprites[step.waitX.actor].x-step.waitX.x)<0.01) break;
                  tick(1);
                }
              } else if (step.waitVar) {
                for (let k=0;k<500;k++) {
                  if (Object.entries(step.waitVar).every(([name,want])=>Number(value(name))===want)) break;
                  tick(1);
                }
              } else if(step.burst) {for(let j=0;j<step.burst.count;j++)click(sprites[step.burst.actor],2);}
              else if (step.actor !== undefined) click(sprites[step.actor],2);
              if (shot && i === 1) saveFrame(1);
            }
            tick(4);
          } else {
            for (let i = 0; i < g.steps.length; i++) {
              if (p.id === 'S112') {
                // sound_setvolumeto yields a Promise. Run real microtasks between virtual ticks.
                click(sprites[g.steps[i].actor],1);
                for(let k=0;k<90;k++){await Promise.resolve();tick(1);}
              } else click(sprites[g.steps[i].actor], 48);
              if (shot && i === 0) saveFrame(1);
            }
          }
        };
        const runOne = async (g, shot) => {
          awayMoves=0;
          const initial = { startX: a.x };
          for (const k of l.vars) initial['start' + k] = value(k);
          const beforeAction = JSON.stringify(frame());
          await act(g, shot);
          if (shot && JSON.stringify(frame()) !== beforeAction) quiet.delete(p.id);
          return snap(initial);
        };
        const checks = judge(await runOne(l.round.gestures[0], true), {
          ...l.tests,
          ...l.round.gestures[0].expect,
        });
        for (const g of l.round.gestures.slice(1)) {
          notes = 0;
          lines.length = 0; lineStyles.length = 0;
          last = '';
          vm.postIOData('mouse', { isDown: false, canvasWidth: 480, canvasHeight: 360, x: 240, y: 180 });
          vm.greenFlag();
          tick(5);
          checks.push(...judge(await runOne(g, false), g.expect));
        }
        vm.postIOData('mouse', { isDown: false, canvasWidth: 480, canvasHeight: 360, x: 240, y: 180 });
        vm.greenFlag();
        tick(5);
        await act(p.id==='S296' ? l.round.gestures.at(-1) : ['S332','S092'].includes(p.id) ? l.round.gestures[1] : l.round.gestures[0], false);
        return checks;
      }
      // Cảm biến hình học mô phỏng ở điểm thử có giao nhau rõ ràng.
      a.isTouchingObject = (target) =>
        target === 'Ô hồng'
          ? Math.abs(a.x - 100) < 30 && Math.abs(a.y - 60) < 30
          : target === '_edge_'
            ? Math.abs(a.x) >= 210
            : Math.hypot(a.x - b.x, a.y - b.y) < 45;
      a.isTouchingColor = () => Math.abs(a.x - 100) < 30 && Math.abs(a.y - 60) < 30;
      const initial = { startX: a.x };
      for (const k of l.vars) initial['start' + k] = value(k);
      mouse(100, 60);
      if (l.round?.mode === 'cards') {
        if (['S353', 'S357'].includes(p.id)) tick(72);
        click(sprites[l.round.target], 1);
      } else if (l.round?.actions) {
        for (const actor of l.round.actions) click(sprites[actor], 45);
      } else if (l.round?.mode !== 'sensor') {
        for (let j = 0; j < (l.round?.taps || 1); j++) click(sprites[l.round?.target || 0], 1);
      }
      const early = l.round?.mode === 'sensor' || p.control.startsWith('Đặt') ? 60 : 3;
      tick(early);
      const middle = { midX: a.x, midY: a.y, midVisible: +a.visible };
      saveFrame(1);
      tick(88 - early);
      if (!l.round) r.emit('ANSWER', '6');
      await new Promise((resolve) => setImmediate(resolve));
      tick(240);
      const state = {
        ...initial,
        ...middle,
        maxList,
        notes,
        x: a.x,
        y: a.y,
        dir: a.direction,
        otherY: b?.y, size:a.size, otherSize:b?.size, thirdSize:c?.size, fourthWear:d?.currentCostume+1,
        other: b?.x,
        wear: a.currentCostume + 1,
        back: stage.currentCostume + 1,
        say: last,
        effect: a.effects.color,
        clones: r.targets.filter((t) => !t.isOriginal).length,
        lines: lines.length,
        sounds,
        tempo: stage.tempo,
        visible: +a.visible,
        list: stage.variables[listId('Dãy')]?.value.join(','),
      };
      for (const v of l.vars) state[v] = value(v);
      return Object.entries({ ...l.tests, ...checkpoints[p.id] }).map(([k, v]) => {
        v = String(v).replaceAll('_', ' ');
        const ok =
          k === 'seen' ? log.includes(v) : String(state[k]) === v || Math.abs(+state[k] - Number(v)) < 0.01;
        if (!ok && process.env.DEBUG_TEST) console.log(p.id, k, v, state[k]);
        return ok;
      });
    }
    switch (p.id) {
      case 'S001': {
        click(b);
        const early = last === 'Hãy đi ngang trước!' && a.x === -160 && a.y === -80;
        click(a, 35);
        saveFrame(1);
        const east = a.x === 140 && a.y === -80;
        click(b, 35);
        return [early, east, a.x === 140, a.y === 80, last === 'Đã cập bến!'];
      }
      case 'S051': {
        click(b);
        const dry = a.size === 50 && last === 'Mình cần nước!';
        click(c);
        saveFrame(1);
        click(b);
        click(b);
        return [
          dry,
          +value('Nước') === 1,
          a.size === 150,
          log.includes('Nắng lên rồi!'),
          last === 'Mình đã lớn!',
        ];
      }
      case 'S101': {
        click(b);
        const early = sounds === 1 && +value('Nhịp') === 1 && log.includes('Sớm quá!');
        saveFrame(1);
        tick(27);
        click(b, 25);
        click(b);
        return [early, sounds === 2, +value('Nhịp') === 2, a.direction === 90, last === 'Hết một ô nhịp!'];
      }
      case 'S151': {
        const clean = lines.length === 0;
        click(b);
        const wrong = !lines.length && last === '60 độ chưa vuông!';
        click(c, 13);
        saveFrame(1);
        click(b, 39);
        const closed = lines.length === 4 && Math.abs(a.x + 80) < 0.01 && Math.abs(a.y - 80) < 0.01;
        a.setXY(-60, 80);
        const up = lines.length === 4;
        a.setXY(-80, 80);
        return [clean, wrong, closed, up, a.direction === 90, last === 'Đã về vạch!'];
      }
      case 'S201': {
        click(c);
        const empty = +value('Số quả') === 0 && +value('Tiền') === 0 && last === 'Giỏ trống rồi!';
        click(b, 20);
        const one = +value('Giá') === 3 && +value('Tiền') === 3;
        saveFrame(1);
        click(c);
        const back = +value('Tiền') === 0;
        for (let i = 0; i < 4; i++) click(b);
        return [
          empty,
          one,
          back,
          +value('Số quả') === 4,
          +value('Tiền') === 12,
          last === '12 nghìn đồng',
          log.includes('4 quả'),
        ];
      }
      case 'S251': {
        tick(20);
        mouse(-78, 50);
        saveFrame(1);
        const warm = +value('Độ C') === 40 && last === 'Nóng!';
        mouse(-78, 0);
        const edge = +value('Độ C') === 30 && last === 'Mát!';
        mouse(-78, 5);
        const up = +value('Độ C') === 31 && last === 'Nóng!';
        mouse(-78, -50);
        return [warm, edge, up, last === 'Mát!', +value('Độ C') === 20, a.effects.color === 65];
      }
      case 'S301': {
        for (let i = 0; i < 60; i++) {
          mouse(+value('Lượt') === 1 ? -140 : b.x);
          if (i === 23) saveFrame(1);
        }
        const end = a.x;
        mouse(-100);
        return [
          a.y === -120,
          !b.visible,
          value('Điểm') === 2,
          +value('Lượt') === 3,
          log.filter((s) => s === 'Trúng!').length === 2,
          log.includes('Lỡ rồi!'),
          a.x === end,
          last === 'Bạn hứng được 2 sao!',
        ];
      }
      case 'S351': {
        const clones = () => r.targets.filter((t) => !t.isOriginal).length;
        tick(5);
        const first = clones() === 3 && stage.currentCostume === 0;
        for (const x of [-130, 0, 130]) mouse(x, -70);
        tick(10);
        saveFrame(1);
        const second =
          +value('Tầng') === 2 && clones() === 3 && stage.currentCostume === 1 && d.currentCostume === 1;
        for (const x of [-130, 0, 130]) mouse(x, 70);
        tick(10);
        const won = value('Điểm') === 6 && last === 'Đủ sáu viên!' && clones() === 0;
        saveFrame(2);
        mouse(200, 140);
        vm.greenFlag();
        tick(10);
        mouse(-130, -70);
        mouse(0, -70);
        tick(620);
        mouse(130, -70);
        mouse(200, 140);
        return [
          first,
          second,
          won,
          last === 'Hết giờ!' && clones() === 0,
          +value('Tầng') === 1 && stage.currentCostume === 0 && d.currentCostume === 0,
          +value('Điểm') === 2 && +value('Còn lại') === 0,
        ];
      }
      case 'S401': {
        for (let i = 0; i < 6; i++) click();
        saveFrame(1);
        const noon = Math.abs(a.x) < 0.01 && a.y === 120 && stage.currentCostume === 1 && c.size === 40;
        for (let i = 0; i < 3; i++) click();
        const afternoon = +value('Giờ') === 15 && stage.currentCostume === 2;
        for (let i = 0; i < 4; i++) click();
        const sunset = value('Giờ') === 18 && Math.abs(a.x - 170) < 0.01 && c.size === 130;
        saveFrame(2);
        vm.greenFlag();
        tick(5);
        return [noon, afternoon, sunset, a.x === -170, stage.currentCostume === 0];
      }
      case 'S451': {
        click(f, 25);
        click(a, 12);
        const empty = last === 'Không có kiện!' && +value('Tổng kg') === 0 && +value('Số kiện nặng') === 0;
        vm.greenFlag();
        tick(8);
        click(a, 22);
        saveFrame(1);
        click(a, 110);
        const once = +value('Tổng kg') === 24 && +value('Đang đọc') === 0;
        click(a, 130);
        return [
          empty,
          once,
          value('Thứ tự') === 6,
          value('Số kiện nặng') === 3,
          value('Số kiện nhẹ') === 2,
          +value('Tổng kg') === 24,
          log.includes('5 kg'),
          last === 'Đã kiểm tra xong!',
        ];
      }
      default:
        throw Error(p.id);
    }
  }
  try {
    saveFrame(0);
    const good = await play();
    if (!['S351', 'S401'].includes(p.id)) saveFrame(2);
    capture = false;
    if (twice) {
      const again = await play();
      if (!again.every(Boolean)) console.log('Lượt hai', p.id, again);
      assert(again.every(Boolean), p.id);
      if (p.id === 'S201') {
        // Một khung VM mỗi lần bấm. Kiểm lời hiện tại của từng vai, kể cả sau khi lời nhắc tắt.
        const cart = (count) => {
          assert.equal(+value('Số quả'), count);
          assert.equal(+value('Tiền'), 3 * count);
          assert.equal(d.getCustomState('Scratch.looks').text, count + ' quả');
          assert.equal(a.getCustomState('Scratch.looks').text, 3 * count + ' nghìn đồng');
        };
        vm.greenFlag();
        tick(5);
        for (let i = 0; i < 8; i++) click(b, 1);
        tick(2);
        cart(8);
        for (let i = 0; i < 10; i++) click(c, 1);
        tick(2);
        cart(0);
        assert.equal(c.getCustomState('Scratch.looks').text, 'Giỏ trống rồi!');
        tick(25);
        cart(0);
      }
      if (p.id === 'S305') {
        vm.greenFlag();
        tick(36);
        vm.postIOData('keyboard', { key: 'ArrowRight', isDown: true });
        tick(225);
        vm.postIOData('keyboard', { key: 'ArrowRight', isDown: false });
        assert.equal(last, 'Thỏ thắng!');
        const finish = [a.x, b.x, value('Giây')];
        click(d, 12);
        assert.deepEqual([a.x, b.x, value('Giây')], finish);
        vm.greenFlag();
        tick(3);
        click(d, 3);
        assert.equal(+value('Bước'), 0);
        tick(30);
        const offset = log.length;
        for (let i = 0; i < 6; i++) click(d, 3);
        for (let i = 0; i < 250 && b.x < 135; i++) tick();
        assert.deepEqual([a.x, b.x], [105, 135]);
        click(d, 20);
        assert.deepEqual(log.slice(offset), ['Hòa nhau!']);
        const tie = [a.x, b.x, value('Giây')];
        assert.deepEqual(tie.slice(0, 2), [150, 150]);
        click(d, 24);
        assert.deepEqual([a.x, b.x, value('Giây')], tie);
        assert.equal(+value('Đang đua'), 0);
      }
    }
    return good;
  } finally {
    Date.now = realNow;
    r.renderer = null;
    a.renderer = null;
    a.sprite.soundBank = null;
    vm.quit();
  }
}
// Quan sát độc lập ngay sau cờ, giữa đường đi hoặc ở đích.
const checkpoints = {
  S003: { midX: 130 },
  S004: { midY: 60 },
  S005: { startX: -100 },
  S007: { startX: -100 },
  S052: { seen: 'Chào_ngày_mới' },
  S053: { midVisible: 0 },
  S054: { seen: 'Đi_học_nhé' },
  S055: { Màu: 90 },
  S057: { wear: 2 },
  S103: { notes: 3 },
  S104: { tempo: 120 },
  S105: { notes: 4 },
  S107: { notes: 2 },
  S153: { x: -80 },
  S154: { x: 90 },
  S156: { dir: 90 },
  S157: { y: 60 },
  S202: { seen: 'Bao_nhiêu_viên?' },
  S203: { say: 360 },
  S204: { seen: 'Số_bạn?' },
  S205: { seen: 'Đến_số_nào?' },
  S206: { say: 5 },
  S252: { x: 210 },
  S254: { dir: 90 },
  S255: { startNhịp: 0 },
  S256: { say: 1 },
  S257: { 'Bán kính': 130 },
  S258: { startMàu: 0 },
  S302: { x: 100 },
  S304: { seen: 'Mã_số?' },
  S307: { wear: 2 },
  S354: { startĐiểm: 0 },
  S402: { startGiờ: 16 },
  S403: { startNước: 10 },
  S404: { say: '60m' },
  S405: { list: 'Hai,Ba,Tư,Năm,Sáu,Bảy,Chủ_nhật' },
  S407: { Rộng: 4 },
  S408: { list: '' },
  S453: { maxList: 2 },
  S454: { maxList: 2 },
  S456: { list: '' },
};

const bounds = [[0], [8, 15, 2], [15, 28, 2], [25, 45, 3], [40, 75, 4], [60, 120, 5]];
const stepsSeen = new Set(),
  challenges = new Set();
const weak = [],
  repeated = [],
  failed = [];
let bugCount = 0;
async function check(p) {
  load('data/' + p.id + '.js');
  const l = lessons[p.id];
  if (p.n) {
    const [chars, bg, altBg] = pixarArt[p.id];
    load('do-hoa/pixar3d/phong-nen/' + bg + '.js');
    if(altBg) load('do-hoa/pixar3d/phong-nen/' + altBg + '.js');
    for (const name of chars)
      if (!objects[name] && !(typeof standIns !== 'undefined' && standIns[name]))
        load('do-hoa/pixar3d/nhan-vat/' + name + '.js');
    assert(pixarReady(p));
  }
  scan(JSON.stringify(l));
  const row = plan[Number(p.id.slice(1)) - 1];
  assert.equal(p.title, row[1]);
  assert.equal(p.level, +row[3]);
  if (roundOne[p.id]) {
    assert(l.round);
    assert.equal(l.scripts[0][1][0], 'flag', p.id);
    assert.deepEqual(
      row[5].split(', '),
      p.actors.filter((_, i) => !pixarArt[p.id][0][i].startsWith('@')),
    );
    assert.equal(row[8], p.control);
    assert.equal(row[4], p.goal);
    assert(!/"(ask|key|held|answer)"/.test(JSON.stringify(l.scripts)));
  }
  if (!p.n) {
    assert.equal(row[4], p.goal);
    assert.equal(row[8], p.control);
    assert(!/"(ask|key|held|answer)"/.test(JSON.stringify(l.scripts)));
    assert.deepEqual(
      row[6].match(/\([a-z0-9-]+\)/g)?.map((x) => '@' + x.slice(1, -1)) || [],
      arts[p.index].filter((x) => x.startsWith('@')),
    );
    assert(l.guide && l.notes.length === p.actors.length);
    const commands = new Set();
    function visit(row) {
      if (!Array.isArray(row)) return;
      if (typeof row[0] === 'string') commands.add(row[0]);
      row.forEach(visit);
    }
    for (const [actor, ...blocks] of l.scripts) if (!l.given?.includes(actor)) visit(blocks);
    assert.equal(new Set(l.hints).size, 3);
    for (const key of l.hints) assert(commands.has(key) && spec[key], p.id + ' · ' + key);
  }
  if (pilot.has(p.id)) assert(l.guide);
  if (l.scripts.some((s) => s[1][1] === 'space')) {
    spaceUsers.push(p.id);
    assert(l.scripts.some((s) => s[1][0] === 'click'));
  }
  assert(l.steps.length >= 4 && l.steps.length <= 10 && l.extra.length === 2 && l.score.length === 4);
  const given = l.given || [];
  if (p.level <= 3) assert(!given.length);
  const rebuilt = l.scripts.map((s) => (given.includes(s[0]) ? s : [s[0]]));
  for (const [i, start, end] of l.steps) {
    assert(!given.includes(l.scripts[i][0]));
    assert.equal(rebuilt[i].length - 1, start);
    assert(end > start);
    rebuilt[i].push(...l.scripts[i].slice(start + 1, end + 1));
  }
  assert.deepEqual(rebuilt, l.scripts);
  for (const [title] of l.extra) {
    assert(!challenges.has(title), title);
    challenges.add(title);
  }
  const guide = l.steps.map((row) => row.slice(3)).join();
  assert(!stepsSeen.has(guide));
  stepsSeen.add(guide);
  const bytes = variants.map((_, i) => pack(p, i));
  const [start, full] = await Promise.all(bytes.map((file) => inspect(file, p)));
  if (p.n) {
    const token = p.batch >= 2 ? /\(([a-z0-9-]+)\)|\[dự kiến ([a-z0-9-]+)\]/g : /\(([a-z0-9-]+)\)/g;
    assert.deepEqual(
      Array.from(row[6].matchAll(token), (m) => '@' + (m[1] || m[2])),
      pixarArt[p.id][0].filter((name) => name.startsWith('@')),
      p.id,
    );
  }
  const planned = row[5]
    .split(', ')
    .concat(
      row[6] === '—'
        ? []
        : row[6].split(', ').map((name) => name.replace(/ (?:\([^)]+\)|\[dự kiến [a-z0-9-]+\])$/, '')),
    );
  assert.deepEqual(
    planned.sort(),
    full.targets
      .slice(1)
      .map((t) => t.name)
      .sort(),
  );
  for (const [i, t] of start.targets.entries()) {
    const target = full.targets[i];
    const { comments, blocks, ...rest } = t;
    const { comments: _, blocks: answer, ...assets } = target;
    assert.deepEqual(rest, assets);
    assert.deepEqual(blocks, given.includes(i - 1) ? answer : {});
    const assembled = given.includes(i - 1) || i === 0 ? blocks : compile(rebuilt, i - 1, false, {});
    assert.deepEqual(assembled, answer);
    if (!given.includes(i - 1) && Object.keys(answer).length) assert(Object.values(comments)[0].text);
  }
  await run(p, bytes[0], false, false, true);
  const [min, max, n] = bounds[p.level];
  const count = full.targets.flatMap((t) => Object.values(t.blocks)).filter((b) => !b.shadow).length;
  const sizeOK = count >= min && count <= max && p.actors.length >= n;
  if (!sizeOK) weak.push(p.id);
  if (l.round || l.guide || ['S054', 'S303'].includes(p.id) || (Number(p.id.slice(1)) - 1) % 50 >= 10)
    assert(sizeOK, p.id + ' ' + count);
  const key = JSON.stringify(full.shape);
  if (shapes.has(key)) repeated.push([shapes.get(key), p.id]);
  shapes.set(key, p.id);
  const good = await run(p, bytes[1], true, true);
  assert(good.every(Boolean), p.id + JSON.stringify(good));
  assert(good.length >= 3);
  const broken = await run(p, bytes[2]);
  assert(broken.includes(false), 'Bản tìm lỗi ' + p.id);
  const bugs = l.bugs || [];
  const faults = JSON.stringify(l.scripts).match(/"correct":/g)?.length || 0;
  assert.equal(bugs.length + faults, l.count || 1);
  assert((l.count || 1) <= 3);
  for (const [j, bug] of [...bugs, ...Array(faults).fill(null)].entries()) {
    const partial = { ...l, bugs: bug ? [bug] : [] };
    const isolated = pack(p, 2, {
      ...partial,
      scripts: bug ? JSON.parse(JSON.stringify(l.scripts), (_, v) => choose(v, false)) : l.scripts,
    });
    const result = await run(p, isolated);
    assert(result.includes(false), p.id + ' lỗi ' + (j + 1) + ' không lộ');
    bugCount++;
  }
  const repair = distort({ ...l, bugs });
  for (const { path, kind } of bugs) {
    const i = path.at(-1),
      parent = (a) => path.slice(0, -1).reduce((t, k) => t[k], a);
    const rows = parent(repair),
      old = parent(l.scripts);
    if (kind === 'omit') rows.splice(i, 0, old[i]);
    else if (kind === 'swap') [rows[i], rows[i + 1]] = [rows[i + 1], rows[i]];
    else if (kind === 'out') rows[i][2].push(rows.splice(i + 1, 1)[0]);
    else rows[i] = old[i];
  }
  assert.deepEqual(repair, l.scripts);
  const fixed = pack(p, 1, { ...l, scripts: repair });
  assert.deepEqual((await inspect(fixed, p)).targets, full.targets);
  assert((await run(p, fixed)).every(Boolean));
  console.log(p.id, count, good.length, 'điều kiện');
}
(async () => {
  for (const file of [
    'app.js',
    'catalog.js',
    'generator.js',
    'art.js',
    'index.html',
    'criteria.js',
    'KE_HOACH_500.md',
  ])
    scan(read(file));
  assert.doesNotMatch(read('style.css'), /repeating-linear-gradient|backdrop-filter|https?:/i);
  assert.doesNotMatch(read('index.html') + read('app.js'), /https?:|fetch\s*\(/i);
  for (const p of catalog) {
    if (process.env.ONLY && !process.env.ONLY.includes(p.id)) continue;
    try {
      await check(p);
    } catch (e) {
      failed.push(p.id);
      console.error(
        'FAIL',
        p.id,
        String(e).slice(0, 350),
        (e.stack || '')
          .split('\n')
          .filter((x) => x.includes('test.cjs'))
          .slice(0, 2),
      );
    }
  }
  console.log({ weak, repeated, quiet: [...quiet], failed, bugCount });
  if (failed.length) process.exitCode = 1;
  assert.equal(repeated.length, 0);
  assert.equal(quiet.size, 0);
  assert(spaceUsers.length <= catalog.length * 0.15);
  if (!process.env.ONLY) {
    assert.equal(new Set(catalog.map((p) => p.id)).size, catalog.length);
    for (const id of pilot) assert(lessons[id]?.guide);
    assert(weak.every((id) => (Number(id.slice(1)) - 1) % 50 < 10 && !pilot.has(id)));
    if (!process.argv.includes('--sample'))
      assert.equal(
        weak.length,
        0,
        weak.length + ' bài chưa đủ số khối hoặc nhân vật theo mức. Xem danh sách weak.',
      );
  }
  if (process.env.WRITE_FRAMES && process.env.ONLY && !failed.length) {
    let text = read('frames.js');
    if (!text.endsWith('\n')) text += '\n';
    for (const [id, shots] of Object.entries(frames)) {
      if (!process.env.ONLY.includes(id)) continue;
      const line = '  ' + id + ': ' + JSON.stringify(shots);
      const have = new RegExp('^  ' + id + ': .*$', 'm');
      if (have.test(text)) text = text.replace(have, (old) => line + (/,$/.test(old) ? ',' : ''));
      else text = text.replace(/,?\n};\n?$/, ',\n' + line + '\n};\n');
    }
    fs.writeFileSync('frames.js', text);
    console.log('Đã ghi khung', Object.keys(frames).filter((id) => process.env.ONLY.includes(id)).join(' '));
  }
  if (!process.env.ONLY && !failed.length) {
    if (process.env.RECORD)
      fs.writeFileSync(
        'frames.js',
        'const frames = {\n' +
          Object.entries(frames)
            .map(([k, v]) => '  ' + k + ': ' + JSON.stringify(v))
            .join(',\n') +
          '\n};\n',
      );
    else {
      const saved = require('node:vm').runInNewContext(read('frames.js') + ';JSON.stringify(frames)');
      const existing = JSON.parse(saved);
      assert.equal(Object.keys(existing).length, catalog.length);
      for (const p of catalog) {
        assert.equal(existing[p.id].length, 3);
        assert.deepEqual(existing[p.id][0], frames[p.id][0], p.id + ' · Cảnh mẫu đã thay đổi');
      }
    }
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
