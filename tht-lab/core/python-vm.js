/*
 * Xưởng Gỡ Lỗi — Lõi thực thi tập con Python tiểu học có giới hạn (Bounded Elementary Python VM).
 * Không dùng eval/Function, không mạng, có giới hạn cú pháp, số bước và thời gian.
 * Lưu ý minh bạch: Đây là trình thông dịch mô phỏng tập con Python cơ bản (Tin học trẻ Bảng A),
 * không phải trình thông dịch CPython đầy đủ.
 *
 * Bảo đảm ngữ nghĩa đối chiếu CPython:
 * - So sánh toàn bộ stdout (tất cả các dòng print), không chỉ dòng cuối.
 * - EOFError thật khi gọi input() vượt số dòng đầu vào.
 * - Phân biệt kiểu int / float / bool / str / tuple / list chuẩn Python:
 *   + 1 == True, 0 == False, 1 == 1.0, True + True == 2, print(True) -> "True"
 *   + 4 / 2 -> 2.0 (float), print(4 / 2) -> "2.0" (không bị nhầm thành "2")
 *   + So sánh khác kiểu (VD: '5' < 3) báo TypeError như CPython
 *   + Chia nguyên // và chia dư % theo floor division chuẩn Python cho cả số âm
 * - Từ chối công khai mọi cú pháp ngoài tập con (import, sys, số 0 đầu như 07, f-string,
 *   chained assign, keyword args, break/continue ngoài vòng lặp, dấu ';', v.v.).
 */
