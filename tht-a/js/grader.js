/* ===== Bộ chấm Python tự động bằng Pyodide (chạy cả file:// lẫn GitHub Pages) ===== */
(function (root, install) {
  root.THT_GRADER_SOURCE = '(' + install.toString() + ')(window);';
  if (!document.documentElement.hasAttribute('data-tht-student')) install(root);
})(window, function (global) {
  'use strict';

  const THTGrader = {
    state: 'idle', // idle | loading | ready | error
    mode: null,    // worker | main
    worker: null,
    mainPyodide: null,
    offlineCache: null, // { 'pyodide.js': Uint8Array, ... }
    statusListeners: [],
    pendingRun: null
  };

  function emitStatus(state, message) {
    THTGrader.state = state;
    THTGrader.statusListeners.forEach(function (fn) {
      try { fn(state, message); } catch (_) {}
    });
  }

  THTGrader.onStatus = function (fn) {
    THTGrader.statusListeners.push(fn);
  };

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const len = bin.length;
    const out = new Uint8Array(len);
    for (let i = 0; i < len; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function gunzipBytes(gzBytes) {
    if (typeof DecompressionStream === 'function') {
      const ds = new DecompressionStream('gzip');
      const writer = ds.writable.getWriter();
      writer.write(gzBytes);
      writer.close();
      const resp = new Response(ds.readable);
      return new Uint8Array(await resp.arrayBuffer());
    }
    throw new Error('Trình duyệt không hỗ trợ DecompressionStream để giải nén Pyodide offline.');
  }

  function loadScriptTag(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('Không tải được tệp: ' + src)); };
      document.head.appendChild(s);
    });
  }

  async function ensureOfflineFiles() {
    if (THTGrader.offlineCache) return THTGrader.offlineCache;
    if (!global.__PYODIDE_OFFLINE_GZ__) {
      emitStatus('loading', 'Đang nạp gói Python offline (lần đầu mất vài giây)...');
      await loadScriptTag('pyodide/pyodide-offline.js');
    }
    if (!global.__PYODIDE_OFFLINE_GZ__) {
      throw new Error('Không tìm thấy dữ liệu Pyodide offline trong pyodide/pyodide-offline.js');
    }
    emitStatus('loading', 'Đang giải nén bộ thực thi Python 3.12...');
    const gzMap = global.__PYODIDE_OFFLINE_GZ__;
    const names = Object.keys(gzMap);
    const out = {};
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      out[name] = await gunzipBytes(b64ToBytes(gzMap[name]));
    }
    THTGrader.offlineCache = out;
    return out;
  }

  const PYTHON_RUNNER_TEMPLATE = [
    'import io, sys, time, traceback',
    'def __tht_exec__(code_str, stdin_str, limit_sec):',
    '    old_in, old_out, old_err = sys.stdin, sys.stdout, sys.stderr',
    '    buf_out = io.StringIO()',
    '    buf_err = io.StringIO()',
    '    sys.stdin = io.StringIO(stdin_str)',
    '    sys.stdout = buf_out',
    '    sys.stderr = buf_err',
    '    t0 = time.perf_counter()',
    '    status = "OK"',
    '    err_msg = ""',
    '    deadline = t0 + limit_sec',
    '    steps = [0]',
    '    def _trace(frame, event, arg):',
    '        if event == "line":',
    '            steps[0] += 1',
    '            if (steps[0] & 255) == 0 and time.perf_counter() > deadline:',
    '                raise TimeoutError("Quá thời gian cho phép")',
    '        return _trace',
    '    ns = {"__name__": "__main__"}',
    '    try:',
    '        compiled = compile(code_str, "<hocsinh.py>", "exec")',
    '        if limit_sec > 0 and limit_sec < 100:',
    '            sys.settrace(_trace)',
    '        exec(compiled, ns, ns)',
    '    except TimeoutError as te:',
    '        status = "TLE"',
    '        err_msg = str(te)',
    '    except SystemExit:',
    '        pass',
    '    except Exception:',
    '        status = "RE"',
    '        err_msg = traceback.format_exc(limit=3)',
    '    finally:',
    '        sys.settrace(None)',
    '        elapsed_ms = int((time.perf_counter() - t0) * 1000)',
    '        sys.stdin, sys.stdout, sys.stderr = old_in, old_out, old_err',
    '    return {"status": status, "stdout": buf_out.getvalue(), "stderr": buf_err.getvalue(), "error": err_msg, "ms": elapsed_ms}'
  ].join('\n');

  function makeWorkerSource() {
    return '(' + function () {
      let pyodide = null;
      let memFiles = null;

      function installOfflineInterceptors(files) {
        memFiles = files;
        const origFetch = self.fetch ? self.fetch.bind(self) : null;
        self.fetch = function (input) {
          const url = typeof input === 'string' ? input : (input && input.url ? input.url : String(input));
          const clean = url.split('?')[0];
          const base = clean.substring(clean.lastIndexOf('/') + 1);
          if (memFiles && memFiles[base]) {
            let mime = 'application/octet-stream';
            if (base.endsWith('.wasm')) mime = 'application/wasm';
            else if (base.endsWith('.json')) mime = 'application/json';
            else if (base.endsWith('.js')) mime = 'application/javascript';
            else if (base.endsWith('.zip')) mime = 'application/zip';
            const bytes = memFiles[base];
            return Promise.resolve(new Response(bytes.slice().buffer, { status: 200, headers: { 'Content-Type': mime } }));
          }
          if (origFetch) return origFetch.apply(self, arguments);
          return Promise.reject(new Error('Không tìm thấy tệp offline: ' + url));
        };
        if (typeof WebAssembly !== 'undefined') {
          WebAssembly.instantiateStreaming = async function (respPromise, imports) {
            const resp = await respPromise;
            const buf = await resp.arrayBuffer();
            return WebAssembly.instantiate(buf, imports);
          };
        }
      }

      self.onmessage = async function (ev) {
        const msg = ev.data || {};
        if (msg.type === 'init') {
          try {
            if (msg.offlineFiles) {
              installOfflineInterceptors(msg.offlineFiles);
              const dec = new TextDecoder('utf-8');
              const pyJs = dec.decode(msg.offlineFiles['pyodide.js']);
              const asmJs = dec.decode(msg.offlineFiles['pyodide.asm.js']);
              (0, eval)(asmJs);
              (0, eval)(pyJs);
              pyodide = await self.loadPyodide({ indexURL: 'https://pyodide.local/' });
            } else {
              self.importScripts(msg.baseUrl + 'pyodide.js');
              pyodide = await self.loadPyodide({ indexURL: msg.baseUrl });
            }
            pyodide.runPython(msg.runnerSrc);
            self.postMessage({ type: 'ready' });
          } catch (err) {
            self.postMessage({ type: 'init-error', error: String(err && err.stack ? err.stack : err) });
          }
          return;
        }
        if (msg.type === 'run') {
          try {
            pyodide.globals.set('__tht_code__', msg.code);
            pyodide.globals.set('__tht_stdin__', msg.stdin);
            pyodide.globals.set('__tht_limit__', msg.traceLimitSec || 0);
            const resProxy = pyodide.runPython('__tht_exec__(__tht_code__, __tht_stdin__, __tht_limit__)');
            const res = resProxy.toJs({ dict_converter: Object.fromEntries });
            resProxy.destroy();
            self.postMessage({ type: 'result', id: msg.id, result: res });
          } catch (err) {
            self.postMessage({
              type: 'result',
              id: msg.id,
              result: { status: 'RE', stdout: '', stderr: '', error: String(err), ms: 0 }
            });
          }
        }
      };
    }.toString() + ')();';
  }

  function createWorkerInstance() {
    return new Promise(async function (resolve, reject) {
      try {
        const isFile = location.protocol === 'file:' || global.THT_STUDENT_ISOLATED === true;
        let offlineFiles = null;
        let baseUrl = null;
        if (isFile) {
          offlineFiles = await ensureOfflineFiles();
        } else {
          baseUrl = new URL('./pyodide/', location.href).href;
        }
        emitStatus('loading', 'Đang khởi động trình thông dịch Python...');
        const blob = new Blob([makeWorkerSource()], { type: 'application/javascript' });
        const blobUrl = URL.createObjectURL(blob);
        const w = new Worker(blobUrl);
        let settled = false;
        const bootTimer = setTimeout(function () {
          if (!settled) {
            settled = true;
            try { w.terminate(); } catch (_) {}
            URL.revokeObjectURL(blobUrl);
            reject(new Error('Khởi tạo Worker quá thời gian'));
          }
        }, 25000);

        w.onmessage = function (ev) {
          const msg = ev.data || {};
          if (!settled && msg.type === 'ready') {
            settled = true;
            clearTimeout(bootTimer);
            URL.revokeObjectURL(blobUrl);
            THTGrader.worker = w;
            THTGrader.mode = 'worker';
            emitStatus('ready', 'Pyodide (Python 3.12) sẵn sàng');
            resolve(w);
            return;
          }
          if (!settled && msg.type === 'init-error') {
            settled = true;
            clearTimeout(bootTimer);
            URL.revokeObjectURL(blobUrl);
            try { w.terminate(); } catch (_) {}
            reject(new Error(msg.error));
            return;
          }
          if (msg.type === 'result' && THTGrader.pendingRun && THTGrader.pendingRun.id === msg.id) {
            const p = THTGrader.pendingRun;
            THTGrader.pendingRun = null;
            clearTimeout(p.timer);
            p.resolve(msg.result);
          }
        };
        w.onerror = function (err) {
          if (!settled) {
            settled = true;
            clearTimeout(bootTimer);
            URL.revokeObjectURL(blobUrl);
            try { w.terminate(); } catch (_) {}
            reject(new Error(err && err.message ? err.message : 'Blob Worker bị chặn'));
          }
        };

        if (offlineFiles) {
          // Copy Uint8Arrays so cache stays reusable if worker is terminated on TLE
          const copyMap = {};
          Object.keys(offlineFiles).forEach(function (k) {
            copyMap[k] = offlineFiles[k].slice();
          });
          w.postMessage({ type: 'init', offlineFiles: copyMap, runnerSrc: PYTHON_RUNNER_TEMPLATE });
        } else {
          w.postMessage({ type: 'init', baseUrl: baseUrl, runnerSrc: PYTHON_RUNNER_TEMPLATE });
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  async function initMainThreadFallback() {
    emitStatus('loading', 'Đang khởi động Python trực tiếp trên trang...');
    const isFile = location.protocol === 'file:';
    if (isFile) {
      const files = await ensureOfflineFiles();
      const origFetch = global.fetch ? global.fetch.bind(global) : null;
      global.fetch = function (input) {
        const url = typeof input === 'string' ? input : (input && input.url ? input.url : String(input));
        const clean = url.split('?')[0];
        const base = clean.substring(clean.lastIndexOf('/') + 1);
        if (files[base]) {
          let mime = 'application/octet-stream';
          if (base.endsWith('.wasm')) mime = 'application/wasm';
          else if (base.endsWith('.json')) mime = 'application/json';
          else if (base.endsWith('.js')) mime = 'application/javascript';
          else if (base.endsWith('.zip')) mime = 'application/zip';
          return Promise.resolve(new Response(files[base].slice().buffer, { status: 200, headers: { 'Content-Type': mime } }));
        }
        return origFetch ? origFetch.apply(global, arguments) : Promise.reject(new Error('Offline fetch failed: ' + url));
      };
      if (typeof WebAssembly !== 'undefined') {
        WebAssembly.instantiateStreaming = async function (respPromise, imports) {
          const resp = await respPromise;
          return WebAssembly.instantiate(await resp.arrayBuffer(), imports);
        };
      }
      const dec = new TextDecoder('utf-8');
      if (typeof global._createPyodideModule !== 'function') {
        (0, eval)(dec.decode(files['pyodide.asm.js']));
      }
      if (typeof global.loadPyodide !== 'function') {
        (0, eval)(dec.decode(files['pyodide.js']));
      }
      THTGrader.mainPyodide = await global.loadPyodide({ indexURL: 'https://pyodide.local/' });
    } else {
      if (typeof global.loadPyodide !== 'function') {
        await loadScriptTag('pyodide/pyodide.js');
      }
      THTGrader.mainPyodide = await global.loadPyodide({ indexURL: './pyodide/' });
    }
    THTGrader.mainPyodide.runPython(PYTHON_RUNNER_TEMPLATE);
    THTGrader.mode = 'main';
    emitStatus('ready', 'Pyodide (Python 3.12 – chế độ trực tiếp) sẵn sàng');
  }

  THTGrader.init = async function () {
    if (THTGrader.state === 'ready' && (THTGrader.worker || THTGrader.mainPyodide)) {
      return;
    }
    try {
      await createWorkerInstance();
    } catch (workerErr) {
      // Mã học sinh chỉ chạy trong Worker của iframe cách ly; không hạ xuống luồng chính.
      if (global.THT_STUDENT_ISOLATED === true) throw workerErr;
      try {
        await initMainThreadFallback();
      } catch (mainErr) {
        emitStatus('error', 'Không khởi động được Python: ' + (mainErr.message || mainErr));
        throw mainErr;
      }
    }
  };

  let runSeq = 0;

  THTGrader.runOne = async function (code, stdinStr, timeLimitMs) {
    await THTGrader.init();
    const limitMs = Math.max(300, Number(timeLimitMs) || 1500);

    if (THTGrader.mode === 'worker') {
      if (!THTGrader.worker) {
        await createWorkerInstance();
      }
      return new Promise(function (resolve) {
        const id = ++runSeq;
        const timer = setTimeout(function () {
          if (THTGrader.pendingRun && THTGrader.pendingRun.id === id) {
            THTGrader.pendingRun = null;
            try { THTGrader.worker.terminate(); } catch (_) {}
            THTGrader.worker = null;
            THTGrader.state = 'idle';
            resolve({ status: 'TLE', stdout: '', stderr: '', error: 'Quá giới hạn thời gian (' + limitMs + ' ms)', ms: limitMs });
          }
        }, limitMs);
        THTGrader.pendingRun = { id: id, timer: timer, resolve: resolve };
        THTGrader.worker.postMessage({
          type: 'run',
          id: id,
          code: code,
          stdin: stdinStr,
          traceLimitSec: 0 // Worker handles hard timeout without trace overhead
        });
      });
    }

    // Main-thread fallback with Python trace watchdog
    const py = THTGrader.mainPyodide;
    py.globals.set('__tht_code__', code);
    py.globals.set('__tht_stdin__', stdinStr);
    py.globals.set('__tht_limit__', limitMs / 1000);
    const proxy = py.runPython('__tht_exec__(__tht_code__, __tht_stdin__, __tht_limit__)');
    const res = proxy.toJs({ dict_converter: Object.fromEntries });
    proxy.destroy();
    return res;
  };

  THTGrader.normalizeOutput = function (s) {
    return String(s == null ? '' : s)
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map(function (ln) { return ln.replace(/[ \t]+$/g, ''); })
      .join('\n')
      .replace(/\n+$/g, '');
  };

  THTGrader.gradeProblem = async function (problem, code, opts) {
    opts = opts || {};
    const timeLimitMs = opts.timeLimitMs || 1500;
    const totalPoints = opts.points != null ? opts.points : 10;
    if (typeof global.THT_ENSURE_PROBLEM_DETAIL === 'function') {
      await global.THT_ENSURE_PROBLEM_DETAIL(problem);
    }
    let tests;
    if (opts.onlyExamples) {
      tests = problem.examples.map(function (ex, idx) {
        return { input: ex.input, output: ex.output, subtest: 1, label: 'Ví dụ ' + (idx + 1) };
      });
    } else {
      const rawTests = Array.isArray(problem.tests) ? problem.tests : [];
      const matTests = (global.THTTestGen && typeof global.THTTestGen.materializeTests === 'function')
        ? await global.THTTestGen.materializeTests(rawTests)
        : rawTests;
      tests = matTests.map(function (t, idx) {
        return { input: t.input, output: t.output, subtest: t.subtest || (idx < 4 ? 1 : 2), label: 'Test ' + String(idx + 1).padStart(2, '0') };
      });
    }

    const results = [];
    for (let i = 0; i < tests.length; i++) {
      const t = tests[i];
      if (typeof opts.onProgress === 'function') {
        opts.onProgress(i + 1, tests.length);
      }
      const r = await (opts.run || THTGrader.runOne)(code, t.input + '\n', timeLimitMs);
      let verdict = r.status;
      if (verdict === 'OK') {
        const got = THTGrader.normalizeOutput(r.stdout);
        const exp = THTGrader.normalizeOutput(t.output);
        verdict = (got === exp) ? 'AC' : 'WA';
      }
      results.push({
        label: t.label,
        subtest: t.subtest,
        input: t.input,
        expected: t.output,
        actual: THTGrader.normalizeOutput(r.stdout),
        verdict: verdict,
        ms: r.ms,
        error: r.error || r.stderr || ''
      });
      opts.onTestDone?.(results.map(r=>r.verdict==='AC'),tests.length);
    }

    const s1Tests = results.filter(function (x) { return x.subtest === 1; });
    const s2Tests = results.filter(function (x) { return x.subtest === 2; });
    const s1Pass = s1Tests.filter(function (x) { return x.verdict === 'AC'; }).length;
    const s2Pass = s2Tests.filter(function (x) { return x.verdict === 'AC'; }).length;
    const passed = results.filter(function (x) { return x.verdict === 'AC'; }).length;

    let score = 0;
    if (opts.onlyExamples) {
      score = tests.length ? Math.round((passed / tests.length) * totalPoints * 100) / 100 : 0;
    } else {
      const s1Max = totalPoints * 0.4;
      const s2Max = totalPoints * 0.6;
      const s1Score = s1Tests.length ? (s1Pass / s1Tests.length) * s1Max : 0;
      const s2Score = s2Tests.length ? (s2Pass / s2Tests.length) * s2Max : 0;
      score = Math.round((s1Score + s2Score) * 100) / 100;
    }

    return {
      results: results,
      passed: passed,
      total: results.length,
      s1Pass: s1Pass,
      s1Total: s1Tests.length,
      s2Pass: s2Pass,
      s2Total: s2Tests.length,
      score: score,
      maxScore: totalPoints
    };
  };

  global.THTGrader = THTGrader;
});
