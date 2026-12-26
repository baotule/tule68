// Mỗi hàng khai báo mã Scratch, nhãn hiển thị và các đầu vào theo thứ tự.
const menus = {
  COSTUME: 'looks_costume',
  COLOR_PARAM: 'pen_menu_colorParam',
  TOWARDS: 'motion_pointtowards_menu',
  TO: 'motion_glideto_menu',
  BACKDROP: 'looks_backdrops',
  DISTANCETOMENU: 'sensing_distancetomenu',
  TOUCHINGOBJECTMENU: 'sensing_touchingobjectmenu',
  OBJECT: 'sensing_of_object_menu',
  KEY_OPTION: 'sensing_keyoptions',
};
const spec = {
  click: ['event_whenthisspriteclicked', 'khi bấm vào nhân vật này'],
  tell: ['looks_sayforsecs', 'nói %1 trong %2 giây', 'MESSAGE', 'SECS'],
  not: ['operator_not', 'không phải %1', 'OPERAND'],
  pressed: ['sensing_mousedown', 'chuột được nhấn?'],
  costume: ['looks_costumenumbername', 'trang phục %1', '#NUMBER_NAME'],
  sky: ['looks_backdropnumbername', 'phông nền %1', '#NUMBER_NAME'],
  together: ['event_broadcast', 'phát tin %1', 'BROADCAST_INPUT'],
  wear: ['looks_switchcostumeto', 'đổi trang phục thành %1', 'COSTUME'],
  nextCostume: ['looks_nextcostume', 'trang phục kế tiếp'],
  back: ['looks_switchbackdropto', 'đổi phông nền thành %1', 'BACKDROP'],
  ofDir: ['sensing_of', 'hướng của %2', '#PROPERTY', 'OBJECT'],
  ofX: ['sensing_of', 'tọa độ x của %2', '#PROPERTY', 'OBJECT'],
  ofY: ['sensing_of', 'tọa độ y của %2', '#PROPERTY', 'OBJECT'],
  distance: ['sensing_distanceto', 'khoảng cách tới %1', 'DISTANCETOMENU'],
  touch: ['sensing_touchingobject', 'đang chạm %1?', 'TOUCHINGOBJECTMENU'],
  color: ['sensing_touchingcolor', 'đang chạm màu %1?', 'COLOR'],
  held: ['sensing_keypressed', 'phím %1 được bấm?', 'KEY_OPTION'],
  push: ['data_addtolist', 'thêm phần tử %1 vào trong %2', 'ITEM', '#LIST'],
  del: ['data_deleteoflist', 'xóa phần tử thứ %1 của %2', 'INDEX', '#LIST'],
  wipe: ['data_deletealloflist', 'xóa hết tất cả trong liệt kê %1', '#LIST'],
  param: ['argument_reporter_string_number', '%1', '#VALUE'],
  def: ['procedures_definition', 'định nghĩa %1 %2', 'custom_block', 'label'],
  use: ['procedures_call', '%1 %2', 'procedure', 'arg'],
  volume: ['sound_setvolumeto', 'đặt âm lượng thành %1 %', 'VOLUME'],
  note: ['music_playNoteForBeats', 'phát nốt %1 trong %2 nhịp', 'NOTE', 'BEATS'],
  rest: ['music_restForBeats', 'nghỉ %1 nhịp', 'BEATS'],
  tempo: ['music_setTempo', 'đặt nhịp độ bằng %1', 'TEMPO'],
  mod: ['operator_mod', '%1 chia lấy dư %2', 'NUM1', 'NUM2'],
  round: ['operator_round', 'làm tròn %1', 'NUM'],

  flag: ['event_whenflagclicked', 'Khi bấm vào ⚑'],
  key: ['event_whenkeypressed', 'khi bấm phím %1', '#KEY_OPTION'],
  receive: ['event_whenbroadcastreceived', 'khi nhận %1', '#BROADCAST_OPTION'],
  send: ['event_broadcastandwait', 'phát tin %1 và đợi', 'BROADCAST_INPUT'],
  go: ['motion_gotoxy', 'đi tới điểm x: %1 y: %2', 'X', 'Y'],
  glide: ['motion_glidesecstoxy', 'lướt trong %1 giây tới điểm x: %2 y: %3', 'SECS', 'X', 'Y'],
  sety: ['motion_sety', 'đặt y bằng %1', 'Y'],
  x: ['motion_setx', 'đặt x bằng %1', 'X'],
  dx: ['motion_changexby', 'thay đổi x một lượng %1', 'DX'],
  dy: ['motion_changeyby', 'thay đổi y một lượng %1', 'DY'],
  pos: ['motion_xposition', 'tọa độ x'],
  height: ['motion_yposition', 'tọa độ y'],
  heading: ['motion_direction', 'hướng'],
  goMouse: ['motion_goto', 'đi tới %1', 'TO'],
  glideTo: ['motion_glideto', 'lướt trong %1 giây tới %2', 'SECS', 'TO'],
  toward: ['motion_pointtowards', 'hướng về phía %1', 'TOWARDS'],
  dir: ['motion_pointindirection', 'đặt hướng bằng %1', 'DIRECTION'],
  move: ['motion_movesteps', 'di chuyển %1 bước', 'STEPS'],
  turn: ['motion_turnright', 'xoay ↻ %1 độ', 'DEGREES'],
  say: ['looks_say', 'nói %1', 'MESSAGE'],
  show: ['looks_show', 'hiện'],
  front: ['looks_gotofrontback', 'đi tới lớp %1', '#FRONT_BACK'],
  hide: ['looks_hide', 'ẩn'],
  size: ['looks_setsizeto', 'đặt kích thước thành %1 %', 'SIZE'],
  grow: ['looks_changesizeby', 'đổi kích thước một lượng %1', 'CHANGE'],
  effect: ['looks_seteffectto', 'đặt hiệu ứng %1 bằng %2', '#EFFECT', 'VALUE'],
  play: ['sound_playuntildone', 'phát âm thanh %1 đến hết', 'SOUND_MENU'],
  clear: ['pen_clear', 'Xóa tất cả'],
  up: ['pen_penUp', 'nhấc bút'],
  down: ['pen_penDown', 'đặt bút'],
  penHue: ['pen_changePenColorParamBy', 'thay đổi màu của bút một lượng %2', 'COLOR_PARAM', 'VALUE'],
  penColor: ['pen_setPenColorToColor', 'đặt màu bút %1', 'COLOR'],
  width: ['pen_setPenSizeTo', 'đặt kích thước bút vẽ bằng %1', 'SIZE'],
  ask: ['sensing_askandwait', 'hỏi %1 và đợi', 'QUESTION'],
  answer: ['sensing_answer', 'trả lời'],
  mx: ['sensing_mousex', 'tọa độ x con trỏ chuột'],
  my: ['sensing_mousey', 'tọa độ y con trỏ chuột'],
  timer: ['sensing_timer', 'đồng hồ bấm giờ'],
  reset: ['sensing_resettimer', 'đặt lại đồng hồ bấm giờ'],
  waitFor: ['control_wait_until', 'đợi đến khi %1', 'CONDITION'],
  wait: ['control_wait', 'đợi %1 giây', 'DURATION'],
  repeat: ['control_repeat', 'lặp lại %1', 'TIMES', 'SUBSTACK'],
  until: ['control_repeat_until', 'lặp lại cho đến khi %1', 'CONDITION', 'SUBSTACK'],
  loop: ['control_forever', 'liên tục', 'SUBSTACK'],
  if: ['control_if', 'nếu %1 thì', 'CONDITION', 'SUBSTACK'],
  either: ['control_if_else', 'nếu %1 thì', 'CONDITION', 'SUBSTACK', 'SUBSTACK2'],
  clone: ['control_create_clone_of', 'tạo bản sao của %1', 'CLONE_OPTION'],
  start: ['control_start_as_clone', 'khi tôi bắt đầu là một bản sao'],
  remove: ['control_delete_this_clone', 'xóa bản sao này'],
  set: ['data_setvariableto', 'đặt %1 thành %2', '#VARIABLE', 'VALUE'],
  add: ['data_changevariableby', 'thay đổi %1 một lượng %2', '#VARIABLE', 'VALUE'],
  item: ['data_itemoflist', 'phần tử thứ %1 của %2', 'INDEX', '#LIST'],
  itemnum: ['data_itemnumoflist', 'vị trí đầu tiên của %1 trong %2', 'ITEM', '#LIST'],
  contains: ['data_listcontainsitem', '%2 chứa %1?', 'ITEM', '#LIST'],
  insert: ['data_insertatlist', 'chèn %1 vào vị trí %2 của %3', 'ITEM', 'INDEX', '#LIST'],
  replace: ['data_replaceitemoflist', 'thay phần tử %1 bằng %2 trong %3', 'INDEX', 'ITEM', '#LIST'],
  length: ['data_lengthoflist', 'kích thước của %1', '#LIST'],
  define: ['procedures_definition', 'định nghĩa %1', 'custom_block'],
  call: ['procedures_call', '%1', 'procedure'],
  letter: ['operator_letter_of', 'ký tự thứ %1 của %2', 'LETTER', 'STRING'],
  strLen: ['operator_length', 'độ dài của %1', 'STRING'],
  join: ['operator_join', 'kết hợp %1 %2', 'STRING1', 'STRING2'],
  math: ['operator_mathop', '%1 của %2', '#OPERATOR', 'NUM'],
  random: ['operator_random', 'lấy ngẫu nhiên từ %1 đến %2', 'FROM', 'TO'],
};
for (const [sign, name] of Object.entries({
  '+': 'add',
  '-': 'subtract',
  '×': 'multiply',
  '/': 'divide',
  '>': 'gt',
  '<': 'lt',
  '=': 'equals',
  hoặc: 'or',
  và: "and",
})) {
  const prefix = ['+', '-', '×', '/'].includes(sign) ? 'NUM' : 'OPERAND';
  spec[sign] = ['operator_' + name, '%1 ' + sign + ' %2', prefix + '1', prefix + '2'];
}
const fault = (correct, wrong) => ({ correct, wrong });
const choose = (arg, broken) => (arg?.correct !== undefined ? arg[broken ? 'wrong' : 'correct'] : arg);
const variableId = (name) => 'v_' + name;
const listId = (name) => 'l_' + name;
const messageId = (name) => 'm_' + name;
function compile(scripts, actor, broken, messages) {
  const blocks = {};
  let count = 0;
  function create(opcode, parent, shadow = false) {
    const id = 'a' + actor + 'b' + ++count;
    blocks[id] = { opcode, parent, shadow, topLevel: !parent, next: null, inputs: {}, fields: {} };
    return id;
  }
  function chain(rows, parent) {
    let first, last;
    for (const row of rows) {
      const id = build(row, last || parent);
      if (last) blocks[last].next = id;
      else first = id;
      last = id;
    }
    return first;
  }
  function build([key, ...args], parent) {
    const [opcode, , ...slots] = spec[key];
    const id = create(opcode, parent);
    const b = blocks[id];
    slots.forEach((slot, i) => {
      const v = choose(args[i], broken);
      if (slot === 'label') return;
      if (menus[slot] && !Array.isArray(v)) {
        const sub = create(key === 'goMouse' ? 'motion_goto_menu' : menus[slot], id, true);
        blocks[sub].fields[slot] = [v];
        b.inputs[slot] = [1, sub];
      } else if (slot === 'COLOR') b.inputs.COLOR = [1, [9, v]];
      else if (slot.startsWith('#')) {
        const field = slot.slice(1);
        if (field === 'BROADCAST_OPTION') messages[messageId(v)] = v;
        const ref = { VARIABLE: variableId, LIST: listId, BROADCAST_OPTION: messageId }[field];
        b.fields[field] = ref ? [v, ref(v)] : [v];
      } else if (slot.startsWith('SUBSTACK')) {
        b.inputs[slot] = [2, chain(v, id)];
      } else if (slot === 'custom_block' || slot === 'procedure') {
        const mutation = { tagName: 'mutation', children: [], proccode: v, argumentids: '[]', warp: 'false' };
        const arg = key === 'def' || key === 'use';
        if (arg) {
          mutation.proccode += ' %s';
          mutation.argumentids = '["arg"]';
        }
        if (key === 'define' || key === 'def') {
          const proto = create('procedures_prototype', id, true);
          blocks[proto].mutation = { ...mutation, argumentnames: '[]', argumentdefaults: '[]' };
          if (arg) {
            const input = create('argument_reporter_string_number', proto, true);
            blocks[input].fields.VALUE = [args[1]];
            blocks[proto].inputs.arg = [1, input];
            Object.assign(blocks[proto].mutation, {
              argumentnames: JSON.stringify([args[1]]),
              argumentdefaults: '[""]',
            });
          }
          b.inputs[slot] = [1, proto];
        } else b.mutation = mutation;
      } else if (slot === 'BROADCAST_INPUT') {
        messages[messageId(v)] = v;
        b.inputs[slot] = [1, [11, v, messageId(v)]];
      } else if (slot === 'CLONE_OPTION' || slot === 'SOUND_MENU') {
        const sub = create(key === 'clone' ? 'control_create_clone_of_menu' : 'sound_sounds_menu', id, true);
        blocks[sub].fields[slot] = [v];
        b.inputs[slot] = [1, sub];
      } else {
        const string = /^(ITEM|arg|MESSAGE|QUESTION|VALUE|OPERAND.|STRING.?)$/.test(slot);
        const type = string ? 10 : slot === 'TIMES' ? 6 : slot === 'DIRECTION' ? 8 : 4;
        if (Array.isArray(v)) {
          const expr = v[0] === 'var' ? [12, v[1], variableId(v[1])] : build(v, id);
          b.inputs[slot] =
            slot === 'CONDITION' || key === 'hoặc' || key === 'not' ? [2, expr] : [3, expr, [type, string ? '' : '0']];
        } else b.inputs[slot] = [1, [type, String(v)]];
      }
    });
    return id;
  }
  let x = 36;
  for (const [index, ...rows] of scripts)
    if (index === actor) {
      Object.assign(blocks[chain(rows, null)], { x, y: 40 });
      x += Math.max(410, JSON.stringify(rows).length * 3);
    }
  return blocks;
}
const variants = ['1-canh-mau', '2-hoan-chinh', '3-tim-loi'];
const fileName = (p, mode) => p.id + '-' + variants[mode] + '.sb3';
function pack(p, mode = 1, lesson = lessons[p.id]) {
  const broken = mode === 2;
  const starter = mode === 0;
  if (broken && lesson.bugs) lesson = { ...lesson, scripts: distort(lesson) };
  const files = new Map(),
    messages = {},
    monitors = [];
  function asset(data, format, name, props) {
    const assetId = typeof data === 'string' ? D1Zip.md5Str(data) : D1Zip.md5Bytes(data);
    const md5ext = assetId + '.' + format;
    files.set(md5ext, data);
    return { assetId, md5ext, dataFormat: format, name, ...props };
  }
  const targets = ['Stage', ...p.actors].map((name, i) => {
    const isStage = i === 0;
    const pixar = p.n && typeof pixarReady === 'function' && pixarReady(p);
    if (p.n && !pixar) throw Error('Thiếu hình ' + p.id);
    const obj = prop(p, i - 1);
    const cx = isStage ? 240 : obj ? obj.w / 2 : pixar ? 160 : 40;
    const cy = isStage ? 180 : obj ? obj.h / 2 : pixar ? 160 : 40;
    const coding = lesson.scripts.some((s) => s[0] === i - 1) && !lesson.given?.includes(i - 1);
    const art = pixar
      ? isStage
        ? pixarStage(p, false)
        : pixarCostume(p, i - 1, 0)
      : p.n
        ? illustrate(p, i, 0)
        : isStage
          ? scene(p.index)
          : sprite(p.index, i - 1);
    const blocks = isStage ? {} : compile(lesson.scripts, i - 1, broken, messages);
    const target = {
      name,
      isStage,
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: starter && coding ? {} : blocks,
      comments:
        starter && coding
          ? {
              ['todo' + i]: {
                blockId: null,
                x: 24,
                y: 24,
                width: 238,
                height: 94,
                minimized: false,
                text:
                  lesson.notes?.[i - 1] ||
                  name +
                    ' · ' +
                    p.title +
                    '\n' +
                    (i === 1 ? p.goal : 'Theo dõi tín hiệu của bạn và đáp lại đúng lúc.'),
              },
            }
          : {},
      currentCostume: 0,
      costumes: [
        asset(art, 'svg', isStage ? 'Sân khấu' : name, {
          bitmapResolution: 1,
          rotationCenterX: cx,
          rotationCenterY: cy,
        }),
      ],
      sounds: [],
      volume: 100,
      layerOrder: lesson.layers?.[i - 1] ?? i,
    };
    if (!p.n && isStage && lighting[p.index]) {
      target.costumes = lighting[p.index].map(([title], pose) =>
        asset(scene(p.index, pose), 'svg', title, {
          bitmapResolution: 1,
          rotationCenterX: cx,
          rotationCenterY: cy,
        }),
      );
    }
    if (!p.n && obj) {
      target.costumes = obj.poses.map((svg, pose) =>
        asset(svg, 'svg', ['Một', 'Hai', 'Ba'][pose], {
          bitmapResolution: 1,
          rotationCenterX: cx,
          rotationCenterY: cy,
        }),
      );
    }
    if (p.n) {
      target.costumes[0].name = isStage ? 'Ngày' : 'Một';
      if (!obj || obj.poses.length > 1)
        target.costumes.push(
          asset(
            pixar ? (isStage ? pixarStage(p, true) : pixarCostume(p, i - 1, 1)) : illustrate(p, i, 1),
            'svg',
            isStage ? 'Đêm' : 'Hai',
            {
              bitmapResolution: 1,
              rotationCenterX: cx,
              rotationCenterY: cy,
            },
          ),
        );
      if (obj && obj.poses.length > 2) {
        target.costumes.push(
          asset(pixarCostume(p, i - 1, 2), 'svg', 'Ba', {
            bitmapResolution: 1,
            rotationCenterX: cx,
            rotationCenterY: cy,
          }),
        );
      }
      if (obj && obj.poses.length > 3) {
        for (let pose=3;pose<obj.poses.length;pose++)
          target.costumes.push(asset(pixarCostume(p, i - 1, pose), 'svg', ['Một','Hai','Ba','Bốn','Năm','Sáu'][pose] || String(pose+1), {
            bitmapResolution: 1, rotationCenterX: cx, rotationCenterY: cy
          }));
      }
      if (pixar && !isStage && !obj)
        target.costumes.push(
          asset(pixarCostume(p, i - 1, 2), 'svg', 'Ba', {
            bitmapResolution: 1,
            rotationCenterX: 160,
            rotationCenterY: 160,
          }),
        );
      if (i === 1 && lesson.music)
        for (const [j, title] of ['Gõ', 'Sáo', 'Ting'].entries())
          target.sounds.push(
            asset(bell([196, 523, 1046][j]), 'wav', title, { rate: 22050, sampleCount: 11025 }),
          );
    }
    if (isStage) {
      Object.assign(target, {
        currentCostume: lesson.scripts.some(
          (s) => s[1][0] === 'flag' && s[2]?.[0] === 'back' && s[2][1] === 'Đêm',
        )
          ? 1
          : 0,
        broadcasts: messages,
        tempo: 60,
        videoTransparency: 50,
        videoState: 'off',
        textToSpeechLanguage: null,
      });
      for (const v of lesson.vars || []) {
        const id = variableId(v);
        target.variables[id] = [v, 0];
        monitors.push({
          id,
          mode: 'default',
          opcode: 'data_variable',
          params: { VARIABLE: v },
          spriteName: null,
          value: 0,
          width: 0,
          height: 0,
          x: lesson.varPositions?.[v]?.[0] ?? 6,
          y: lesson.varPositions?.[v]?.[1] ?? (6 + 28 * monitors.length),
          visible: !lesson.hiddenVars?.includes(v),
          sliderMin: 0,
          sliderMax: 100,
          isDiscrete: true,
        });
      }
      for (const [v, values] of Object.entries(lesson.lists || {})) {
        const id = listId(v);
        target.lists[id] = [v, values];
        const layout = lesson.visibleLists?.[v];
        if (layout) {
          const [x,y,width,height] = layout;
          monitors.push({id,mode:'list',opcode:'data_listcontents',params:{LIST:v},spriteName:null,value:values.slice(),x,y,width,height,visible:true});
        }
      }
    } else {
      const [x, y] = lesson.positions?.[i - 1] || [0, 0];
      Object.assign(target, {
        x,
        y,
        size: lesson.sizes?.[i - 1] || (pixar && !obj ? 40 : 100),
        direction: 90,
        visible: true,
        draggable: false,
        rotationStyle: lesson.rotationStyle || (lesson.upright ? "don't rotate" : 'all around'),
      });
      // Dùng cả vị trí mở đầu đã ghi trong chồng cờ của bài cũ.
      for (const [actor, hat, ...rows] of lesson.scripts) {
        if (actor !== i - 1 || hat[0] !== 'flag') continue;
        for (const [op, v, w] of rows) {
          if (op === 'go' && Number.isFinite(v) && Number.isFinite(w)) Object.assign(target, { x: v, y: w });
          else if (op === 'dir' && Number.isFinite(v)) target.direction = v;
          else if (op === 'size' && Number.isFinite(v)) target.size = v;
          else if (op === 'hide' || op === 'show') target.visible = op === 'show';
          else if (
            !['clear', 'up', 'set', 'reset', 'wipe', 'wear', 'back', 'say', 'width', 'effect'].includes(op)
          )
            break;
        }
      }
      if (lesson.bell && i === 1)
        target.sounds.push(asset(bell(), 'wav', 'Chuông', { rate: 22050, sampleCount: 11025 }));
    }
    return target;
  });
  const project = {
    targets,
    monitors,
    extensions: lesson.pen ? ['pen'] : lesson.music ? ['music'] : [],
    meta: { semver: '3.0.0', vm: '5.0.300', agent: 'Kho Scratch D1' },
  };
  files.set('project.json', JSON.stringify(project));
  return D1Zip.buildZipBytes(Array.from(files, ([name, data]) => ({ name, data })));
}
// Các phép sửa theo đường dẫn tới khối, áp dụng từ cuối về đầu để giữ chỉ số.
function distort(l) {
  const copy = JSON.parse(JSON.stringify(l.scripts));
  for (const { path, kind, wrong } of [...l.bugs].reverse()) {
    const at = path.slice(0, -1).reduce((a, i) => a[i], copy),
      i = path.at(-1);
    if (kind === 'omit') at.splice(i, 1);
    else if (kind === 'swap') [at[i], at[i + 1]] = [at[i + 1], at[i]];
    else if (kind === 'out') {
      const row = at[i];
      at.splice(i + 1, 0, row[2].pop());
    } else at[i] = wrong;
  }
  return copy;
}
function describe(row) {
  const [op, ...args] = row;
  if (op === 'var') return args[0];
  return spec[op][1]
    .replace(/%(\d)/g, (_, n) => {
      const arg = choose(args[n - 1], false);
      return Array.isArray(arg)
        ? '(' + describe(arg) + ')'
        : op==='front' ? (arg==='front'?'trên cùng':'dưới cùng') : ({
            space: 'trắng',
            'right arrow': 'mũi tên phải',
            number: 'số',
            floor: 'làm tròn xuống',
            abs: 'giá trị tuyệt đối',
            _edge_: 'cạnh',
            _myself_: 'bản thân tôi',
            _mouse_: 'chuột',
            COLOR: 'màu',
            sqrt: 'căn bậc hai',
          }[arg] ?? arg);
    })
    .replace('⚑', 'cờ xanh');
}
function makeLesson(id, l) {
  const p = catalog.find((x) => x.id === id);
  const { scripts, bugs, hint } = l;
  // Với bài cần vị trí chuột, cho học sinh thời gian đặt tay sau cờ xanh.
  const timed = scripts[0].some((r) => r[0] === 'hide');
  const flag = scripts[0];
  const start = scripts.find((s) => s[1][0] === 'key');
  if (start) {
    const automatic = timed || /\["(mx|my|held)"/.test(JSON.stringify(scripts));
    start[1] = automatic ? ['receive', 'Bắt đầu'] : ['click'];
    if (automatic) {
      flag.push(['say', 'Chuẩn bị trong 2 giây!'], ['wait', 2], ['say', ''], ['send', 'Bắt đầu']);
      p.control = timed ? 'Chờ hai giây' : 'Đặt con trỏ hoặc chạm trong hai giây đầu';
    } else {
      if (!flag.some((r) => r[0] === 'say')) flag.push(['tell', 'Bấm vào mình nhé!', 1]);
      p.control = 'Bấm ' + p.actors[start[0]];
    }
    function touchInput(rows) {
      if (!Array.isArray(rows)) return;
      if (rows[0] === 'held') rows.splice(0, 2, 'pressed');
      else rows.forEach(touchInput);
    }
    touchInput(scripts);
    for (const bug of bugs) touchInput(bug.wrong);
  }
  const [task, tip] = hint.split(':');
  l.score = [p.goal, ...criteria[id].slice(0, 3)];
  l.extra = [[task + ' · ' + p.title, tip], criteria[id].slice(3)];
  const ranges = scripts.map((s, i) => [i, 0, s.length - 1]);
  while (ranges.length < 4) {
    const j = ranges.reduce((best, r, i) => (r[2] - r[1] > ranges[best][2] - ranges[best][1] ? i : best), 0);
    const [i, a, b] = ranges[j],
      mid = Math.ceil((a + b) / 2);
    if (mid === b) throw Error(id);
    ranges.splice(j, 1, [i, a, mid], [i, mid, b]);
  }
  const why = {
    flag: 'chuẩn bị trạng thái ban đầu',
    click: 'bắt đầu khi em bấm nhân vật',
    receive: 'phản hồi đúng tín hiệu',
    start: 'điều khiển riêng từng bản sao',
    def: 'dùng lại cùng quy tắc với nhiều dữ liệu',
    repeat: 'thực hiện đủ số lượt',
    until: 'dừng khi đạt điều kiện',
    if: 'chỉ thực hiện khi điều kiện đúng',
    either: 'xử lý cả hai trường hợp',
    set: 'lưu kết quả cho bước tiếp theo',
    say: 'cho người xem biết kết quả',
    go: 'xác định vị trí trên sân khấu',
    send: 'đồng bộ hai chồng lệnh',
    ask: 'lấy dữ liệu từ bàn phím',
    note: 'tạo cao độ cho giai điệu',
    back: 'báo hiệu chuyển cảnh',
    wear: 'thay đổi dáng nhân vật',
    add: 'cập nhật bộ đếm',
    down: 'ghi lại đường đi',
    up: 'di chuyển mà không thêm nét',
    wait: 'giúp người xem theo kịp',
    wipe: 'tránh dữ liệu cũ',
    move: 'tiến theo hướng hiện tại',
    dx: 'dịch ngang mà vẫn giữ nguyên độ cao',
    dy: 'thay đổi độ cao mà vẫn giữ nguyên vị trí ngang',
    turn: 'đổi hướng trước khi đi tiếp',
    dir: 'chọn hướng xuất phát',
    glide: 'giúp người xem thấy đường đi đến đích',
    play: 'nghe hết âm trước khi chuyển sang thao tác kế tiếp',
    tempo: 'quy định số nhịp trong một phút',
    hide: 'giấu nhân vật trong lúc chuyển cảnh',
    show: 'đưa nhân vật trở lại sân khấu',
    effect: 'biểu diễn trạng thái bằng màu sắc',
    clear: 'xóa nét cũ trước khi vẽ',
    push: 'lưu các phần tử theo thứ tự',
    del: 'loại phần tử đã xử lý',
    reset: 'bắt đầu tính thời gian từ 0',
    use: 'áp dụng quy tắc đã định nghĩa',
  };
  l.steps = ranges.map(([i, a, b], j) => {
    const row = scripts[i][a + 1],
      last = scripts[i][b];
    const [op, first, second] = last;
    const shown = (v) => (Array.isArray(v) && typeof v[0] === 'string' ? describe(v) : v);
    const checks = {
      set: 'Đọc biến ' + first + ' và đối chiếu với ' + shown(second) + '.',
      say: 'So sánh lời thoại với nội dung trong ô nói.',
      wear: 'Kiểm tra trang phục hiện tại có tên ' + first + '.',
      back: 'Quan sát phông ' + first + ' trên sân khấu.',
      dx: 'So với trước đó, x thay đổi ' + shown(first) + ' còn y giữ nguyên.',
      dy: 'So với trước đó, y thay đổi ' + shown(first) + ' còn x giữ nguyên.',
      push: 'Mở danh sách ' + second + ' và xem phần tử cuối.',
      hide: 'Kiểm tra nhân vật đã biến mất.',
      show: 'Kiểm tra nhân vật đã xuất hiện.',
      play: 'Nghe trọn âm ' + first + ' trước khi chuyển bước.',
      if: 'Thử một lần thỏa điều kiện và một lần không thỏa, so sánh kết quả.',
      either: 'Đổi dữ liệu để lần lượt chạy cả hai nhánh.',
      wipe: 'Kiểm tra danh sách ' + first + ' đã trống.',
    };
    return [
      i,
      a,
      b,
      'Ghép từ khối “' + describe(row) + '” để ' + (why[row[0]] || 'thực hiện nhiệm vụ của ' + p.title) + '.',
      j === ranges.length - 1
        ? l.score.slice(1).join('. ') + '.'
        : 'Chạy thử chồng lệnh và kiểm tra đến khối “' +
          describe(last) +
          '”. ' +
          (checks[op] ||
            (last[0] === 'repeat'
              ? 'Đếm đủ ' + describe(last).slice(8) + ' lượt.'
              : last[0] === 'go'
                ? 'Đối chiếu hai tọa độ trên sân khấu.'
                : 'Quan sát ' + p.actors[scripts[i][0]] + ' khi khối sáng lên.')),
    ];
  });
  if (l.round) {
    const { guide, call } = l.round;
    const flagTask = l.pen ? 'Mở Bút vẽ để xóa nét cũ. ' : l.music ? 'Mở nhóm Âm nhạc. ' : '';
    const purpose = {
      S202: 'Chia đôi rồi nói số viên mỗi bạn nhận. Dùng Mỗi để chọn hình. Số 3 chọn dáng Ba, số 5 quay vòng về dáng Hai.',
      S260: 'Mở chốt trái trước. Chỉ tăng Khóa khi Thẻ bằng 6. Đặt cả đổi cảnh, đổi dáng và tin Đích trong nhánh đủ hai chốt.',
      S453: 'Cho Thỏ theo vé A ra khỏi hàng. Xóa mục đầu trước khi gọi Rùa tiến lên đọc tên vé mới.',
      S456: 'Lấy mục cuối theo độ dài Dãy. Khi hết vé mới chốt thời gian và báo cho bạn in mã.',
      S459: 'Dùng số mục đã ghi để chọn điểm kế tiếp. Chỉ gửi tin Kết sau khi đã chấm cả ba phiếu.',
    };
    for (const step of l.steps) {
      const [i, from, to] = step;
      const [actor, [event, name, param], ...body] = scripts[i];
      const who = p.actors[actor],
        first = body[0],
        last = scripts[i][to];
      const main =
        actor === 0 &&
        (i === 1 ||
          (i === 0 && body.some(([op]) => ['repeat', 'until', 'waitFor', 'if', 'either'].includes(op))));
      const part = scripts[i].slice(Math.max(2, from + 1), to + 1);
      const vars = part.filter(([op]) => op === 'set').map(([, key]) => key);
      let job = guide,
        check = l.score[3];
      if (event === 'def') {
        job = 'Tạo khối ' + name + ' với ô nhập ' + param + '. ' + guide;
        check = 'Đối chiếu giá trị truyền vào ' + name + ' ở mỗi lần gọi.';
      } else if (event === 'start') {
        job = 'Cho từng bản sao bắt đầu riêng khi xuất hiện. ' + guide;
        check = l.score[2];
      } else if (event === 'flag' && !main) {
        job =
          (actor ? '' : flagTask) +
          (vars.length
            ? 'Đặt lại ' + vars.join(', ') + ' để lượt mới không dùng số cũ. ' + call + '.'
            : 'Đưa ' +
              who +
              ' về trạng thái đầu lượt để ' +
              p.control.charAt(0).toLowerCase() +
              p.control.slice(1) +
              '.');
        check = 'Bấm cờ lần nữa và đối chiếu “' + describe(last) + '”.';
      } else if (event === 'click' && actor !== 0) {
        check = 'Bấm thử ' + who + ' và quan sát “' + describe(last) + '”.';
        if (first[0] === 'set') {
          job = 'Ghi ' + first[2] + ' vào ' + first[1] + ' trước khi phát tin để bạn nhận đúng số.';
          check = 'Đổi thẻ, kiểm tra kết quả ứng với số vừa chọn.';
        } else if (first[0] === 'tell') {
          job = 'Khi chạm ' + who + ', cho hiện gợi ý để người chơi biết cách làm tiếp.';
        } else if (first[0] === 'if' && who.startsWith('Chọn ')) {
          job =
            'Chỉ khi Thẻ bằng 0 mới ghi ' +
            who.slice(5) +
            (id === 'S353' ? ' để Thỏ kiểm tra.' : ' và phát tin Đã chọn.');
          check = 'Bấm nhanh hai thẻ. Chỉ số đầu tiên được nhận. Bấm cờ để chọn lại.';
        } else if (who === 'Đồng hồ') {
          job =
            id === 'S457'
              ? 'Chỉ cho xuất phát khi thời gian còn bằng 0 để tránh chạy hai lượt cùng lúc.'
              : 'Nếu chưa đo, nhắc cách chơi. Khi có kết quả, đọc số giây đã ghi.';
        } else if (who === 'Chuông') {
          job = 'Dãy trống thì ra hiệu lật thẻ. Bấm thêm lần nữa chỉ đọc số thẻ.';
        } else if (who === 'Hàng thẻ') {
          job = 'Chờ đủ bốn thẻ. Cho Đọc đi từ mục đầu đến mục cuối, mỗi lần đọc một số.';
        } else if (id === 'S408') {
          job = 'Chỉ bắt đầu khi Dãy trống và chưa có hộp nào được tính.';
        } else if (first[0] === 'either') {
          job =
            'Cho ' +
            who +
            ' di chuyển khi Dãy có ' +
            first[1][2] +
            ' mục. Sai thứ tự thì nhắc bạn thử lại và giữ nguyên Dãy.';
          check = 'Thử sai thứ tự rồi thực hiện đúng. ' + l.score[2] + '.';
        }
      } else if (main) {
        job = (i === 1 && purpose[id]) || guide;
      } else if (event === 'receive') {
        const act =
          first[0] === 'wear'
            ? 'đổi hình để báo trạng thái mới'
            : first[0] === 'glide'
              ? 'di chuyển tới vị trí tiếp theo'
              : first[0] === 'say'
                ? 'đọc kết quả vừa tính'
                : id === 'S408'
                  ? 'chỉ di chuyển khi đến lượt vật này'
                  : 'thực hiện phần việc của mình';
        job =
          'Dùng tin “' +
          name +
          '” để ' +
          who +
          ' ' +
          act +
          '. ' +
          (body.length > 1 || first[0] === 'if' ? guide : 'Ghép “' + describe(first) + '”.');
        check = 'Chạy tới lúc phát tin “' + name + '”. Kiểm tra “' + describe(last) + '”.';
      }
      if (from) {
        job =
          'Nối tới “' +
          describe(last) +
          '” để ' +
          (why[last[0]] || 'hoàn thành phần của ' + who) +
          '. ' +
          job;
      }
      step[3] = job;
      step[4] = check;
    }
    if (id === 'S404') {
      const route = [
        ['Chọn dáng Hai để hiện bản đồ chưa đo. Đặt sẵn đoạn ngắn 4 cm.', 'Thấy hai đầu đường trên bản đồ.'],
        ['Cho người chơi 2 giây đọc lời nhắc và quyết định giữ hay thả chuột.', 'Ô Mét hiện cách chọn.'],
        [
          'Nếu đang giữ chuột thì lấy 6 cm. Chọn dáng theo số đo rồi nhân 1000 để ra cm thật.',
          'Có 3 dáng nên số 4 quay về dáng Một, số 6 về dáng Ba.',
        ],
        [
          'Chia số cm thật cho 100 để đổi sang mét rồi ghép đơn vị m.',
          'Bấm cờ và thả tay được 40 m. Bấm cờ rồi giữ chuột trên sân khấu được 60 m.',
        ],
      ];
      l.steps.forEach((step, j) => step.splice(3, 2, ...route[j]));
    }
    l.notes = p.actors.map((actor, i) => (i === 0 ? p.goal : actor + ' · ' + call + '. ' + p.control + '.'));
  }
  l.fix = bugs
    .map(({ path, kind, wrong }, j) => {
      const parent = path.slice(0, -1).reduce((a, i) => a[i], scripts),
        i = path.at(-1),
        r = parent[i],
        label = describe(r);
      const script = scripts[path[0]];
      return (
        j +
        1 +
        '. ' +
        p.actors[script[0]] +
        ', chồng “' +
        describe(script[1]) +
        '”. ' +
        (kind === 'omit'
          ? (r[0] === 'set' && script[1][0] === 'flag'
              ? 'Quên đặt lại biến khi bắt đầu nên lần chạy sau có thể dùng số cũ. Thêm “'
              : 'Thiếu thao tác nên kết quả chưa đủ. Thêm “') +
            label +
            '” sau “' +
            describe(parent[i - 1] || script[1]) +
            '”.'
          : kind === 'swap'
            ? 'Thứ tự bị đảo. Đặt “' +
              label +
              '” trước “' +
              describe(parent[i + 1]) +
              '” để thao tác đúng lúc.'
            : kind === 'out'
              ? 'Khối “' +
                describe(r[2].at(-1)) +
                '” chỉ chạy một lần. Kéo vào cuối vòng lặp “' +
                label +
                '”.'
              : 'Đổi “' +
                describe(wrong) +
                '” thành “' +
                label +
                '” vì ' +
                {
                  condition: 'điều kiện chọn sai trường hợp',
                  variable: 'đang dùng nhầm biến',
                  message: 'bên nhận không nhận được tin',
                }[kind] +
                '.')
      );
    })
    .join(' ');
  lessons[id] = l;
}

// Mỗi đoạn trong Từng bước tham chiếu một phần liên tiếp của chồng lệnh.
// Không chép lại mã đáp án trong bài giảng hoặc phiếu.
function sample(id, l) {
  const p = catalog.find((p) => p.id === id);
  const offsets = l.scripts.map(() => 0);
  l.steps = l.guide.map(([i, what, check, end = l.scripts[i].length - 1]) => {
    const from = offsets[i];
    offsets[i] = end;
    return [i, from, end, what, check];
  });
  l.count = l.bugs.length;
  l.vars ??= [];
  l.upright ??= true;
  l.fix = l.bugs.map(({ path, fix }) => p.actors[l.scripts[path[0]][0]] + ' · ' + fix).join(' ');
  lessons[id] = l;
}
