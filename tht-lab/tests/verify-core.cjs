#!/usr/bin/env node
/*
 * Bộ kiểm thử lõi & hồi quy độc lập — Xưởng Gỡ Lỗi Giai đoạn 3 (200 hồ sơ: SC01–SC100, PY01–PY100).
 * Kiểm tra:
 * 1. Đủ 200 mã không trùng (100 Scratch + 100 Python), mỗi kho 40 Dễ · 40 Trung bình · 20 Nâng cao.
 * 2. Đủ 10 lô × 20 bài, mỗi lô 10 Scratch + 10 Python đúng 4-4-2.
 * 3. 100 bài × 3 phương án × 4 ca = 1.200 tổ hợp deterministic, đúng 1 lời giải duy nhất, mã gốc luôn trượt.
 * 4. Đối chiếu 100% CPython thật (python3) trên toàn bộ 600 ca Python + lời giải thay thế + 8 ca ngữ nghĩa.
 * 5. Kiểm dữ liệu tự nhập hợp lệ + ngoài miền trên cả 100 bài và 18 ca chặn cú pháp/an toàn.
 */
'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const PythonVM = require('../core/python-vm.js');
const ScratchVM = require('../core/scratch-vm.js');
const Verifier = require('../core/verifier.js');

const Cases = Verifier.getAllCases();

let checks = 0;
const ck = (cond, msg) => {
  checks++;
  assert.ok(cond, msg);
};

// 1. Structural, ID uniqueness & per-batch 4-4-2 checks
const expectedCount=Number(process.env.EXPECTED_CASES||1000), perKind=expectedCount/2, batches=perKind/10;
ck(Cases.length === expectedCount, `Phải có đúng ${expectedCount} hồ sơ, hiện có ${Cases.length}`);
const ids = new Set(Cases.map((c) => c.id));
ck(ids.size === expectedCount, 'Mã ID phải không trùng');

for (let i = 1; i <= perKind; i++) {
  const num = String(i).padStart(2, '0');
  ck(ids.has('SC' + num), `Thiếu mã SC${num}`);
  ck(ids.has('PY' + num), `Thiếu mã PY${num}`);
}

for (const kind of ['Scratch', 'Python']) {
  const list = Cases.filter((c) => c.kind === kind);
  ck(list.length === perKind, `${kind} phải có ${perKind} bài`);
  ck(list.filter((c) => c.level === 'Dễ').length === perKind*.4, `${kind} phải có ${perKind*.4} bài Dễ`);
  ck(list.filter((c) => c.level === 'Trung bình').length === perKind*.4, `${kind} phải có ${perKind*.4} bài Trung bình`);
  ck(list.filter((c) => c.level === 'Nâng cao').length === perKind*.2, `${kind} phải có ${perKind*.2} bài Nâng cao`);

  // Check every 10-case batch (01-10, 11-20, 21-30, 31-40, 41-50) has exact 4-4-2
  for (let b = 0; b < batches; b++) {
    const start = b * 10 + 1;
    const end = (b + 1) * 10;
    const prefix = kind === 'Scratch' ? 'SC' : 'PY';
    const batch = [];
    for (let k = start; k <= end; k++) {
      batch.push(Verifier.getCaseById(prefix + String(k).padStart(2, '0')));
    }
    ck(batch.filter((c) => c.level === 'Dễ').length === 4, `Lô ${b + 1} ${kind} phải có 4 Dễ`);
    ck(batch.filter((c) => c.level === 'Trung bình').length === 4, `Lô ${b + 1} ${kind} phải có 4 Trung bình`);
    ck(batch.filter((c) => c.level === 'Nâng cao').length === 2, `Lô ${b + 1} ${kind} phải có 2 Nâng cao`);
  }
}

