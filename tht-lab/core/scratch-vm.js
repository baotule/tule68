/*
 * Xưởng Gỡ Lỗi — Mô hình thực thi khối Scratch có cấu trúc (Structured Scratch Block VM).
 * Lưu ý minh bạch: Đây là mô hình mô phỏng khối lệnh Scratch có giới hạn an toàn,
 * không phải Scratch VM đầy đủ của MIT.
 */
(function (global) {
  'use strict';

  const LIMITS = {
    MAX_STEPS: 320,
    MAX_LOOP_ITERS: 120
  };

  function cloneBlocks(blocks) {
    return JSON.parse(JSON.stringify(blocks));
  }

  function formatExpr(expr, inputVal) {
    if (expr === null || expr === undefined) return '';
    if (typeof expr === 'number' || typeof expr === 'string') return String(expr);
    if (expr.input) return String(inputVal ?? 'n');
    if (expr.var) return expr.var;
    if (expr.op) {
      const opDisp = expr.op === '%' || expr.op === 'mod' ? 'chia dư' : expr.op;
      return `${formatExpr(expr.left, inputVal)} ${opDisp} ${formatExpr(expr.right, inputVal)}`;
    }
    return '';
  }

  function formatCond(block, inputVal) {
    if (block.logic && block.condA && block.condB) {
      const a = `${formatExpr(block.condA.left, inputVal)} ${block.condA.op} ${formatExpr(block.condA.right, inputVal)}`;
      const b = `${formatExpr(block.condB.left, inputVal)} ${block.condB.op} ${formatExpr(block.condB.right, inputVal)}`;
      return `${a} ${block.logic} ${b}`;
    }
    return `${formatExpr(block.left, inputVal)} ${block.op} ${formatExpr(block.right, inputVal)}`;
  }

  function formatBlockText(block, inputVal) {
    switch (block.type) {
      case 'hat':
        return block.label || 'Khi bấm cờ xanh';
      case 'set':
        return `Đặt ${block.var} thành ${formatExpr(block.expr, inputVal)}`;
      case 'set_pose':
        return block.y !== undefined && block.y !== 0
          ? `Đặt (${block.x}, ${block.y}), hướng ${block.dir}°`
          : `Đặt x thành ${block.x}, hướng ${block.dir}°`;
      case 'change':
        return `Thay đổi ${block.var} một lượng ${formatExpr(block.delta, inputVal)}`;
      case 'move':
        return `Di chuyển ${formatExpr(block.steps, inputVal)} ô`;
      case 'turn':
        return `Quay ${block.angle} độ`;
      case 'repeat':
        return `Lặp lại ${formatExpr(block.times, inputVal)} lần`;
      case 'if':
        return `Nếu ${formatCond(block, inputVal)}`;
      case 'if_else':
        return `Nếu ${formatCond(block, inputVal)}`;
      case 'else_marker':
        return 'Nếu không thì';
      case 'say':
        return `Nói ${block.var}`;
      default:
        return block.label || 'Khối lệnh';
    }
  }

  function blockCategory(type) {
    if (type === 'hat') return 'events';
    if (type === 'move' || type === 'turn' || type === 'set_pose') return 'motion';
    if (type === 'repeat' || type === 'if' || type === 'if_else' || type === 'else_marker') return 'control';
    if (type === 'say') return 'looks';
    return 'variables';
  }

  /* Flatten nested block AST into display rows with depth and line index */
  function flattenBlocks(blocks) {
    const rows = [];
    function walk(list, depth, parentPath) {
      list.forEach((b, idx) => {
        const line = rows.length;
        const path = parentPath.concat(idx);
        rows.push({
          line,
          id: b.id,
          depth,
          block: b,
          path,
          category: blockCategory(b.type),
          isElseHeader: false,
          siblingIndex: idx,
          siblingCount: list.length
        });
        if (Array.isArray(b.body)) {
          walk(b.body, depth + 1, path.concat('body'));
        }
        if (Array.isArray(b.elseBody) && b.elseBody.length > 0) {
          const elseLine = rows.length;
          rows.push({
            line: elseLine,
            id: b.id + ':else',
            depth,
            block: { id: b.id + ':else', type: 'else_marker', parentId: b.id },
            path: path.concat('elseHeader'),
            category: 'control',
            isElseHeader: true,
            siblingIndex: -1,
            siblingCount: 0
          });
          walk(b.elseBody, depth + 1, path.concat('elseBody'));
        }
      });
    }
    walk(blocks, 0, []);
    return rows;
  }

  /* Find a block by id anywhere inside the AST */
  function findBlockById(blocks, targetId) {
    for (const cur of blocks) {
      if (cur.id === targetId) return cur;
      if (Array.isArray(cur.body)) {
        const found = findBlockById(cur.body, targetId);
        if (found) return found;
      }
      if (Array.isArray(cur.elseBody)) {
        const found = findBlockById(cur.elseBody, targetId);
        if (found) return found;
      }
    }
    return null;
  }

  /* Replace a block by its id anywhere inside the AST (returns new cloned AST) */
  function replaceBlockById(blocks, targetId, replacement) {
    const cloned = cloneBlocks(blocks);
    let replaced = false;
    function walk(list) {
      for (let i = 0; i < list.length; i++) {
        const cur = list[i];
        if (cur.id === targetId) {
          const nextBlock = JSON.parse(JSON.stringify(replacement));
          nextBlock.id = cur.id;
          // Preserve nested bodies if replacement is a control header template without body
          if ((nextBlock.type === 'repeat' || nextBlock.type === 'if' || nextBlock.type === 'if_else') && !nextBlock.body && cur.body) {
            nextBlock.body = cur.body;
          }
          if (nextBlock.type === 'if_else' && !nextBlock.elseBody && cur.elseBody) {
            nextBlock.elseBody = cur.elseBody;
          }
          list[i] = nextBlock;
          replaced = true;
          return true;
        }
        if (Array.isArray(cur.body) && walk(cur.body)) return true;
        if (Array.isArray(cur.elseBody) && walk(cur.elseBody)) return true;
      }
      return false;
    }
    walk(cloned);
    return { blocks: cloned, replaced };
  }

  /* Replace multiple blocks by map { [blockId]: replacementBlock } */
  function replaceBlocksByMap(blocks, map) {
    let cur = cloneBlocks(blocks);
    for (const [id, repl] of Object.entries(map || {})) {
      const res = replaceBlockById(cur, id, repl);
      cur = res.blocks;
    }
    return cur;
  }

  /* Swap a block with its adjacent sibling (delta = -1 for up, +1 for down); never crosses hat block */
  function moveBlockInList(blocks, targetId, delta) {
    const cloned = cloneBlocks(blocks);
    let moved = false;
    function walk(list) {
      for (let i = 0; i < list.length; i++) {
        if (list[i].id === targetId) {
          const j = i + delta;
          if (list[i].type === 'hat') return true;
          if (j < 0 || j >= list.length || list[j].type === 'hat') return true;
          const tmp = list[i];
          list[i] = list[j];
          list[j] = tmp;
          moved = true;
          return true;
        }
        if (Array.isArray(list[i].body) && walk(list[i].body)) return true;
        if (Array.isArray(list[i].elseBody) && walk(list[i].elseBody)) return true;
      }
      return false;
    }
    walk(cloned);
    return { blocks: cloned, moved };
  }

  /* Update a single field on a block by id */
  function updateBlockField(blocks, targetId, field, value) {
    const cloned = cloneBlocks(blocks);
    let updated = false;
    function walk(list) {
      for (const cur of list) {
        if (cur.id === targetId) {
          cur[field] = value;
          updated = true;
          return true;
        }
        if (Array.isArray(cur.body) && walk(cur.body)) return true;
        if (Array.isArray(cur.elseBody) && walk(cur.elseBody)) return true;
      }
      return false;
    }
    walk(cloned);
    return { blocks: cloned, updated };
  }

  function evalExpr(expr, env, inputVal) {
    if (typeof expr === 'number' || typeof expr === 'string') return expr;
    if (!expr || typeof expr !== 'object') return 0;
    if (expr.input) return inputVal;
    if (expr.var) return env[expr.var] ?? 0;
    if (expr.op) {
      const l = Number(evalExpr(expr.left, env, inputVal));
      const r = Number(evalExpr(expr.right, env, inputVal));
      if (expr.op === '+') return l + r;
      if (expr.op === '-') return l - r;
      if (expr.op === '×' || expr.op === '*') return l * r;
      if (expr.op === '/') return r === 0 ? 0 : Math.floor(l / r);
      if (expr.op === '%' || expr.op === 'mod') return r === 0 ? 0 : ((l % r) + Math.abs(r)) % Math.abs(r);
    }
    return 0;
  }

  function evalCond(left, op, right, env, inputVal) {
    const l = Number(evalExpr(left, env, inputVal));
    const r = Number(evalExpr(right, env, inputVal));
    if (op === '>') return l > r;
    if (op === '<') return l < r;
    if (op === '≥' || op === '>=') return l >= r;
    if (op === '≤' || op === '<=') return l <= r;
    if (op === '=' || op === '==') return l === r;
    if (op === '≠' || op === '!=') return l !== r;
    return false;
  }

  function evalBlockCond(b, env, inputVal) {
    if (b.logic && b.condA && b.condB) {
      const a = evalCond(b.condA.left, b.condA.op, b.condA.right, env, inputVal);
      const c = evalCond(b.condB.left, b.condB.op, b.condB.right, env, inputVal);
      return b.logic === 'và' ? a && c : a || c;
    }
    return evalCond(b.left, b.op, b.right, env, inputVal);
  }

  function run(blocks, inputVal, initialEnv = {}) {
    const rows = flattenBlocks(blocks);
    const lineOf = new Map();
    rows.forEach((r) => lineOf.set(r.id, r.line));

    const env = Object.assign({}, initialEnv);
    const trace = [{ line: -1, blockId: null, state: {}, changed: [], note: 'Nạp dữ liệu thử', out: null }];
    let steps = 0;
    let finalOut = null;

    function addStep(blockId, note, prevSnap, out = null) {
      steps++;
      if (steps > LIMITS.MAX_STEPS) {
        throw new Error(`Vượt quá giới hạn ${LIMITS.MAX_STEPS} bước mô phỏng Scratch.`);
      }
      const snap = Object.assign({}, env);
      const changed = [];
      for (const k of Object.keys(snap)) {
        if (!prevSnap || prevSnap[k] !== snap[k]) changed.push(k);
      }
      if (out !== null) finalOut = out;
      trace.push({
        line: lineOf.has(blockId) ? lineOf.get(blockId) : 0,
        blockId,
        state: snap,
        changed,
        note,
        out
      });
    }

    function execList(list) {
      for (const b of list) {
        const prev = Object.assign({}, env);
        switch (b.type) {
          case 'hat':
            addStep(b.id, b.note || 'Bắt đầu chương trình', prev);
            break;

          case 'set': {
            const v = evalExpr(b.expr, env, inputVal);
            env[b.var] = v;
            addStep(b.id, b.note || `Đặt ${b.var} = ${v}`, prev);
            break;
          }

          case 'set_pose': {
            env.x = Number(b.x || 0);
            env.y = Number(b.y || 0);
            env['hướng'] = Number(b.dir || 0);
            addStep(b.id, b.note || `Về gốc (${env.x}, ${env.y}), hướng ${env['hướng']}°`, prev);
            break;
          }

          case 'change': {
            const d = Number(evalExpr(b.delta, env, inputVal));
            env[b.var] = Number(env[b.var] || 0) + d;
            addStep(b.id, b.note || `Thay đổi ${b.var} thêm ${d} → ${env[b.var]}`, prev);
            break;
          }

          case 'turn': {
            const curDir = Number(env['hướng'] || 0);
            const angle = Number(b.angle || 0);
            env['hướng'] = curDir + angle;
            addStep(b.id, `Xoay ${angle}° → hướng ${env['hướng']}°`, prev);
            break;
          }

          case 'move': {
            const dist = Number(evalExpr(b.steps, env, inputVal));
            if (b.axis === 'x' || !('hướng' in env)) {
              env.x = Number(env.x || 0) + dist;
              addStep(b.id, `Robot đi ${dist} ô → x = ${env.x}`, prev);
            } else {
              const rad = (Number(env['hướng']) * Math.PI) / 180;
              const dx = Math.round(Math.sin(rad)) * dist;
              const dy = Math.round(Math.cos(rad)) * dist;
              env.x = Number(env.x || 0) + dx;
              env.y = Number(env.y || 0) + dy;
              addStep(b.id, `Đi ${dist} ô theo hướng ${env['hướng']}° → (${env.x}, ${env.y})`, prev);
            }
            break;
          }

          case 'repeat': {
            const count = Math.max(0, Math.trunc(Number(evalExpr(b.times, env, inputVal))));
            if (count > LIMITS.MAX_LOOP_ITERS) {
              throw new Error(`Số lần lặp (${count}) vượt quá giới hạn an toàn (${LIMITS.MAX_LOOP_ITERS}).`);
            }
            const labelVar = b.counterVar || 'lượt';
            if (count === 0) {
              addStep(b.id, 'Lặp 0 lần (bỏ qua khối bên trong)', prev);
              break;
            }
            for (let i = 0; i < count; i++) {
              const loopPrev = Object.assign({}, env);
              env[labelVar] = i + 1;
              addStep(b.id, `${labelVar.charAt(0).toUpperCase() + labelVar.slice(1)} ${i + 1}/${count}`, loopPrev);
              if (Array.isArray(b.body)) execList(b.body);
            }
            delete env[labelVar];
            break;
          }

          case 'if':
          case 'if_else': {
            const cond = evalBlockCond(b, env, inputVal);
            env['điều kiện'] = cond ? 'Đúng' : 'Sai';
            addStep(b.id, `Kiểm tra điều kiện → ${cond ? 'Đúng' : 'Sai'}`, prev);
            if (cond) {
              if (Array.isArray(b.body)) execList(b.body);
            } else if (Array.isArray(b.elseBody) && b.elseBody.length > 0) {
              execList(b.elseBody);
            }
            break;
          }

          case 'say': {
            const val = env[b.var];
            addStep(b.id, `Nói kết quả: ${val}`, prev, val);
            break;
          }

          default:
            break;
        }
      }
    }

    try {
      execList(blocks);
    } catch (err) {
      return {
        ok: false,
        error: err.message || 'Lỗi khi chạy mô phỏng Scratch.',
        errorLine: 0,
        trace,
        out: null
      };
    }

    if (finalOut === null) {
      return {
        ok: false,
        error: 'Chương trình chưa có khối "Nói ..." để xuất kết quả.',
        errorLine: rows.length - 1,
        trace,
        out: null
      };
    }

    return {
      ok: true,
      error: null,
      errorLine: -1,
      trace,
      out: finalOut
    };
  }

  const api = {
    LIMITS,
    cloneBlocks,
    formatBlockText,
    blockCategory,
    flattenBlocks,
    findBlockById,
    replaceBlockById,
    replaceBlocksByMap,
    moveBlockInList,
    updateBlockField,
    run
  };
  global.ThtLab = global.ThtLab || {};
  global.ThtLab.ScratchVM = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