(function (global) {
  'use strict';

  const LIMITS = {
    MAX_LINES: 30,
    MAX_CHARS: 2000,
    MAX_STEPS: 240,
    MAX_LOOP_ITERS: 180,
    MAX_MS: 120,
    MAX_STR_LEN: 200,
    MAX_ABS_NUM: 1e12,
    MAX_EXP: 30
  };

  const KEYWORDS = new Set([
    'if', 'elif', 'else', 'for', 'in', 'while',
    'and', 'or', 'not', 'True', 'False', 'pass', 'break', 'continue'
  ]);

  const FORBIDDEN_KEYWORDS = new Set([
    'import', 'from', 'as', 'def', 'class', 'lambda', 'return',
    'try', 'except', 'finally', 'raise', 'with', 'yield',
    'async', 'await', 'global', 'nonlocal', 'del', 'assert',
    'is', 'None'
  ]);

  const FORBIDDEN_NAMES = new Set([
    'sys', 'stdin', 'stdout', 'stderr', 'open', 'exec', 'eval',
    'compile', 'globals', 'locals', 'getattr', 'setattr', 'delattr',
    '__import__', 'breakpoint', 'vars', 'dir', 'type'
  ]);

  class PyError extends Error {
    constructor(message, line = 0, type = 'RuntimeError') {
      super(message);
      this.line = line;
      this.type = type;
    }
  }

  /* Wrapper phân biệt float vs int (vì JS không phân biệt 2 và 2.0) */
  function pyFloat(v) {
    return { __pyType: 'float', value: Number(v) };
  }
  function pyTuple(items) {
    return { __pyType: 'tuple', items };
  }
  function isPyFloat(v) {
    return Boolean(v && typeof v === 'object' && v.__pyType === 'float');
  }
  function isPyTuple(v) {
    return Boolean(v && typeof v === 'object' && v.__pyType === 'tuple');
  }
  function isPyNumeric(v) {
    return typeof v === 'number' || typeof v === 'boolean' || isPyFloat(v);
  }
  function toJsNumber(v) {
    if (typeof v === 'number') return v;
    if (typeof v === 'boolean') return v ? 1 : 0;
    if (isPyFloat(v)) return v.value;
    return NaN;
  }

  function formatPyFloat(n) {
    if (!Number.isFinite(n)) return String(n);
    if (Object.is(n, -0)) return '-0.0';
    if (Number.isInteger(n)) return n.toFixed(1);
    return String(n);
  }

  function formatPyVal(v) {
    if (typeof v === 'boolean') return v ? 'True' : 'False';
    if (isPyFloat(v)) return formatPyFloat(v.value);
    if (isPyTuple(v)) {
      if (v.items.length === 1) return '(' + formatPyRepr(v.items[0]) + ',)';
      return '(' + v.items.map(formatPyRepr).join(', ') + ')';
    }
    if (Array.isArray(v)) return '[' + v.map(formatPyRepr).join(', ') + ']';
    return String(v);
  }

  function formatPyRepr(v) {
    if (typeof v === 'string') return "'" + v.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
    return formatPyVal(v);
  }

  function pyEqual(a, b) {
    if (isPyNumeric(a) && isPyNumeric(b)) {
      return toJsNumber(a) === toJsNumber(b);
    }
    if (typeof a === 'string' && typeof b === 'string') {
      return a === b;
    }
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      return a.every((item, idx) => pyEqual(item, b[idx]));
    }
    if (isPyTuple(a) && isPyTuple(b)) {
      if (a.items.length !== b.items.length) return false;
      return a.items.every((item, idx) => pyEqual(item, b.items[idx]));
    }
    return false;
  }

  function pyCompareOrder(a, b, op, line) {
    if (isPyNumeric(a) && isPyNumeric(b)) {
      const na = toJsNumber(a);
      const nb = toJsNumber(b);
      if (op === '<') return na < nb;
      if (op === '<=') return na <= nb;
      if (op === '>') return na > nb;
      if (op === '>=') return na >= nb;
    }
    if (typeof a === 'string' && typeof b === 'string') {
      if (op === '<') return a < b;
      if (op === '<=') return a <= b;
      if (op === '>') return a > b;
      if (op === '>=') return a >= b;
    }
    throw new PyError(
      `Dòng ${line + 1}: Không thể so sánh "${op}" giữa hai kiểu dữ liệu khác nhau (TypeError).`,
      line,
      'TypeError'
    );
  }

  function isIdentStart(ch) {
    return /[A-Za-z_]/.test(ch);
  }
  function isIdentPart(ch) {
    return /[A-Za-z0-9_]/.test(ch);
  }

  function tokenizeLine(raw, lineNo) {
    const tokens = [];
    let i = 0;
    const n = raw.length;
    while (i < n) {
      const ch = raw[i];
      if (ch === ' ' || ch === '\t' || ch === '\r') {
        i++;
        continue;
      }
      if (ch === '#') break;
      if (ch === ';') {
        throw new PyError(`Dòng ${lineNo + 1}: Hãy viết mỗi lệnh trên một dòng riêng (không dùng dấu ";").`, lineNo, 'SyntaxError');
      }
      if (ch === '\\') {
        throw new PyError(`Dòng ${lineNo + 1}: Không hỗ trợ nối dòng bằng dấu "\\".`, lineNo, 'SyntaxError');
      }
      if ((ch === 'f' || ch === 'F' || ch === 'r' || ch === 'R' || ch === 'b' || ch === 'B') && (raw[i + 1] === "'" || raw[i + 1] === '"')) {
        throw new PyError(`Dòng ${lineNo + 1}: Xưởng Gỡ Lỗi chưa hỗ trợ tiền tố chuỗi ${ch}"..." (chỉ dùng chuỗi cơ bản '...' hoặc "...").`, lineNo, 'PolicyError');
      }
      if (ch === "'" || ch === '"') {
        // Reject triple quotes explicitly
        if (raw.slice(i, i + 3) === ch.repeat(3)) {
          throw new PyError(`Dòng ${lineNo + 1}: Không hỗ trợ chuỗi ba dấu nháy (${ch.repeat(3)}).`, lineNo, 'PolicyError');
        }
        const quote = ch;
        let str = '';
        i++;
        let closed = false;
        while (i < n) {
          if (raw[i] === '\\' && i + 1 < n) {
            const nxt = raw[i + 1];
            if (nxt === 'n') str += '\n';
            else if (nxt === 't') str += '\t';
            else if (nxt === '\\') str += '\\';
            else if (nxt === quote) str += quote;
            else str += '\\' + nxt;
            i += 2;
            continue;
          }
          if (raw[i] === quote) {
            closed = true;
            i++;
            break;
          }
          str += raw[i++];
        }
        if (!closed) {
          throw new PyError(`Dòng ${lineNo + 1}: Thiếu dấu đóng nháy ${quote} cho xâu ký tự.`, lineNo, 'SyntaxError');
        }
        tokens.push({ type: 'STR', value: str });
        continue;
      }
      // Numbers (int or float, including .5)
      if (/[0-9]/.test(ch) || (ch === '.' && i + 1 < n && /[0-9]/.test(raw[i + 1]))) {
        let num = '';
        let dots = 0;
        while (i < n && /[0-9.]/.test(raw[i])) {
          if (raw[i] === '.') dots++;
          num += raw[i++];
        }
        if (i < n && /[A-Za-z_]/.test(raw[i])) {
          throw new PyError(`Dòng ${lineNo + 1}: Số "${num + raw[i]}" không hợp lệ (SyntaxError).`, lineNo, 'SyntaxError');
        }
        if (dots > 1) {
          throw new PyError(`Dòng ${lineNo + 1}: Số "${num}" không hợp lệ (SyntaxError).`, lineNo, 'SyntaxError');
        }
        if (dots === 0) {
          // Python 3 forbids leading zeros on nonzero decimal integers (e.g. 07, 00)
          if (num.length > 1 && num[0] === '0') {
            throw new PyError(`Dòng ${lineNo + 1}: Số nguyên "${num}" không được có chữ số 0 đứng đầu (SyntaxError).`, lineNo, 'SyntaxError');
          }
          tokens.push({ type: 'INT', value: parseInt(num, 10) });
        } else {
          tokens.push({ type: 'FLOAT', value: parseFloat(num) });
        }
        continue;
      }
      if (isIdentStart(ch)) {
        let id = '';
        while (i < n && isIdentPart(raw[i])) id += raw[i++];
        if (id.includes('__')) {
          throw new PyError(`Dòng ${lineNo + 1}: Không dùng định danh đặc biệt chứa "__".`, lineNo, 'PolicyError');
        }
        if (FORBIDDEN_KEYWORDS.has(id)) {
          throw new PyError(
            `Dòng ${lineNo + 1}: Từ khóa "${id}" nằm ngoài tập cú pháp Python tiểu học được hỗ trợ.`,
            lineNo,
            'PolicyError'
          );
        }
        if (FORBIDDEN_NAMES.has(id)) {
          throw new PyError(
            `Dòng ${lineNo + 1}: Không dùng "${id}" trong Xưởng Gỡ Lỗi. Hãy dùng input() và print().`,
            lineNo,
            'PolicyError'
          );
        }
        tokens.push({ type: KEYWORDS.has(id) ? 'KW' : 'ID', value: id });
        continue;
      }
      const three = raw.slice(i, i + 3);
      if (three === '//=' || three === '**=') {
        tokens.push({ type: 'OP', value: three });
        i += 3;
        continue;
      }
      const two = raw.slice(i, i + 2);
      if (['==', '!=', '<=', '>=', '//', '**', '+=', '-=', '*=', '/=', '%='].includes(two)) {
        tokens.push({ type: 'OP', value: two });
        i += 2;
        continue;
      }
      if ('+-*/%<>()[]=,:'.includes(ch) || ch === '.') {
        tokens.push({ type: 'OP', value: ch });
        i++;
        continue;
      }
      throw new PyError(`Dòng ${lineNo + 1}: Ký tự "${ch}" không thuộc tập cú pháp Python tiểu học.`, lineNo, 'SyntaxError');
    }
    return tokens;
  }

  function prepareLines(code) {
    if (typeof code !== 'string') {
      throw new PyError('Mã nguồn không hợp lệ.', 0, 'SyntaxError');
    }
    if (code.length > LIMITS.MAX_CHARS) {
      throw new PyError(`Mã nguồn quá dài (tối đa ${LIMITS.MAX_CHARS} ký tự).`, 0, 'LimitError');
    }
    const rawLines = code.replace(/\r\n/g, '\n').split('\n');
    if (rawLines.length > LIMITS.MAX_LINES) {
      throw new PyError(`Mã nguồn vượt quá ${LIMITS.MAX_LINES} dòng cho phép.`, LIMITS.MAX_LINES - 1, 'LimitError');
    }
    const cleaned = [];
    for (let idx = 0; idx < rawLines.length; idx++) {
      const lineStr = rawLines[idx].replace(/\t/g, '    ');
      const tokens = tokenizeLine(lineStr, idx);
      if (tokens.length === 0) continue;
      const indent = lineStr.match(/^ */)[0].length;
      cleaned.push({ line: idx, indent, tokens, raw: lineStr });
    }
    return cleaned;
  }

  function createExprParser(tokens, lineNo) {
    let pos = 0;
    const peek = (off = 0) => tokens[pos + off] || null;
    const next = () => tokens[pos++] || null;
    const match = (type, value) => {
      const t = peek();
      if (t && t.type === type && (value === undefined || t.value === value)) {
        pos++;
        return t;
      }
      return null;
    };
    const expect = (type, value, errMsg) => {
      const t = match(type, value);
      if (!t) {
        throw new PyError(`Dòng ${lineNo + 1}: ${errMsg || `Thiếu "${value}"`}`, lineNo, 'SyntaxError');
      }
      return t;
    };

    function parseExpr() {
      return parseOr();
    }

    function parseOr() {
      let left = parseAnd();
      while (match('KW', 'or')) {
        const right = parseAnd();
        left = { kind: 'BoolOp', op: 'or', left, right, line: lineNo };
      }
      return left;
    }

    function parseAnd() {
      let left = parseNot();
      while (match('KW', 'and')) {
        const right = parseNot();
        left = { kind: 'BoolOp', op: 'and', left, right, line: lineNo };
      }
      return left;
    }

    function parseNot() {
      if (match('KW', 'not')) {
        return { kind: 'UnaryOp', op: 'not', arg: parseNot(), line: lineNo };
      }
      return parseCompare();
    }

    function parseCompare() {
      let left = parseAdd();
      const ops = [];
      const comparators = [];
      while (true) {
        const t = peek();
        if (t && t.type === 'OP' && ['==', '!=', '<', '<=', '>', '>='].includes(t.value)) {
          ops.push(next().value);
          comparators.push(parseAdd());
        } else if (t && t.type === 'KW' && t.value === 'in') {
          next();
          ops.push('in');
          comparators.push(parseAdd());
        } else if (
          t && t.type === 'KW' && t.value === 'not' &&
          peek(1) && peek(1).type === 'KW' && peek(1).value === 'in'
        ) {
          next();
          next();
          ops.push('not in');
          comparators.push(parseAdd());
        } else {
          break;
        }
      }
      if (ops.length === 0) return left;
      return { kind: 'Compare', left, ops, comparators, line: lineNo };
    }

    function parseAdd() {
      let left = parseMul();
      while (peek() && peek().type === 'OP' && (peek().value === '+' || peek().value === '-')) {
        const op = next().value;
        left = { kind: 'BinOp', op, left, right: parseMul(), line: lineNo };
      }
      return left;
    }

    function parseMul() {
      let left = parseUnary();
      while (peek() && peek().type === 'OP' && ['*', '/', '//', '%'].includes(peek().value)) {
        const op = next().value;
        left = { kind: 'BinOp', op, left, right: parseUnary(), line: lineNo };
      }
      return left;
    }

    function parseUnary() {
      if (peek() && peek().type === 'OP' && (peek().value === '-' || peek().value === '+')) {
        const op = next().value;
        return { kind: 'UnaryOp', op, arg: parseUnary(), line: lineNo };
      }
      return parsePow();
    }

    function parsePow() {
      let base = parsePostfix();
      if (match('OP', '**')) {
        const exp = parseUnary();
        return { kind: 'BinOp', op: '**', left: base, right: exp, line: lineNo };
      }
      return base;
    }

    function parsePostfix() {
      let node = parsePrimary();
      while (peek()) {
        if (match('OP', '(')) {
          const args = [];
          if (!match('OP', ')')) {
            do {
              if (peek() && peek().type === 'ID' && peek(1) && peek(1).type === 'OP' && peek(1).value === '=') {
                throw new PyError(
                  `Dòng ${lineNo + 1}: Chưa hỗ trợ tham số từ khóa "${peek().value}=..." trong tập cú pháp tiểu học.`,
                  lineNo,
                  'PolicyError'
                );
              }
              args.push(parseExpr());
            } while (match('OP', ',') && !(peek() && peek().type === 'OP' && peek().value === ')'));
            expect('OP', ')', 'Thiếu dấu ngoặc đóng ")".');
          }
          node = { kind: 'Call', callee: node, args, line: lineNo };
        } else if (match('OP', '.')) {
          const attr = expect('ID', undefined, 'Thiếu tên phương thức sau dấu chấm.');
          node = { kind: 'Attr', object: node, attr: attr.value, line: lineNo };
        } else if (match('OP', '[')) {
          const index = parseExpr();
          if (match('OP', ':')) {
            throw new PyError(`Dòng ${lineNo + 1}: Chưa hỗ trợ cắt lát [a:b] trong tập cú pháp tiểu học.`, lineNo, 'PolicyError');
          }
          expect('OP', ']', 'Thiếu dấu ngoặc vuông đóng "]".');
          node = { kind: 'Index', object: node, index, line: lineNo };
        } else {
          break;
        }
      }
      return node;
    }

    function parsePrimary() {
      const t = peek();
      if (!t) throw new PyError(`Dòng ${lineNo + 1}: Biểu thức chưa hoàn chỉnh (SyntaxError).`, lineNo, 'SyntaxError');
      if (t.type === 'INT') {
        next();
        return { kind: 'Literal', value: t.value, line: lineNo };
      }
      if (t.type === 'FLOAT') {
        next();
        return { kind: 'Literal', value: pyFloat(t.value), line: lineNo };
      }
      if (t.type === 'STR') {
        next();
        return { kind: 'Literal', value: t.value, line: lineNo };
      }
      if (t.type === 'KW' && (t.value === 'True' || t.value === 'False')) {
        next();
        return { kind: 'Literal', value: t.value === 'True', line: lineNo };
      }
      if (t.type === 'ID') {
        next();
        return { kind: 'Name', id: t.value, line: lineNo };
      }
      if (match('OP', '(')) {
        if (match('OP', ')')) {
          return { kind: 'Tuple', items: [], line: lineNo };
        }
        const first = parseExpr();
        if (match('OP', ',')) {
          const items = [first];
          if (!match('OP', ')')) {
            do {
              items.push(parseExpr());
            } while (match('OP', ',') && !(peek() && peek().type === 'OP' && peek().value === ')'));
            expect('OP', ')', 'Thiếu dấu ngoặc đóng ")".');
          }
          return { kind: 'Tuple', items, line: lineNo };
        }
        expect('OP', ')', 'Thiếu dấu ngoặc đóng ")".');
        return first;
      }
      if (match('OP', '[')) {
        const items = [];
        if (!match('OP', ']')) {
          do {
            items.push(parseExpr());
          } while (match('OP', ',') && !(peek() && peek().type === 'OP' && peek().value === ']'));
          expect('OP', ']', 'Thiếu dấu ngoặc vuông đóng "]".');
        }
        return { kind: 'List', items, line: lineNo };
      }
      throw new PyError(`Dòng ${lineNo + 1}: Không hiểu "${t.value}" trong biểu thức (SyntaxError).`, lineNo, 'SyntaxError');
    }

    return {
      parseExpr,
      parseTupleOrExpr() {
        const first = parseExpr();
        if (!match('OP', ',')) return first;
        const items = [first];
        if (peek()) {
          do {
            items.push(parseExpr());
          } while (match('OP', ',') && peek());
        }
        return { kind: 'Tuple', items, line: lineNo };
      },
      ensureEnd() {
        if (pos < tokens.length) {
          const bad = tokens[pos];
          if (bad.type === 'OP' && bad.value === '=') {
            throw new PyError(`Dòng ${lineNo + 1}: Dùng "==" để so sánh bằng, không dùng dấu "=" (SyntaxError).`, lineNo, 'SyntaxError');
          }
          throw new PyError(`Dòng ${lineNo + 1}: Dư phần "${bad.value}" ở cuối dòng (SyntaxError).`, lineNo, 'SyntaxError');
        }
      }
    };
  }

  function parseBlock(lines, startIdx, expectedIndent, inLoop) {
    const body = [];
    let i = startIdx;
    while (i < lines.length) {
      const cur = lines[i];
      if (cur.indent < expectedIndent) break;
      if (cur.indent > expectedIndent) {
        throw new PyError(`Dòng ${cur.line + 1}: Thụt lề không khớp (IndentationError).`, cur.line, 'IndentationError');
      }
      const toks = cur.tokens;
      const first = toks[0];

      // if / elif / else
      if (first.type === 'KW' && first.value === 'if') {
        if (toks[toks.length - 1].type !== 'OP' || toks[toks.length - 1].value !== ':') {
          throw new PyError(`Dòng ${cur.line + 1}: Lệnh if cần có dấu hai chấm ":" ở cuối dòng.`, cur.line, 'SyntaxError');
        }
        const condTokens = toks.slice(1, -1);
        if (condTokens.length === 0) {
          throw new PyError(`Dòng ${cur.line + 1}: Thiếu điều kiện sau từ khóa if.`, cur.line, 'SyntaxError');
        }
        const ep = createExprParser(condTokens, cur.line);
        const test = ep.parseExpr();
        ep.ensureEnd();
        i++;
        if (i >= lines.length || lines[i].indent <= expectedIndent) {
          throw new PyError(`Dòng ${cur.line + 1}: Sau lệnh if phải có ít nhất một lệnh thụt lề bên trong.`, cur.line, 'IndentationError');
        }
        const thenRes = parseBlock(lines, i, lines[i].indent, inLoop);
        i = thenRes.nextIndex;
        const branches = [{ test, body: thenRes.body, line: cur.line }];
        let elseBody = [];
        while (i < lines.length && lines[i].indent === expectedIndent && lines[i].tokens[0].type === 'KW' && lines[i].tokens[0].value === 'elif') {
          const eCur = lines[i];
          const eToks = eCur.tokens;
          if (eToks[eToks.length - 1].value !== ':') {
            throw new PyError(`Dòng ${eCur.line + 1}: Lệnh elif cần có dấu hai chấm ":".`, eCur.line, 'SyntaxError');
          }
          const eCond = eToks.slice(1, -1);
          if (eCond.length === 0) {
            throw new PyError(`Dòng ${eCur.line + 1}: Thiếu điều kiện sau từ khóa elif.`, eCur.line, 'SyntaxError');
          }
          const eep = createExprParser(eCond, eCur.line);
          const eTest = eep.parseExpr();
          eep.ensureEnd();
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new PyError(`Dòng ${eCur.line + 1}: Sau lệnh elif phải có lệnh thụt lề bên trong.`, eCur.line, 'IndentationError');
          }
          const bRes = parseBlock(lines, i, lines[i].indent, inLoop);
          i = bRes.nextIndex;
          branches.push({ test: eTest, body: bRes.body, line: eCur.line });
        }
        if (i < lines.length && lines[i].indent === expectedIndent && lines[i].tokens[0].type === 'KW' && lines[i].tokens[0].value === 'else') {
          const elseLine = lines[i];
          if (elseLine.tokens.length !== 2 || elseLine.tokens[1].value !== ':') {
            throw new PyError(`Dòng ${elseLine.line + 1}: Lệnh else phải viết là "else:".`, elseLine.line, 'SyntaxError');
          }
          i++;
          if (i >= lines.length || lines[i].indent <= expectedIndent) {
            throw new PyError(`Dòng ${elseLine.line + 1}: Sau lệnh else phải có lệnh thụt lề bên trong.`, elseLine.line, 'IndentationError');
          }
          const elRes = parseBlock(lines, i, lines[i].indent, inLoop);
          i = elRes.nextIndex;
          elseBody = elRes.body;
        }
        body.push({ kind: 'If', branches, elseBody, line: cur.line });
        continue;
      }

      if (first.type === 'KW' && (first.value === 'elif' || first.value === 'else')) {
        throw new PyError(`Dòng ${cur.line + 1}: Lệnh "${first.value}" phải đi ngay sau một lệnh if cùng mức thụt lề.`, cur.line, 'SyntaxError');
      }

      // for var in iter:
      if (first.type === 'KW' && first.value === 'for') {
        if (toks[toks.length - 1].value !== ':') {
          throw new PyError(`Dòng ${cur.line + 1}: Lệnh for cần có dấu hai chấm ":" ở cuối dòng.`, cur.line, 'SyntaxError');
        }
        if (toks.length < 5 || toks[1].type !== 'ID' || toks[2].type !== 'KW' || toks[2].value !== 'in') {
          throw new PyError(`Dòng ${cur.line + 1}: Cú pháp vòng lặp phải có dạng "for i in ...:".`, cur.line, 'SyntaxError');
        }
        const target = toks[1].value;
        const ep = createExprParser(toks.slice(3, -1), cur.line);
        const iter = ep.parseExpr();
        ep.ensureEnd();
        i++;
        if (i >= lines.length || lines[i].indent <= expectedIndent) {
          throw new PyError(`Dòng ${cur.line + 1}: Sau lệnh for phải có ít nhất một lệnh thụt lề bên trong.`, cur.line, 'IndentationError');
        }
        const bRes = parseBlock(lines, i, lines[i].indent, true);
        i = bRes.nextIndex;
        body.push({ kind: 'For', target, iter, body: bRes.body, line: cur.line });
        continue;
      }

      // while cond:
      if (first.type === 'KW' && first.value === 'while') {
        if (toks[toks.length - 1].value !== ':') {
          throw new PyError(`Dòng ${cur.line + 1}: Lệnh while cần có dấu hai chấm ":" ở cuối dòng.`, cur.line, 'SyntaxError');
        }
        const wToks = toks.slice(1, -1);
        if (wToks.length === 0) {
          throw new PyError(`Dòng ${cur.line + 1}: Thiếu điều kiện sau từ khóa while.`, cur.line, 'SyntaxError');
        }
        const ep = createExprParser(wToks, cur.line);
        const test = ep.parseExpr();
        ep.ensureEnd();
        i++;
        if (i >= lines.length || lines[i].indent <= expectedIndent) {
          throw new PyError(`Dòng ${cur.line + 1}: Sau lệnh while phải có ít nhất một lệnh thụt lề bên trong.`, cur.line, 'IndentationError');
        }
        const bRes = parseBlock(lines, i, lines[i].indent, true);
        i = bRes.nextIndex;
        body.push({ kind: 'While', test, body: bRes.body, line: cur.line });
        continue;
      }

      // pass / break / continue
      if (first.type === 'KW' && ['pass', 'break', 'continue'].includes(first.value)) {
        if (toks.length > 1) {
          throw new PyError(`Dòng ${cur.line + 1}: Lệnh "${first.value}" đứng riêng một dòng.`, cur.line, 'SyntaxError');
        }
        if ((first.value === 'break' || first.value === 'continue') && !inLoop) {
          throw new PyError(`Dòng ${cur.line + 1}: Lệnh "${first.value}" chỉ được dùng bên trong vòng lặp for/while.`, cur.line, 'SyntaxError');
        }
        body.push({ kind: 'Ctrl', op: first.value, line: cur.line });
        i++;
        continue;
      }

      // Assignment (single, augmented, or multi-target: a, b = ...)
      let assignIdx = -1;
      let assignOp = null;
      let depth = 0;
      const ASSIGN_OPS = ['=', '+=', '-=', '*=', '/=', '//=', '%=', '**='];
      for (let t = 0; t < toks.length; t++) {
        const tk = toks[t];
        if (tk.type === 'OP' && (tk.value === '(' || tk.value === '[')) depth++;
        else if (tk.type === 'OP' && (tk.value === ')' || tk.value === ']')) depth--;
        else if (depth === 0 && tk.type === 'OP' && ASSIGN_OPS.includes(tk.value)) {
          assignIdx = t;
          assignOp = tk.value;
          break;
        }
      }

      if (assignIdx !== -1) {
        const lhs = toks.slice(0, assignIdx);
        const rhs = toks.slice(assignIdx + 1);
        if (lhs.length === 0 || rhs.length === 0) {
          throw new PyError(`Dòng ${cur.line + 1}: Phép gán chưa đủ vế trái hoặc vế phải.`, cur.line, 'SyntaxError');
        }
        const targets = [];
        for (let k = 0; k < lhs.length; k++) {
          if (k % 2 === 0) {
            if (lhs[k].type !== 'ID') {
              throw new PyError(`Dòng ${cur.line + 1}: Không thể gán giá trị cho "${lhs[k].value}" (SyntaxError).`, cur.line, 'SyntaxError');
            }
            targets.push(lhs[k].value);
          } else if (lhs[k].type !== 'OP' || lhs[k].value !== ',') {
            throw new PyError(`Dòng ${cur.line + 1}: Các biến bên trái dấu "=" phải cách nhau bởi dấu phẩy.`, cur.line, 'SyntaxError');
          }
        }
        if (lhs.length % 2 === 0) {
          throw new PyError(`Dòng ${cur.line + 1}: Thiếu tên biến sau dấu phẩy trước dấu "=".`, cur.line, 'SyntaxError');
        }
        if (assignOp !== '=' && targets.length > 1) {
          throw new PyError(`Dòng ${cur.line + 1}: Không dùng "${assignOp}" với nhiều biến cùng lúc.`, cur.line, 'SyntaxError');
        }
        const ep = createExprParser(rhs, cur.line);
        const value = ep.parseTupleOrExpr();
        ep.ensureEnd();
        body.push({ kind: 'Assign', targets, op: assignOp, value, line: cur.line });
        i++;
        continue;
      }

      // Expression statement (mainly print(...))
      const ep = createExprParser(toks, cur.line);
      const expr = ep.parseExpr();
      ep.ensureEnd();
      body.push({ kind: 'ExprStmt', expr, line: cur.line });
      i++;
    }
    return { body, nextIndex: i };
  }

  function parse(code) {
    const lines = prepareLines(code);
    if (lines.length === 0) {
      throw new PyError('Chương trình đang trống. Hãy nhập ít nhất một lệnh Python.', 0, 'SyntaxError');
    }
    if (lines[0].indent !== 0) {
      throw new PyError(`Dòng ${lines[0].line + 1}: Dòng đầu tiên không được thụt lề (IndentationError).`, lines[0].line, 'IndentationError');
    }
    const res = parseBlock(lines, 0, 0, false);
    if (res.nextIndex < lines.length) {
      const stray = lines[res.nextIndex];
      throw new PyError(`Dòng ${stray.line + 1}: Thụt lề không khớp (IndentationError).`, stray.line, 'IndentationError');
    }
    return res.body;
  }

  function pyFloorDiv(a, b, line) {
    if (b === 0) throw new PyError(`Dòng ${line + 1}: Lỗi chia cho 0 (ZeroDivisionError).`, line, 'ZeroDivisionError');
    return Math.floor(a / b);
  }

  function pyMod(a, b, line) {
    if (b === 0) throw new PyError(`Dòng ${line + 1}: Lỗi chia lấy dư cho 0 (ZeroDivisionError).`, line, 'ZeroDivisionError');
    return a - Math.floor(a / b) * b;
  }

  function pyTruthy(v) {
    if (typeof v === 'boolean') return v;
    if (typeof v === 'number') return v !== 0;
    if (isPyFloat(v)) return v.value !== 0;
    if (typeof v === 'string') return v.length > 0;
    if (Array.isArray(v)) return v.length > 0;
    if (isPyTuple(v)) return v.items.length > 0;
    return Boolean(v);
  }

  function serializeState(env) {
    const snap = {};
    for (const [k, v] of Object.entries(env)) {
      if (typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') {
        snap[k] = v;
      } else if (isPyFloat(v)) {
        snap[k] = formatPyFloat(v.value);
      } else if (isPyTuple(v) || Array.isArray(v)) {
        snap[k] = formatPyVal(v);
      }
    }
    return snap;
  }

  function normalizeInputLines(rawInput) {
    if (rawInput === null || rawInput === undefined) return [];
    if (Array.isArray(rawInput)) {
      return [rawInput.join(' ')];
    }
    const text = String(rawInput).replace(/\r\n/g, '\n');
    if (text === '') return [];
    return text.split('\n');
  }

  function run(code, rawInput) {
    const startedAt = Date.now();
    let ast;
    try {
      ast = parse(code);
    } catch (err) {
      return {
        ok: false,
        error: err.message || 'Lỗi cú pháp Python.',
        errorLine: typeof err.line === 'number' ? err.line : 0,
        errorType: err.type || 'SyntaxError',
        trace: [],
        stdout: [],
        stdoutText: '',
        out: null
      };
    }

    const inputLines = normalizeInputLines(rawInput);
    let inputCursor = 0;
    const env = {};
    const stdout = [];
    const trace = [{ line: -1, state: {}, changed: [], note: 'Nạp dữ liệu thử', out: null, stdout: [] }];
    let steps = 0;

    function checkBudget(line) {
      steps++;
      if (steps > LIMITS.MAX_STEPS) {
        throw new PyError(`Chương trình vượt quá giới hạn ${LIMITS.MAX_STEPS} bước (có thể bị lặp quá nhiều hoặc lặp vô hạn).`, line, 'LimitError');
      }
      if (Date.now() - startedAt > LIMITS.MAX_MS) {
        throw new PyError('Chương trình chạy quá thời gian an toàn cho phép.', line, 'TimeoutError');
      }
    }

    function record(line, note, prevSnap, outVal = null) {
      const snap = serializeState(env);
      const changed = [];
      for (const k of Object.keys(snap)) {
        if (!prevSnap || prevSnap[k] !== snap[k]) changed.push(k);
      }
      trace.push({
        line,
        state: snap,
        changed,
        note,
        out: outVal,
        stdout: stdout.slice()
      });
    }

    function ensureSafeNum(val, line) {
      if (typeof val !== 'number' || !Number.isFinite(val)) {
        throw new PyError(`Dòng ${line + 1}: Kết quả số học không hợp lệ.`, line, 'OverflowError');
      }
      if (Math.abs(val) > LIMITS.MAX_ABS_NUM) {
        throw new PyError(`Dòng ${line + 1}: Giá trị số vượt quá giới hạn an toàn của phòng thí nghiệm.`, line, 'OverflowError');
      }
      return val;
    }

    function applyNumericBinOp(op, l, r, line) {
      const anyFloat = isPyFloat(l) || isPyFloat(r);
      const nl = toJsNumber(l);
      const nr = toJsNumber(r);
      if (op === '+') {
        const res = ensureSafeNum(nl + nr, line);
        return anyFloat ? pyFloat(res) : res;
      }
      if (op === '-') {
        const res = ensureSafeNum(nl - nr, line);
        return anyFloat ? pyFloat(res) : res;
      }
      if (op === '*') {
        const res = ensureSafeNum(nl * nr, line);
        return anyFloat ? pyFloat(res) : res;
      }
      if (op === '/') {
        if (nr === 0) throw new PyError(`Dòng ${line + 1}: Lỗi chia cho 0 (ZeroDivisionError).`, line, 'ZeroDivisionError');
        return pyFloat(ensureSafeNum(nl / nr, line));
      }
      if (op === '//') {
        const res = ensureSafeNum(pyFloorDiv(nl, nr, line), line);
        return anyFloat ? pyFloat(res) : res;
      }
      if (op === '%') {
        const res = ensureSafeNum(pyMod(nl, nr, line), line);
        return anyFloat ? pyFloat(res) : res;
      }
      if (op === '**') {
        if (Math.abs(nr) > LIMITS.MAX_EXP) {
          throw new PyError(`Dòng ${line + 1}: Số mũ vượt quá giới hạn an toàn (${LIMITS.MAX_EXP}).`, line, 'LimitError');
        }
        if (nl === 0 && nr < 0) {
          throw new PyError(`Dòng ${line + 1}: Không thể nâng 0 lên lũy thừa âm (ZeroDivisionError).`, line, 'ZeroDivisionError');
        }
        const res = ensureSafeNum(Math.pow(nl, nr), line);
        return anyFloat || nr < 0 ? pyFloat(res) : res;
      }
      throw new PyError(`Dòng ${line + 1}: Toán tử "${op}" chưa hỗ trợ.`, line, 'SyntaxError');
    }

    function evalExpr(node) {
      switch (node.kind) {
        case 'Literal':
          return node.value;
        case 'Name':
          if (['int', 'float', 'bool', 'str', 'abs', 'len', 'max', 'min', 'map', 'range', 'input', 'print'].includes(node.id)) {
            return { __builtin: node.id };
          }
          if (!(node.id in env)) {
            throw new PyError(`Dòng ${node.line + 1}: Biến "${node.id}" chưa được tạo trước khi dùng (NameError).`, node.line, 'NameError');
          }
          return env[node.id];
        case 'Tuple':
          return pyTuple(node.items.map(evalExpr));
        case 'List':
          return node.items.map(evalExpr);
        case 'UnaryOp': {
          const val = evalExpr(node.arg);
          if (node.op === 'not') return !pyTruthy(val);
          if (!isPyNumeric(val)) {
            throw new PyError(`Dòng ${node.line + 1}: Không thể dùng dấu "${node.op}" với giá trị này (TypeError).`, node.line, 'TypeError');
          }
          const num = toJsNumber(val);
          const res = node.op === '-' ? -num : +num;
          return isPyFloat(val) ? pyFloat(res) : res;
        }
        case 'BoolOp': {
          const l = evalExpr(node.left);
          if (node.op === 'and') return pyTruthy(l) ? evalExpr(node.right) : l;
          return pyTruthy(l) ? l : evalExpr(node.right);
        }
        case 'Compare': {
          let left = evalExpr(node.left);
          for (let i = 0; i < node.ops.length; i++) {
            const op = node.ops[i];
            const right = evalExpr(node.comparators[i]);
            let ok = false;
            if (op === '==') ok = pyEqual(left, right);
            else if (op === '!=') ok = !pyEqual(left, right);
            else if (['<', '<=', '>', '>='].includes(op)) ok = pyCompareOrder(left, right, op, node.line);
            else if (op === 'in' || op === 'not in') {
              let found = false;
              if (typeof right === 'string' && typeof left === 'string') {
                found = right.includes(left);
              } else if (Array.isArray(right)) {
                found = right.some((item) => pyEqual(item, left));
              } else if (isPyTuple(right)) {
                found = right.items.some((item) => pyEqual(item, left));
              } else {
                throw new PyError(`Dòng ${node.line + 1}: Không thể kiểm tra "${op}" trên kiểu dữ liệu này (TypeError).`, node.line, 'TypeError');
              }
              ok = op === 'in' ? found : !found;
            }
            if (!ok) return false;
            left = right;
          }
          return true;
        }
        case 'BinOp': {
          const l = evalExpr(node.left);
          const r = evalExpr(node.right);
          if (node.op === '+') {
            if (typeof l === 'string' && typeof r === 'string') {
              const out = l + r;
              if (out.length > LIMITS.MAX_STR_LEN) throw new PyError(`Dòng ${node.line + 1}: Xâu quá dài.`, node.line, 'LimitError');
              return out;
            }
            if (isPyNumeric(l) && isPyNumeric(r)) return applyNumericBinOp('+', l, r, node.line);
            throw new PyError(`Dòng ${node.line + 1}: Không thể cộng hai kiểu dữ liệu khác nhau (TypeError).`, node.line, 'TypeError');
          }
          if (node.op === '*') {
            if (typeof l === 'string' && (typeof r === 'number' || typeof r === 'boolean')) {
              const cnt = Math.max(0, toJsNumber(r));
              if (l.length * cnt > LIMITS.MAX_STR_LEN) throw new PyError(`Dòng ${node.line + 1}: Xâu quá dài.`, node.line, 'LimitError');
              return l.repeat(cnt);
            }
            if ((typeof l === 'number' || typeof l === 'boolean') && typeof r === 'string') {
              const cnt = Math.max(0, toJsNumber(l));
              if (r.length * cnt > LIMITS.MAX_STR_LEN) throw new PyError(`Dòng ${node.line + 1}: Xâu quá dài.`, node.line, 'LimitError');
              return r.repeat(cnt);
            }
            if (isPyNumeric(l) && isPyNumeric(r)) return applyNumericBinOp('*', l, r, node.line);
            throw new PyError(`Dòng ${node.line + 1}: Không thể nhân hai kiểu dữ liệu này (TypeError).`, node.line, 'TypeError');
          }
          if (!isPyNumeric(l) || !isPyNumeric(r)) {
            throw new PyError(`Dòng ${node.line + 1}: Phép toán "${node.op}" chỉ dùng với số (TypeError).`, node.line, 'TypeError');
          }
          return applyNumericBinOp(node.op, l, r, node.line);
        }
        case 'Attr': {
          const obj = evalExpr(node.object);
          return { __method: node.attr, receiver: obj };
        }
        case 'Index': {
          const obj = evalExpr(node.object);
          const idxRaw = evalExpr(node.index);
          if (typeof idxRaw !== 'number' && typeof idxRaw !== 'boolean') {
            throw new PyError(`Dòng ${node.line + 1}: Chỉ số truy cập phải là số nguyên (TypeError).`, node.line, 'TypeError');
          }
          const idx = toJsNumber(idxRaw);
          const seq = isPyTuple(obj) ? obj.items : obj;
          if (typeof seq !== 'string' && !Array.isArray(seq)) {
            throw new PyError(`Dòng ${node.line + 1}: Không thể lấy chỉ số từ giá trị này (TypeError).`, node.line, 'TypeError');
          }
          const realIdx = idx < 0 ? seq.length + idx : idx;
          if (realIdx < 0 || realIdx >= seq.length) {
            throw new PyError(`Dòng ${node.line + 1}: Chỉ số ${idx} vượt ngoài phạm vi (IndexError).`, node.line, 'IndexError');
          }
          return seq[realIdx];
        }
        case 'Call': {
          const callee = evalExpr(node.callee);
          const args = node.args.map(evalExpr);
          if (callee && callee.__method) {
            const { __method: m, receiver } = callee;
            if (typeof receiver === 'string') {
              if (m === 'split') {
                if (args.length === 0) {
                  const trimmed = receiver.trim();
                  return trimmed ? trimmed.split(/\s+/) : [];
                }
                if (typeof args[0] !== 'string' || args[0] === '') {
                  throw new PyError(`Dòng ${node.line + 1}: Dấu tách của split() phải là xâu không rỗng.`, node.line, 'ValueError');
                }
                return receiver.split(args[0]);
              }
              if (m === 'strip') return receiver.trim();
              if (m === 'lower') return receiver.toLowerCase();
              if (m === 'upper') return receiver.toUpperCase();
              if (m === 'count') {
                if (typeof args[0] !== 'string') throw new PyError(`Dòng ${node.line + 1}: count() cần một xâu ký tự.`, node.line, 'TypeError');
                const sub = args[0];
                if (!sub) return receiver.length + 1;
                let cnt = 0;
                let pos = 0;
                while ((pos = receiver.indexOf(sub, pos)) !== -1) {
                  cnt++;
                  pos += sub.length;
                }
                return cnt;
              }
            }
            throw new PyError(`Dòng ${node.line + 1}: Phương thức ".${m}()" không thuộc tập cú pháp tiểu học.`, node.line, 'AttributeError');
          }
          if (!callee || !callee.__builtin) {
            throw new PyError(`Dòng ${node.line + 1}: Không thể gọi hàm này (TypeError).`, node.line, 'TypeError');
          }
          switch (callee.__builtin) {
            case 'input': {
              if (args.length > 1) {
                throw new PyError(`Dòng ${node.line + 1}: input() nhận tối đa 1 chuỗi nhắc.`, node.line, 'TypeError');
              }
              if (inputCursor >= inputLines.length) {
                throw new PyError(
                  `Dòng ${node.line + 1}: Đã hết dữ liệu đầu vào (EOFError) — gọi input() nhiều hơn số dòng dữ liệu.`,
                  node.line,
                  'EOFError'
                );
              }
              return inputLines[inputCursor++];
            }
            case 'int': {
              if (args.length === 0) return 0;
              if (args.length !== 1) throw new PyError(`Dòng ${node.line + 1}: Hàm int() nhận 1 giá trị.`, node.line, 'TypeError');
              const v = args[0];
              if (typeof v === 'number') return Math.trunc(v);
              if (typeof v === 'boolean') return v ? 1 : 0;
              if (isPyFloat(v)) return Math.trunc(v.value);
              if (typeof v === 'string' && /^[+-]?\d+$/.test(v.trim())) {
                return parseInt(v.trim(), 10);
              }
              throw new PyError(`Dòng ${node.line + 1}: Không thể đổi "${formatPyVal(v)}" thành số nguyên (ValueError).`, node.line, 'ValueError');
            }
            case 'float': {
              if (args.length === 0) return pyFloat(0);
              if (args.length !== 1) throw new PyError(`Dòng ${node.line + 1}: Hàm float() nhận 1 giá trị.`, node.line, 'TypeError');
              const v = args[0];
              if (isPyNumeric(v)) return pyFloat(toJsNumber(v));
              if (typeof v === 'string' && /^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(v.trim())) {
                return pyFloat(parseFloat(v.trim()));
              }
              throw new PyError(`Dòng ${node.line + 1}: Không thể đổi "${formatPyVal(v)}" thành số thực (ValueError).`, node.line, 'ValueError');
            }
            case 'bool':
              return args.length ? pyTruthy(args[0]) : false;
            case 'str':
              return args.length ? formatPyVal(args[0]) : '';
            case 'len': {
              if (args.length !== 1) throw new PyError(`Dòng ${node.line + 1}: len() nhận đúng 1 giá trị.`, node.line, 'TypeError');
              const v = args[0];
              if (typeof v === 'string' || Array.isArray(v)) return v.length;
              if (isPyTuple(v)) return v.items.length;
              throw new PyError(`Dòng ${node.line + 1}: Hàm len() dùng cho xâu hoặc danh sách (TypeError).`, node.line, 'TypeError');
            }
            case 'abs': {
              if (args.length !== 1 || !isPyNumeric(args[0])) {
                throw new PyError(`Dòng ${node.line + 1}: Hàm abs() cần một số (TypeError).`, node.line, 'TypeError');
              }
              const res = Math.abs(toJsNumber(args[0]));
              return isPyFloat(args[0]) ? pyFloat(res) : res;
            }
            case 'max':
            case 'min': {
              const items = args.length === 1 && Array.isArray(args[0])
                ? args[0]
                : args.length === 1 && isPyTuple(args[0])
                ? args[0].items
                : args;
              if (!items.length) throw new PyError(`Dòng ${node.line + 1}: ${callee.__builtin}() không nhận tập rỗng.`, node.line, 'ValueError');
              let best = items[0];
              const op = callee.__builtin === 'max' ? '>' : '<';
              for (let k = 1; k < items.length; k++) {
                if (pyCompareOrder(items[k], best, op, node.line)) best = items[k];
              }
              return best;
            }
            case 'map': {
              if (args.length !== 2 || !args[0] || !args[0].__builtin || !Array.isArray(args[1])) {
                throw new PyError(`Dòng ${node.line + 1}: Dùng map(int, input().split()) để đọc nhiều số nguyên.`, node.line, 'TypeError');
              }
              if (args[0].__builtin === 'int') {
                return args[1].map((item) => {
                  const s = String(item).trim();
                  if (!/^[+-]?\d+$/.test(s)) {
                    throw new PyError(`Dòng ${node.line + 1}: "${item}" không phải số nguyên (ValueError).`, node.line, 'ValueError');
                  }
                  return parseInt(s, 10);
                });
              }
              if (args[0].__builtin === 'float') {
                return args[1].map((item) => {
                  const s = String(item).trim();
                  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(s)) {
                    throw new PyError(`Dòng ${node.line + 1}: "${item}" không phải số thực (ValueError).`, node.line, 'ValueError');
                  }
                  return pyFloat(parseFloat(s));
                });
              }
              if (args[0].__builtin === 'str') return args[1].map(formatPyVal);
              throw new PyError(`Dòng ${node.line + 1}: map() chỉ hỗ trợ int, float hoặc str.`, node.line, 'TypeError');
            }
            case 'range': {
              let start = 0, stop = 0, step = 1;
              if (args.length === 1) stop = args[0];
              else if (args.length === 2) [start, stop] = args;
              else if (args.length === 3) [start, stop, step] = args;
              else throw new PyError(`Dòng ${node.line + 1}: range() nhận từ 1 đến 3 số nguyên.`, node.line, 'TypeError');
              if (![start, stop, step].every((x) => typeof x === 'number' || typeof x === 'boolean')) {
                throw new PyError(`Dòng ${node.line + 1}: Tham số của range() phải là số nguyên (TypeError).`, node.line, 'TypeError');
              }
              start = toJsNumber(start);
              stop = toJsNumber(stop);
              step = toJsNumber(step);
              if (step === 0) throw new PyError(`Dòng ${node.line + 1}: Bước nhảy của range() không được bằng 0 (ValueError).`, node.line, 'ValueError');
              const seq = [];
              if (step > 0) {
                for (let x = start; x < stop; x += step) {
                  seq.push(x);
                  if (seq.length > LIMITS.MAX_LOOP_ITERS) {
                    throw new PyError(`Dòng ${node.line + 1}: range() vượt quá ${LIMITS.MAX_LOOP_ITERS} lượt an toàn.`, node.line, 'LimitError');
                  }
                }
              } else {
                for (let x = start; x > stop; x += step) {
                  seq.push(x);
                  if (seq.length > LIMITS.MAX_LOOP_ITERS) {
                    throw new PyError(`Dòng ${node.line + 1}: range() vượt quá ${LIMITS.MAX_LOOP_ITERS} lượt an toàn.`, node.line, 'LimitError');
                  }
                }
              }
              return seq;
            }
            case 'print': {
              const printed = args.map(formatPyVal).join(' ');
              stdout.push(printed);
              return { __printed: printed };
            }
            default:
              throw new PyError(`Dòng ${node.line + 1}: Hàm "${callee.__builtin}()" chưa hỗ trợ.`, node.line, 'NameError');
          }
        }
        default:
          throw new PyError(`Dòng ${node.line + 1}: Biểu thức chưa được hỗ trợ.`, node.line, 'SyntaxError');
      }
    }

    function execBlock(stmts) {
      for (const stmt of stmts) {
        const signal = execStmt(stmt);
        if (signal) return signal;
      }
      return null;
    }

    function execStmt(stmt) {
      checkBudget(stmt.line);
      const prevSnap = serializeState(env);

      switch (stmt.kind) {
        case 'Ctrl':
          if (stmt.op === 'pass') {
            record(stmt.line, 'Bỏ qua (pass)', prevSnap);
            return null;
          }
          record(stmt.line, stmt.op === 'break' ? 'Thoát vòng lặp' : 'Sang lượt lặp tiếp', prevSnap);
          return stmt.op;

        case 'Assign': {
          const val = evalExpr(stmt.value);
          if (stmt.targets.length > 1) {
            const seq = isPyTuple(val) ? val.items : Array.isArray(val) ? val : typeof val === 'string' ? [...val] : null;
            if (!seq || seq.length !== stmt.targets.length) {
              throw new PyError(
                `Dòng ${stmt.line + 1}: Cần đúng ${stmt.targets.length} giá trị để gán cho ${stmt.targets.join(', ')} (ValueError).`,
                stmt.line,
                'ValueError'
              );
            }
            stmt.targets.forEach((name, idx) => {
              env[name] = seq[idx];
            });
            const summary = stmt.targets.map((name) => `${name} = ${formatPyVal(env[name])}`).join(', ');
            record(stmt.line, `Gán ${summary}`, prevSnap);
          } else {
            const name = stmt.targets[0];
            if (stmt.op === '=') {
              env[name] = val;
            } else {
              if (!(name in env)) {
                throw new PyError(`Dòng ${stmt.line + 1}: Biến "${name}" chưa được khởi tạo (NameError).`, stmt.line, 'NameError');
              }
              const cur = env[name];
              const baseOp = stmt.op.slice(0, -1);
              if (baseOp === '+' && typeof cur === 'string' && typeof val === 'string') {
                const nextStr = cur + val;
                if (nextStr.length > LIMITS.MAX_STR_LEN) throw new PyError(`Dòng ${stmt.line + 1}: Xâu quá dài.`, stmt.line, 'LimitError');
                env[name] = nextStr;
              } else if (isPyNumeric(cur) && isPyNumeric(val)) {
                env[name] = applyNumericBinOp(baseOp, cur, val, stmt.line);
              } else {
                throw new PyError(`Dòng ${stmt.line + 1}: Không thể thực hiện "${stmt.op}" trên kiểu dữ liệu này (TypeError).`, stmt.line, 'TypeError');
              }
            }
            record(stmt.line, `Cập nhật ${name} = ${formatPyVal(env[name])}`, prevSnap);
          }
          return null;
        }

        case 'ExprStmt': {
          const res = evalExpr(stmt.expr);
          if (res && typeof res === 'object' && '__printed' in res) {
            record(stmt.line, `In ra dòng ${stdout.length}: ${res.__printed}`, prevSnap, res.__printed);
          } else {
            record(stmt.line, 'Thực hiện biểu thức', prevSnap);
          }
          return null;
        }

        case 'If': {
          let matched = false;
          for (const br of stmt.branches) {
            const cond = pyTruthy(evalExpr(br.test));
            record(br.line, `Kiểm tra điều kiện → ${cond ? 'Đúng' : 'Sai'}`, prevSnap);
            if (cond) {
              matched = true;
              const sig = execBlock(br.body);
              if (sig) return sig;
              break;
            }
          }
          if (!matched && stmt.elseBody.length > 0) {
            const sig = execBlock(stmt.elseBody);
            if (sig) return sig;
          }
          return null;
        }

        case 'For': {
          const iterable = evalExpr(stmt.iter);
          let items;
          if (typeof iterable === 'string') {
            items = [...iterable];
          } else if (Array.isArray(iterable)) {
            items = iterable;
          } else if (isPyTuple(iterable)) {
            items = iterable.items;
          } else {
            throw new PyError(`Dòng ${stmt.line + 1}: Không thể lặp trên giá trị này (TypeError).`, stmt.line, 'TypeError');
          }
          if (items.length === 0) {
            record(stmt.line, 'Vòng lặp 0 lượt (không chạy thân lặp)', prevSnap);
            return null;
          }
          for (let idx = 0; idx < items.length; idx++) {
            if (idx >= LIMITS.MAX_LOOP_ITERS) {
              throw new PyError(`Dòng ${stmt.line + 1}: Vòng lặp vượt quá ${LIMITS.MAX_LOOP_ITERS} lượt an toàn.`, stmt.line, 'LimitError');
            }
            const before = serializeState(env);
            env[stmt.target] = items[idx];
            record(stmt.line, `Lặp ${stmt.target} = ${formatPyVal(items[idx])}`, before);
            const sig = execBlock(stmt.body);
            if (sig === 'break') break;
          }
          return null;
        }

        case 'While': {
          let iters = 0;
          while (true) {
            checkBudget(stmt.line);
            const cond = pyTruthy(evalExpr(stmt.test));
            record(stmt.line, `Kiểm tra while → ${cond ? 'Tiếp tục' : 'Dừng'}`, serializeState(env));
            if (!cond) break;
            iters++;
            if (iters > LIMITS.MAX_LOOP_ITERS) {
              throw new PyError(`Dòng ${stmt.line + 1}: Vòng lặp while vượt quá ${LIMITS.MAX_LOOP_ITERS} lượt an toàn.`, stmt.line, 'LimitError');
            }
            const sig = execBlock(stmt.body);
            if (sig === 'break') break;
          }
          return null;
        }

        default:
          return null;
      }
    }

    try {
      execBlock(ast);
    } catch (err) {
      return {
        ok: false,
        error: err.message || 'Lỗi khi chạy chương trình Python.',
        errorLine: typeof err.line === 'number' ? err.line : 0,
        errorType: err.type || 'RuntimeError',
        trace,
        stdout,
        stdoutText: stdout.join('\n'),
        out: null
      };
    }

    const stdoutText = stdout.join('\n');
    let outVal = null;
    if (stdout.length === 1) {
      // Chỉ chuyển thành số nguyên khi chuỗi là định dạng số nguyên thuần (không phải "2.0" hay "True")
      outVal = /^-?\d+$/.test(stdout[0]) ? parseInt(stdout[0], 10) : stdout[0];
    } else if (stdout.length > 1) {
      // Giữ nguyên toàn bộ nhiều dòng để verifier so sánh đầy đủ và báo thừa dòng
      outVal = stdoutText;
    }

    return {
      ok: true,
      error: null,
      errorLine: -1,
      errorType: null,
      trace,
      stdout,
      stdoutText,
      out: outVal
    };
  }

  const api = { LIMITS, parse, run, formatPyVal };
  global.ThtLab = global.ThtLab || {};
  global.ThtLab.PythonVM = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