// Helper: execute a batch of Python snippets in real CPython 3 with isolated globals & stdin/stdout
function runCPythonBatch(jobs) {
  const pyRunner = `
import sys, json, io, contextlib
jobs = json.load(sys.stdin)
out = []
for j in jobs:
    buf_in = io.StringIO(j['input'])
    buf_out = io.StringIO()
    old_in = sys.stdin
    sys.stdin = buf_in
    ok = True
    err = ''
    try:
        with contextlib.redirect_stdout(buf_out):
            exec(compile(j['code'], '<case>', 'exec'), {})
    except Exception as e:
        ok = False
        err = type(e).__name__ + ': ' + str(e)
    finally:
        sys.stdin = old_in
    text = buf_out.getvalue().replace('\\r\\n', '\\n')
    if text.endswith('\\n'):
        text = text[:-1]
    out.append({'ok': ok, 'stdout': text, 'err': err})
json.dump(out, sys.stdout)
`;
  const res = spawnSync('python3', ['-c', pyRunner], {
    input: JSON.stringify(jobs),
    encoding: 'utf8',
    timeout: 15000,
    maxBuffer: 16 * 1024 * 1024
  });
  if (res.status !== 0) {
    throw new Error('CPython batch failed: ' + res.stderr);
  }
  return JSON.parse(res.stdout);
}

// 2. Verify all 100 cases:
//    - 84 single-bug cases: 3 guided options x 4 fixtures (exact 1 winning option, opt 0 fails)
//    - 16 new multi-bug boss cases (SC19/20/29/30/39/40/49/50, PY19/20/29/30/39/40/49/50):
//      4 states (raw 0/2, only-A 1/2, only-B 1/2, full A+B 2/2) x 4 fixtures + partial bugStatus proof!
const EXPECTED_MULTI_BOSSES = new Set([
  'SC19', 'SC20', 'SC29', 'SC30', 'SC39', 'SC40', 'SC49', 'SC50',
  'PY19', 'PY20', 'PY29', 'PY30', 'PY39', 'PY40', 'PY49', 'PY50'
]);
for(let i=59;i<=perKind;i+=10){for(let j=i;j<=i+1;j++)for(const prefix of ['SC','PY'])EXPECTED_MULTI_BOSSES.add(prefix+j);}

let totalRuns = 0;
let customRuns = 0;
let multiBossCount = 0;
const cpythonJobs = [];
const cpythonMeta = [];
const multiBossEvidence = [];

