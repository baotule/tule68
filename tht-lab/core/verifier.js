/*
 * Xưởng Gỡ Lỗi — Bộ kiểm thử & Oracle tách biệt khỏi giao diện.
 * Hỗ trợ chạy cả mã Python nhiều dòng (qua PythonVM) và cây khối Scratch (qua ScratchVM),
 * so sánh toàn bộ đầu ra stdout (phát hiện thừa dòng in), kiểm thử 4 ca gốc,
 * tìm phản ví dụ làm lộ lỗi và kiểm thử dữ liệu tự nhập trong miền hợp lệ.
 */
(function (global) {
  'use strict';

  let cachedNodeCases = null;

  function getDeps() {
    if (typeof module !== 'undefined' && module.exports && (!global.ThtLab || !global.ThtLab.Cases)) {
      if (!cachedNodeCases) {
        require('../data/cases.js');
        require('../data/cases-scratch-extra.js');
        require('../data/cases-python-extra.js');
        require('../data/cases-stage3.js');
        require('../data/cases-stage4.js');
        require('../data/cases-stage5.js');
        require('../data/cases-stage6.js');
        require('../data/cases-stage7.js');
        require('../data/cases-stage8.js');
        require('../data/cases-stage9.js');
        require('../data/cases-stage10.js');
        require('../data/cases-stage11.js');
        cachedNodeCases = global.ThtLab.Cases;
      }
      return {
        PythonVM: (global.ThtLab && global.ThtLab.PythonVM) || require('./python-vm.js'),
        ScratchVM: (global.ThtLab && global.ThtLab.ScratchVM) || require('./scratch-vm.js'),
        Cases: cachedNodeCases
      };
    }
    return {
      PythonVM: global.ThtLab.PythonVM,
      ScratchVM: global.ThtLab.ScratchVM,
      Cases: global.ThtLab.Cases
    };
  }

  function getAllCases() {
    return getDeps().Cases;
  }

  function getCaseById(id) {
    const { Cases } = getDeps();
    return Cases.find((c) => c.id === id) || null;
  }

  function getStarterProgram(caseDef) {
    const { ScratchVM } = getDeps();
    if (caseDef.kind === 'Python') return caseDef.starterCode;
    return ScratchVM.cloneBlocks(caseDef.starterBlocks);
  }

  function getGuidedProgram(caseDef, optIndex) {
    const { ScratchVM } = getDeps();
    if (caseDef.kind === 'Python') {
      if (caseDef.multiBug && Array.isArray(caseDef.bugs)) {
        // Guided options for multi-bug: 0 = starter, 1 = fix A only, 2 = fix B only, 3 = fix A+B
        if (optIndex === 0) return caseDef.starterCode;
        if (optIndex === 1) return getPartialFixProgram(caseDef, [caseDef.bugs[0].id]);
        if (optIndex === 2) return getPartialFixProgram(caseDef, [caseDef.bugs[1].id]);
        if (optIndex === 3) return caseDef.solutionCode;
        throw new Error('Lựa chọn Python đa lỗi không hợp lệ');
      }
      const opt = caseDef.guidedOpts[optIndex];
      if (opt === undefined) throw new Error('Lựa chọn Python không hợp lệ');
      return caseDef.guidedTemplate(opt);
    }
    const base = ScratchVM.cloneBlocks(caseDef.starterBlocks);
    if (caseDef.multiBug && Array.isArray(caseDef.bugs)) {
      if (optIndex === 0) return base;
      if (optIndex === 1) return getPartialFixProgram(caseDef, [caseDef.bugs[0].id]);
      if (optIndex === 2) return getPartialFixProgram(caseDef, [caseDef.bugs[1].id]);
      if (optIndex === 3) return getPartialFixProgram(caseDef, caseDef.bugs.map((b) => b.id));
      throw new Error('Lựa chọn Scratch đa lỗi không hợp lệ');
    }
    if (caseDef.guidedSwaps) {
      const action = caseDef.guidedSwaps[optIndex];
      if (!action) throw new Error('Lựa chọn hoán đổi khối Scratch không hợp lệ');
      if (action.kind === 'none') return base;
      if (action.kind === 'swap') {
        return ScratchVM.moveBlockInList(base, action.blockId, action.delta).blocks;
      }
      if (action.kind === 'replace') {
        return ScratchVM.replaceBlockById(base, action.blockId, action.block).blocks;
      }
      return base;
    }
    if (caseDef.guidedBlocks) {
      const repl = caseDef.guidedBlocks[optIndex];
      if (!repl) throw new Error('Lựa chọn khối Scratch không hợp lệ');
      return ScratchVM.replaceBlockById(base, caseDef.suspectBlockId, repl).blocks;
    }
    const val = caseDef.guidedValues[optIndex];
    if (val === undefined) throw new Error('Giá trị khối Scratch không hợp lệ');
    return ScratchVM.updateBlockField(base, caseDef.suspectBlockId, caseDef.guidedField, val).blocks;
  }

  /* Tạo chương trình chỉ sửa một tập lỗi con bugIds (ví dụ ['A'], ['B'], ['A','B'] hoặc []) */
  function getPartialFixProgram(caseDef, bugIds = []) {
    const { ScratchVM } = getDeps();
    const idSet = new Set(bugIds);
    if (!caseDef.multiBug || !Array.isArray(caseDef.bugs)) {
      return getStarterProgram(caseDef);
    }
    if (caseDef.kind === 'Python') {
      let code = caseDef.starterCode;
      for (const bug of caseDef.bugs) {
        if (idSet.has(bug.id) && typeof bug.applyFix === 'function') {
          code = bug.applyFix(code);
        }
      }
      return code;
    }
    // Scratch
    let blocks = ScratchVM.cloneBlocks(caseDef.starterBlocks);
    for (const bug of caseDef.bugs) {
      if (!idSet.has(bug.id)) continue;
      if (bug.fixBlock) {
        blocks = ScratchVM.replaceBlockById(blocks, bug.blockId, bug.fixBlock).blocks;
      } else if (bug.fixSwap) {
        blocks = ScratchVM.moveBlockInList(blocks, bug.fixSwap.blockId, bug.fixSwap.delta).blocks;
      }
    }
    return blocks;
  }

  /* Chuẩn hóa danh sách dòng/khối nghi sai (tương thích cả đơn lỗi 20 bài cũ và đa lỗi boss) */
  function getSuspectTargets(caseDef) {
    if (caseDef.multiBug && Array.isArray(caseDef.bugs)) {
      return caseDef.kind === 'Python'
        ? caseDef.bugs.map((b) => b.line)
        : caseDef.bugs.map((b) => b.blockId);
    }
    return caseDef.kind === 'Python' ? [caseDef.suspectLine] : [caseDef.suspectBlockId];
  }

  /* Kiểm trạng thái từng lỗi riêng lẻ cho bài đa lỗi (không khóa cứng cách viết hợp lệ nếu đạt 4/4) */
  function inspectBugs(caseDef, program, verifyResult) {
    const { ScratchVM } = getDeps();
    if (!caseDef.multiBug || !Array.isArray(caseDef.bugs)) {
      return { isMultiBug: false, total: 1, fixedCount: verifyResult && verifyResult.allPass ? 1 : 0, items: [] };
    }
    const allPass = Boolean(verifyResult && verifyResult.allPass);
    const items = caseDef.bugs.map((bug) => {
      let fixed = allPass;
      if (!allPass) {
        if (typeof bug.detectFixed === 'function') {
          try {
            fixed = Boolean(bug.detectFixed(program, verifyResult, ScratchVM));
          } catch {
            fixed = false;
          }
        } else if (caseDef.kind === 'Scratch' && bug.blockId && bug.fixBlock) {
          const cur = ScratchVM.findBlockById(program, bug.blockId);
          const normCur = cur ? ScratchVM.formatBlockText(cur, 'n') : '';
          const normFix = ScratchVM.formatBlockText(bug.fixBlock, 'n');
          fixed = normCur === normFix;
        }
      }
      const catchPassed =
        verifyResult && Array.isArray(bug.catchTests) && bug.catchTests.length
          ? bug.catchTests.every((idx) => verifyResult.results[idx] && verifyResult.results[idx].pass)
          : allPass;
      return {
        id: bug.id,
        label: bug.label,
        hint: bug.hint,
        target: caseDef.kind === 'Python' ? bug.line : bug.blockId,
        catchTests: bug.catchTests || [],
        fixed,
        catchPassed
      };
    });
    const fixedCount = items.filter((it) => it.fixed).length;
    const hasExtraLines = Boolean(verifyResult && Array.isArray(verifyResult.results) && verifyResult.results.some((r) => r.extraLines));
    return {
      isMultiBug: true,
      total: items.length,
      fixedCount,
      allFixed: allPass,
      partial: !allPass && !hasExtraLines && fixedCount > 0 && fixedCount < items.length,
      items
    };
  }

  function runSingle(caseDef, program, input, expectedOverride) {
    const { PythonVM, ScratchVM } = getDeps();
    const expected = expectedOverride !== undefined ? expectedOverride : caseDef.oracle(input);
    const expectedStr = String(expected);

    if (caseDef.kind === 'Python') {
      const inputStr = Array.isArray(input) ? input.join(' ') : String(input);
      const res = PythonVM.run(program, inputStr);
      if (!res.ok) {
        return {
          ok: false,
          error: res.error,
          errorLine: res.errorLine,
          errorType: res.errorType,
          trace: res.trace,
          stdout: res.stdout || [],
          stdoutText: res.stdoutText || '',
          extraLines: false,
          out: null,
          expected,
          pass: false,
          input
        };
      }
      if (!res.stdout || res.stdout.length === 0) {
        return {
          ok: false,
          error: 'Chương trình chưa gọi lệnh print(...) để in kết quả.',
          errorLine: Math.max(0, String(program).split('\n').length - 1),
          errorType: 'OutputError',
          trace: res.trace,
          stdout: [],
          stdoutText: '',
          extraLines: false,
          out: null,
          expected,
          pass: false,
          input
        };
      }

      // So sánh toàn bộ đầu ra stdout (tất cả các dòng in), không chỉ dòng cuối!
      const extraLines = res.stdout.length > 1;
      const fullMatch = res.stdout.length === 1 && res.stdout[0] === expectedStr;
      const mismatchReason = extraLines
        ? `Thừa dòng đầu ra: chương trình in ${res.stdout.length} dòng (${res.stdout.join(' | ')}), nhưng chỉ cần in đúng 1 dòng (${expectedStr}).`
        : !fullMatch
        ? `Đầu ra "${res.stdoutText}" không khớp mong đợi "${expectedStr}".`
        : null;

      return {
        ok: true,
        error: null,
        errorLine: -1,
        errorType: null,
        trace: typeof expected==='string' ? res.trace.map(f=>({...f,out:f.stdout?.length===1?f.stdout[0]:f.out})) : res.trace,
        stdout: res.stdout,
        stdoutText: res.stdoutText,
        extraLines,
        mismatchReason,
        out: typeof expected==='string' && res.stdout.length===1 ? res.stdout[0] : res.out,
        expected,
        pass: fullMatch,
        input
      };
    }

    // Scratch
    const initEnv = typeof caseDef.initialEnv === 'function' ? caseDef.initialEnv(input) : {};
    const res = ScratchVM.run(program, input, initEnv);
    if (!res.ok) {
      return {
        ok: false,
        error: res.error,
        errorLine: res.errorLine,
        errorType: 'ScratchError',
        trace: res.trace,
        stdout: [],
        stdoutText: '',
        extraLines: false,
        out: null,
        expected,
        pass: false,
        input
      };
    }
    return {
      ok: true,
      error: null,
      errorLine: -1,
      errorType: null,
      trace: res.trace,
      stdout: [String(res.out)],
      stdoutText: String(res.out),
      extraLines: false,
      mismatchReason: res.out === expected ? null : `Kết quả ${res.out} không khớp mong đợi ${expected}.`,
      out: res.out,
      expected,
      pass: res.out === expected,
      input
    };
  }

  function runFixture(caseDef, program, fixtureIndex) {
    const t = caseDef.tests[fixtureIndex];
    if (!t) throw new Error('Chỉ số ca kiểm không hợp lệ');
    const [input, expected, tag] = t;
    const result = runSingle(caseDef, program, input, expected);
    result.fixtureIndex = fixtureIndex;
    result.tag = tag || '';
    return result;
  }

  function verifyAll(caseDef, program) {
    const results = caseDef.tests.map((_, idx) => runFixture(caseDef, program, idx));
    const passedCount = results.filter((r) => r.pass).length;
    const firstFail = results.find((r) => !r.pass) || null;
    const summary = {
      allPass: passedCount === results.length,
      passedCount,
      totalCount: results.length,
      results,
      counterexample: firstFail
    };
    summary.bugStatus = inspectBugs(caseDef, program, summary);
    return summary;
  }

  function runCustom(caseDef, program, rawInput) {
    const parsed = caseDef.inputSpec.parse(rawInput);
    if (!parsed.ok) {
      return { valid: false, error: parsed.error };
    }
    const expected = caseDef.oracle(parsed.value);
    const result = runSingle(caseDef, program, parsed.value, expected);
    return {
      valid: true,
      input: parsed.value,
      formattedInput: caseDef.inputSpec.format(parsed.value),
      result
    };
  }

  const api = {
    getAllCases,
    getCaseById,
    getStarterProgram,
    getGuidedProgram,
    getPartialFixProgram,
    getSuspectTargets,
    inspectBugs,
    runSingle,
    runFixture,
    verifyAll,
    runCustom
  };
  global.ThtLab = global.ThtLab || {};
  global.ThtLab.Verifier = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
