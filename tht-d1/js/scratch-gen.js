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
  SB.prototype.listContains = function (listName, val) {
    const l = this.ctx.lists[listName];
    const inp = (typeof val === 'string' && this.blocks[val]) ? this.exprStrIn(val) : this.str(val);
    const id = this.add('data_listcontainsitem', { fields: { LIST: [l.name, l.id] }, inputs: { ITEM: inp } });
    if (typeof val === 'string' && this.blocks[val]) this.linkChild(id, val);
    return id;
  };
  SB.prototype.notOp = function (boolId) {
    const id = this.add('operator_not', { inputs: { OPERAND: this.boolIn(boolId) } });
    this.linkChild(id, boolId);
    return id;
  };
  SB.prototype.say = function (msg) {
    const inp = (typeof msg === 'string' && this.blocks[msg]) ? this.exprStrIn(msg) : this.str(msg);
    const id = this.add('looks_say', { inputs: { MESSAGE: inp } });
    if (typeof msg === 'string' && this.blocks[msg]) this.linkChild(id, msg);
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
  /* Đáp án theo kịch bản của hai đề rẽ nhánh, không đổi bộ sinh chung. */
  function attachBranchingStory(project, exam, shared, startBtn) {
    const stage = project.targets[0];
    const actors = project.targets.slice(1).filter(function (sp) { return sp !== startBtn; });
    const museum = exam.code === 'D1-H153';
    const time = exam.params.timeLimit;
    const life = exam.params.lives;
    const phase = 'Đang làm';
    const choice = 'Lựa chọn';
    const accepting = 'Chờ chọn';
    const friend = 'Điểm thân thiện';
    const ending = 'Kết thúc đã chọn';
    const log = museum ? 'Nhật ký hành trình' : 'Nhật ký lựa chọn';
    const high = 'Điểm cao nhất';
    const scene = museum ? 'Chặng' : 'Cảnh';

    function variable(id, name, value) {
      stage.variables[id] = [name, value];
      shared.vars[name] = { id: id, name: name };
    }
    variable('v_story_active', phase, 0);
    variable('v_story_accepting', accepting, 0);
    variable('v_story_choice', choice, 0);
    variable('v_story_ending', ending, '');
    variable('v_story_lives', 'Năng lượng', life);
    if (museum) {
      delete shared.vars['Cảnh'];
      variable('v_scene', scene, 1);
      variable('v_story_best', high, 0);
      project.monitors.find(function (m) { return m.id === 'v_scene'; }).params.VARIABLE = scene;
    } else {
      variable('v_story_kind', friend, 0);
    }
    [
      { id: 'v_time', name: 'Thời gian', value: time, x: 240, y: 6 },
      { id: 'v_story_lives', name: 'Năng lượng', value: life, x: 358, y: 6 },
      { id: museum ? 'v_story_best' : 'v_story_kind', name: museum ? high : friend, value: 0, x: 8, y: 32 }
    ].forEach(function (v) {
      project.monitors.push({
        id: v.id, opcode: 'data_variable', mode: 'default', params: { VARIABLE: v.name },
        spriteName: null, value: v.value, width: 0, height: 0, x: v.x, y: v.y,
        visible: true, sliderMin: 0, sliderMax: 100, isDiscrete: true
      });
    });
    stage.lists.l_story_journal = [log, []];
    shared.lists[log] = { id: 'l_story_journal', name: log };

    const backdrops = stage.costumes.map(function (c) { return c.name; });
    function blocks(prefix) {
      return new SB({ prefix: prefix, vars: shared.vars, lists: shared.lists, broadcasts: shared.broadcasts });
    }
    const menu = blocks('story_menu');
    function start() {
      return menu.ifThen(menu.eq(menu.varRef(phase), 0), [
        menu.setVar(phase, 1), menu.hide(), menu.broadcast('Bắt đầu')
      ]);
    }
    menu.chain([menu.whenFlag(40, 40), menu.goToXY(0, -15), menu.show()]);
    menu.chain([menu.whenClicked(40, 160), start()]);
    menu.chain([menu.whenKey('space', 40, 280), start()]);
    menu.chain([menu.whenReceive('Kết thúc', 40, 400), menu.show()]);
    startBtn.blocks = menu.blocks;

    const guide = blocks('story_guide');
    const keys = museum ? ['1', '2', '3'] : ['1', '2'];
    function pick(prompt, branches) {
      const anyKey = keys.map(function (key) { return guide.keyPressed(key); }).reduce(function (a, b) {
        return guide.orOp(a, b);
      });
      const waitRelease = guide.add('operator_not', { inputs: { OPERAND: guide.boolIn(anyKey) } });
      guide.linkChild(waitRelease, anyKey);
      const say = guide.add('looks_say', { inputs: { MESSAGE: guide.str(prompt) } });
      const dispatch = branches.map(function (actions, idx) {
        return guide.ifThen(guide.eq(guide.varRef(choice), idx + 1), actions);
      });
      return [
        say,
        guide.repeatUntil(guide.orOp(waitRelease, guide.eq(guide.varRef('Thời gian'), 0)), [guide.wait(0.05)]),
        guide.setVar(choice, 0), guide.setVar(accepting, 1),
        guide.repeatUntil(guide.orOp(guide.gt(guide.varRef(choice), 0), guide.eq(guide.varRef('Thời gian'), 0)), [guide.wait(0.05)]),
        guide.setVar(accepting, 0),
        guide.ifThen(guide.gt(guide.varRef('Thời gian'), 0), dispatch)
      ];
    }
    function say(text) { return guide.sayFor(text, 2.3); }
    function record(text, delta) {
      return [guide.addToList(log, text), guide.changeVar('Điểm', delta), guide.playSound('pop'), say(text)];
    }
    function endAs(name) { return guide.setVar(ending, name); }

    const main = [
      guide.whenReceive('Bắt đầu', 40, 270), guide.setVar('Điểm', 0),
      guide.setVar('Thời gian', time), guide.setVar('Năng lượng', life),
      guide.setVar(scene, 1), guide.setVar(choice, 0), guide.setVar(accepting, 0),
      endAs(''), guide.clearList(log), guide.switchBackdrop(backdrops[0]),
      guide.goToXY(actors[0].x, actors[0].y), guide.show()
    ];
    if (museum) {
      main.push(...pick('Phòng 1. [1] Đọc nhãn hiện vật · [2] Xem bảng chỉ dẫn.', [
        record('Em đọc mô tả hiện vật bằng chữ.', 8),
        record('Em xem chỉ dẫn và chọn lối đi dễ tiếp cận.', 8)
      ]));
      main.push(guide.ifThen(guide.gt(guide.varRef('Thời gian'), 0), [
        guide.setVar(scene, 2), guide.switchBackdrop(backdrops[1]),
        ...pick('Phòng 2. [1] Đọc phụ đề · [2] Xem bản đồ lối dốc.', [
          record('Em theo dõi phần thuyết minh bằng phụ đề.', 8),
          record('Em tìm đường qua lối dốc thoải.', 8)
        ])
      ]));
      main.push(guide.ifThen(guide.gt(guide.varRef('Thời gian'), 0), [
        guide.setVar(scene, 3), guide.switchBackdrop(backdrops[2]),
        ...pick('Phòng 3. Chọn cách chia sẻ: [1] Viết · [2] Kể · [3] Vẽ bản đồ.', [
          [...record('Em viết lời giới thiệu hiện vật để người sau đọc.', 8), endAs('Người kể bằng chữ')],
          [...record('Em kể điều đã học và gửi kèm phụ đề.', 8), endAs('Người kể có phụ đề')],
          [...record('Em vẽ bản đồ có ký hiệu và nhãn chỉ lối.', 8), endAs('Người chỉ lối tiếp cận')]
        ])
      ]));
      main.push(guide.ifThen(guide.gt(guide.varRef('Điểm'), guide.varRef(high)), [
        guide.setVar(high, guide.addOp(guide.varRef('Điểm'), 0))
      ]));
    } else {
      main.push(guide.setVar(friend, 0));
      main.push(...pick('Ngã rẽ 1. [1] Hỏi La bàn · [2] Đi theo Dấu hiệu.', [
        [guide.changeVar(friend, 1), ...record('La bàn chỉ đường qua bìa rừng.', 9)],
        [guide.changeVar('Năng lượng', -1), ...record('Lối tắt vòng về gốc cây; em mất 1 năng lượng.', 0)]
      ]));
      main.push(guide.ifThen(guide.gt(guide.varRef('Thời gian'), 0), [
        guide.setVar(scene, 2),
        ...pick('Ngã rẽ 2. [1] Cùng bạn tìm đường · [2] Tự tìm lối qua suối.', [
          [guide.changeVar(friend, 1), ...record('Cùng nhau, hai bạn tìm được lối đi an toàn.', 9)],
          [guide.changeVar('Năng lượng', -1), ...record('Bờ suối trơn, em quay về đường cũ.', 0)]
        ]),
        guide.ifThen(guide.gt(guide.varRef('Thời gian'), 0), [
          guide.ifElse(guide.gt(guide.varRef(friend), 1),
            [endAs('Cùng bạn tới thung lũng')],
            [endAs('Tìm lại đường về trạm')])
        ])
      ]));
      main.push(guide.setVar(scene, 3));
    }
    const result = guide.join(guide.join('Kết thúc: ', guide.varRef(ending)), ' · Space: chơi lại');
    const caption = guide.add('looks_say', { inputs: { MESSAGE: guide.exprStrIn(result) } });
    guide.linkChild(caption, result);
    main.push(
      guide.ifThen(guide.eq(guide.varRef(ending), ''), [endAs('Hết giờ, quay lại điểm hẹn')]),
      guide.setVar(accepting, 0), guide.switchBackdrop(backdrops[backdrops.length - 1]),
      caption,
      guide.setVar(phase, 0), guide.broadcast('Kết thúc')
    );
    guide.chain(main);
    guide.chain([guide.whenFlag(40, 40), guide.setVar(phase, 0), guide.setVar(accepting, 0),
      guide.setVar(scene, 1), endAs(''), guide.switchBackdrop(backdrops[0]), guide.hide()]);
    keys.forEach(function (key, idx) {
      guide.chain([guide.whenKey(key, 520, 40 + 150 * idx),
        guide.ifThen(guide.andOp(guide.eq(guide.varRef(accepting), 1), guide.eq(guide.varRef(choice), 0)), [
          guide.setVar(choice, idx + 1)
        ])]);
    });
    actors[0].blocks = guide.blocks;

    const timer = blocks('story_clock');
    timer.chain([timer.whenReceive('Bắt đầu', 40, 40), timer.repeatUntil(
      timer.orOp(timer.eq(timer.varRef(phase), 0), timer.eq(timer.varRef('Thời gian'), 0)), [
        timer.wait(1),
        timer.ifThen(timer.andOp(timer.eq(timer.varRef(phase), 1), timer.gt(timer.varRef('Thời gian'), 0)),
          [timer.changeVar('Thời gian', -1)])
      ])]);
    stage.blocks = timer.blocks;
    actors.slice(1).forEach(function (sp, idx) {
      const b = blocks('story_prop' + idx);
      b.chain([b.whenFlag(40, 40), b.hide()]);
      b.chain([b.whenReceive('Bắt đầu', 40, 150), b.goToXY(sp.x, sp.y), b.show()]);
      b.chain([b.whenReceive('Kết thúc', 40, 270), b.hide()]);
      sp.blocks = b.blocks;
    });
  }

  /* ===== ĐÁP ÁN MẪU RẼ NHÁNH ĐÚNG YÊU CẦU CHO 25 ĐỀ SÁCH & TRUYỆN TƯƠNG TÁC MỚI (ĐỢT 4) ===== */
  const STORY_25_SPECS = {
    /* --- 8 ĐỀ DỄ (D1-E216 .. D1-E223): 2 nhánh [1]/[2], 2 phản hồi cuối khác nhau khi đạt (>=10) & chưa đạt (<10) --- */
    'D1-E216': {
      mode: 'easy',
      q1: 'Trang 1 (Sẻ Nâu): [1] Chia bông kê cho bạn Sẻ Nhỏ (+5) · [2] Ăn trước rồi gọi bạn (+3)',
      a1: 'Sẻ Nâu vui vẻ chia nửa bông kê vàng cho bạn!',
      a2: 'Sẻ Nâu nếm thử vài hạt rồi nhớ ra bạn đang đói.',
      q2: 'Trang 2: [1] Mời cả đàn về tổ cành xoan (+5) · [2] Cất phần còn lại về sau (+3)',
      b1: 'Cả đàn sẻ quây quần ấm áp trên cành xoan!',
      b2: 'Sẻ Nâu cất hạt kê gọn gàng nhưng tổ hơi vắng.',
      winEnd: 'Tổ ấm sẻ chia đầy tiếng cười',
      winSay: 'Chúc mừng đạt mục tiêu! Lòng sẻ chia giúp tình bạn thêm ấm áp!',
      lowEnd: 'Bài học nhỏ về sự sẻ chia',
      lowSay: 'Chưa đủ 10 điểm rồi! Hãy bấm phím R thử chọn nhánh sẻ chia trọn vẹn hơn nhé!'
    },
    'D1-E217': {
      mode: 'easy',
      q1: 'Trang 1 (Cơn mưa rào): [1] Che chung ô cầu vồng cho bạn (+5) · [2] Đứng trú một góc riêng (+3)',
      a1: 'Hai bạn cùng đi dưới chiếc ô cầu vồng thật ấm lòng!',
      a2: 'Bé Mèo đứng dưới hiên chờ mưa ngớt bớt.',
      q2: 'Trang 2: [1] Trú mưa đọc chung quyển truyện hay (+5) · [2] Ngồi im đợi trời tạnh (+3)',
      b1: 'Câu chuyện vui làm cơn mưa trôi qua thật nhanh!',
      b2: 'Trời đã tạnh nắng lên nhưng hai bạn chưa kịp trò chuyện nhiều.',
      winEnd: 'Cầu vồng tình bạn sau mưa',
      winSay: 'Chúc mừng đạt mục tiêu! Chiếc ô cầu vồng đã kết nối tình bạn thật đẹp!',
      lowEnd: 'Cơn mưa qua nhanh cần thêm sẻ chia',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R để cùng bạn chia ô và đọc truyện nhé!'
    },
    'D1-E218': {
      mode: 'easy',
      q1: 'Trang 1 (Rừng thu): [1] Dẫn bạn Thỏ lạc đường về nhà trước (+5) · [2] Chỉ tay hướng đi rồi nhặt tiếp (+3)',
      a1: 'Chú Sóc gác giỏ hạt dẻ lại, tận tình đưa Thỏ ra lối quen!',
      a2: 'Thỏ cảm ơn nhưng vẫn còn hơi lúng túng giữa rừng lá đỏ.',
      q2: 'Trang 2: [1] Chia giỏ hạt dẻ thơm cho Thỏ mang về (+5) · [2] Giữ hết hạt vào hốc cây (+3)',
      b1: 'Thỏ xúc động ôm Sóc cảm ơn, hốc cây tràn đầy niềm vui!',
      b2: 'Hốc cây đầy hạt dẻ nhưng Sóc thấy nhớ nụ cười của bạn Thỏ.',
      winEnd: 'Mùa đông ấm áp tình bạn rừng thu',
      winSay: 'Chúc mừng đạt mục tiêu! Giúp bạn và sẻ chia mang lại mùa đông ấm áp!',
      lowEnd: 'Hốc cây đủ hạt nhưng cần thêm yêu thương',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R thử giúp Thỏ nhiệt tình hơn nhé!'
    },
    'D1-E219': {
      mode: 'easy',
      q1: 'Trang 1 (Thung lũng): [1] Ghé ga Khu rừng hát đón bạn nhỏ (+5) · [2] Chạy lướt qua ga thật nhanh (+3)',
      a1: 'Đoàn tàu dừng lại ga Khu rừng hát rộn vang tiếng ca!',
      a2: 'Đoàn tàu lướt qua nên các bạn ở ga nhỏ chưa kịp lên tàu.',
      q2: 'Trang 2: [1] Dừng ở ga Bờ hồ gương ngắm bình minh (+5) · [2] Tắt đèn đom đóm sớm (+3)',
      b1: 'Ánh đom đóm soi sáng mặt hồ gương đón bình minh xanh!',
      b2: 'Tàu tới ga nhưng khung cảnh bình minh chưa thật lung linh.',
      winEnd: 'Chuyến tàu ánh sáng cập ga bình minh',
      winSay: 'Chúc mừng đạt mục tiêu! Chuyến tàu đom đóm đã hoàn thành hành trình tuyệt đẹp!',
      lowEnd: 'Chuyến tàu còn bỏ lỡ trạm đẹp',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R để ghé đủ các ga kỳ diệu nhé!'
    },
    'D1-E220': {
      mode: 'easy',
      q1: 'Trang 1 (Bờ biển): [1] Kiên trì vượt sóng tìm Cô Trai Biển (+5) · [2] Nằm yên trên bãi cát (+3)',
      a1: 'Hạt cát dũng cảm vượt qua con sóng đến bên Cô Trai Biển hiền!',
      a2: 'Hạt cát hơi ngại sóng lớn nên tiến thêm một đoạn ngắn.',
      q2: 'Trang 2: [1] Nghe lời khuyên kiên nhẫn mài giũa từng ngày (+5) · [2] Sốt ruột muốn tỏa sáng ngay (+3)',
      b1: 'Nhờ kiên trì mỗi ngày, hạt cát hóa thành viên ngọc trai lấp lánh!',
      b2: 'Hạt cát nhận ra cần thêm kiên nhẫn mới trở thành ngọc sáng.',
      winEnd: 'Viên ngọc trai của lòng kiên trì',
      winSay: 'Chúc mừng đạt mục tiêu! Sự kiên trì vượt khó đã biến ước mơ thành hiện thực!',
      lowEnd: 'Hạt cát cần thêm chút kiên trì',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R thử lại hành trình kiên trì hóa ngọc nhé!'
    },
    'D1-E221': {
      mode: 'easy',
      q1: 'Trang 1 (Bàn học): [1] Giữ gọn trang sách đang mở cho bạn (+5) · [2] Lăn chơi sang góc bàn (+3)',
      a1: 'Chiếc kẹp giấy giữ trang sách ngay ngắn giúp bạn đọc dễ dàng!',
      a2: 'Kẹp giấy đi dạo một vòng nhưng chưa giúp được việc gì lớn.',
      q2: 'Trang 2: [1] Kẹp bức tranh màu trưng bày trên giá sách (+5) · [2] Nằm ngủ trong hộp bút (+3)',
      b1: 'Bức tranh đẹp được kẹp ngay ngắn trên giá sách kỳ thú!',
      b2: 'Kẹp giấy nghỉ trong hộp bút và mong ngày mai có ích hơn.',
      winEnd: 'Chiếc kẹp giấy hữu ích trên bàn học',
      winSay: 'Chúc mừng đạt mục tiêu! Đồ vật nhỏ bé cũng thật có ích khi giúp đỡ mọi người!',
      lowEnd: 'Chiếc kẹp giấy vẫn đang tìm việc hay',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R giúp kẹp giấy hoàn thành cả hai nhiệm vụ nhé!'
    },
    'D1-E222': {
      mode: 'easy',
      q1: 'Trang 1 (Đêm trăng): [1] Chọn bản nhạc êm dịu lắng nghe nhau (+5) · [2] Kéo đàn thật to át tiếng ve (+3)',
      a1: 'Tiếng vĩ cầm của bác Dế Mèn hòa quyện thật dịu dàng!',
      a2: 'Âm thanh hơi to làm cô Ve Sầu phải chờ một lát mới hát được.',
      q2: 'Trang 2: [1] Cùng cô Ve Sầu hòa điệu nhảy rộn ràng (+5) · [2] Đứng biểu diễn riêng một mình (+3)',
      b1: 'Sân khấu côn trùng bùng nổ tiếng vỗ tay khi hai bạn hòa tấu!',
      b2: 'Bản nhạc riêng lẻ khá vui nhưng thiếu sự hòa quyện tập thể.',
      winEnd: 'Đêm hòa nhạc côn trùng ăn ý',
      winSay: 'Chúc mừng đạt mục tiêu! Biết lắng nghe giúp bản hòa nhạc thêm rộn ràng!',
      lowEnd: 'Đêm nhạc cần thêm sự lắng nghe',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R để cùng Dế và Ve hòa tấu ăn ý nhé!'
    },
    'D1-E223': {
      mode: 'easy',
      q1: 'Trang 1 (Cây cầu gỗ): [1] Nói lời chào thân thiện với cây cầu (+5) · [2] Đi vội qua không chào (+3)',
      a1: 'Cây cầu gỗ mỉm cười, những nụ hoa đầu tiên khẽ hé nở!',
      a2: 'Cây cầu lặng lẽ mong nghe một lời chào ấm áp từ bạn nhỏ.',
      q2: 'Trang 2: [1] Quay lại nói lời cảm ơn chân thành (+5) · [2] Chỉ vẫy tay từ xa (+3)',
      b1: 'Hai bên thành cầu bừng nở hoa rực rỡ đón bước chân em!',
      b2: 'Vài bông hoa nhỏ hé nở nhưng bờ suối chưa rực rỡ hết.',
      winEnd: 'Cây cầu gỗ rực rỡ hoa cảm ơn',
      winSay: 'Chúc mừng đạt mục tiêu! Lời chào và cảm ơn mỗi ngày làm cuộc sống nở hoa!',
      lowEnd: 'Cây cầu đang chờ lời cảm ơn trọn vẹn',
      lowSay: 'Chưa đủ 10 điểm! Bấm phím R thử gửi đủ lời chào và cảm ơn nhé!'
    },

    /* --- 9 ĐỀ TRUNG BÌNH (D1-M214 .. D1-M222): biến riêng từng đề, 2 phản hồi cuối khác nhau (>=16 vs <16) --- */
    'D1-M214': {
      mode: 'medium',
      customVar: 'Phút trân trọng', customInit: 0,
      q1: 'Ngã rẽ 1 (Đồng hồ cát): [1] Dành thời gian giúp mẹ gọn nhà (+8) · [2] Tua nhanh sang giờ chơi (+5, -1 NL)',
      a1: 'Cậu bé giúp mẹ dọn bàn thật vui, đồng hồ cát lấp lánh vàng!',
      a2: 'Tua nhanh khiến cậu bỏ lỡ khoảnh khắc ấm áp bên mẹ (-1 Năng lượng).',
      q2: 'Ngã rẽ 2: [1] Trân trọng từng phút học và chơi cùng bạn (+8) · [2] Tiếp tục tua nhanh qua buổi chiều (+5, -1 NL)',
      b1: 'Khu vườn hiện tại hiện ra tươi đẹp rực rỡ trước mắt cậu bé!',
      b2: 'Thời gian trôi vội quá, cậu bé thấy tiếc nuối (-1 Năng lượng).',
      winEnd: 'Trân trọng hiện tại bên gia đình',
      winSay: 'Chúc mừng đạt 16 điểm! Kết thúc: Trân trọng hiện tại bên gia đình!',
      lowEnd: 'Bài học không tua vội thời gian',
      lowSay: 'Chưa đạt 16 điểm! Hãy bấm Space thử chọn trân trọng từng phút hiện tại nhé!'
    },
    'D1-M215': {
      mode: 'medium',
      customVar: 'Điểm tình bạn', customInit: 0,
      q1: 'Ngã rẽ 1 (Bức thư trong chai): [1] Viết thư kể về Đà Nẵng xanh đẹp (+8) · [2] Viết vội hai dòng ngắn (+5, -1 NL)',
      a1: 'Bức thư kể về Cầu Rồng, biển Mỹ Khê làm bạn đảo xa thích mê!',
      a2: 'Thư hơi ngắn nên bạn đảo xa chưa hình dung hết quê hương em.',
      q2: 'Ngã rẽ 2: [1] Vẽ bản đồ trường em gửi Cá heo mang đi (+8) · [2] Thả chai trôi tự do không bản đồ (+5, -1 NL)',
      b1: 'Cá heo đưa thư và bản đồ tới tận đảo ngọc kết nối tình bạn!',
      b2: 'Chiếc chai trôi chậm ngoài khơi, cần thêm sự chu đáo của em.',
      winEnd: 'Đảo ngọc rộn ràng thư kết bạn',
      winSay: 'Chúc mừng đạt 16 điểm! Điểm tình bạn tăng cao, hai bờ biển đã thành bạn thân!',
      lowEnd: 'Bức thư cần thêm lời nhắn chu đáo',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space gửi lá thư đầy đủ hơn tới đảo ngọc nhé!'
    },
    'D1-M216': {
      mode: 'medium',
      customVar: 'Độ sáng đèn', customInit: 1,
      extraBroadcast: 'Đèn sáng rực',
      q1: 'Ngã rẽ 1 (Đêm bão): [1] Kiểm tra pin dự phòng giữ đèn sáng (+8) · [2] Chờ gió lặng mới kiểm tra (+5, -1 NL)',
      a1: 'Pin dự phòng sẵn sàng! Em phát tin Đèn sáng rực soi đường tàu cá!',
      a2: 'Gió biển mạnh làm ánh đèn chập chờn (-1 Năng lượng).',
      q2: 'Ngã rẽ 2: [1] Phát còi sương mù dẫn tàu vào bến an toàn (+8) · [2] Chỉ đứng nhìn ngoài mũi đá (+5, -1 NL)',
      b1: 'Tàu cá nghe rõ tín hiệu, cập bến bình minh trong tiếng reo vui!',
      b2: 'Tàu phải vòng thêm một lượt mới nhìn thấy bến neo đậu.',
      winEnd: 'Ngọn hải đăng dẫn tàu cập bến an toàn',
      winSay: 'Chúc mừng đạt 16 điểm! Tin Đèn sáng rực đã đưa toàn bộ tàu về bến bình minh!',
      lowEnd: 'Đêm bão còn thử thách cần bình tĩnh hơn',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space thử lại quyết định kịp thời hơn cho hải đăng nhé!'
    },
    'D1-M217': {
      mode: 'medium',
      customVar: 'Mảnh ký ức', customInit: 0,
      q1: 'Ngã rẽ 1 (Hộp nhạc bà ngoại): [1] Tự tay lau sạch bánh răng cẩn thận (+8) · [2] Lắc mạnh hộp nhạc (+5, -1 NL)',
      a1: 'Bánh răng sáng bóng, em tìm thấy Mảnh ký ức đầu tiên của bà!',
      a2: 'Lắc mạnh làm hộp nhạc khựng nhẹ (-1 Năng lượng).',
      q2: 'Ngã rẽ 2: [1] Tìm mảnh giấy nốt nhạc rơi để lên dây cót (+8) · [2] Đoán vội giai điệu không xem nốt (+5, -1 NL)',
      b1: 'Giai điệu ru mùa thu của bà ngoại ngân vang khắp khu vườn!',
      b2: 'Hộp nhạc mới vang được nửa đoạn, cần tìm đủ mảnh ký ức.',
      winEnd: 'Giai điệu tuổi thơ bà ngoại ngân vang',
      winSay: 'Chúc mừng đạt 16 điểm! Em đã gom đủ Mảnh ký ức khôi phục trọn bản nhạc!',
      lowEnd: 'Hộp nhạc còn thiếu mảnh ký ức',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space khám phá đủ cả hai mảnh ký ức của bà nhé!'
    },
    'D1-M218': {
      mode: 'medium',
      customVar: 'Khung giờ', customInit: 'Sáng sớm',
      customVals: ['Giữa trưa 10h', 'Chiều hoàng hôn'],
      q1: 'Ngã rẽ 1 (Vườn hoa theo giờ): [1] Ghé sáng sớm ngắm hoa bìm bìm (+8) · [2] Ghé vội không xem đồng hồ (+5, -1 NL)',
      a1: 'Hoa bìm bìm nở tím biếc lúc sáng sớm kể chuyện giọt sương mai!',
      a2: 'Chưa canh đúng khung giờ nên vài bông hoa còn khép nụ.',
      q2: 'Ngã rẽ 2: [1] Hẹn giữa trưa đón hoa mười giờ rực rỡ (+8) · [2] Về sớm trước giờ hoa nở (+5, -1 NL)',
      b1: 'Nàng tiên hoa mười giờ nở bừng đúng khung giờ thật kỳ diệu!',
      b2: 'Khu vườn hoàng hôn đẹp nhưng em chưa gặp hết các loài hoa.',
      winEnd: 'Khám phá trọn nhịp đồng hồ hoa',
      winSay: 'Chúc mừng đạt 16 điểm! Em đã nắm đúng Khung giờ nở của khu vườn hoa!',
      lowEnd: 'Cần canh chuẩn khung giờ hoa nở',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space ghé thăm vườn đúng khung giờ để gặp đủ hoa nhé!'
    },
    'D1-M219': {
      mode: 'medium',
      customVar: 'Dũng cảm', customInit: 0,
      q1: 'Ngã rẽ 1 (Ngã ba rừng): [1] Cùng bạn dựng cầu ván chắc qua suối (+8) · [2] Ngập ngừng đứng chờ bên bờ (+5, -1 NL)',
      a1: 'Lòng dũng cảm tăng lên! Hai bạn bắc chiếc cầu gỗ vững chãi qua suối!',
      a2: 'Sự ngập ngừng làm mất thời gian khi sương rừng dày hơn.',
      q2: 'Ngã rẽ 2: [1] Nắm tay bạn bước vững sang thung lũng (+8) · [2] Đi vòng đường xa mệt sức (+5, -1 NL)',
      b1: 'Thung lũng cầu vồng mở ra rực rỡ khen thưởng lòng dũng cảm!',
      b2: 'Hai bạn tới nơi an toàn nhưng đường vòng khá vất vả.',
      winEnd: 'Vượt suối dũng cảm tới thung lũng cầu vồng',
      winSay: 'Chúc mừng đạt 16 điểm! Chỉ số Dũng cảm trọn vẹn, hai bạn đã tới đích!',
      lowEnd: 'Hành trình cần thêm sự tự tin dũng cảm',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space thử cùng bạn vượt suối thật tự tin nhé!'
    },
    'D1-M220': {
      mode: 'medium',
      customVar: 'Bài học quê hương', customInit: 0,
      q1: 'Ngã rẽ 1 (Gốc đa cổ thụ): [1] Hỏi cây đa về mùa gặt đoàn kết xưa (+8) · [2] Nghe thoáng qua rồi chạy chơi (+5, -1 NL)',
      a1: 'Cây đa kể câu chuyện cả làng chung tay gặt lúa giúp nhà khó khăn!',
      a2: 'Em mới nghe được đoạn mở đầu câu chuyện của cây đa.',
      q2: 'Ngã rẽ 2: [1] Nghe tiếp ký ức đêm hội trung thu làng quê (+8) · [2] Bỏ lỡ phần tổng kết bài học (+5, -1 NL)',
      b1: 'Sân hội làng sáng đèn lồng, em rút ra bài học quý về tình đoàn kết!',
      b2: 'Em vui chơi ở sân hội nhưng chưa ghi nhớ trọn bài học xưa.',
      winEnd: 'Ghi nhớ trọn bài học đoàn kết quê hương',
      winSay: 'Chúc mừng đạt 16 điểm! Em đã tổng hợp trọn vẹn bài học từ cây đa đầu làng!',
      lowEnd: 'Cây đa còn câu chuyện hay chờ em nghe tiếp',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space lắng nghe trọn hai câu chuyện của cây đa nhé!'
    },
    'D1-M221': {
      mode: 'medium',
      customVar: 'Chặng bay', customInit: 'Khởi hành',
      customVals: ['Trạm khí tượng', 'Ngọn hải đăng'],
      q1: 'Ngã rẽ 1 (Đồi gió chiều): [1] Bay thăm Trạm khí tượng gửi ước mơ (+8) · [2] Bay thấp tránh luồng gió (+5, -1 NL)',
      a1: 'Cánh diều chạm tầng mây ghé Trạm khí tượng nhận lời chúc từ mây hiền!',
      a2: 'Cánh diều bay hơi thấp nên chưa gặp đủ bạn trên tầng mây.',
      q2: 'Ngã rẽ 2: [1] Lượn qua Ngọn hải đăng đón bầu trời ngàn sao (+8) · [2] Hạ cánh sớm về đồi cát (+5, -1 NL)',
      b1: 'Lá thư ước mơ bay cao dưới bầu trời ngàn sao lung linh!',
      b2: 'Diều hạ cánh sớm, ước mơ vẫn chờ một chuyến bay cao hơn.',
      winEnd: 'Cánh diều chạm bầu trời ngàn sao',
      winSay: 'Chúc mừng đạt 16 điểm! Cánh diều đã hoàn thành trọn vẹn Chặng bay ước mơ!',
      lowEnd: 'Chuyến bay diều còn dang dở',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space đưa cánh diều bay trọn hai chặng nhé!'
    },
    'D1-M222': {
      mode: 'medium',
      customVar: 'Pin còn lại', customInit: 100,
      customDelta1: -10, customDelta2: -35,
      q1: 'Ngã rẽ 1 (Trạm nghiên cứu): [1] Lễ phép hỏi đường bác bảo vệ (+8, pin -10) · [2] Đi mò đường vòng (+5, pin -35)',
      a1: 'Bác bảo vệ chỉ lối ngắn nhất, Rô-bốt tiết kiệm được rất nhiều pin!',
      a2: 'Đi vòng khiến Rô-bốt tiêu hao nhiều pin và mất 1 Năng lượng.',
      q2: 'Ngã rẽ 2: [1] Tra đúng bản đồ sơ đồ trường về phòng STEM (+8, pin -10) · [2] Rẽ nhầm sang hành lang khác (+5, pin -35)',
      b1: 'Rô-bốt Tí Hon về tới phòng STEM an toàn với lượng pin dồi dào!',
      b2: 'Rô-bốt về được trường nhưng pin đã gần cạn.',
      winEnd: 'Rô-bốt về phòng STEM pin đầy rạng rỡ',
      winSay: 'Chúc mừng đạt 16 điểm! Rô-bốt về nhà an toàn nhờ hỏi đường và đọc bản đồ chuẩn!',
      lowEnd: 'Rô-bốt về tới nơi nhưng pin đã yếu',
      lowSay: 'Chưa đạt 16 điểm! Bấm Space giúp Rô-bốt chọn lối đi tiết kiệm pin hơn nhé!'
    },

    /* --- 8 ĐỀ NÂNG CAO (D1-H213 .. D1-H220): từng đề có thuật toán, danh sách, biến riêng & 3 kết thúc khác biệt --- */
    'D1-H213': { mode: 'hard_h213' },
    'D1-H214': { mode: 'hard_h214' },
    'D1-H215': { mode: 'hard_h215' },
    'D1-H216': { mode: 'hard_h216' },
    'D1-H217': { mode: 'hard_h217' },
    'D1-H218': { mode: 'hard_h218' },
    'D1-H219': { mode: 'hard_h219' },
    'D1-H220': { mode: 'hard_h220' }
  };

  function attachInteractiveStory25(project, exam, shared, startBtn) {
    const spec = STORY_25_SPECS[exam.code];
    const stage = project.targets[0];
    const actors = project.targets.slice(1).filter(function (sp) { return sp !== startBtn; });
    const isEasy = exam.level === 'easy';
    const isHard = exam.level === 'hard';
    const time = (exam.params && exam.params.timeLimit) || (isEasy ? 45 : (isHard ? 60 : 50));
    const life = (exam.params && exam.params.lives) || (isHard ? 4 : 3);
    const backdrops = stage.costumes.map(function (c) { return c.name; });

    function addVar(id, name, val, show, mx, my) {
      stage.variables[id] = [name, val];
      shared.vars[name] = { id: id, name: name };
      if (show) {
        project.monitors.push({
          id: id, opcode: 'data_variable', mode: 'default', params: { VARIABLE: name },
          spriteName: null, value: val, width: 0, height: 0, x: mx, y: my,
          visible: true, sliderMin: 0, sliderMax: 100, isDiscrete: true
        });
      }
    }
    function addList(id, name) {
      stage.lists[id] = [name, []];
      shared.lists[name] = { id: id, name: name };
    }
    function addBroadcast(id, name) {
      stage.broadcasts[id] = name;
      shared.broadcasts[name] = { id: id, name: name };
    }

    // Internal flow control variables
    addVar('v_s25_active', 'Đang chạy', 0, false);
    addVar('v_s25_accept', 'Chờ chọn', 0, false);
    addVar('v_s25_choice', 'Lựa chọn', 0, false);
    addVar('v_s25_end', 'Kết thúc đã chọn', '', true, 8, 326);

    // Show Thời gian monitor on stage too
    project.monitors.push({
      id: 'v_time', opcode: 'data_variable', mode: 'default', params: { VARIABLE: 'Thời gian' },
      spriteName: null, value: time, width: 0, height: 0, x: 240, y: 6,
      visible: true, sliderMin: 0, sliderMax: 100, isDiscrete: true
    });
    if (!isEasy) {
      addVar('v_s25_lives', 'Năng lượng', life, true, 358, 6);
    }

    // Rename Cảnh -> Chương on Hard stories
    const sceneVar = isHard ? 'Chương' : 'Cảnh';
    if (isHard) {
      delete shared.vars['Cảnh'];
      stage.variables.v_scene = ['Chương', 1];
      shared.vars['Chương'] = { id: 'v_scene', name: 'Chương' };
      const sm = project.monitors.find(function (m) { return m.id === 'v_scene'; });
      if (sm) sm.params.VARIABLE = 'Chương';
      addVar('v_s25_best', 'Kỷ lục cao nhất', 0, false);
    }

    // Custom per-exam variables, lists, and broadcasts
    if (spec.mode === 'medium' && spec.customVar) {
      addVar('v_s25_c1', spec.customVar, spec.customInit, true, 8, 34);
      if (spec.extraBroadcast) addBroadcast('bc_s25_ex', spec.extraBroadcast);
    } else if (spec.mode === 'hard_h213') {
      addVar('v_s25_c1', 'Lòng tốt', 0, true, 8, 34);
      addVar('v_s25_c2', 'Trí tuệ', 0, true, 148, 34);
      addList('l_s25_log', 'Nhật ký hành trình');
    } else if (spec.mode === 'hard_h214') {
      addVar('v_s25_c1', 'Độ bền giấy', 10, true, 8, 34);
      addVar('v_s25_c2', 'Bạn đồng hành', 0, true, 168, 34);
      addList('l_s25_log', 'Nhật ký hải trình');
    } else if (spec.mode === 'hard_h215') {
      addVar('v_s25_c1', 'Thế giới sách', '', true, 8, 34);
      addList('l_s25_log', 'Mảnh cảm hứng');
    } else if (spec.mode === 'hard_h216') {
      addVar('v_s25_c1', 'Số đầu mối', 0, true, 8, 34);
      addList('l_s25_log', 'Đầu mối');
    } else if (spec.mode === 'hard_h217') {
      addVar('v_s25_c1', 'Miền đất chọn', '', true, 8, 34);
      addVar('v_s25_c2', 'Sức sống mầm cây', 4, true, 210, 34);
      addList('l_s25_log', 'Nhật ký gieo mầm');
    } else if (spec.mode === 'hard_h218') {
      addVar('v_s25_c1', 'Chủ đề ký ức', '', true, 8, 34);
      addList('l_s25_log', 'Ký ức');
      addBroadcast('bc_s25_ex', 'Đổi thời gian');
    } else if (spec.mode === 'hard_h219') {
      addVar('v_s25_c1', 'Số âm thanh đã tìm', 0, true, 8, 34);
      addList('l_s25_log', 'Âm thanh đã thu');
    } else if (spec.mode === 'hard_h220') {
      addVar('v_s25_c1', 'Tinh thần đồng đội', 0, true, 8, 34);
      addVar('v_s25_c2', 'Độ xanh khu vườn', 0, true, 198, 34);
      addList('l_s25_log', 'Kế hoạch nhóm 5A');
    }

    function mk(prefix) {
      return new SB({ prefix: prefix, vars: shared.vars, lists: shared.lists, broadcasts: shared.broadcasts });
    }

    // Start Button (Medium & Hard)
    if (startBtn) {
      const m = mk('s25_btn');
      function launch() {
        return m.ifThen(m.eq(m.varRef('Đang chạy'), 0), [
          m.setVar('Đang chạy', 1), m.hide(), m.broadcast('Bắt đầu')
        ]);
      }
      m.chain([m.whenFlag(40, 40), m.goToXY(0, -15), m.show()]);
      m.chain([m.whenClicked(40, 160), launch()]);
      m.chain([m.whenKey('space', 40, 280), launch()]);
      m.chain([m.whenReceive('Kết thúc', 40, 400), m.show()]);
      startBtn.blocks = m.blocks;
    }

    const keys = isHard ? ['1', '2', '3'] : ['1', '2'];
    const g = mk('s25_main');

    function pick(promptText, branchArrays) {
      const anyKey = keys.map(function (k) { return g.keyPressed(k); }).reduce(function (a, b) {
        return g.orOp(a, b);
      });
      const waitRel = g.notOp(anyKey);
      const dispatch = branchArrays.map(function (stmts, idx) {
        return g.ifThen(g.eq(g.varRef('Lựa chọn'), idx + 1), stmts);
      });
      return [
        g.say(promptText),
        g.repeatUntil(g.orOp(waitRel, g.eq(g.varRef('Thời gian'), 0)), [g.wait(0.05)]),
        g.setVar('Lựa chọn', 0),
        g.setVar('Chờ chọn', 1),
        g.repeatUntil(g.orOp(g.gt(g.varRef('Lựa chọn'), 0), g.eq(g.varRef('Thời gian'), 0)), [g.wait(0.05)]),
        g.setVar('Chờ chọn', 0),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), dispatch)
      ];
    }

    const main = [
      startBtn ? g.whenReceive('Bắt đầu', 40, 240) : g.whenReceive('Bắt đầu', 40, 240),
      g.setVar('Đang chạy', 1),
      g.setVar('Điểm', 0),
      g.setVar('Thời gian', time),
      g.setVar(sceneVar, 1),
      g.setVar('Lựa chọn', 0),
      g.setVar('Chờ chọn', 0),
      g.setVar('Kết thúc đã chọn', ''),
      g.switchBackdrop(backdrops[0]),
      g.goToXY(actors[0].x, actors[0].y),
      g.show()
    ];
    if (!isEasy) main.push(g.setVar('Năng lượng', life));

    // ===== BRANCHING LOGIC PER MODE =====
    if (spec.mode === 'easy') {
      main.push(
        ...pick(spec.q1, [
          [g.changeVar('Điểm', 5), g.playSound('pop'), g.moveSteps(24), g.nextCostume(), g.sayFor(spec.a1, 1.8)],
          [g.changeVar('Điểm', 3), g.playSound('pop'), g.moveSteps(10), g.sayFor(spec.a2, 1.8)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2),
          g.switchBackdrop(backdrops[backdrops.length - 1]),
          ...pick(spec.q2, [
            [g.changeVar('Điểm', 5), g.playSound('pop'), g.moveSteps(24), g.nextCostume(), g.sayFor(spec.b1, 1.8)],
            [g.changeVar('Điểm', 3), g.playSound('pop'), g.moveSteps(10), g.sayFor(spec.b2, 1.8)]
          ])
        ]),
        g.ifElse(
          g.gt(g.varRef('Điểm'), 9),
          [
            g.setVar('Kết thúc đã chọn', spec.winEnd),
            g.playSound('pop'),
            g.say(g.join(spec.winSay + ' (Điểm: ', g.join(g.varRef('Điểm'), ') · Phím R: chơi lại')))
          ],
          [
            g.setVar('Kết thúc đã chọn', spec.lowEnd),
            g.say(g.join(spec.lowSay + ' (Điểm: ', g.join(g.varRef('Điểm'), ')')))
          ]
        )
      );
    } else if (spec.mode === 'medium') {
      main.push(g.setVar(spec.customVar, spec.customInit));
      const c1Act1 = spec.customVals ? [g.setVar(spec.customVar, spec.customVals[0])]
        : (spec.customDelta1 != null ? [g.changeVar(spec.customVar, spec.customDelta1)] : [g.changeVar(spec.customVar, 1)]);
      const c1Act2 = spec.customVals ? [g.setVar(spec.customVar, 'Chưa đúng giờ')]
        : (spec.customDelta2 != null ? [g.changeVar(spec.customVar, spec.customDelta2)] : []);
      const c2Act1 = spec.customVals ? [g.setVar(spec.customVar, spec.customVals[1])]
        : (spec.customDelta1 != null ? [g.changeVar(spec.customVar, spec.customDelta1)] : [g.changeVar(spec.customVar, 1)]);
      const c2Act2 = spec.customDelta2 != null ? [g.changeVar(spec.customVar, spec.customDelta2)] : [];
      if (spec.extraBroadcast) c1Act1.push(g.broadcast(spec.extraBroadcast));

      main.push(
        ...pick(spec.q1, [
          [g.changeVar('Điểm', 8), ...c1Act1, g.playSound('pop'), g.moveSteps(24), g.nextCostume(), g.sayFor(spec.a1, 1.8)],
          [g.changeVar('Điểm', 5), g.changeVar('Năng lượng', -1), ...c1Act2, g.playSound('pop'), g.sayFor(spec.a2, 1.8)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2),
          g.switchBackdrop(backdrops[backdrops.length - 1]),
          ...pick(spec.q2, [
            [g.changeVar('Điểm', 8), ...c2Act1, g.playSound('pop'), g.moveSteps(24), g.nextCostume(), g.sayFor(spec.b1, 1.8)],
            [g.changeVar('Điểm', 5), g.changeVar('Năng lượng', -1), ...c2Act2, g.playSound('pop'), g.sayFor(spec.b2, 1.8)]
          ])
        ]),
        g.ifElse(
          g.gt(g.varRef('Điểm'), 15),
          [
            g.setVar('Kết thúc đã chọn', spec.winEnd),
            g.playSound('pop'),
            g.say(g.join(spec.winSay + ' (Điểm: ', g.join(g.varRef('Điểm'), ') · Space: chơi lại')))
          ],
          [
            g.setVar('Kết thúc đã chọn', spec.lowEnd),
            g.say(g.join(spec.lowSay + ' (Điểm: ', g.join(g.varRef('Điểm'), ')')))
          ]
        )
      );
    } else if (spec.mode === 'hard_h213') {
      // D1-H213: RỪNG ĐOM ĐÓM BA CHƯƠNG — 3 kết thúc theo Lòng tốt & Trí tuệ + Nhật ký hành trình
      main.push(
        g.setVar('Lòng tốt', 0), g.setVar('Trí tuệ', 0), g.clearList('Nhật ký hành trình'),
        ...pick('Chương 1: [1] Giúp Cáo lạc đường (+Lòng tốt) · [2] Giải đố cổ thụ (+Trí tuệ) · [3] Cả hai cùng đi', [
          [g.changeVar('Lòng tốt', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C1: Giúp bạn Cáo'), g.playSound('pop'), g.sayFor('Bạn Cáo cảm ơn và tặng Đom Đóm hạt sáng ấm áp!', 1.8)],
          [g.changeVar('Trí tuệ', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C1: Giải đố cổ thụ'), g.playSound('pop'), g.sayFor('Cây cổ thụ hé mở bí mật ngọn lửa rừng đêm!', 1.8)],
          [g.changeVar('Lòng tốt', 1), g.changeVar('Trí tuệ', 1), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C1: Kết nối cả rừng'), g.playSound('pop'), g.sayFor('Cả Cáo và rừng đêm đều hưởng ứng hành trình!', 1.8)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2: [1] Chia lửa sưởi ấm tổ chim · [2] Thắp đèn dẫn lối bản đồ · [3] Gọi muông thú hòa ca', [
            [g.changeVar('Lòng tốt', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C2: Sưởi ấm tổ chim'), g.playSound('pop'), g.sayFor('Tổ chim bừng sáng, cả cánh rừng ấm lòng!', 1.8)],
            [g.changeVar('Trí tuệ', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C2: Vẽ bản đồ ánh sáng'), g.playSound('pop'), g.sayFor('Đom Đóm tìm ra nguồn sáng cổ xưa của khu rừng!', 1.8)],
            [g.changeVar('Lòng tốt', 1), g.changeVar('Trí tuệ', 1), g.changeVar('Điểm', 12), g.addToList('Nhật ký hành trình', 'C2: Hòa ca muông thú'), g.playSound('pop'), g.sayFor('Tiếng hát muông thú làm ngàn hạt sáng bừng nở!', 1.8)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.gt(g.varRef('Lòng tốt'), g.varRef('Trí tuệ')),
            [g.setVar('Kết thúc đã chọn', 'Ánh sáng sẻ chia'), g.say('Kết thúc 1: Ánh sáng sẻ chia — Lòng tốt của em đã thắp sáng rừng đom đóm! · Space: chơi lại')],
            [g.ifElse(
              g.gt(g.varRef('Trí tuệ'), g.varRef('Lòng tốt')),
              [g.setVar('Kết thúc đã chọn', 'Trí tuệ thắp lửa'), g.say('Kết thúc 2: Trí tuệ thắp lửa — Sự thông minh đã mở khóa bí mật cổ thụ! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Hòa điệu rừng đêm'), g.say('Kết thúc 3: Hòa điệu rừng đêm — Cân bằng lòng tốt và trí tuệ thật tuyệt vời! · Space: chơi lại')]
            )]
          )
        ])
      );
    } else if (spec.mode === 'hard_h214') {
      // D1-H214: THUYỀN GIẤY VƯỢT ĐẠI DƯƠNG — Độ bền giấy + Bạn đồng hành -> 3 kết thúc riêng
      main.push(
        g.setVar('Độ bền giấy', 10), g.setVar('Bạn đồng hành', 0), g.clearList('Nhật ký hải trình'),
        ...pick('Chương 1 (Suối nhỏ): [1] Gấp thêm lớp giấy chống thấm · [2] Rủ Cá Chuồn đi cùng · [3] Lao thẳng qua ghềnh nước', [
          [g.changeVar('Độ bền giấy', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hải trình', 'C1: Gia cố thân giấy'), g.playSound('pop'), g.sayFor('Thân thuyền chắc chắn hơn, sẵn sàng ra biển lớn!', 1.8)],
          [g.changeVar('Bạn đồng hành', 2), g.changeVar('Điểm', 12), g.addToList('Nhật ký hải trình', 'C1: Kết bạn Cá Chuồn'), g.playSound('pop'), g.sayFor('Cá Chuồn và Bác Rùa vui vẻ hộ tống thuyền giấy!', 1.8)],
          [g.changeVar('Độ bền giấy', -5), g.changeVar('Năng lượng', -1), g.changeVar('Điểm', 6), g.addToList('Nhật ký hải trình', 'C1: Vượt ghềnh bị ướt'), g.playSound('pop'), g.sayFor('Sóng tạt làm thân giấy hơi ẩm, cần giữ an toàn!', 1.8)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2 (Cửa biển): [1] Nhắm hướng Hải đăng ra đảo ngọc · [2] Đi cùng đàn cá gặp tàu lớn · [3] Xuôi gió quay về bến quê', [
            [g.changeVar('Điểm', 12), g.addToList('Nhật ký hải trình', 'C2: Hướng tới đảo ngọc'), g.playSound('pop'), g.sayFor('Ánh hải đăng dẫn đường thuyền tiến về đảo ngọc!', 1.8)],
            [g.changeVar('Bạn đồng hành', 2), g.changeVar('Điểm', 10), g.addToList('Nhật ký hải trình', 'C2: Bơi cùng bạn biển'), g.playSound('pop'), g.sayFor('Con tàu lớn giữa khơi kéo còi chào thuyền giấy!', 1.8)],
            [g.changeVar('Độ bền giấy', -2), g.changeVar('Điểm', 8), g.addToList('Nhật ký hải trình', 'C2: Trở về bến quê'), g.playSound('pop'), g.sayFor('Cơn gió hiền đưa thuyền giấy về lại bến quê thân thương!', 1.8)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.andOp(g.eq(g.varRef('Lựa chọn'), 1), g.gt(g.varRef('Độ bền giấy'), 7)),
            [g.setVar('Kết thúc đã chọn', 'Cập bến đảo ngọc'), g.say('Kết thúc 1: Cập bến đảo ngọc — Thân giấy bền chắc đã chinh phục đại dương! · Space: chơi lại')],
            [g.ifElse(
              g.andOp(g.eq(g.varRef('Lựa chọn'), 2), g.gt(g.varRef('Độ bền giấy'), 4)),
              [g.setVar('Kết thúc đã chọn', 'Gặp tàu lớn giữa khơi'), g.say('Kết thúc 2: Gặp tàu lớn giữa khơi — Các bạn biển cùng thuyền giấy mở chuyến hải trình mới! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Trở về bến quê bình yên'), g.say('Kết thúc 3: Trở về bến quê bình yên — Giữ an toàn cho thân giấy để ngày mai lại ra khơi! · Space: chơi lại')]
            )]
          )
        ])
      );
    } else if (spec.mode === 'hard_h215') {
      // D1-H215: THƯ VIỆN SÁCH BIẾT BAY — Chọn 1 trong 3 thế giới sách + mini giải đố askAndWait -> kết thúc riêng
      main.push(
        g.setVar('Thế giới sách', ''), g.clearList('Mảnh cảm hứng'),
        ...pick('Chương 1 (Thư viện): Chọn thế giới sách: [1] Thiên văn · [2] Cổ tích · [3] Lịch sử', [
          [g.setVar('Thế giới sách', 'Thiên văn'), g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Thế giới Thiên văn'), g.playSound('pop'), g.sayFor('Cuốn sách đưa em bay vào Hệ Mặt Trời kỳ thú!', 1.6)],
          [g.setVar('Thế giới sách', 'Cổ tích'), g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Thế giới Cổ tích'), g.playSound('pop'), g.sayFor('Cánh cửa Cổ tích mở ra khu vườn nhiệm màu!', 1.6)],
          [g.setVar('Thế giới sách', 'Lịch sử'), g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Thế giới Lịch sử'), g.playSound('pop'), g.sayFor('Trang sử vàng mở ra những câu chuyện hào hùng!', 1.6)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          g.ifThen(g.eq(g.varRef('Thế giới sách'), 'Thiên văn'), [
            g.askAndWait('Câu đố Thiên văn: Hệ Mặt Trời có mấy hành tinh? (nhập số 8)'),
            g.ifElse(
              g.eq(g.answer(), '8'),
              [g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Giải đúng câu đố 8 hành tinh'), g.setVar('Kết thúc đã chọn', 'Tác giả sách Thiên văn'), g.say('Kết thúc 1: Tác giả sách Thiên văn — Em viết trang sách bầu trời thật xuất sắc! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Người ngắm sao tập sự'), g.say('Gợi ý: Hệ Mặt Trời có 8 hành tinh! Em là Người ngắm sao tập sự · Space: chơi lại')]
            )
          ]),
          g.ifThen(g.eq(g.varRef('Thế giới sách'), 'Cổ tích'), [
            g.askAndWait('Câu đố Cổ tích: Trong chuyện Cây khế, chim thần bảo may túi mấy gang? (nhập số 3)'),
            g.ifElse(
              g.eq(g.answer(), '3'),
              [g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Giải đúng câu đố túi 3 gang'), g.setVar('Kết thúc đã chọn', 'Tác giả truyện Cổ tích'), g.say('Kết thúc 2: Tác giả truyện Cổ tích — Em viết nên cái kết nhân hậu tuyệt vời! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Bạn đọc cổ tích chăm chỉ'), g.say('Gợi ý: Túi ba gang! Em là Bạn đọc cổ tích chăm chỉ · Space: chơi lại')]
            )
          ]),
          g.ifThen(g.eq(g.varRef('Thế giới sách'), 'Lịch sử'), [
            g.askAndWait('Câu đố Lịch sử: Thành phố Đà Nẵng có cầu Rồng bắc qua sông nào? (nhập Han)'),
            g.ifElse(
              g.eq(g.answer(), 'Han'),
              [g.changeVar('Điểm', 12), g.addToList('Mảnh cảm hứng', 'Giải đúng câu đố sông Hàn'), g.setVar('Kết thúc đã chọn', 'Tác giả sách Lịch sử'), g.say('Kết thúc 3: Tác giả sách Lịch sử — Em kể chuyện quê hương thật lôi cuốn! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Người giữ chuyện xưa tập sự'), g.say('Gợi ý: Sông Hàn (nhập Han)! Em là Người giữ chuyện xưa tập sự · Space: chơi lại')]
            )
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2])
        ])
      );
    } else if (spec.mode === 'hard_h216') {
      // D1-H216: VƯƠNG QUỐC ĐỒNG HỒ CỔ — Danh sách Đầu mối chống trùng + đủ đầu mối mới sửa hoàn hảo
      main.push(
        g.setVar('Số đầu mối', 0), g.clearList('Đầu mối'),
        ...pick('Chương 1 (Khám xét 1): [1] Kiểm tra Bánh răng · [2] Kiểm tra Quả lắc · [3] Kiểm tra Công tắc', [
          [g.addToList('Đầu mối', 'Bánh răng kẹt bụi'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.playSound('pop'), g.sayFor('Phát hiện đầu mối 1: Bánh răng bị kẹt bụi thời gian!', 1.7)],
          [g.addToList('Đầu mối', 'Quả lắc lệch nhịp'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.playSound('pop'), g.sayFor('Phát hiện đầu mối 2: Quả lắc đang nghiêng lệch nhịp!', 1.7)],
          [g.addToList('Đầu mối', 'Công tắc khô dầu'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.playSound('pop'), g.sayFor('Phát hiện đầu mối 3: Công tắc cần tra dầu nhẹ!', 1.7)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2 (Khám xét 2): Chọn chỗ KHÁC để tìm thêm đầu mối: [1] Bánh răng · [2] Quả lắc · [3] Công tắc', [
            [g.ifElse(g.notOp(g.listContains('Đầu mối', 'Bánh răng kẹt bụi')), [g.addToList('Đầu mối', 'Bánh răng kẹt bụi'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.sayFor('Tìm thêm đầu mối mới: Bánh răng kẹt bụi!', 1.6)], [g.sayFor('Chỗ này em đã kiểm tra rồi!', 1.4)])],
            [g.ifElse(g.notOp(g.listContains('Đầu mối', 'Quả lắc lệch nhịp')), [g.addToList('Đầu mối', 'Quả lắc lệch nhịp'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.sayFor('Tìm thêm đầu mối mới: Quả lắc lệch nhịp!', 1.6)], [g.sayFor('Chỗ này em đã kiểm tra rồi!', 1.4)])],
            [g.ifElse(g.notOp(g.listContains('Đầu mối', 'Công tắc khô dầu')), [g.addToList('Đầu mối', 'Công tắc khô dầu'), g.changeVar('Số đầu mối', 1), g.changeVar('Điểm', 8), g.sayFor('Tìm thêm đầu mối mới: Công tắc khô dầu!', 1.6)], [g.sayFor('Chỗ này em đã kiểm tra rồi!', 1.4)])]
          ]),
          ...pick('Chương 3 (Sửa đồng hồ): [1] Lau sạch & chỉnh chuẩn theo đầu mối · [2] Chỉnh nhẹ tạm thời · [3] Bấm khởi động vội', [
            [g.changeVar('Điểm', 8), g.playSound('pop')],
            [g.changeVar('Điểm', 4), g.playSound('pop')],
            [g.changeVar('Năng lượng', -1)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.andOp(g.gt(g.varRef('Số đầu mối'), 1), g.eq(g.varRef('Lựa chọn'), 1)),
            [g.setVar('Kết thúc đã chọn', 'Đồng hồ reo vang đón lễ hội'), g.say('Kết thúc 1: Đồng hồ reo vang đón lễ hội — Đủ đầu mối nên sửa chính xác 100%! · Space: chơi lại')],
            [g.ifElse(
              g.eq(g.varRef('Lựa chọn'), 2),
              [g.setVar('Kết thúc đã chọn', 'Đồng hồ chạy lại nhịp chậm'), g.say('Kết thúc 2: Đồng hồ chạy lại nhịp chậm — Cần căn chỉnh thêm cho kịp giờ hội! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Cần tìm thêm đầu mối xưởng cổ'), g.say('Kết thúc 3: Cần tìm thêm đầu mối xưởng cổ trước khi bật công tắc nhé! · Space: chơi lại')]
            )]
          )
        ])
      );
    } else if (spec.mode === 'hard_h217') {
      // D1-H217: HẠT GIỐNG BAY THEO GIÓ — 3 miền đất + chăm sóc Sức sống mầm cây -> 3 kết thúc xanh riêng
      main.push(
        g.setVar('Miền đất chọn', ''), g.setVar('Sức sống mầm cây', 4), g.clearList('Nhật ký gieo mầm'),
        ...pick('Chương 1 (Bay theo gió): Chọn miền đất đáp: [1] Sườn đồi nắng · [2] Ven suối mát · [3] Bồn hoa trường', [
          [g.setVar('Miền đất chọn', 'Sườn đồi nắng'), g.changeVar('Điểm', 12), g.addToList('Nhật ký gieo mầm', 'Đáp xuống Sườn đồi nắng'), g.playSound('pop'), g.sayFor('Hạt bồ công anh đáp nhẹ lên sườn đồi tràn nắng!', 1.7)],
          [g.setVar('Miền đất chọn', 'Ven suối mát'), g.changeVar('Điểm', 12), g.addToList('Nhật ký gieo mầm', 'Đáp xuống Ven suối mát'), g.playSound('pop'), g.sayFor('Hạt giống chọn bờ đất ẩm ven dòng suối trong!', 1.7)],
          [g.setVar('Miền đất chọn', 'Bồn hoa sân trường'), g.changeVar('Điểm', 12), g.addToList('Nhật ký gieo mầm', 'Đáp xuống Bồn hoa sân trường'), g.playSound('pop'), g.sayFor('Hạt giống ghé thăm bồn hoa thân thương của trường!', 1.7)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2 (Chăm mầm): [1] Đón đủ nước & ánh sáng (+6 sức sống) · [2] Chăm vội thiếu nước (+2) · [3] Nhờ ong dẫn nắng (+6)', [
            [g.changeVar('Sức sống mầm cây', 6), g.changeVar('Điểm', 12), g.addToList('Nhật ký gieo mầm', 'Chăm đủ nước và nắng'), g.playSound('pop'), g.sayFor('Mầm xanh vươn cao khỏe mạnh nhờ đủ nước và nắng!', 1.7)],
            [g.changeVar('Sức sống mầm cây', 2), g.changeVar('Điểm', 5), g.changeVar('Năng lượng', -1), g.addToList('Nhật ký gieo mầm', 'Mầm còn thiếu nước'), g.sayFor('Mầm cây mọc hơi chậm vì thiếu nước tưới!', 1.7)],
            [g.changeVar('Sức sống mầm cây', 6), g.changeVar('Điểm', 12), g.addToList('Nhật ký gieo mầm', 'Ong mật hỗ trợ thụ phấn'), g.playSound('pop'), g.sayFor('Ong mật đến ghé thăm giúp cánh đồng hoa rực rỡ!', 1.7)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.gt(g.varRef('Sức sống mầm cây'), 7),
            [
              g.ifThen(g.eq(g.varRef('Miền đất chọn'), 'Sườn đồi nắng'), [g.setVar('Kết thúc đã chọn', 'Rừng hoa sườn đồi rực nắng'), g.say('Kết thúc 1: Rừng hoa sườn đồi rực nắng — Cả triền đồi bừng vàng hoa bồ công anh! · Space: chơi lại')]),
              g.ifThen(g.eq(g.varRef('Miền đất chọn'), 'Ven suối mát'), [g.setVar('Kết thúc đã chọn', 'Thảm hoa ven suối xanh mát'), g.say('Kết thúc 2: Thảm hoa ven suối xanh mát — Dòng suối phản chiếu ngàn bông hoa tươi! · Space: chơi lại')]),
              g.ifThen(g.eq(g.varRef('Miền đất chọn'), 'Bồn hoa sân trường'), [g.setVar('Kết thúc đã chọn', 'Góc hoa bồ công anh sân trường'), g.say('Kết thúc 3: Góc hoa bồ công anh sân trường — Các bạn nhỏ reo vui quanh bồn hoa mới! · Space: chơi lại')])
            ],
            [g.setVar('Kết thúc đã chọn', 'Mầm non cần thêm nước và nắng'), g.say('Chưa đủ sức sống để nở hoa! Bấm Space chăm đủ nước và nắng cho mầm nhé!')]
          )
        ])
      );
    } else if (spec.mode === 'hard_h218') {
      // D1-H218: TÀU KÝ ỨC BỐN ĐỜI — Chọn 1 trong 3 chủ đề + broadcast Đổi thời gian + lưu 3 bài học vào DS Ký ức
      main.push(
        g.setVar('Chủ đề ký ức', ''), g.clearList('Ký ức'),
        ...pick('Chương 1 (Bến đò xưa): Chọn chủ đề trò chuyện với ông: [1] Trường học · [2] Dòng sông · [3] Nghề truyền thống', [
          [g.setVar('Chủ đề ký ức', 'Trường học'), g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Xưa: Lớp học bảng đen phấn trắng'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Ông kể về mái trường xưa giản dị đầy tình thầy trò!', 1.8)],
          [g.setVar('Chủ đề ký ức', 'Dòng sông'), g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Xưa: Bến đò ngang sông Hàn hiền hòa'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Ông kể về những chuyến đò xưa bên dòng sông quê hương!', 1.8)],
          [g.setVar('Chủ đề ký ức', 'Nghề truyền thống'), g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Xưa: Bàn tay khéo léo làng nghề quê'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Ông kể về làng chiếu Cẩm Nê, bánh tráng Túy Loan xưa!', 1.8)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2 (Hiện tại đổi mới): [1] Ghi chép đổi mới hôm nay · [2] Chụp ảnh kỷ niệm cùng ông · [3] Vẽ bản phác thảo xanh', [
            [g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Nay: Thành phố văn minh, hiện đại'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Hai ông cháu cùng ngắm phố thị hôm nay thật rạng rỡ!', 1.7)],
            [g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Nay: Lưu giữ tấm ảnh bốn thế hệ'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Tấm ảnh kỷ niệm nối liền quá khứ và hiện tại!', 1.7)],
            [g.changeVar('Điểm', 8), g.addToList('Ký ức', 'Nay: Ý tưởng sống xanh mỗi ngày'), g.broadcast('Đổi thời gian'), g.playSound('pop'), g.sayFor('Cháu chia sẻ ý tưởng xanh khiến ông mỉm cười tự hào!', 1.7)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]), g.changeVar('Điểm', 8),
          g.ifElse(
            g.eq(g.varRef('Chủ đề ký ức'), 'Trường học'),
            [g.addToList('Ký ức', 'Tương lai: Ngôi trường hạnh phúc xanh'), g.setVar('Kết thúc đã chọn', 'Ngôi trường hạnh phúc tương lai'), g.say('Kết thúc 1: Ngôi trường hạnh phúc tương lai — Nối tiếp truyền thống hiếu học bốn đời! · Space: chơi lại')],
            [g.ifElse(
              g.eq(g.varRef('Chủ đề ký ức'), 'Dòng sông'),
              [g.addToList('Ký ức', 'Tương lai: Dòng sông xanh trong lành'), g.setVar('Kết thúc đã chọn', 'Dòng sông xanh nối bốn thế hệ'), g.say('Kết thúc 2: Dòng sông xanh nối bốn thế hệ — Những cây cầu nối ước mơ Đà Nẵng! · Space: chơi lại')],
              [g.addToList('Ký ức', 'Tương lai: Làng nghề vươn xa'), g.setVar('Kết thúc đã chọn', 'Làng nghề truyền thống vươn xa'), g.say('Kết thúc 3: Làng nghề truyền thống vươn xa — Gìn giữ hồn quê trong thời đại mới! · Space: chơi lại')]
            )]
          )
        ])
      );
    } else if (spec.mode === 'hard_h219') {
      // D1-H219: NHẠC CỤ KHU RỪNG MƯA — 3 lượt chọn thứ tự tự do, chống trùng bằng listContains -> 3 kết thúc theo số âm thanh
      function visitSound(label, soundMsg) {
        return [
          g.ifElse(
            g.notOp(g.listContains('Âm thanh đã thu', label)),
            [g.addToList('Âm thanh đã thu', label), g.changeVar('Số âm thanh đã tìm', 1), g.changeVar('Điểm', 8), g.playSound('pop'), g.sayFor(soundMsg, 1.5)],
            [g.sayFor('Âm thanh ' + label + ' đã có trong danh sách rồi, hãy chọn nơi khác nhé!', 1.5)]
          )
        ];
      }
      main.push(
        g.setVar('Số âm thanh đã tìm', 0), g.clearList('Âm thanh đã thu'),
        ...pick('Lượt 1: Chọn nơi tìm âm thanh: [1] Gió qua lá · [2] Suối reo · [3] Chim sơn ca', [
          visitSound('Gió qua lá', 'Thu được tiếng Gió qua lá rì rào thật êm!'),
          visitSound('Suối reo', 'Thu được tiếng Suối reo trong vắt ngân vang!'),
          visitSound('Chim sơn ca', 'Thu được tiếng Chim sơn ca hót véo von!')
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Lượt 2: Chọn nơi khác để tìm âm thanh thứ 2: [1] Gió qua lá · [2] Suối reo · [3] Chim sơn ca', [
            visitSound('Gió qua lá', 'Tuyệt vời! Thêm tiếng Gió qua lá vào bản hòa ca!'),
            visitSound('Suối reo', 'Tuyệt vời! Thêm tiếng Suối reo vào bản hòa ca!'),
            visitSound('Chim sơn ca', 'Tuyệt vời! Thêm tiếng Chim sơn ca vào bản hòa ca!')
          ])
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          ...pick('Lượt 3: Tìm âm thanh cuối cùng: [1] Gió qua lá · [2] Suối reo · [3] Chim sơn ca', [
            visitSound('Gió qua lá', 'Đã thu tiếng Gió qua lá!'),
            visitSound('Suối reo', 'Đã thu tiếng Suối reo!'),
            visitSound('Chim sơn ca', 'Đã thu tiếng Chim sơn ca!')
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.eq(g.varRef('Số âm thanh đã tìm'), 3),
            [g.setVar('Kết thúc đã chọn', 'Bản hòa ca rừng mưa trọn vẹn'), g.playSound('pop'), g.say('Kết thúc 1: Bản hòa ca rừng mưa trọn vẹn — Đủ cả 3 thanh âm tự nhiên (24 điểm)! · Space: chơi lại')],
            [g.ifElse(
              g.eq(g.varRef('Số âm thanh đã tìm'), 2),
              [g.setVar('Kết thúc đã chọn', 'Giai điệu rừng xanh hai thanh âm'), g.say('Kết thúc 2: Giai điệu rừng xanh hai thanh âm — Thiếu 1 thanh âm nữa là trọn vẹn! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Khúc dạo đầu cần tìm thêm âm thanh'), g.say('Kết thúc 3: Khúc dạo đầu cần tìm thêm âm thanh — Hãy chọn 3 địa điểm khác nhau nhé! · Space: chơi lại')]
            )]
          )
        ])
      );
    } else if (spec.mode === 'hard_h220') {
      // D1-H220: GIẢI CỨU KHU VƯỜN HẠN — Tinh thần đồng đội + Độ xanh khu vườn -> 3 kết thúc xếp loại riêng
      main.push(
        g.setVar('Tinh thần đồng đội', 0), g.setVar('Độ xanh khu vườn', 0), g.clearList('Kế hoạch nhóm 5A'),
        ...pick('Chương 1 (Khu vườn khô hạn): [1] Làm tưới nhỏ giọt (+Độ xanh) · [2] Che lưới mát · [3] Rủ thêm bạn (+Đồng đội)', [
          [g.changeVar('Độ xanh khu vườn', 6), g.changeVar('Tinh thần đồng đội', 2), g.changeVar('Điểm', 12), g.addToList('Kế hoạch nhóm 5A', 'C1: Lắp tưới nhỏ giọt'), g.playSound('pop'), g.sayFor('Hệ thống tưới nhỏ giọt giúp đất ẩm đều tiết kiệm nước!', 1.7)],
          [g.changeVar('Độ xanh khu vườn', 4), g.changeVar('Tinh thần đồng đội', 1), g.changeVar('Điểm', 8), g.addToList('Kế hoạch nhóm 5A', 'C1: Che lưới giảm nắng'), g.playSound('pop'), g.sayFor('Tấm lưới mát chắn bớt nắng gắt cho luống cây non!', 1.7)],
          [g.changeVar('Tinh thần đồng đội', 6), g.changeVar('Độ xanh khu vườn', 3), g.changeVar('Điểm', 10), g.addToList('Kế hoạch nhóm 5A', 'C1: Huy động cả tổ 5A'), g.playSound('pop'), g.sayFor('Cả nhóm lớp 5A cùng chung tay tràn đầy khí thế!', 1.7)]
        ]),
        g.ifThen(g.gt(g.varRef('Thời gian'), 0), [
          g.setVar(sceneVar, 2), g.switchBackdrop(backdrops[1]),
          ...pick('Chương 2 (Bàn kế hoạch): [1] Phân công trực tưới đều mỗi sáng · [2] Bón phân hữu cơ lá khô · [3] Chỉ tưới qua loa 1 lần', [
            [g.changeVar('Tinh thần đồng đội', 6), g.changeVar('Độ xanh khu vườn', 6), g.changeVar('Điểm', 12), g.addToList('Kế hoạch nhóm 5A', 'C2: Phân công trực đều'), g.playSound('pop'), g.sayFor('Lịch trực rõ ràng giúp vườn xanh tươi mỗi ngày!', 1.7)],
            [g.changeVar('Độ xanh khu vườn', 5), g.changeVar('Tinh thần đồng đội', 3), g.changeVar('Điểm', 9), g.addToList('Kế hoạch nhóm 5A', 'C2: Bón phân lá hữu cơ'), g.playSound('pop'), g.sayFor('Đất thêm màu mỡ, lá cây bật chồi non xanh mướt!', 1.7)],
            [g.changeVar('Độ xanh khu vườn', 1), g.changeVar('Năng lượng', -1), g.changeVar('Điểm', 4), g.addToList('Kế hoạch nhóm 5A', 'C2: Tưới chưa đều'), g.sayFor('Tưới vội nên vườn mới hồi phục một phần nhỏ!', 1.7)]
          ]),
          g.setVar(sceneVar, 3), g.switchBackdrop(backdrops[2]),
          g.ifElse(
            g.andOp(g.gt(g.varRef('Độ xanh khu vườn'), 9), g.gt(g.varRef('Tinh thần đồng đội'), 6)),
            [g.setVar('Kết thúc đã chọn', 'Khu vườn 5A xanh bền vững (Huy hiệu Vàng)'), g.playSound('pop'), g.say('Kết thúc 1: Khu vườn 5A xanh bền vững (Huy hiệu Vàng) — Tinh thần đồng đội tuyệt vời! · Space: chơi lại')],
            [g.ifElse(
              g.gt(g.varRef('Độ xanh khu vườn'), 6),
              [g.setVar('Kết thúc đã chọn', 'Khu vườn hồi sinh tươi mát (Huy hiệu Bạc)'), g.say('Kết thúc 2: Khu vườn hồi sinh tươi mát (Huy hiệu Bạc) — Thêm gắn kết đồng đội để đạt Vàng nhé! · Space: chơi lại')],
              [g.setVar('Kết thúc đã chọn', 'Vườn mới nảy mầm — cần thêm chung tay'), g.say('Kết thúc 3: Vườn mới nảy mầm — Bấm Space lập kế hoạch tưới đều và chung tay hơn nhé!')]
            )]
          )
        ])
      );
    }

    if (isHard) {
      main.push(g.ifThen(g.gt(g.varRef('Điểm'), g.varRef('Kỷ lục cao nhất')), [
        g.setVar('Kỷ lục cao nhất', g.addOp(g.varRef('Điểm'), 0))
      ]));
    }
    main.push(
      g.ifThen(g.eq(g.varRef('Kết thúc đã chọn'), ''), [
        g.setVar('Kết thúc đã chọn', 'Hết thời gian — thử lại nhé'),
        g.say('Hết giờ rồi! Em hãy bấm chơi lại để hoàn thành câu chuyện nhé!')
      ]),
      g.setVar('Chờ chọn', 0),
      g.setVar('Đang chạy', 0),
      g.broadcast('Kết thúc')
    );

    g.chain(main);
    if (startBtn) {
      g.chain([
        g.whenFlag(40, 40),
        g.setVar('Đang chạy', 0), g.setVar('Chờ chọn', 0),
        g.setVar(sceneVar, 1), g.setVar('Kết thúc đã chọn', ''),
        g.switchBackdrop(backdrops[0]), g.hide()
      ]);
    } else {
      // Easy stories start immediately on Green Flag & support key 'r' replay
      g.chain([g.whenFlag(40, 40), g.setVar('Đang chạy', 0), g.broadcast('Bắt đầu')]);
      g.chain([g.whenKey('r', 520, 420), g.ifThen(g.eq(g.varRef('Đang chạy'), 0), [g.broadcast('Bắt đầu')])]);
    }

    keys.forEach(function (k, idx) {
      g.chain([
        g.whenKey(k, 520, 40 + 130 * idx),
        g.ifThen(g.andOp(g.eq(g.varRef('Chờ chọn'), 1), g.eq(g.varRef('Lựa chọn'), 0)), [
          g.setVar('Lựa chọn', idx + 1)
        ])
      ]);
    });
    actors[0].blocks = g.blocks;

    // Stage timer + extra broadcast listener (if any)
    const st = mk('s25_stage');
    st.chain([
      st.whenReceive('Bắt đầu', 40, 40),
      st.repeatUntil(
        st.orOp(st.eq(st.varRef('Đang chạy'), 0), st.eq(st.varRef('Thời gian'), 0)),
        [
          st.wait(1),
          st.ifThen(st.andOp(st.eq(st.varRef('Đang chạy'), 1), st.gt(st.varRef('Thời gian'), 0)), [
            st.changeVar('Thời gian', -1)
          ])
        ]
      )
    ]);
    if (spec.extraBroadcast) {
      st.chain([st.whenReceive(spec.extraBroadcast, 40, 260), st.nextBackdrop()]);
    }
    stage.blocks = st.blocks;

    // Supporting sprites cleanly show on start and react gently
    actors.slice(1).forEach(function (sp, idx) {
      const b = mk('s25_sp' + idx);
      b.chain([b.whenFlag(40, 40), startBtn ? b.hide() : b.show()]);
      b.chain([b.whenReceive('Bắt đầu', 40, 140), b.goToXY(sp.x, sp.y), b.show()]);
      b.chain([b.whenClicked(40, 260), b.playSound('pop'), b.nextCostume()]);
      sp.blocks = b.blocks;
    });
  }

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
    if (useStartBtn && exam.templateType === 'story_scene' &&
        (exam.code === 'D1-M118' || exam.code === 'D1-H153') &&
        sprites.length >= 3 && stage.costumes.length >= (exam.code === 'D1-H153' ? 3 : 2)) {
      attachBranchingStory(project, exam, shared, startBtn);
      return;
    }
    if (exam.templateType === 'story_scene' && STORY_25_SPECS[exam.code]) {
      attachInteractiveStory25(project, exam, shared, startBtn);
      return;
    }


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
