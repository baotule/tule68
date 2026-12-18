/* ===== Bộ tạo tệp Scratch 3 (.sb3 khởi đầu, .sprite3 nhân vật, .sb3 đáp án mẫu) =====
 * Hoàn toàn ngoại tuyến, tuân thủ đặc tả Scratch 3 (project.json / sprite.json + MD5 assets).
 */
(function (global) {
  'use strict';

  function getAssets() {
    return global.D1_SCRATCH_ASSETS || { sprites: {}, backdrops: {}, sounds: {} };
  }

  function getZip() {
    return global.D1Zip;
  }

  function cloneCostumeMeta(c, customName) {
    return {
      name: customName || c.name,
      dataFormat: c.dataFormat,
      assetId: c.assetId,
      md5ext: c.md5ext,
      rotationCenterX: c.rotationCenterX,
      rotationCenterY: c.rotationCenterY
    };
  }

  function cloneSoundMeta(s) {
    return {
      name: s.name,
      dataFormat: s.dataFormat,
      assetId: s.assetId,
      md5ext: s.md5ext,
      rate: s.rate,
      sampleCount: s.sampleCount
    };
  }

  /* ===== BLOCK BUILDER CHUẨN SCRATCH 3 ===== */
  function SB(ctx) {
    this.blocks = {};
    this.ctx = ctx;
    this.seq = 0;
  }

  SB.prototype.id = function () {
    this.seq += 1;
    return this.ctx.prefix + '_b' + this.seq;
  };

  SB.prototype.add = function (opcode, opts) {
    opts = opts || {};
    const id = this.id();
    const b = {
      opcode: opcode,
      next: null,
      parent: null,
      inputs: opts.inputs || {},
      fields: opts.fields || {},
      shadow: !!opts.shadow,
      topLevel: !!opts.topLevel
    };
    if (opts.topLevel) {
      b.x = opts.x != null ? opts.x : 40;
      b.y = opts.y != null ? opts.y : 40;
    }
    this.blocks[id] = b;
    return id;
  };

  SB.prototype.linkChild = function (parentId, childId) {
    if (childId && this.blocks[childId]) this.blocks[childId].parent = parentId;
  };

  SB.prototype.chain = function (ids) {
    const clean = ids.filter(Boolean);
    for (let i = 0; i < clean.length; i++) {
      if (i > 0) this.blocks[clean[i]].parent = clean[i - 1];
      if (i + 1 < clean.length) this.blocks[clean[i]].next = clean[i + 1];
    }
    return clean[0] || null;
  };

  SB.prototype.num = function (n) { return [1, [4, String(n)]]; };
  SB.prototype.str = function (s) { return [1, [10, String(s)]]; };
  SB.prototype.varRef = function (varName) {
    const v = this.ctx.vars[varName];
    return [3, [12, v.name, v.id], [10, '']];
  };
  SB.prototype.exprIn = function (blockId, fallback) {
    return [3, blockId, [4, String(fallback != null ? fallback : 0)]];
  };
  SB.prototype.exprStrIn = function (blockId) {
    return [3, blockId, [10, '']];
  };
  SB.prototype.boolIn = function (blockId) {
    return [2, blockId];
  };

  /* Hats */
  SB.prototype.whenFlag = function (x, y) {
    return this.add('event_whenflagclicked', { topLevel: true, x: x, y: y });
  };
  SB.prototype.whenClicked = function (x, y) {
    return this.add('event_whenthisspriteclicked', { topLevel: true, x: x, y: y });
  };
  SB.prototype.whenKey = function (key, x, y) {
    return this.add('event_whenkeypressed', { topLevel: true, x: x, y: y, fields: { KEY_OPTION: [key, null] } });
  };
  SB.prototype.whenReceive = function (msgName, x, y) {
    const bc = this.ctx.broadcasts[msgName];
    return this.add('event_whenbroadcastreceived', { topLevel: true, x: x, y: y, fields: { BROADCAST_OPTION: [bc.name, bc.id] } });
  };
  SB.prototype.whenCloneStart = function (x, y) {
    return this.add('control_start_as_clone', { topLevel: true, x: x, y: y });
  };

  /* Events & Control */
  SB.prototype.broadcast = function (msgName) {
    const bc = this.ctx.broadcasts[msgName];
    return this.add('event_broadcast', { inputs: { BROADCAST_INPUT: [1, [11, bc.name, bc.id]] } });
  };
  SB.prototype.wait = function (secs) {
    const inp = typeof secs === 'string' && this.blocks[secs] ? this.exprIn(secs, 1) : this.num(secs);
    const id = this.add('control_wait', { inputs: { DURATION: inp } });
    if (typeof secs === 'string' && this.blocks[secs]) this.linkChild(id, secs);
    return id;
  };
  SB.prototype.forever = function (stmts) {
    const first = this.chain(stmts);
    const id = this.add('control_forever', { inputs: first ? { SUBSTACK: [2, first] } : {} });
    this.linkChild(id, first);
    return id;
  };
  SB.prototype.repeat = function (times, stmts) {
    const first = this.chain(stmts);
    const inputs = { TIMES: this.num(times) };
    if (first) inputs.SUBSTACK = [2, first];
    const id = this.add('control_repeat', { inputs: inputs });
    this.linkChild(id, first);
    return id;
  };
  SB.prototype.repeatUntil = function (condId, stmts) {
    const first = this.chain(stmts);
    const inputs = { CONDITION: this.boolIn(condId) };
    if (first) inputs.SUBSTACK = [2, first];
    const id = this.add('control_repeat_until', { inputs: inputs });
    this.linkChild(id, condId);
    this.linkChild(id, first);
    return id;
  };
  SB.prototype.ifThen = function (condId, stmts) {
    const first = this.chain(stmts);
    const inputs = { CONDITION: this.boolIn(condId) };
    if (first) inputs.SUBSTACK = [2, first];
    const id = this.add('control_if', { inputs: inputs });
    this.linkChild(id, condId);
    this.linkChild(id, first);
    return id;
  };
  SB.prototype.ifElse = function (condId, tStmts, fStmts) {
    const f1 = this.chain(tStmts);
    const f2 = this.chain(fStmts);
    const inputs = { CONDITION: this.boolIn(condId) };
    if (f1) inputs.SUBSTACK = [2, f1];
    if (f2) inputs.SUBSTACK2 = [2, f2];
    const id = this.add('control_if_else', { inputs: inputs });
    this.linkChild(id, condId);
    this.linkChild(id, f1);
    this.linkChild(id, f2);
    return id;
  };
  SB.prototype.stop = function (opt) {
    return this.add('control_stop', { fields: { STOP_OPTION: [opt || 'all', null] } });
  };
  SB.prototype.createCloneSelf = function () {
    const m = this.add('control_create_clone_of_menu', { shadow: true, fields: { CLONE_OPTION: ['_myself_', null] } });
    const id = this.add('control_create_clone_of', { inputs: { CLONE_OPTION: [1, m] } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.deleteClone = function () {
    return this.add('control_delete_this_clone');
  };

  /* Data */
  SB.prototype.setVar = function (varName, val) {
    const v = this.ctx.vars[varName];
    let inp;
    if (typeof val === 'string' && this.blocks[val]) inp = this.exprIn(val, 0);
    else if (typeof val === 'number') inp = this.num(val);
    else inp = this.str(val);
    const id = this.add('data_setvariableto', { fields: { VARIABLE: [v.name, v.id] }, inputs: { VALUE: inp } });
    if (typeof val === 'string' && this.blocks[val]) this.linkChild(id, val);
    return id;
  };
  SB.prototype.changeVar = function (varName, delta) {
    const v = this.ctx.vars[varName];
    const inp = (typeof delta === 'string' && this.blocks[delta]) ? this.exprIn(delta, 1) : this.num(delta);
    const id = this.add('data_changevariableby', { fields: { VARIABLE: [v.name, v.id] }, inputs: { VALUE: inp } });
    if (typeof delta === 'string' && this.blocks[delta]) this.linkChild(id, delta);
    return id;
  };
  SB.prototype.clearList = function (listName) {
    const l = this.ctx.lists[listName];
    return this.add('data_deletealloflist', { fields: { LIST: [l.name, l.id] } });
  };
  SB.prototype.addToList = function (listName, val) {
    const l = this.ctx.lists[listName];
    const inp = (typeof val === 'string' && this.blocks[val]) ? this.exprStrIn(val) : this.str(val);
    const id = this.add('data_addtolist', { fields: { LIST: [l.name, l.id] }, inputs: { ITEM: inp } });
    if (typeof val === 'string' && this.blocks[val]) this.linkChild(id, val);
    return id;
  };
  SB.prototype.itemOfList = function (listName, idxExpr) {
    const l = this.ctx.lists[listName];
    const inp = (typeof idxExpr === 'string' && this.blocks[idxExpr]) ? this.exprIn(idxExpr, 1) : (Array.isArray(idxExpr) ? idxExpr : this.num(idxExpr));
    const id = this.add('data_itemoflist', { fields: { LIST: [l.name, l.id] }, inputs: { INDEX: inp } });
    if (typeof idxExpr === 'string' && this.blocks[idxExpr]) this.linkChild(id, idxExpr);
    return id;
  };

  /* Motion */
  SB.prototype.goToXY = function (x, y) {
    const ix = (typeof x === 'string' && this.blocks[x]) ? this.exprIn(x, 0) : this.num(x);
    const iy = (typeof y === 'string' && this.blocks[y]) ? this.exprIn(y, 0) : this.num(y);
    const id = this.add('motion_gotoxy', { inputs: { X: ix, Y: iy } });
    if (typeof x === 'string' && this.blocks[x]) this.linkChild(id, x);
    if (typeof y === 'string' && this.blocks[y]) this.linkChild(id, y);
    return id;
  };
  SB.prototype.goToTarget = function (targetOpt) {
    const m = this.add('motion_goto_menu', { shadow: true, fields: { TO: [targetOpt, null] } });
    const id = this.add('motion_goto', { inputs: { TO: [1, m] } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.changeX = function (dx) {
    const inp = (typeof dx === 'string' && this.blocks[dx]) ? this.exprIn(dx, 0) : this.num(dx);
    const id = this.add('motion_changexby', { inputs: { DX: inp } });
    if (typeof dx === 'string' && this.blocks[dx]) this.linkChild(id, dx);
    return id;
  };
  SB.prototype.changeY = function (dy) {
    const inp = (typeof dy === 'string' && this.blocks[dy]) ? this.exprIn(dy, 0) : this.num(dy);
    const id = this.add('motion_changeyby', { inputs: { DY: inp } });
    if (typeof dy === 'string' && this.blocks[dy]) this.linkChild(id, dy);
    return id;
  };
  SB.prototype.moveSteps = function (steps) {
    const inp = (typeof steps === 'string' && this.blocks[steps]) ? this.exprIn(steps, 5) : this.num(steps);
    const id = this.add('motion_movesteps', { inputs: { STEPS: inp } });
    if (typeof steps === 'string' && this.blocks[steps]) this.linkChild(id, steps);
    return id;
  };
  SB.prototype.turnRight = function (deg) {
    return this.add('motion_turnright', { inputs: { DEGREES: this.num(deg) } });
  };
  SB.prototype.pointInDir = function (deg) {
    return this.add('motion_pointindirection', { inputs: { DIRECTION: this.num(deg) } });
  };
  SB.prototype.setRotStyle = function (style) {
    return this.add('motion_setrotationstyle', { fields: { STYLE: [style || 'left-right', null] } });
  };
  SB.prototype.ifOnEdgeBounce = function () {
    return this.add('motion_ifonedgebounce');
  };
  SB.prototype.yPos = function () { return this.add('motion_yposition'); };

  /* Looks & Sound */
  SB.prototype.show = function () { return this.add('looks_show'); };
  SB.prototype.hide = function () { return this.add('looks_hide'); };
  SB.prototype.nextCostume = function () { return this.add('looks_nextcostume'); };
  SB.prototype.changeColorEffect = function (val) {
    return this.add('looks_changeeffectby', { fields: { EFFECT: ['COLOR', null] }, inputs: { CHANGE: this.num(val || 25) } });
  };
  SB.prototype.switchBackdrop = function (bdName) {
    const m = this.add('looks_backdrops', { shadow: true, fields: { BACKDROP: [bdName, null] } });
    const id = this.add('looks_switchbackdropto', { inputs: { BACKDROP: [1, m] } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.nextBackdrop = function () { return this.add('looks_nextbackdrop'); };
  SB.prototype.sayFor = function (msg, secs) {
    const inp = (typeof msg === 'string' && this.blocks[msg]) ? this.exprStrIn(msg) : this.str(msg);
    const id = this.add('looks_sayforsecs', { inputs: { MESSAGE: inp, SECS: this.num(secs != null ? secs : 2) } });
    if (typeof msg === 'string' && this.blocks[msg]) this.linkChild(id, msg);
    return id;
  };
  SB.prototype.playSound = function (soundName) {
    const m = this.add('sound_sounds_menu', { shadow: true, fields: { SOUND_MENU: [soundName || 'pop', null] } });
    const id = this.add('sound_play', { inputs: { SOUND_MENU: [1, m] } });
    this.linkChild(id, m);
    return id;
  };

  /* Sensing */
  SB.prototype.keyPressed = function (key) {
    const m = this.add('sensing_keyoptions', { shadow: true, fields: { KEY_OPTION: [key, null] } });
    const id = this.add('sensing_keypressed', { inputs: { KEY_OPTION: [1, m] } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.touching = function (targetName) {
    const m = this.add('sensing_touchingobjectmenu', { shadow: true, fields: { TOUCHINGOBJECTMENU: [targetName, null] } });
    const id = this.add('sensing_touchingobject', { inputs: { TOUCHINGOBJECTMENU: [1, m] } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.askAndWait = function (q) {
    const inp = (typeof q === 'string' && this.blocks[q]) ? this.exprStrIn(q) : this.str(q);
    const id = this.add('sensing_askandwait', { inputs: { QUESTION: inp } });
    if (typeof q === 'string' && this.blocks[q]) this.linkChild(id, q);
    return id;
  };
  SB.prototype.answer = function () { return this.add('sensing_answer'); };
  SB.prototype.mouseDown = function () { return this.add('sensing_mousedown'); };
  SB.prototype.mouseY = function () { return this.add('sensing_mousey'); };

  /* Operators */
  SB.prototype.random = function (a, b) {
    return this.add('operator_random', { inputs: { FROM: this.num(a), TO: this.num(b) } });
  };
  SB.prototype.opBin = function (opcode, left, right, k1, k2) {
    function wrap(v, sb) {
      if (Array.isArray(v)) return v;
      if (typeof v === 'string' && sb.blocks[v]) return sb.exprStrIn(v);
      return typeof v === 'number' ? sb.num(v) : sb.str(v);
    }
    const id = this.add(opcode, { inputs: { [k1 || 'OPERAND1']: wrap(left, this), [k2 || 'OPERAND2']: wrap(right, this) } });
    if (typeof left === 'string' && this.blocks[left]) this.linkChild(id, left);
    if (typeof right === 'string' && this.blocks[right]) this.linkChild(id, right);
    return id;
  };
  SB.prototype.eq = function (a, b) { return this.opBin('operator_equals', a, b); };
  SB.prototype.gt = function (a, b) { return this.opBin('operator_gt', a, b); };
  SB.prototype.lt = function (a, b) { return this.opBin('operator_lt', a, b); };
  SB.prototype.addOp = function (a, b) { return this.opBin('operator_add', a, b, 'NUM1', 'NUM2'); };
  SB.prototype.mulOp = function (a, b) { return this.opBin('operator_multiply', a, b, 'NUM1', 'NUM2'); };
  SB.prototype.join = function (a, b) { return this.opBin('operator_join', a, b, 'STRING1', 'STRING2'); };
  SB.prototype.andOp = function (b1, b2) {
    const id = this.add('operator_and', { inputs: { OPERAND1: this.boolIn(b1), OPERAND2: this.boolIn(b2) } });
    this.linkChild(id, b1);
    this.linkChild(id, b2);
    return id;
  };
  SB.prototype.orOp = function (b1, b2) {
    const id = this.add('operator_or', { inputs: { OPERAND1: this.boolIn(b1), OPERAND2: this.boolIn(b2) } });
    this.linkChild(id, b1);
    this.linkChild(id, b2);
    return id;
  };

  /* Pen */
  SB.prototype.penClear = function () { return this.add('pen_clear'); };
  SB.prototype.penDown = function () { return this.add('pen_penDown'); };
  SB.prototype.penUp = function () { return this.add('pen_penUp'); };
  SB.prototype.penSetSize = function (sz) {
    const inp = Array.isArray(sz) ? sz : this.num(sz);
    return this.add('pen_setPenSizeTo', { inputs: { SIZE: inp } });
  };
  SB.prototype.penChangeColor = function (d) {
    const m = this.add('pen_menu_colorParam', { shadow: true, fields: { colorParam: ['color', null] } });
    const id = this.add('pen_changePenColorParamBy', { inputs: { COLOR_PARAM: [1, m], VALUE: this.num(d || 15) } });
    this.linkChild(id, m);
    return id;
  };
  SB.prototype.penSetColorHex = function (hex) {
    return this.add('pen_setPenColorToColor', { inputs: { COLOR: [1, [9, hex || '#1d4aa8']] } });
  };

  /* ===== TẠO TARGETS CƠ BẢN (SÂN KHẤU + NHÂN VẬT) ===== */
  function collectAssetEntries(project) {
    const assets = getAssets();
    const zip = getZip();
    const byName = {};
    const allSvgByMd5 = {};
    Object.keys(assets.sprites).forEach(function (k) {
      assets.sprites[k].forEach(function (c) { allSvgByMd5[c.md5ext] = c.svg; });
    });
    Object.keys(assets.backdrops).forEach(function (k) {
      const b = assets.backdrops[k];
      allSvgByMd5[b.md5ext] = b.svg;
    });
    const soundByMd5 = {};
    Object.keys(assets.sounds).forEach(function (k) {
      const s = assets.sounds[k];
      soundByMd5[s.md5ext] = zip.base64ToBytes(s.b64);
    });

    const targets = project.targets ? project.targets : [project];
    targets.forEach(function (t) {
      (t.costumes || []).forEach(function (c) {
        if (!byName[c.md5ext] && allSvgByMd5[c.md5ext]) {
          byName[c.md5ext] = allSvgByMd5[c.md5ext];
        }
      });
      (t.sounds || []).forEach(function (s) {
        if (!byName[s.md5ext] && soundByMd5[s.md5ext]) {
          byName[s.md5ext] = soundByMd5[s.md5ext];
        }
      });
    });
    return Object.keys(byName).map(function (name) {
      return { name: name, data: byName[name] };
    });
  }

  function makeSpriteTarget(spDef, layerOrder) {
    const assets = getAssets();
    const list = assets.sprites[spDef.assetKey] || assets.sprites.cat;
    const pop = assets.sounds.pop;
    return {
      isStage: false,
      name: spDef.name || 'Nhân vật',
      variables: {},
      lists: {},
      broadcasts: {},
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: list.map(function (c) { return cloneCostumeMeta(c); }),
      sounds: pop ? [cloneSoundMeta(pop)] : [],
      volume: 100,
      layerOrder: layerOrder,
      visible: true,
      x: spDef.x != null ? spDef.x : 0,
      y: spDef.y != null ? spDef.y : 0,
      size: spDef.size != null ? spDef.size : 80,
      direction: 90,
      draggable: false,
      rotationStyle: 'left-right'
    };
  }

  function buildBaseProject(exam, withScripts) {
    const assets = getAssets();
    const pop = assets.sounds.pop;
    const bds = (exam.backdrops && exam.backdrops.length) ? exam.backdrops : [{ name: 'Bầu trời xanh', assetKey: 'bluesky' }];
    const stageCostumes = bds.map(function (b) {
      const a = assets.backdrops[b.assetKey] || assets.backdrops.bluesky;
      return cloneCostumeMeta(a, b.name || a.name);
    });

    const isDraw = exam.templateType === 'draw_stage';
    const isQuiz = exam.templateType === 'quiz';
    const isStory = exam.templateType === 'story_scene';
    const hasLives = exam.level !== 'easy' && !isDraw && !isStory;
    const hasLevel = exam.level === 'hard' && !isDraw && !isStory;

    const varDefs = [
      { id: 'v_score', name: 'Điểm', val: 0, show: !isDraw },
      { id: 'v_time', name: 'Thời gian', val: (exam.params && exam.params.timeLimit) || 45, show: !isDraw && !isQuiz && !isStory }
    ];
    if (isStory) varDefs.push({ id: 'v_scene', name: 'Cảnh', val: 1, show: true });
    if (hasLives) varDefs.push({ id: 'v_lives', name: 'Năng lượng', val: (exam.params && exam.params.lives) || 3, show: true });
    if (hasLevel) varDefs.push({ id: 'v_level', name: 'Cấp độ', val: 1, show: true });
    if (isDraw) varDefs.push({ id: 'v_size', name: 'Cỡ nét', val: 4, show: true });
    if (isQuiz) {
      varDefs.push({ id: 'v_a', name: 'a', val: 0, show: false });
      varDefs.push({ id: 'v_b', name: 'b', val: 0, show: false });
      varDefs.push({ id: 'v_ans', name: 'Kết quả', val: 0, show: false });
      varDefs.push({ id: 'v_idx', name: 'Chỉ số', val: 1, show: false });
    }

    const stageVars = {};
    const varsMap = {};
    const monitors = [];
    let mx = 8;
    varDefs.forEach(function (vd) {
      stageVars[vd.id] = [vd.name, vd.val];
      varsMap[vd.name] = vd;
      if (vd.show) {
        monitors.push({
          id: vd.id,
          mode: 'default',
          opcode: 'data_variable',
          params: { VARIABLE: vd.name },
          spriteName: null,
          value: vd.val,
          width: 0,
          height: 0,
          x: mx,
          y: 6,
          visible: true,
          sliderMin: 0,
          sliderMax: 100,
          isDiscrete: true
        });
        mx += 116;
      }
    });

    const stageLists = {};
    const listsMap = {};
    if (isQuiz) {
      stageLists.l_q = ['Câu hỏi', []];
      stageLists.l_a = ['Đáp án', []];
      listsMap['Câu hỏi'] = { id: 'l_q', name: 'Câu hỏi' };
      listsMap['Đáp án'] = { id: 'l_a', name: 'Đáp án' };
    }

    const bcNames = ['Bắt đầu', 'Kết thúc', 'Xóa bảng', 'Hoa vuông', 'Hoa tròn'];
    const stageBroadcasts = {};
    const bcMap = {};
    bcNames.forEach(function (name, idx) {
      const id = 'bc_' + (idx + 1);
      stageBroadcasts[id] = name;
      bcMap[name] = { id: id, name: name };
    });

    const stage = {
      isStage: true,
      name: 'Stage',
      variables: stageVars,
      lists: stageLists,
      broadcasts: stageBroadcasts,
      blocks: {},
      comments: {},
      currentCostume: 0,
      costumes: stageCostumes,
      sounds: pop ? [cloneSoundMeta(pop)] : [],
      volume: 100,
      layerOrder: 0,
      tempo: 60,
      videoTransparency: 50,
      videoState: 'on',
      textToSpeechLanguage: null
    };

    const sprites = (exam.sprites || []).map(function (spDef, idx) {
      return makeSpriteTarget(spDef, idx + 1);
    });

    const project = {
      targets: [stage].concat(sprites),
      monitors: monitors,
      extensions: isDraw ? ['pen'] : [],
      meta: { semver: '3.0.0', vm: '0.2.0', agent: 'Trình soạn đề Tin học trẻ Bảng D1' }
    };

    if (withScripts) {
      attachAnswerScripts(project, exam, { vars: varsMap, lists: listsMap, broadcasts: bcMap });
    }
    return project;
  }

  /* ===== SINH KỊCH BẢN ĐÁP ÁN MẪU CHẠY ĐƯỢC THẬT TRÊN SCRATCH 3 ===== */
  function attachAnswerScripts(project, exam, shared) {
    const stage = project.targets[0];
    const sprites = project.targets.slice(1);
    const params = exam.params || {};
    const timeLimit = params.timeLimit || 45;
    const speed = params.speed || 6;
    const targetScore = params.targetScore || 12;
    const lives = params.lives || 3;
    const isMediumOrHard = exam.level !== 'easy';
    const isHard = exam.level === 'hard';
    const firstBackdrop = stage.costumes[0].name;

    // Tìm nút Bắt đầu nếu có
    const startBtn = sprites.find(function (s) { return /bắt đầu/i.test(s.name); });
    const useStartBtn = !!startBtn && exam.templateType !== 'draw_stage';

    function makeSB(prefix) {
      return new SB({ prefix: prefix, vars: shared.vars, lists: shared.lists, broadcasts: shared.broadcasts });
    }

    // 1. Nút Bắt đầu (nếu có)
    if (useStartBtn) {
      const sb = makeSB('btn');
      sb.chain([sb.whenFlag(40, 40), sb.goToXY(0, -15), sb.show()]);
      sb.chain([sb.whenClicked(40, 180), sb.hide(), sb.broadcast('Bắt đầu')]);
      sb.chain([sb.whenReceive('Kết thúc', 40, 320), sb.show()]);
      startBtn.blocks = sb.blocks;
    }

    // 2. Kịch bản theo từng dạng bài
    const type = exam.templateType;

    if (type === 'story_scene') {
      const active = sprites.filter(function (s) { return s !== startBtn; });
      const sp1 = active[0];
      const sp2 = active[1];
      const sb1 = makeSB('st1');
      const hat1 = useStartBtn ? sb1.whenReceive('Bắt đầu', 40, 40) : sb1.whenFlag(40, 40);
      const steps1 = [
        hat1,
        sb1.show(),
        sb1.switchBackdrop(firstBackdrop),
        sb1.setVar('Điểm', 0),
        sb1.setVar('Cảnh', 1),
        sb1.goToXY(sp1.x, sp1.y),
        sb1.sayFor('Xin chào các bạn! Cùng khám phá câu chuyện ' + exam.title + ' nhé!', 2.5),
        sb1.moveSteps(40),
        sb1.nextCostume(),
        sb1.changeVar('Điểm', 2),
        sb1.playSound('pop')
      ];
      if (stage.costumes.length > 1) {
        steps1.push(
          sb1.wait(1),
          sb1.setVar('Cảnh', 2),
          sb1.switchBackdrop(stage.costumes[1].name),
          sb1.sayFor('Chúng mình đã đến cảnh tiếp theo rồi, thật là đẹp quá!', 2.5),
          sb1.changeVar('Điểm', 3),
          sb1.playSound('pop')
        );
      }
      if (stage.costumes.length > 2) {
        steps1.push(
          sb1.wait(1),
          sb1.setVar('Cảnh', 3),
          sb1.switchBackdrop(stage.costumes[2].name),
          sb1.sayFor('Cùng giữ gìn và lan tỏa điều tốt đẹp ở quê hương mình nhé!', 2.5),
          sb1.changeVar('Điểm', 5)
        );
      }
      steps1.push(
        sb1.sayFor(sb1.join('Câu chuyện kết thúc! Điểm tương tác: ', sb1.varRef('Điểm')), 3),
        sb1.broadcast('Kết thúc')
      );
      sb1.chain(steps1);
      sp1.blocks = sb1.blocks;

      if (sp2) {
        const sb2 = makeSB('st2');
        const hat2 = useStartBtn ? sb2.whenReceive('Bắt đầu', 40, 40) : sb2.whenFlag(40, 40);
        sb2.chain([
          hat2,
          sb2.show(),
          sb2.goToXY(sp2.x, sp2.y),
          sb2.wait(2.6),
          sb2.sayFor('Tuyệt vời lắm! Mình cùng đi tiếp thôi nào!', 2),
          sb2.wait(1.5),
          sb2.playSound('pop')
        ]);
        sb2.chain([sb2.whenClicked(380, 40), sb2.playSound('pop'), sb2.changeVar('Điểm', 1), sb2.sayFor('Cảm ơn bạn đã cổ vũ nhé!', 1.5)]);
        sp2.blocks = sb2.blocks;
      }
      return;
    }

    if (type === 'draw_stage') {
      const pencil = sprites[0];
      const sbP = makeSB('pen');
      const condDraw = sbP.andOp(sbP.mouseDown(), sbP.lt(sbP.mouseY(), 110));
      sbP.chain([
        sbP.whenFlag(40, 40),
        sbP.switchBackdrop(firstBackdrop),
        sbP.penClear(),
        sbP.setVar('Cỡ nét', 4),
        sbP.penSetSize(sbP.varRef('Cỡ nét')),
        sbP.penSetColorHex('#1d4aa8'),
        sbP.forever([
          sbP.goToTarget('_mouse_'),
          sbP.ifElse(condDraw, [sbP.penDown()], [sbP.penUp()])
        ])
      ]);
      // Phím đổi màu 1-4
      sbP.chain([sbP.whenKey('1', 360, 40), sbP.penSetColorHex('#d4445a')]);
      sbP.chain([sbP.whenKey('2', 360, 140), sbP.penSetColorHex('#1d4aa8')]);
      sbP.chain([sbP.whenKey('3', 360, 240), sbP.penSetColorHex('#0f9f7b')]);
      sbP.chain([sbP.whenKey('4', 360, 340), sbP.penSetColorHex('#d99a1e')]);
      // Phím H vẽ hình vuông, T vẽ tam giác
      sbP.chain([
        sbP.whenKey('h', 620, 40),
        sbP.penDown(),
        sbP.repeat(4, [sbP.moveSteps(80), sbP.turnRight(90)]),
        sbP.penUp()
      ]);
      sbP.chain([
        sbP.whenKey('t', 620, 220),
        sbP.penDown(),
        sbP.repeat(3, [sbP.moveSteps(80), sbP.turnRight(120)]),
        sbP.penUp()
      ]);
      // Nhận tin Xóa bảng, Hoa vuông, Hoa tròn
      sbP.chain([sbP.whenReceive('Xóa bảng', 620, 400), sbP.penClear()]);
      sbP.chain([
        sbP.whenReceive('Hoa vuông', 900, 40),
        sbP.penClear(),
        sbP.goToXY(0, -15),
        sbP.penDown(),
        sbP.repeat(12, [sbP.repeat(4, [sbP.moveSteps(60), sbP.turnRight(90)]), sbP.penChangeColor(15), sbP.turnRight(30)]),
        sbP.penUp()
      ]);
      sbP.chain([
        sbP.whenReceive('Hoa tròn', 900, 280),
        sbP.penClear(),
        sbP.goToXY(0, -15),
        sbP.penDown(),
        sbP.repeat(18, [sbP.repeat(6, [sbP.moveSteps(35), sbP.turnRight(60)]), sbP.penChangeColor(10), sbP.turnRight(20)]),
        sbP.penUp()
      ]);
      pencil.blocks = sbP.blocks;

      // Các nút còn lại
      sprites.slice(1).forEach(function (btn, idx) {
        const sb = makeSB('db' + idx);
        const nm = btn.name.toLowerCase();
        let act = sb.broadcast('Xóa bảng');
        if (nm.indexOf('vuông') >= 0 || nm.indexOf('đa giác') >= 0 || nm.indexOf('đối xứng') >= 0) act = sb.broadcast('Hoa vuông');
        else if (nm.indexOf('tròn') >= 0 || nm.indexOf('hoa văn') >= 0 || nm.indexOf('cầu vồng') >= 0) act = sb.broadcast('Hoa tròn');
        sb.chain([sb.whenClicked(40, 40), sb.playSound('pop'), act]);
        btn.blocks = sb.blocks;
      });
      return;
    }

    if (type === 'quiz') {
      const mc = sprites[0];
      const sb = makeSB('qz');
      const mode = params.quizMode || 'add';
      const qCount = params.questions || 5;
      const startHat = useStartBtn ? sb.whenReceive('Bắt đầu', 40, 40) : sb.whenFlag(40, 40);
      const init = [
        startHat,
        sb.switchBackdrop(firstBackdrop),
        sb.setVar('Điểm', 0),
        sb.sayFor('Chào em! Cùng tham gia ' + exam.title + ' nhé!', 2)
      ];
      if (shared.vars['Năng lượng']) init.push(sb.setVar('Năng lượng', lives));

      if (mode === 'science' || mode === 'safety' || mode === 'geography' || mode === 'vocab') {
        const banks = {
          science: [
            ['Hành tinh gần Mặt Trời nhất? A.Sao Thủy B.Sao Hỏa C.Trái Đất', 'A'],
            ['Nước sôi ở bao nhiêu độ C? A.50 B.100 C.80', 'B'],
            ['Cây xanh cần gì để quang hợp? A.Ánh sáng B.Bóng tối C.Đá lạnh', 'A'],
            ['Bộ phận nào giúp cá thở dưới nước? A.Phổi B.Mang C.Vây', 'B'],
            ['Động vật nào đẻ trứng? A.Mèo B.Gà C.Bò', 'B'],
            ['Trái Đất quay quanh hành tinh nào? A.Mặt Trăng B.Mặt Trời C.Sao Kim', 'B']
          ],
          safety: [
            ['Đặt mật khẩu mạnh có chữ và số? (D/S)', 'D'],
            ['Chia sẻ địa chỉ nhà với người lạ trên mạng? (D/S)', 'S'],
            ['Hỏi ý kiến bố mẹ hoặc thầy cô khi gặp đường link lạ? (D/S)', 'D'],
            ['Cho bạn mượn mật khẩu tài khoản học tập? (D/S)', 'S'],
            ['Nói lời lịch sự, tôn trọng bạn bè khi học trực tuyến? (D/S)', 'D'],
            ['Tắt máy tính và nghỉ mắt sau giờ học? (D/S)', 'D']
          ],
          geography: [
            ['Thủ đô của Việt Nam là? A.Hà Nội B.Huế C.Đà Nẵng', 'A'],
            ['Thành phố Đà Nẵng nằm ở miền nào? A.Bắc B.Trung C.Nam', 'B'],
            ['Vịnh Hạ Long thuộc tỉnh nào? A.Quảng Ninh B.Nghệ An C.Cà Mau', 'A'],
            ['Đỉnh núi cao nhất Việt Nam? A.Bà Nà B.Phan-xi-păng C.Ngọc Linh', 'B'],
            ['Đảo lớn nhất Việt Nam là? A.Phú Quốc B.Cát Bà C.Cù Lao Chàm', 'A'],
            ['Sông Hồng chảy qua thành phố nào? A.Cần Thơ B.Hà Nội C.Nha Trang', 'B']
          ],
          vocab: [
            ['Tiếng Anh của "Con mèo" là gì?', 'cat'],
            ['Tiếng Anh của "Quả táo" là gì?', 'apple'],
            ['Tiếng Anh của "Quyển sách" là gì?', 'book'],
            ['Tiếng Anh của "Ngôi sao" là gì?', 'star'],
            ['Tiếng Anh của "Bông hoa" là gì?', 'flower'],
            ['Tiếng Anh của "Con cá" là gì?', 'fish']
          ]
        };
        const rows = banks[mode] || banks.science;
        init.push(sb.clearList('Câu hỏi'), sb.clearList('Đáp án'), sb.setVar('Chỉ số', 1));
        rows.forEach(function (r) {
          init.push(sb.addToList('Câu hỏi', r[0]), sb.addToList('Đáp án', r[1]));
        });
        const qItem = sb.itemOfList('Câu hỏi', sb.varRef('Chỉ số'));
        const aItem = sb.itemOfList('Đáp án', sb.varRef('Chỉ số'));
        const wrongMsg = sb.join('Chưa đúng rồi! Đáp án là: ', aItem);
        const failSteps = [sb.sayFor(wrongMsg, 2)];
        if (shared.vars['Năng lượng']) failSteps.unshift(sb.changeVar('Năng lượng', -1));
        init.push(sb.repeat(rows.length, [
          sb.askAndWait(qItem),
          sb.ifElse(
            sb.eq(sb.answer(), sb.itemOfList('Đáp án', sb.varRef('Chỉ số'))),
            [sb.playSound('pop'), sb.changeVar('Điểm', 1), sb.sayFor('Đúng rồi! Em giỏi lắm!', 1.5)],
            failSteps
          ),
          sb.changeVar('Chỉ số', 1)
        ]));
      } else {
        // Toán học tự sinh ngẫu nhiên
        const isMul = mode === 'mul' || mode === 'mixed' || mode === 'multi_level';
        const isPerim = mode === 'perimeter';
        const stepScore = qCount <= 5 ? 2 : 1;
        const loopBody = [];
        if (isPerim) {
          loopBody.push(
            sb.setVar('a', sb.random(2, 15)),
            sb.setVar('Kết quả', sb.mulOp(sb.varRef('a'), 4)),
            sb.askAndWait(sb.join('Hình vuông cạnh ', sb.join(sb.varRef('a'), ' cm có chu vi bao nhiêu cm?')))
          );
        } else if (isMul) {
          loopBody.push(
            sb.setVar('a', sb.random(2, 9)),
            sb.setVar('b', sb.random(2, 9)),
            sb.setVar('Kết quả', sb.mulOp(sb.varRef('a'), sb.varRef('b'))),
            sb.askAndWait(sb.join(sb.varRef('a'), sb.join(' × ', sb.join(sb.varRef('b'), ' = ?'))))
          );
        } else {
          loopBody.push(
            sb.setVar('a', sb.random(5, 25)),
            sb.setVar('b', sb.random(5, 25)),
            sb.setVar('Kết quả', sb.addOp(sb.varRef('a'), sb.varRef('b'))),
            sb.askAndWait(sb.join(sb.varRef('a'), sb.join(' + ', sb.join(sb.varRef('b'), ' = ?'))))
          );
        }
        const failSteps = [sb.sayFor(sb.join('Chưa đúng, đáp án đúng là ', sb.varRef('Kết quả')), 2)];
        if (shared.vars['Năng lượng']) failSteps.unshift(sb.changeVar('Năng lượng', -1));
        loopBody.push(sb.ifElse(
          sb.eq(sb.answer(), sb.varRef('Kết quả')),
          [sb.playSound('pop'), sb.changeVar('Điểm', stepScore), sb.sayFor('Đúng rồi! Em làm tốt lắm!', 1.5)],
          failSteps
        ));
        init.push(sb.repeat(qCount, loopBody));
      }

      if (stage.costumes.length > 1) init.push(sb.switchBackdrop(stage.costumes[stage.costumes.length - 1].name));
      init.push(
        sb.sayFor(sb.join('Chúc mừng em hoàn thành! Tổng điểm: ', sb.varRef('Điểm')), 3),
        sb.broadcast('Kết thúc')
      );
      sb.chain(init);
      mc.blocks = sb.blocks;
      return;
    }

    // Các dạng có đồng hồ đếm ngược trên Stage: collect, catch, clicker, avoid_goal
    const sbSt = makeSB('st');
    const stHat = useStartBtn ? sbSt.whenReceive('Bắt đầu', 40, 40) : sbSt.whenFlag(40, 40);
    const stInit = [
      stHat,
      sbSt.switchBackdrop(firstBackdrop),
      sbSt.setVar('Điểm', 0),
      sbSt.setVar('Thời gian', timeLimit)
    ];
    if (shared.vars['Năng lượng']) stInit.push(sbSt.setVar('Năng lượng', lives));
    if (shared.vars['Cấp độ']) stInit.push(sbSt.setVar('Cấp độ', 1));

    const endCond = shared.vars['Năng lượng']
      ? sbSt.orOp(sbSt.lt(sbSt.varRef('Thời gian'), 1), sbSt.lt(sbSt.varRef('Năng lượng'), 1))
      : sbSt.lt(sbSt.varRef('Thời gian'), 1);

    stInit.push(
      sbSt.repeatUntil(endCond, [sbSt.wait(1), sbSt.changeVar('Thời gian', -1)]),
      sbSt.broadcast('Kết thúc')
    );
    sbSt.chain(stInit);
    stage.blocks = sbSt.blocks;

    const activeSprites = sprites.filter(function (s) { return s !== startBtn; });

    if (type === 'collect') {
      const player = activeSprites[0];
      const item = activeSprites[1];
      const hazard = activeSprites[2];

      // Player: 4-way arrow control
      const sbP = makeSB('pl');
      const pHat = useStartBtn ? sbP.whenReceive('Bắt đầu', 40, 40) : sbP.whenFlag(40, 40);
      sbP.chain([
        pHat,
        sbP.show(),
        sbP.setRotStyle('left-right'),
        sbP.goToXY(player.x, player.y),
        sbP.forever([
          sbP.ifThen(sbP.keyPressed('right arrow'), [sbP.pointInDir(90), sbP.changeX(speed), sbP.nextCostume()]),
          sbP.ifThen(sbP.keyPressed('left arrow'), [sbP.pointInDir(-90), sbP.changeX(-speed), sbP.nextCostume()]),
          sbP.ifThen(sbP.keyPressed('up arrow'), [sbP.changeY(speed)]),
          sbP.ifThen(sbP.keyPressed('down arrow'), [sbP.changeY(-speed)]),
          sbP.ifOnEdgeBounce()
        ])
      ]);
      sbP.chain([
        sbP.whenReceive('Kết thúc', 420, 40),
        sbP.sayFor(sbP.join('Hoàn thành! Điểm của em: ', sbP.varRef('Điểm')), 3),
        sbP.stop('other scripts in sprite')
      ]);
      player.blocks = sbP.blocks;

      // Collectible item (uses clones on hard!)
      if (item) {
        const sbI = makeSB('it');
        const iHat = useStartBtn ? sbI.whenReceive('Bắt đầu', 40, 40) : sbI.whenFlag(40, 40);
        if (isHard) {
          sbI.chain([iHat, sbI.hide(), sbI.repeat(3, [sbI.createCloneSelf()])]);
          sbI.chain([
            sbI.whenCloneStart(40, 220),
            sbI.goToXY(sbI.random(-190, 190), sbI.random(-130, 130)),
            sbI.show(),
            sbI.forever([
              sbI.ifThen(sbI.touching(player.name), [
                sbI.playSound('pop'),
                sbI.changeVar('Điểm', 1),
                sbI.createCloneSelf(),
                sbI.deleteClone()
              ])
            ])
          ]);
          sbI.chain([sbI.whenReceive('Kết thúc', 420, 220), sbI.deleteClone()]);
        } else {
          sbI.chain([
            iHat,
            sbI.show(),
            sbI.goToXY(sbI.random(-190, 190), sbI.random(-130, 130)),
            sbI.forever([
              sbI.ifThen(sbI.touching(player.name), [
                sbI.playSound('pop'),
                sbI.changeVar('Điểm', 1),
                sbI.goToXY(sbI.random(-190, 190), sbI.random(-130, 130)),
                sbI.ifThen(sbI.gt(sbI.varRef('Điểm'), targetScore - 1), [sbI.broadcast('Kết thúc')])
              ])
            ])
          ]);
          sbI.chain([sbI.whenReceive('Kết thúc', 420, 40), sbI.hide(), sbI.stop('other scripts in sprite')]);
        }
        item.blocks = sbI.blocks;
      }

      // Optional hazard sprite
      if (hazard && isMediumOrHard) {
        const sbH = makeSB('hz');
        const hHat = useStartBtn ? sbH.whenReceive('Bắt đầu', 40, 40) : sbH.whenFlag(40, 40);
        sbH.chain([
          hHat,
          sbH.show(),
          sbH.pointInDir(45),
          sbH.forever([
            sbH.moveSteps(Math.max(4, speed - 2)),
            sbH.ifOnEdgeBounce(),
            sbH.ifThen(sbH.touching(player.name), [
              sbH.changeVar('Năng lượng', -1),
              sbH.goToXY(150, 120),
              sbH.wait(0.8)
            ])
          ])
        ]);
        sbH.chain([sbH.whenReceive('Kết thúc', 420, 40), sbH.hide(), sbH.stop('other scripts in sprite')]);
        hazard.blocks = sbH.blocks;
      }
      return;
    }

    if (type === 'catch') {
      const catcher = activeSprites[0];
      const falling = activeSprites[1];
      const extra = activeSprites.slice(2);

      const sbC = makeSB('ct');
      const cHat = useStartBtn ? sbC.whenReceive('Bắt đầu', 40, 40) : sbC.whenFlag(40, 40);
      sbC.chain([
        cHat,
        sbC.show(),
        sbC.setRotStyle('left-right'),
        sbC.goToXY(0, catcher.y),
        sbC.forever([
          sbC.ifThen(sbC.keyPressed('right arrow'), [sbC.pointInDir(90), sbC.changeX(speed + 2)]),
          sbC.ifThen(sbC.keyPressed('left arrow'), [sbC.pointInDir(-90), sbC.changeX(-(speed + 2))]),
          sbC.ifOnEdgeBounce()
        ])
      ]);
      sbC.chain([
        sbC.whenReceive('Kết thúc', 420, 40),
        sbC.sayFor(sbC.join('Kết thúc! Tổng điểm: ', sbC.varRef('Điểm')), 3),
        sbC.stop('other scripts in sprite')
      ]);
      catcher.blocks = sbC.blocks;

      if (falling) {
        const sbF = makeSB('fl');
        const fHat = useStartBtn ? sbF.whenReceive('Bắt đầu', 40, 40) : sbF.whenFlag(40, 40);
        if (isHard) {
          sbF.chain([fHat, sbF.hide(), sbF.forever([sbF.createCloneSelf(), sbF.wait(0.9)])]);
          sbF.chain([
            sbF.whenCloneStart(40, 220),
            sbF.goToXY(sbF.random(-200, 200), 165),
            sbF.show(),
            sbF.forever([
              sbF.changeY(-speed),
              sbF.ifThen(sbF.touching(catcher.name), [sbF.playSound('pop'), sbF.changeVar('Điểm', 1), sbF.deleteClone()]),
              sbF.ifThen(sbF.lt(sbF.yPos(), -165), [sbF.deleteClone()])
            ])
          ]);
          sbF.chain([sbF.whenReceive('Kết thúc', 420, 220), sbF.deleteClone()]);
        } else {
          sbF.chain([
            fHat,
            sbF.show(),
            sbF.goToXY(sbF.random(-200, 200), 165),
            sbF.forever([
              sbF.changeY(-speed),
              sbF.ifThen(sbF.touching(catcher.name), [
                sbF.playSound('pop'),
                sbF.changeVar('Điểm', 1),
                sbF.goToXY(sbF.random(-200, 200), 165)
              ]),
              sbF.ifThen(sbF.lt(sbF.yPos(), -165), [sbF.goToXY(sbF.random(-200, 200), 165)])
            ])
          ]);
          sbF.chain([sbF.whenReceive('Kết thúc', 420, 40), sbF.hide(), sbF.stop('other scripts in sprite')]);
        }
        falling.blocks = sbF.blocks;
      }

      extra.forEach(function (sp, idx) {
        const isHazard = /đá|lá khô|chai|thiên thạch|mây|cá nhỏ/i.test(sp.name) && idx === extra.length - 1 && shared.vars['Năng lượng'];
        const sbE = makeSB('ex' + idx);
        const eHat = useStartBtn ? sbE.whenReceive('Bắt đầu', 40, 40) : sbE.whenFlag(40, 40);
        const hitSteps = isHazard
          ? [sbE.changeVar('Năng lượng', -1), sbE.goToXY(sbE.random(-200, 200), 165)]
          : [sbE.playSound('pop'), sbE.changeVar('Điểm', 3), sbE.goToXY(sbE.random(-200, 200), 165)];
        sbE.chain([
          eHat,
          sbE.show(),
          sbE.goToXY(sbE.random(-200, 200), 165),
          sbE.forever([
            sbE.changeY(-(speed - 1)),
            sbE.ifThen(sbE.touching(catcher.name), hitSteps),
            sbE.ifThen(sbE.lt(sbE.yPos(), -165), [sbE.goToXY(sbE.random(-200, 200), 165)])
          ])
        ]);
        sbE.chain([sbE.whenReceive('Kết thúc', 420, 40), sbE.hide(), sbE.stop('other scripts in sprite')]);
        sp.blocks = sbE.blocks;
      });
      return;
    }

    if (type === 'clicker') {
      const target = activeSprites[0];
      const second = activeSprites[1];
      const sbT = makeSB('ck');
      const tHat = useStartBtn ? sbT.whenReceive('Bắt đầu', 40, 40) : sbT.whenFlag(40, 40);
      sbT.chain([
        tHat,
        sbT.show(),
        sbT.forever([
          sbT.goToXY(sbT.random(-180, 180), sbT.random(-110, 130)),
          sbT.changeColorEffect(25),
          sbT.wait(1.2)
        ])
      ]);
      sbT.chain([
        sbT.whenClicked(380, 40),
        sbT.playSound('pop'),
        sbT.changeVar('Điểm', 1),
        sbT.changeColorEffect(35),
        sbT.goToXY(sbT.random(-180, 180), sbT.random(-110, 130))
      ]);
      sbT.chain([sbT.whenReceive('Kết thúc', 380, 260), sbT.hide(), sbT.stop('other scripts in sprite')]);
      target.blocks = sbT.blocks;

      if (second && isMediumOrHard && shared.vars['Năng lượng'] && !/mèo|rô-bốt/i.test(second.name)) {
        const sb2 = makeSB('ck2');
        const h2 = useStartBtn ? sb2.whenReceive('Bắt đầu', 40, 40) : sb2.whenFlag(40, 40);
        sb2.chain([
          h2,
          sb2.show(),
          sb2.forever([sb2.goToXY(sb2.random(-180, 180), sb2.random(-110, 130)), sb2.wait(1.3)])
        ]);
        sb2.chain([
          sb2.whenClicked(380, 40),
          sb2.changeVar('Năng lượng', -1),
          sb2.goToXY(sb2.random(-180, 180), sb2.random(-110, 130))
        ]);
        sb2.chain([sb2.whenReceive('Kết thúc', 380, 240), sb2.hide(), sb2.stop('other scripts in sprite')]);
        second.blocks = sb2.blocks;
      }

      const mc = activeSprites.find(function (s) { return s !== target && /mèo|rô-bốt/i.test(s.name); });
      if (mc) {
        const sbM = makeSB('mc');
        sbM.chain([sbM.whenReceive('Kết thúc', 40, 40), sbM.sayFor(sbM.join('Hết giờ! Tổng điểm của em: ', sbM.varRef('Điểm')), 3)]);
        mc.blocks = sbM.blocks;
      }
      return;
    }

    if (type === 'avoid_goal') {
      const player = activeSprites[0];
      const goal = activeSprites[1];
      const obstacles = activeSprites.slice(2);

      const sbP = makeSB('avp');
      const pHat = useStartBtn ? sbP.whenReceive('Bắt đầu', 40, 40) : sbP.whenFlag(40, 40);
      const loopStmts = [
        sbP.ifThen(sbP.keyPressed('right arrow'), [sbP.pointInDir(90), sbP.changeX(speed)]),
        sbP.ifThen(sbP.keyPressed('left arrow'), [sbP.pointInDir(-90), sbP.changeX(-speed)]),
        sbP.ifThen(sbP.keyPressed('up arrow'), [sbP.changeY(speed)]),
        sbP.ifThen(sbP.keyPressed('down arrow'), [sbP.changeY(-speed)]),
        sbP.ifOnEdgeBounce()
      ];
      obstacles.forEach(function (ob) {
        const hitSteps = [sbP.goToXY(player.x, player.y)];
        if (shared.vars['Năng lượng']) hitSteps.unshift(sbP.changeVar('Năng lượng', -1));
        loopStmts.push(sbP.ifThen(sbP.touching(ob.name), hitSteps));
      });
      if (goal) {
        const winSteps = [
          sbP.playSound('pop'),
          sbP.changeVar('Điểm', isHard ? 2 : 1),
          sbP.goToXY(player.x, player.y)
        ];
        if (shared.vars['Cấp độ']) winSteps.push(sbP.changeVar('Cấp độ', 1));
        if (stage.costumes.length > 1) winSteps.push(sbP.nextBackdrop());
        winSteps.push(sbP.ifThen(sbP.gt(sbP.varRef('Điểm'), targetScore - 1), [sbP.broadcast('Kết thúc')]));
        loopStmts.push(sbP.ifThen(sbP.touching(goal.name), winSteps));
      }
      sbP.chain([
        pHat,
        sbP.show(),
        sbP.setRotStyle('left-right'),
        sbP.goToXY(player.x, player.y),
        sbP.forever(loopStmts)
      ]);
      sbP.chain([
        sbP.whenReceive('Kết thúc', 440, 40),
        sbP.sayFor(sbP.join('Hoàn thành! Điểm của em: ', sbP.varRef('Điểm')), 3),
        sbP.stop('other scripts in sprite')
      ]);
      player.blocks = sbP.blocks;

      // Obstacles patrol vertically or horizontally
      const verticalPatrol = Math.abs(player.x) > Math.abs(player.y);
      obstacles.forEach(function (ob, idx) {
        const sbO = makeSB('ob' + idx);
        const oHat = useStartBtn ? sbO.whenReceive('Bắt đầu', 40, 40) : sbO.whenFlag(40, 40);
        const dir = verticalPatrol ? (idx % 2 === 0 ? 180 : 0) : (idx % 2 === 0 ? 90 : -90);
        sbO.chain([
          oHat,
          sbO.show(),
          sbO.setRotStyle('left-right'),
          sbO.goToXY(ob.x, ob.y),
          sbO.pointInDir(dir),
          sbO.forever([sbO.moveSteps(4 + idx), sbO.ifOnEdgeBounce()])
        ]);
        sbO.chain([sbO.whenReceive('Kết thúc', 420, 40), sbO.stop('other scripts in sprite')]);
        ob.blocks = sbO.blocks;
      });
    }
  }

  /* ===== XUẤT BLOB / BYTES CHO .SB3 VÀ .SPRITE3 ===== */
  function packProjectBytes(project) {
    const zip = getZip();
    const entries = [{ name: 'project.json', data: JSON.stringify(project) }]
      .concat(collectAssetEntries(project));
    return zip.buildZipBytes(entries);
  }

  function buildStarterSb3Bytes(exam) {
    const proj = buildBaseProject(exam, false);
    return packProjectBytes(proj);
  }

  function buildAnswerSb3Bytes(exam) {
    const proj = buildBaseProject(exam, true);
    return packProjectBytes(proj);
  }

  function buildSprite3Bytes(spDef) {
    const zip = getZip();
    const target = makeSpriteTarget(spDef, 1);
    delete target.layerOrder;
    const entries = [{ name: 'sprite.json', data: JSON.stringify(target) }]
      .concat(collectAssetEntries(target));
    return zip.buildZipBytes(entries);
  }

  function toBlob(bytes) {
    return new Blob([bytes], { type: 'application/x.scratch.sb3' });
  }

  global.D1ScratchGen = {
    buildBaseProject: buildBaseProject,
    buildStarterSb3Bytes: buildStarterSb3Bytes,
    buildAnswerSb3Bytes: buildAnswerSb3Bytes,
    buildSprite3Bytes: buildSprite3Bytes,
    buildStarterSb3: function (exam) { return toBlob(buildStarterSb3Bytes(exam)); },
    buildAnswerSb3: function (exam) { return toBlob(buildAnswerSb3Bytes(exam)); },
    buildSprite3: function (spDef) { return new Blob([buildSprite3Bytes(spDef)], { type: 'application/x.scratch.sprite3' }); }
  };
})(typeof window !== 'undefined' ? window : globalThis);
