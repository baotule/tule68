/* ===== Lưu trữ bền vững bằng IndexedDB (ngân hàng JSON cỡ lớn) – luôn báo lỗi rõ ===== */
(function (global) {
  'use strict';

  const DB_NAME = (window.THTPreview?.key('THT_A1_BANK_DB') || 'THT_A1_BANK_DB');
  const DB_VER = 1;
  const STORE = 'kv';
  const KEY_CUSTOM = 'custom_bank_v1';

  const THTStorage = {};

  function openDB() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('Trình duyệt không hỗ trợ IndexedDB để lưu ngân hàng bài.'));
        return;
      }
      let req;
      try {
        req = indexedDB.open(DB_NAME, DB_VER);
      } catch (err) {
        reject(new Error('Không thể mở IndexedDB: ' + (err && err.message ? err.message : String(err))));
        return;
      }
      req.onupgradeneeded = function (ev) {
        const db = ev.target.result;
        if (!db.objectStoreNames.contains(STORE)) {
          db.createObjectStore(STORE);
        }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () {
        reject(new Error('Lỗi mở cơ sở dữ liệu IndexedDB: ' + (req.error ? req.error.message : 'không rõ')));
      };
    });
  }

  THTStorage.saveCustomBank = async function (problems) {
    const db = await openDB();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(problems, KEY_CUSTOM);
      tx.oncomplete = function () { db.close(); resolve(); };
      tx.onerror = function () {
        const msg = tx.error ? tx.error.message : 'Không ghi được vào IndexedDB';
        db.close();
        reject(new Error('Lỗi lưu ngân hàng vào IndexedDB: ' + msg));
      };
      tx.onabort = function () {
        const msg = tx.error ? tx.error.message : 'Giao dịch IndexedDB bị hủy (có thể hết dung lượng)';
        db.close();
        reject(new Error('Lỗi lưu ngân hàng: ' + msg));
      };
    });
  };

  THTStorage.loadCustomBank = async function () {
    const db = await openDB();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(KEY_CUSTOM);
      req.onsuccess = function () {
        const val = req.result;
        db.close();
        resolve(Array.isArray(val) ? val : []);
      };
      req.onerror = function () {
        const msg = req.error ? req.error.message : 'Không đọc được IndexedDB';
        db.close();
        reject(new Error('Lỗi đọc ngân hàng từ IndexedDB: ' + msg));
      };
    });
  };

  THTStorage.clearCustomBank = async function () {
    const db = await openDB();
    return new Promise(function (resolve, reject) {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(KEY_CUSTOM);
      tx.oncomplete = function () { db.close(); resolve(); };
      tx.onerror = function () {
        const msg = tx.error ? tx.error.message : 'Không xóa được dữ liệu';
        db.close();
        reject(new Error('Lỗi xóa ngân hàng tùy chỉnh: ' + msg));
      };
    });
  };

  global.THTStorage = THTStorage;
})(window);
