/* ===== Song ngữ VI / EN cho ứng dụng Soạn đề Tin học trẻ Bảng D1 ===== */
(function (global) {
  'use strict';

  const LS_LANG = 'tht-d1-lang';

  const DICT = {
    vi: {
      pageTitle: 'Soạn Đề Tin Học Trẻ Bảng D1 – Trường Tiểu học Huỳnh Ngọc Huệ',
      offlinePill: 'Chạy hoàn toàn trên máy, không cần mạng',
      badge: 'Hội thi Tin học trẻ · Bảng D1 · Sản phẩm sáng tạo',
      heroTitle1: 'Soạn Đề Thi',
      heroTitle2Prefix: 'Tin Học Trẻ Bảng',
      heroDesc: 'Ngân hàng 500 kịch bản sáng tạo thuộc 10 chủ đề (gồm 350 đề dài 2–4 trang A4) theo 3 mức độ kèm 1.116 hình minh họa, tự biên tập đề thi 60 phút, sinh tệp .sb3/.sprite3 khởi đầu cùng đáp án mẫu và xuất Word/PDF chuẩn in A4 ngay trên máy.',
      authorLabel: 'Tác giả:',
      authorName: 'Lê Bảo Tú',
      roleLabel: 'Chức vụ:',
      roleName: 'Giáo viên Tin học',
      btnStart: 'Vào soạn đề ngay',
      btnPublicBank: 'Xem đề mẫu công khai',
      quickLabel: 'Soạn nhanh:',
      quickRandom: 'Ngẫu nhiên 1 đề',
      quickEasy: 'Mức Dễ',
      quickMedium: 'Mức Trung bình',
      quickHard: 'Mức Nâng cao',
      statBank: 'Kịch bản D1',
      statLevels: 'Hình minh họa',
      statOffline: 'Chạy ngoại tuyến',
      topbarTitle: 'Soạn đề Tin học trẻ Bảng D1',
      topbarSub: 'Sản phẩm sáng tạo · 60 phút · Thang 10 điểm',
      tabCompose: 'Soạn đề',
      tabBank: 'Ngân hàng đề',
      tabPreview: 'Xem đề thi',
      tabAnswer: 'Đáp án & Chấm',
      tabHistory: 'Lịch sử đề',
      tabAbout: 'Giới thiệu',
      themeAuto: 'Chế độ giao diện: Tự động (theo hệ thống)',
      themeLight: 'Chế độ giao diện: Sáng',
      themeDark: 'Chế độ giao diện: Tối',
      lockLocked: 'Mở khóa bằng mã PIN',
      lockUnlocked: 'Đã mở khóa — bấm để khóa lại',
      pinTitle: 'Nhập mã PIN giáo viên',
      pinSub: 'Mã PIN bảo vệ chức năng soạn đề, xem đáp án và lịch sử đề thi.',
      pinPlaceholder: 'Nhập mã PIN',
      pinSubmit: 'Mở khóa',
      pinClose: 'Đóng',
      pinWrong: 'Mã PIN chưa đúng. Còn {0} lần thử.',
      pinLocked: 'Nhập sai quá nhiều lần. Vui lòng thử lại sau {0} giây.',
      levelEasy: 'Dễ',
      levelMedium: 'Trung bình',
      levelHard: 'Nâng cao',
      allLevels: 'Tất cả mức độ',
      allTopics: 'Tất cả chủ đề',
      aboutTitle: 'Giới thiệu & Giấy phép và ghi công',
      licenseBtn: 'Giấy phép và ghi công'
    },
    en: {
      pageTitle: 'Young Informatics Contest Division D1 Exam Builder – Huynh Ngoc Hue Primary School',
      offlinePill: 'Runs 100% offline on this computer',
      badge: 'Young Informatics Contest · Division D1 · Creative Projects',
      heroTitle1: 'Exam Builder',
      heroTitle2Prefix: 'Division',
      heroDesc: 'A bank of 500 creative scenarios across 10 topics (including 350 full 2–4 page A4 exams) and 3 levels with 1,116 illustrations. Customize 60-minute exams, generate starter .sb3/.sprite3 and sample solutions, and export print-ready A4 Word/PDF offline.',
      authorLabel: 'Author:',
      authorName: 'Lê Bảo Tú',
      roleLabel: 'Position:',
      roleName: 'Informatics Teacher',
      btnStart: 'Start composing',
      btnPublicBank: 'Browse sample exams',
      quickLabel: 'Quick compose:',
      quickRandom: 'Random exam',
      quickEasy: 'Easy level',
      quickMedium: 'Medium level',
      quickHard: 'Advanced level',
      statBank: 'D1 Scenarios',
      statLevels: 'Illustrations',
      statOffline: '100% Offline',
      topbarTitle: 'Division D1 Exam Builder',
      topbarSub: 'Creative Projects · 60 min · 10-point scale',
      tabCompose: 'Compose',
      tabBank: 'Exam Bank',
      tabPreview: 'Exam Paper',
      tabAnswer: 'Answer & Rubric',
      tabHistory: 'History',
      tabAbout: 'About',
      themeAuto: 'Theme: Auto (follow system)',
      themeLight: 'Theme: Light',
      themeDark: 'Theme: Dark',
      lockLocked: 'Unlock with PIN',
      lockUnlocked: 'Unlocked — click to lock',
      pinTitle: 'Enter Teacher PIN',
      pinSub: 'PIN protects exam composing, answer keys, and exam history.',
      pinPlaceholder: 'Enter PIN',
      pinSubmit: 'Unlock',
      pinClose: 'Close',
      pinWrong: 'Incorrect PIN. {0} attempt(s) remaining.',
      pinLocked: 'Too many failed attempts. Please try again in {0}s.',
      levelEasy: 'Easy',
      levelMedium: 'Medium',
      levelHard: 'Advanced',
      allLevels: 'All levels',
      allTopics: 'All topics',
      aboutTitle: 'About & License and Attribution',
      licenseBtn: 'License & Attribution'
    }
  };

  const TOPIC_EN = {
    'Học tập & Đố vui': 'Learning & Quizzes',
    'Môi trường & Thiên nhiên': 'Environment & Nature',
    'An toàn & Kỹ năng sống': 'Safety & Life Skills',
    'Khoa học & Vũ trụ': 'Science & Space',
    'Nghệ thuật & Âm nhạc': 'Arts & Music',
    'Thể thao & Khám phá': 'Sports & Exploration',
    'Nhịp sống trường em': 'School Life',
    'Sách & Truyện tương tác': 'Interactive Books & Stories',
    'Văn hóa & Quê hương Đà Nẵng': 'Da Nang Culture & Heritage',
    'Thiết kế cho mọi người': 'Design for Everyone'
  };

  function topicLabel(topicVi) {
    if (currentLang === 'en' && TOPIC_EN[topicVi]) return TOPIC_EN[topicVi];
    return topicVi;
  }

  function levelLabel(lv) {
    if (lv === 'easy') return t('levelEasy');
    if (lv === 'medium') return t('levelMedium');
    if (lv === 'hard') return t('levelHard');
    return lv;
  }

  let currentLang = 'vi';
  try {
    const saved = localStorage.getItem(LS_LANG);
    if (saved === 'en' || saved === 'vi') currentLang = saved;
  } catch (_) {}

  function t(key) {
    const table = DICT[currentLang] || DICT.vi;
    let str = table[key] != null ? table[key] : (DICT.vi[key] != null ? DICT.vi[key] : key);
    for (let i = 1; i < arguments.length; i++) {
      str = str.replace('{' + (i - 1) + '}', String(arguments[i]));
    }
    return str;
  }

  function applyDom() {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = currentLang;
    document.title = t('pageTitle');
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('.btn-lang-code').forEach(function (el) {
      el.textContent = currentLang.toUpperCase();
    });
  }

  function setLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'vi';
    try { localStorage.setItem(LS_LANG, currentLang); } catch (_) {}
    applyDom();
  }

  function toggleLang() {
    setLang(currentLang === 'vi' ? 'en' : 'vi');
    return currentLang;
  }

  global.D1I18n = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    toggleLang: toggleLang,
    t: t,
    topicLabel: topicLabel,
    levelLabel: levelLabel,
    applyDom: applyDom
  };
})(typeof window !== 'undefined' ? window : globalThis);