for (const c of Cases) {
  ck(c.tests.length === 4, `${c.id} phải có đủ 4 ca kiểm gốc`);
  ck(c.hints.length === 3, `${c.id} phải có 3 tầng gợi ý`);
  ck(c.reasons.length === 3 && c.reasons.filter((r) => r.correct).length === 1, `${c.id} phải có đúng 1 lý do đúng`);
  ck(c.prediction && c.prediction.choices.length === 3, `${c.id} phải có bước dự đoán`);

  const shouldBeMulti = EXPECTED_MULTI_BOSSES.has(c.id);
  ck(Boolean(c.multiBug) === shouldBeMulti, `${c.id} multiBug flag phải là ${shouldBeMulti}`);

  if (c.kind === 'Python') {
    ck(!/\b(import|sys|stdin|stdout)\b/.test(c.starterCode), `${c.id} starterCode không được dùng import/sys`);
    ck(!/\b(import|sys|stdin|stdout)\b/.test(c.solutionCode), `${c.id} solutionCode không được dùng import/sys`);
  } else {
    ck(c.palette.every((p) => !/lỗi/i.test(p.tag || '')), `${c.id} khay linh kiện không được lộ nhãn lỗi`);
  }

  let winningProg = null;

  if (c.multiBug) {
    multiBossCount++;
    ck(Array.isArray(c.bugs) && c.bugs.length === 2, `${c.id} phải có đúng 2 lỗi độc lập`);
    const targets = Verifier.getSuspectTargets(c);
    ck(targets.length === 2 && targets[0] !== targets[1], `${c.id} hai lỗi phải nằm tại 2 dòng/khối khác nhau`);
    for (const b of c.bugs) {
      ck(typeof b.hint === 'string' && b.hint.length > 10, `${c.id} lỗi ${b.id} phải có gợi ý riêng`);
      ck(Array.isArray(b.catchTests) && b.catchTests.length >= 1, `${c.id} lỗi ${b.id} phải có ca kiểm bắt lỗi riêng`);
    }

    const states = [
      { label: 'raw', prog: Verifier.getPartialFixProgram(c, []), expPass: false, expFixed: 0 },
      { label: 'onlyA', prog: Verifier.getPartialFixProgram(c, [c.bugs[0].id]), expPass: false, expFixed: 1 },
      { label: 'onlyB', prog: Verifier.getPartialFixProgram(c, [c.bugs[1].id]), expPass: false, expFixed: 1 },
      { label: 'both', prog: Verifier.getPartialFixProgram(c, c.bugs.map((b) => b.id)), expPass: true, expFixed: 2 }
    ];

    const ev = { id: c.id };
    for (const st of states) {
      const v = Verifier.verifyAll(c, st.prog);
      ck(v.allPass === st.expPass, `${c.id} [${st.label}] allPass phải là ${st.expPass} (nhận ${v.passedCount}/4)`);
      ck(v.bugStatus.isMultiBug && v.bugStatus.fixedCount === st.expFixed, `${c.id} [${st.label}] fixedCount phải là ${st.expFixed} (nhận ${v.bugStatus.fixedCount})`);
      if (st.label === 'onlyA' || st.label === 'onlyB') {
        ck(v.bugStatus.partial === true, `${c.id} [${st.label}] phải báo trạng thái partial=true`);
      }
      if (st.expPass) winningProg = st.prog;
      ev[st.label] = `${v.passedCount}/4`;

      for (let j = 0; j < c.tests.length; j++) {
        const [inp, exp] = c.tests[j];
        const r = v.results[j];
        ck(r.ok, `${c.id} [${st.label}] test=${j} phải chạy không lỗi: ${r.error}`);
        ck(exp === c.oracle(inp), `${c.id} test=${j} khớp oracle`);
        ck(r.expected === exp, `${c.id} expected`);
        ck(r.pass === (c.kind === "Python" ? r.stdout.length === 1 && r.stdout[0] === String(exp) : r.out === exp), `${c.id} pass flag`);
        ck(r.trace.length >= 2 && r.trace[0].line === -1, `${c.id} trace hợp lệ`);
        const maxLine = c.kind === 'Python'
          ? st.prog.split('\n').length
          : ScratchVM.flattenBlocks(st.prog).length;
        ck(r.trace.every((f) => f.line >= -1 && f.line < maxLine), `${c.id} line bounds`);
        const r2 = Verifier.runFixture(c, st.prog, j);
        ck(JSON.stringify(r2) === JSON.stringify(r), `${c.id} deterministic`);
        totalRuns++;

        if (c.kind === 'Python') {
          const inputStr = Array.isArray(inp) ? inp.join(' ') + '\n' : String(inp) + '\n';
          cpythonJobs.push({ code: st.prog, input: inputStr });
          cpythonMeta.push({ label: `${c.id} [${st.label}] test=${j}`, vmStdout: r.stdoutText });
        }
      }
    }
    const [bA, bB] = c.bugs;
    const onlyAProg = Verifier.getPartialFixProgram(c, [bA.id]);
    const onlyBProg = Verifier.getPartialFixProgram(c, [bB.id]);
    for (const tIdx of bA.catchTests) {
      ck(!Verifier.runFixture(c, onlyBProg, tIdx).pass, `${c.id} catchTest #${tIdx} của lỗi A phải bắt trượt khi chỉ sửa lỗi B`);
    }
    for (const tIdx of bB.catchTests) {
      ck(!Verifier.runFixture(c, onlyAProg, tIdx).pass, `${c.id} catchTest #${tIdx} của lỗi B phải bắt trượt khi chỉ sửa lỗi A`);
    }
    multiBossEvidence.push(ev);
  } else {
    const optPassFlags = [];
    for (let opt = 0; opt < 3; opt++) {
      const prog = Verifier.getGuidedProgram(c, opt);
      const v = Verifier.verifyAll(c, prog);
      optPassFlags.push(v.allPass);
      if (v.allPass) winningProg = prog;

      for (let j = 0; j < c.tests.length; j++) {
        const [inp, exp] = c.tests[j];
        const r = v.results[j];
        ck(r.ok, `${c.id} opt=${opt} test=${j} phải chạy không lỗi: ${r.error}`);
        ck(exp === c.oracle(inp), `${c.id} test=${j} khớp oracle (exp=${exp}, oracle=${c.oracle(inp)})`);
        ck(r.expected === exp, `${c.id} expected`);
        ck(r.pass === (c.kind === "Python" ? r.stdout.length === 1 && r.stdout[0] === String(exp) : r.out === exp), `${c.id} pass flag`);
        ck(r.trace.length >= 2 && r.trace[0].line === -1, `${c.id} trace khởi đầu hợp lệ`);
        const maxLine = c.kind === 'Python'
          ? prog.split('\n').length
          : ScratchVM.flattenBlocks(prog).length;
        ck(r.trace.every((f) => f.line >= -1 && f.line < maxLine), `${c.id} line bounds`);
        const r2 = Verifier.runFixture(c, prog, j);
        ck(JSON.stringify(r2) === JSON.stringify(r), `${c.id} deterministic`);
        totalRuns++;

        if (c.kind === 'Python') {
          const inputStr = Array.isArray(inp) ? inp.join(' ') + '\n' : String(inp) + '\n';
          cpythonJobs.push({ code: prog, input: inputStr });
          cpythonMeta.push({ label: `${c.id} opt=${opt} test=${j}`, vmStdout: r.stdoutText });
        }
      }
    }

    ck(optPassFlags.filter(Boolean).length === 1, `${c.id} phải có đúng 1 phương án đúng (got ${optPassFlags})`);
    ck(!optPassFlags[0], `${c.id} mã lỗi gốc (opt 0) không được đạt đủ 4/4 ca`);
  }

  // Verify custom input parser & oracle on winning program for all 100 cases
  const formattedSample = c.inputSpec.format(c.tests[0][0]);
  const cRes = Verifier.runCustom(c, winningProg, formattedSample);
  ck(cRes.valid && cRes.result.ok && cRes.result.pass, `${c.id} custom input "${formattedSample}" phải đạt oracle`);
  customRuns++;
}

ck(multiBossCount === EXPECTED_MULTI_BOSSES.size, `Phải có đúng ${EXPECTED_MULTI_BOSSES.size} bài Boss đa lỗi, hiện có ${multiBossCount}`);

// Run all Python case variants (single-bug + all 4 states of 8 multi-bug Python bosses) through real CPython 3
const pyBatchResults = runCPythonBatch(cpythonJobs);
for (let i = 0; i < pyBatchResults.length; i++) {
  const py = pyBatchResults[i];
  const meta = cpythonMeta[i];
  ck(py.ok, `${meta.label} CPython failed: ${py.err}`);
  ck(meta.vmStdout === py.stdout, `${meta.label}: PythonVM("${meta.vmStdout}") !== CPython("${py.stdout}")`);
}
const cpythonRuns = pyBatchResults.length;

// 3. Test alternative multi-line student Python edits against real CPython (including multi-bug bosses!)
const altStudentTests = [
  { id: 'PY02', code: 'n = int(input())\ntong = 0\ni = 1\nwhile i <= n:\n    tong += i\n    i += 1\nprint(tong)' },
  { id: 'PY04', code: "s = input()\ndem = 0\nfor c in s:\n    if c == 'A':\n        dem += 1\n    elif c == 'a':\n        dem += 1\nprint(dem)" },
  { id: 'PY06', code: 'a, b = map(int, input().split())\ncv = a + b + a + b\nprint(cv)' },
  { id: 'PY07', code: 'a, b = map(int, input().split())\nif a < b:\n    print(b)\nelse:\n    print(a)' },
  { id: 'PY20', code: "s = input()\ndem = 0\nfor c in s:\n    if c in 'aeiouAEIOU':\n        dem += 1\nprint(dem)" },
  { id: 'PY36', code: 'a, b = map(int, input().split())\nhop = a // b\nif a % b > 0:\n    hop += 1\nprint(hop)' },
  { id: 'PY42', code: 'a, b = map(int, input().split())\nif a >= b:\n    print(a - b)\nelse:\n    print(b - a)' },
  { id: 'PY50', code: 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:\n        tong += i\nprint(tong)' }
];

const altJobs = [];
const altMeta = [];
for (const alt of altStudentTests) {
  const c = Verifier.getCaseById(alt.id);
  const v = Verifier.verifyAll(c, alt.code);
  ck(v.allPass, `Alternative solution for ${alt.id} should pass all 4 tests`);
  if (c.multiBug) {
    ck(v.bugStatus.fixedCount === 2 && v.bugStatus.allFixed, `Alternative solution for multi-bug ${alt.id} must report 2/2 fixed`);
  }
  for (const [inp] of c.tests) {
    const vmRes = Verifier.runSingle(c, alt.code, inp);
    altJobs.push({ code: alt.code, input: (Array.isArray(inp) ? inp.join(' ') : String(inp)) + '\n' });
    altMeta.push({ label: `Alt ${alt.id}`, vmStdout: vmRes.stdoutText });
  }
}
const altPyRes = runCPythonBatch(altJobs);
altPyRes.forEach((py, i) => {
  ck(py.ok && altMeta[i].vmStdout === py.stdout, `${altMeta[i].label} mismatch: ${altMeta[i].vmStdout} vs ${py.stdout}`);
});

// 4. REGRESSION 1a: Full stdout comparison (extra print lines MUST FAIL)
const py01 = Verifier.getCaseById('PY01');
const vExtra1 = Verifier.verifyAll(py01, 'a, b = map(int, input().split())\nprint(999)\nprint(a + b)');
ck(!vExtra1.allPass && vExtra1.passedCount === 0, 'PY01 + print(999) trước đáp án PHẢI trượt cả 4 ca');
ck(vExtra1.results.every((r) => r.extraLines === true && r.stdout.length === 2), 'Phải gắn cờ extraLines=true');

const vExtra2 = Verifier.verifyAll(py01, 'a, b = map(int, input().split())\nprint(a + b)\nprint(a + b)');
ck(!vExtra2.allPass && vExtra2.results[0].extraLines === true, 'In lặp 2 lần đáp án PHẢI trượt');

const py50 = Verifier.getCaseById('PY50');
const vExtra50 = Verifier.verifyAll(py50, 'n = int(input())\ntong = 0\nfor i in range(1, n + 1):\n    if (i % 2 == 0 or i % 5 == 0) and i % 10 != 0:\n        tong = tong + i\nprint(999)\nprint(tong)');
ck(!vExtra50.allPass && vExtra50.results[0].extraLines === true && !vExtra50.bugStatus.partial, 'PY50 sửa đủ 2 lỗi nhưng in thừa print(999) PHẢI trượt với extraLines=true và partial=false');

// 5. REGRESSION 1b: CPython semantics parity
const semanticsParityCases = [
  { code: 'print(4 / 2)', input: '' },
  { code: 'print(1.5 + 2.5)', input: '' },
  { code: 'print(int(3.9), int(-3.9))', input: '' },
  { code: 'print(1 == True, 0 == False, 2 == True, 1 == 1.0, True + True, 1 == "1")', input: '' },
  { code: 'print(True < 2, False >= 0, True * 5)', input: '' },
  { code: 'print((-7) // 2, (-7) % 2, 7 // (-2), 7 % (-2))', input: '' },
  { code: 'print(2 ** -1, 3.0 // 2)', input: '' },
  { code: 'a = (1, 2)\nprint(a)', input: '' }
];
const semPyRes = runCPythonBatch(semanticsParityCases);
semanticsParityCases.forEach((sc, idx) => {
  const vmRes = PythonVM.run(sc.code, sc.input);
  ck(vmRes.ok && semPyRes[idx].ok, `Semantic case must succeed: ${sc.code}`);
  ck(vmRes.stdoutText === semPyRes[idx].stdout, `Parity mismatch for "${sc.code}": VM="${vmRes.stdoutText}" vs CPython="${semPyRes[idx].stdout}"`);
});

const vFloat = Verifier.verifyAll(py01, 'a, b = map(int, input().split())\nprint((a + b) / 1)');
ck(!vFloat.allPass && vFloat.results[0].stdoutText === '8.0', 'Float "8.0" không được tính đạt cho kết quả nguyên 8');

const py02 = Verifier.getCaseById('PY02');
const rBool = Verifier.runSingle(py02, 'n = int(input())\nprint(True)', 1, 1);
ck(!rBool.pass && rBool.stdoutText === 'True', 'In "True" không được tính đạt cho kết quả 1');

const vmEof = PythonVM.run('a = input()\nb = input()\nprint(a)', '3');
ck(!vmEof.ok && vmEof.errorType === 'EOFError', 'Gọi input() hết dòng phải báo EOFError');

const vmCmp = PythonVM.run('print("5" < 3)', '');
ck(!vmCmp.ok && vmCmp.errorType === 'TypeError', 'So sánh "5" < 3 phải báo TypeError');

// 6. Syntax errors & explicit rejection of unsupported subset constructs
const blockedOrErrorSamples = [
  'import sys\nprint(1)',
  'from os import path\nprint(1)',
  'x = sys.stdin.readline()',
  'eval("1+1")',
  'while True:\n    x = 1\nprint(1)',
  'for i in range(1, 5000):\n    x = i\nprint(x)',
  'a = 5 // 0\nprint(a)',
  'x = 07\nprint(x)',
  'if 1 = 1:\n    print(1)',
  'if :\n    print(1)',
  'break',
  'a = 1; b = 2; print(a)',
  'a = 3\nprint(f"{a}")',
  'print(1, end="")',
  'x = None\nprint(x)',
  'a = b = 1\nprint(a)',
  'True = 1\nprint(True)',
  'if True:\n    x = 1\n  x = 2\nprint(x)'
];
for (const bad of blockedOrErrorSamples) {
  const res = PythonVM.run(bad, '1');
  ck(!res.ok && typeof res.error === 'string' && res.error.length > 0, `Phải báo lỗi / từ chối an toàn: ${bad}`);
}

// 7. Out-of-range custom input rejections
const sc01 = Verifier.getCaseById('SC01');
ck(!Verifier.runCustom(sc01, Verifier.getGuidedProgram(sc01, 1), '999').valid, 'SC01 chặn 999 ngoài miền');
const py05 = Verifier.getCaseById('PY05');
ck(!Verifier.runCustom(py05, py05.solutionCode, '10 0').valid, 'PY05 chặn b = 0');
const py46 = Verifier.getCaseById('PY46');
ck(!Verifier.runCustom(py46, py46.solutionCode, '10 5').valid, 'PY46 chặn a > b');
const py41 = Verifier.getCaseById('PY41');
ck(!Verifier.runCustom(py41, py41.solutionCode, '3 4').valid, 'PY41 chặn tổng lẻ');

// 8. REGRESSION: Order-swap Scratch cases (SC28, SC36) fixed via moveBlockInList
const sc28 = Verifier.getCaseById('SC28');
const sc28Moved = ScratchVM.moveBlockInList(sc28.starterBlocks, 'b3', 1);
ck(sc28Moved.moved, 'SC28 phải đổi vị trí khối b3 xuống dưới b4 được');
const sc28Ver = Verifier.verifyAll(sc28, sc28Moved.blocks);
ck(sc28Ver.allPass, 'SC28 sau khi hoán đổi thứ tự b3/b4 phải đạt 4/4');
const sc28HatGuard = ScratchVM.moveBlockInList(sc28.starterBlocks, 'b2', -1);
ck(!sc28HatGuard.moved, 'Không được đẩy khối vượt lên trên khối mũ (hat)');

const sc36 = Verifier.getCaseById('SC36');
const sc36Moved = ScratchVM.moveBlockInList(sc36.starterBlocks, 'b5', 1);
ck(sc36Moved.moved, 'SC36 phải đổi vị trí khối b5 xuống dưới b6 trong vòng lặp');
const sc36Ver = Verifier.verifyAll(sc36, sc36Moved.blocks);
ck(sc36Ver.allPass, 'SC36 sau khi hoán đổi thứ tự b5/b6 phải đạt 4/4');

console.log(JSON.stringify({
  status: 'PASS',
  cases: Cases.length,
  multiBosses: multiBossCount,
  totalGuidedRuns: totalRuns,
  cpythonOracleRuns: cpythonRuns,
  altMultiLineCpythonRuns: altPyRes.length,
  semanticCpythonRuns: semanticsParityCases.length,
  customInputSampleRuns: customRuns,
  blockedOrErrorChecks: blockedOrErrorSamples.length,
  totalAssertions: checks,
  multiBossEvidence
}, null, 2));
