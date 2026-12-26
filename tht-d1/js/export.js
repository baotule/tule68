/* ===== Xuất đề thi & đáp án Bảng D1: HTML A4, Word (.docx kèm 2 hình minh họa), PDF (.pdf), và gói trọn bộ (.zip) =====
 * Tiêu chuẩn bản in: khổ A4, không chữ gradient, không độ trong suốt, không bóng mờ.
 */
(function (global) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function xmlEsc(s) {
    return esc(s).replace(/'/g, '&apos;');
  }

  function fmtPt(n) {
    const v = Math.round(Number(n || 0) * 100) / 100;
    return v.toFixed(v % 1 === 0 ? 1 : (Math.round(v * 10) === v * 10 ? 1 : 2)).replace('.', ',');
  }

  function slugFile(s) {
    return String(s || 'D1')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[đĐ]/g, 'D')
      .replace(/[^a-zA-Z0-9_-]+/g, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 48) || 'D1';
  }

  function sumRubric(exam) {
    return (exam.rubric || []).reduce(function (acc, r) { return acc + Number(r.maxPoints || 0); }, 0);
  }

  function hasMidIllustration(exam) {
    return !!(exam && ((exam.illustrations && exam.illustrations.mid) || (exam.format === 'long' && exam.level === 'hard')));
  }

  function getIllustrationSvgs(exam) {
    if (global.D1Illust) {
      const withMid = hasMidIllustration(exam);
      return {
        startSvg: global.D1Illust.renderStartSvg(exam),
        midSvg: withMid && typeof global.D1Illust.renderMidSvg === 'function' ? global.D1Illust.renderMidSvg(exam) : null,
        endSvg: global.D1Illust.renderEndSvg(exam),
        startCaption: (exam.illustrations && exam.illustrations.startCaption) || 'Hình 1. Cảnh bắt đầu',
        midCaption: (exam.illustrations && exam.illustrations.midCaption) || 'Hình 2. Bước xử lý giữa (Cấp độ 2 & nhân bản)',
        endCaption: (exam.illustrations && exam.illustrations.endCaption) || (withMid ? 'Hình 3. Kết quả mong đợi' : 'Hình 2. Kết quả mong đợi')
      };
    }
    return null;
  }

  const DEFAULT_UNIT = 'Trường Tiểu học Huỳnh Ngọc Huệ';
  const DEFAULT_CONTEST = 'Hội thi Tin học trẻ';

  function unitName(exam) {
    // An explicitly empty field means the organiser chose not to print a unit.
    return typeof exam.unitName === 'string' ? exam.unitName.trim() : DEFAULT_UNIT;
  }

  function headingLines(exam) {
    return [unitName(exam), String(exam.contestName || '').trim() || DEFAULT_CONTEST,
      'NĂM HỌC ' + (String(exam.year || '').trim() || '2026-2027')].filter(Boolean).map(function (line) { return line.toLocaleUpperCase('vi-VN'); });
  }

  function headingLeftHtml(exam) {
    return headingLines(exam).map(function (line) { return '<b>' + esc(line) + '</b>'; }).join('') +
      '<div class="ep-top-line"></div>';
  }

  function headerMetaText(exam) {
    return 'Mã đề: ' + (exam.code || 'D1-001') + ' · Chủ đề: ' + (exam.topic || '');
  }

  function headerMetaHtml(exam) {
    return '<div class="ep-exam-sub">Mã đề: <b>' + esc(exam.code || 'D1-001') +
      '</b> · Chủ đề: <b>' + esc(exam.topic || '') + '</b></div>';
  }

  function examFooterHtml(exam, suffix) {
    const unit = unitName(exam);
    return '<div class="ep-foot-note"><span>' + (unit ? esc(unit) + ' · ' : '') +
      'Đề thi Bảng D1' + suffix + '</span><span>Mã đề: ' + esc(exam.code || 'D1-001') + '</span></div>';
  }

  /* ===== 1. DÀN TRANG XEM TRƯỚC & IN A4 (HTML KÈM 2–3 HÌNH MINH HỌA SVG) ===== */
  function renderExamPaperHtml(exam) {
    const totalPts = fmtPt(sumRubric(exam));
    const isLong = exam.format === 'long';
    const sprite3List = (exam.sprites || []).filter(function (s) { return s.needSprite3; });
    const spritesLine = (exam.sprites || []).map(function (s) {
      return '<b>' + esc(s.name) + '</b> (' + esc(s.role || 'nhân vật') + ')';
    }).join('; ');
    const backdropsLine = (exam.backdrops || []).map(function (b) { return esc(b.name); }).join(', ');

    const ill = getIllustrationSvgs(exam);
    let illustHtml = '';
    if (ill) {
      if (ill.midSvg) {
        illustHtml =
          '<div class="ep-illust-grid ep-illust-3">' +
            '<figure class="ep-illust-fig">' +
              '<div class="ep-illust-frame">' + ill.startSvg + '</div>' +
              '<figcaption>' + esc(ill.startCaption) + '</figcaption>' +
            '</figure>' +
            '<figure class="ep-illust-fig">' +
              '<div class="ep-illust-frame">' + ill.midSvg + '</div>' +
              '<figcaption>' + esc(ill.midCaption) + '</figcaption>' +
            '</figure>' +
            '<figure class="ep-illust-fig">' +
              '<div class="ep-illust-frame">' + ill.endSvg + '</div>' +
              '<figcaption>' + esc(ill.endCaption) + '</figcaption>' +
            '</figure>' +
          '</div>';
      } else {
        illustHtml =
          '<div class="ep-illust-grid">' +
            '<figure class="ep-illust-fig">' +
              '<div class="ep-illust-frame">' + ill.startSvg + '</div>' +
              '<figcaption>' + esc(ill.startCaption) + '</figcaption>' +
            '</figure>' +
            '<figure class="ep-illust-fig">' +
              '<div class="ep-illust-frame">' + ill.endSvg + '</div>' +
              '<figcaption>' + esc(ill.endCaption) + '</figcaption>' +
            '</figure>' +
          '</div>';
      }
    }

    const headerAndMeta = '' +
      '<div class="ep-top">' +
        '<div class="ep-top-left">' +
          headingLeftHtml(exam) +
        '</div>' +
        '<div class="ep-top-right">' +
          '<b>CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</b>' +
          '<b>Độc lập - Tự do - Hạnh phúc</b>' +
          '<div class="ep-top-line"></div>' +
        '</div>' +
      '</div>' +

      '<div class="ep-exam-title">ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC</div>' +
      headerMetaHtml(exam) +

      '<div class="ep-student-box">' +
        'Họ và tên thí sinh: ....................................................................... Lớp: ................<br>' +
        'Số báo danh: ............................... Phòng thi: .................... Ngày thi: ....../....../...........<br>' +
        'Thời gian làm bài: <b>' + esc(exam.duration || 60) + ' phút</b> (không kể thời gian phát đề và sao chép tài nguyên)' +
      '</div>' +

      '<table class="ep-table">' +
        '<thead><tr><th style="width:9%">TT</th><th style="width:45%">Tên sản phẩm</th><th style="width:20%">Tệp kết quả</th><th style="width:14%">Chủ đề</th><th style="width:12%">Điểm</th></tr></thead>' +
        '<tbody><tr>' +
          '<td class="ep-center">1</td>' +
          '<td><b>' + esc(exam.title) + '</b></td>' +
          '<td class="ep-center"><code>' + esc(exam.submitFile || 'D1.sb3') + '</code></td>' +
          '<td class="ep-center">' + esc(exam.topic || '') + '</td>' +
          '<td class="ep-center"><b>' + totalPts + '</b></td>' +
        '</tr></tbody>' +
      '</table>';

    if (!isLong) {
      return headerAndMeta +
        '<div class="ep-sec-title">I. Giới thiệu kịch bản và hình minh họa sản phẩm</div>' +
        '<p class="ep-p">' + esc(exam.story) + '</p>' +
        '<p class="ep-p"><b>Phông nền sân khấu:</b> ' + backdropsLine + '.</p>' +
        '<p class="ep-p"><b>Các nhân vật sử dụng:</b> ' + spritesLine + '.</p>' +
        '<p class="ep-p"><b>Tài nguyên cấp kèm:</b> Tệp dự án khởi đầu <code>' + esc(slugFile(exam.code) + '_khoi_dau.sb3') + '</code> đã bố trí sẵn sân khấu và nhân vật' +
          (sprite3List.length ? ' cùng các tệp nhân vật rời <code>.sprite3</code> (' + sprite3List.map(function (s) { return esc(s.name); }).join(', ') + ') để em chủ động nạp vào dự án.' : '.') +
        '</p>' +
        illustHtml +

        '<div class="ep-sec-title">II. Phần 1 – Kịch bản cơ bản (Bắt buộc)</div>' +
        '<ol class="ep-list">' +
          (exam.part1 || []).map(function (req) { return '<li>' + esc(req) + '</li>'; }).join('') +
        '</ol>' +

        '<div class="ep-sec-title">III. Phần 2 – Mở rộng sáng tạo</div>' +
        '<p class="ep-p">Sau khi hoàn thành tốt Phần 1, em có thể sáng tạo thêm các tính năng sau (hoặc ý tưởng giáo dục phù hợp của riêng em):</p>' +
        '<ul class="ep-list">' +
          (exam.part2 || []).map(function (ext) { return '<li>' + esc(ext) + '</li>'; }).join('') +
        '</ul>' +

        '<div class="ep-sec-title">IV. Quy định nộp bài</div>' +
        '<p class="ep-p">- Em lập trình trên phần mềm lập trình kéo thả Scratch 3, chạy thử kỹ để chương trình hoạt động ổn định, không lỗi khối lệnh.</p>' +
        '<p class="ep-p">- Lưu bài thi với đúng tên tệp <b>' + esc(exam.submitFile || 'D1.sb3') + '</b> vào thư mục theo hướng dẫn của giám thị.</p>' +

        '<div class="ep-end">----- HẾT -----</div>' +
        examFooterHtml(exam, '');
    }

    // Đề dài đầy đủ 8 phần (2–4 trang A4)
    const castRows = (exam.sprites || []).map(function (s, idx) {
      return '<tr>' +
        '<td class="ep-center">' + (idx + 1) + '</td>' +
        '<td><b>' + esc(s.name) + '</b><br><span style="font-size:10.5pt">(Nhân vật)</span></td>' +
        '<td>' + esc(s.role || '') + '</td>' +
        '<td>' + esc(s.initialPos || ('Tọa độ x = ' + (s.x || 0) + ', y = ' + (s.y || 0) + '; kích thước ' + (s.size || 80) + '%')) + '</td>' +
      '</tr>';
    }).concat((exam.backdrops || []).map(function (b, idx) {
      return '<tr>' +
        '<td class="ep-center">' + ((exam.sprites || []).length + idx + 1) + '</td>' +
        '<td><b>' + esc(b.name) + '</b><br><span style="font-size:10.5pt">(Phông nền)</span></td>' +
        '<td>' + esc(b.role || 'Phông nền sân khấu') + '</td>' +
        '<td>' + (idx === 0 ? 'Hiển thị đầu tiên khi bấm lá cờ xanh' : 'Chuyển cảnh tự động theo tiến trình kịch bản') + '</td>' +
      '</tr>';
    })).join('');

    const rubricRows = (exam.rubric || []).map(function (r, idx) {
      return '<tr><td class="ep-center">' + (idx + 1) + '</td><td>' + esc(r.criteria) + '</td><td class="ep-center"><b>' + fmtPt(r.maxPoints) + '</b></td></tr>';
    }).join('');

    const subNotes = (exam.submissionNotes && exam.submissionNotes.length) ? exam.submissionNotes : [
      'Lưu bài thi với đúng tên tệp ' + (exam.submitFile || 'D1.sb3') + ' vào thư mục quy định trên máy tính.',
      'Học sinh không tự chép bài ra USB, thầy chép giúp.'
    ];

    return '<div class="ep-long-sheet">' + headerAndMeta +
      '<div class="ep-sec-title">I. Câu chuyện mở đầu và hình minh họa sản phẩm</div>' +
      '<p class="ep-p">' + esc(exam.story) + '</p>' +
      '<p class="ep-p"><b>Tài nguyên cấp kèm:</b> Tệp dự án khởi đầu <code>' + esc(slugFile(exam.code) + '_khoi_dau.sb3') + '</code> đã bố trí sẵn sân khấu và nhân vật' +
        (sprite3List.length ? ' cùng các tệp nhân vật rời <code>.sprite3</code> (' + sprite3List.map(function (s) { return esc(s.name); }).join(', ') + ') để em chủ động nạp vào dự án.' : '.') +
      '</p>' +
      illustHtml +

      '<div class="ep-sec-title">II. Bảng nhân vật và phông nền</div>' +
      '<table class="ep-table">' +
        '<thead><tr><th style="width:7%">TT</th><th style="width:24%">Tên nhân vật / Phông nền</th><th style="width:37%">Vai trò trong kịch bản</th><th style="width:32%">Vị trí ban đầu &amp; trạng thái</th></tr></thead>' +
        '<tbody>' + castRows + '</tbody>' +
      '</table>' +

      '<div class="ep-sec-title">III. Yêu cầu lập trình chi tiết</div>' +
      '<p class="ep-p"><b>1. Phần 1 – Yêu cầu cơ bản (Bắt buộc):</b></p>' +
      '<ol class="ep-list">' +
        (exam.part1 || []).map(function (req) { return '<li>' + esc(req) + '</li>'; }).join('') +
      '</ol>' +
      '<p class="ep-p"><b>2. Phần 2 – Yêu cầu mở rộng:</b></p>' +
      '<ol class="ep-list">' +
        (exam.part2 || []).map(function (req) { return '<li>' + esc(req) + '</li>'; }).join('') +
      '</ol>' +
      '<p class="ep-p"><b>3. Phần 3 – Yêu cầu sáng tạo:</b></p>' +
      '<ol class="ep-list">' +
        (exam.part3 || []).map(function (req) { return '<li>' + esc(req) + '</li>'; }).join('') +
      '</ol>' +

      '<div class="ep-sec-title">IV. Bảng thang điểm chi tiết (Thang 10,0 điểm)</div>' +
      '<table class="ep-table">' +
        '<thead><tr><th style="width:8%">TT</th><th style="width:78%">Nội dung yêu cầu đánh giá</th><th style="width:14%">Điểm</th></tr></thead>' +
        '<tbody>' + rubricRows +
          '<tr><td colspan="2" class="ep-center"><b>TỔNG CỘNG</b></td><td class="ep-center"><b>' + totalPts + '</b></td></tr>' +
        '</tbody>' +
      '</table>' +

      '<div class="ep-sec-title">V. Tiêu chí chấm điểm sáng tạo</div>' +
      '<ul class="ep-list">' +
        (exam.creativityCriteria || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') +
      '</ul>' +

      '<div class="ep-sec-title">VI. Gợi ý chấm và các lỗi học sinh hay mắc</div>' +
      '<p class="ep-p"><b>Gợi ý chấm bài:</b> ' + esc(exam.answerGuide || '') + '</p>' +
      '<p class="ep-p"><b>Các lỗi học sinh hay mắc cần lưu ý:</b></p>' +
      '<ul class="ep-list">' +
        (exam.commonErrors || []).map(function (err) { return '<li>' + esc(err) + '</li>'; }).join('') +
      '</ul>' +

      '<div class="ep-sec-title">VII. Lưu ý khi nộp bài</div>' +
      '<ul class="ep-list">' +
        subNotes.map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') +
      '</ul>' +

      '<div class="ep-end">----- HẾT -----</div>' +
      examFooterHtml(exam, ' (Đề dài chuẩn A4)') + '</div>';
  }

  function renderAnswerPaperHtml(exam) {
    const totalPts = fmtPt(sumRubric(exam));
    const rows = (exam.rubric || []).map(function (r, idx) {
      return '<tr><td class="ep-center">' + (idx + 1) + '</td><td>' + esc(r.criteria) + '</td><td class="ep-center"><b>' + fmtPt(r.maxPoints) + '</b></td><td class="ep-center"></td></tr>';
    }).join('');

    return '' +
      '<div class="ep-top">' +
        '<div class="ep-top-left">' +
          headingLeftHtml(exam) +
        '</div>' +
        '<div class="ep-top-right">' +
          '<b>ĐÁP ÁN VÀ HƯỚNG DẪN CHẤM</b>' +
          '<b>(Tài liệu dành cho giám khảo)</b>' +
          '<div class="ep-top-line"></div>' +
        '</div>' +
      '</div>' +

      '<div class="ep-exam-title">' + esc(exam.title) + '</div>' +
      headerMetaHtml(exam) +

      '<div class="ep-sec-title">1. Bảng tiêu chí chấm điểm (Thang 10,0 điểm)</div>' +
      '<table class="ep-table">' +
        '<thead><tr><th style="width:9%">TT</th><th style="width:63%">Nội dung yêu cầu đánh giá</th><th style="width:14%">Điểm tối đa</th><th style="width:14%">Điểm đạt</th></tr></thead>' +
        '<tbody>' + rows +
          '<tr><td colspan="2" class="ep-center"><b>TỔNG CỘNG</b></td><td class="ep-center"><b>' + totalPts + '</b></td><td></td></tr>' +
        '</tbody>' +
      '</table>' +

      '<div class="ep-sec-title">2. Tiêu chí chấm điểm sáng tạo</div>' +
      '<ul class="ep-list">' +
        (exam.creativityCriteria || []).map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') +
      '</ul>' +

      '<div class="ep-sec-title">3. Gợi ý khối lệnh &amp; Đáp án mẫu (.sb3)</div>' +
      '<p class="ep-p">' + esc(exam.answerGuide || '') + '</p>' +
      '<p class="ep-p"><b>Tệp đáp án mẫu đính kèm:</b> <code>' + esc(slugFile(exam.code) + '_dap_an.sb3') + '</code> (giáo viên có thể mở trực tiếp trên Scratch 3 để đối chiếu cách vận hành).</p>' +
      '<p class="ep-p"><b>Lưu ý khi chấm bài:</b> Học sinh có thể dùng cách lập trình khác đáp án mẫu (như đổi tên biến, tự thiết kế thêm trang phục hoặc âm thanh) nhưng vẫn đảm bảo đủ chức năng, chạy ổn định không lỗi thì cho điểm tối đa tương ứng.</p>' +

      '<div class="ep-foot-note"><span>Hướng dẫn chấm Bảng D1 · Tác giả: Lê Bảo Tú</span><span>Mã đề: ' + esc(exam.code || 'D1-001') + '</span></div>';
  }

  /* ===== 2. XUẤT WORD (.DOCX OOXML THẬT – KÈM 2 HÌNH MINH HỌA RÕ NÉT) ===== */
  function wRun(text, opts) {
    opts = opts || {};
    const font = opts.mono ? 'Consolas' : 'Times New Roman';
    const sz = (opts.pt || 13) * 2;
    let rPr = '<w:rPr><w:rFonts w:ascii="' + font + '" w:hAnsi="' + font + '" w:cs="' + font + '"/>';
    if (opts.bold) rPr += '<w:b/>';
    if (opts.italic) rPr += '<w:i/>';
    if (opts.underline) rPr += '<w:u w:val="single"/>';
    rPr += '<w:sz w:val="' + sz + '"/><w:szCs w:val="' + sz + '"/></w:rPr>';
    return String(text == null ? '' : text).split('\n').map(function (ln, idx) {
      return '<w:r>' + rPr + (idx > 0 ? '<w:br/>' : '') + '<w:t xml:space="preserve">' + xmlEsc(ln) + '</w:t></w:r>';
    }).join('');
  }

  function wPara(runsXml, opts) {
    opts = opts || {};
    let pPr = '<w:pPr>';
    if (opts.keepNext) pPr += '<w:keepNext/>';
    if (opts.borderBottom) pPr += '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="111111"/></w:pBdr>';
    if (opts.boxBorder) {
      pPr += '<w:pBdr>' +
        '<w:top w:val="single" w:sz="6" w:space="4" w:color="111111"/>' +
        '<w:bottom w:val="single" w:sz="6" w:space="4" w:color="111111"/>' +
        '<w:left w:val="single" w:sz="6" w:space="8" w:color="111111"/>' +
        '<w:right w:val="single" w:sz="6" w:space="8" w:color="111111"/>' +
      '</w:pBdr>';
    }
    const sb = opts.before != null ? opts.before : 35;
    const sa = opts.after != null ? opts.after : 70;
    const line = opts.line != null ? opts.line : 270;
    pPr += '<w:spacing w:before="' + sb + '" w:after="' + sa + '" w:line="' + line + '" w:lineRule="auto"/>';
    if (opts.indentLR != null) pPr += '<w:ind w:left="' + opts.indentLR + '" w:right="' + opts.indentLR + '"/>';
    else if (opts.indent) pPr += '<w:ind w:left="' + opts.indent + '"/>';
    if (opts.align) pPr += '<w:jc w:val="' + opts.align + '"/>';
    pPr += '</w:pPr>';
    return '<w:p>' + pPr + runsXml + '</w:p>';
  }

  function wInlineImageRun(rId, docPrId, name, cxCm, cyCm) {
    const EMU = 360000;
    const cx = Math.round(cxCm * EMU);
    const cy = Math.round(cyCm * EMU);
    return '<w:r><w:drawing>' +
      '<wp:inline distT="0" distB="0" distL="0" distR="0">' +
        '<wp:extent cx="' + cx + '" cy="' + cy + '"/>' +
        '<wp:docPr id="' + docPrId + '" name="' + xmlEsc(name) + '"/>' +
        '<wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr>' +
        '<a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
          '<pic:pic>' +
            '<pic:nvPicPr><pic:cNvPr id="' + docPrId + '" name="' + xmlEsc(name) + '"/><pic:cNvPicPr/></pic:nvPicPr>' +
            '<pic:blipFill><a:blip r:embed="' + rId + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
            '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + cx + '" cy="' + cy + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>' +
          '</pic:pic>' +
        '</a:graphicData></a:graphic>' +
      '</wp:inline>' +
    '</w:drawing></w:r>';
  }

  function wTable(rows, colWidths, borderless) {
    const bVal = borderless ? 'none' : 'single';
    const bSz = borderless ? '0' : '6';
    const borders = '<w:tblBorders>' +
      '<w:top w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '<w:left w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '<w:bottom w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '<w:right w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '<w:insideH w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '<w:insideV w:val="' + bVal + '" w:sz="' + bSz + '" w:space="0" w:color="222222"/>' +
      '</w:tblBorders>';
    const grid = '<w:tblGrid>' + colWidths.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join('') + '</w:tblGrid>';
    const trXml = rows.map(function (row) {
      const cells = row.cells.map(function (cell, ci) {
        const w = colWidths[ci] || 2000;
        const shd = row.header ? '<w:shd w:val="clear" w:color="auto" w:fill="EDF2F7"/>' : '';
        return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/>' + shd +
          '<w:tcMar><w:top w:w="65" w:type="dxa"/><w:bottom w:w="65" w:type="dxa"/><w:left w:w="100" w:type="dxa"/><w:right w:w="100" w:type="dxa"/></w:tcMar>' +
          '</w:tcPr>' + cell + '</w:tc>';
      }).join('');
      return '<w:tr>' + (row.header ? '<w:trPr><w:tblHeader/></w:trPr>' : '') + cells + '</w:tr>';
    }).join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="9638" w:type="dxa"/>' + borders + '</w:tblPr>' + grid + trXml + '</w:tbl>';
  }

  function wrapDocxBytes(bodyXml, mediaEntries) {
    mediaEntries = mediaEntries || [];
    const hasPng = mediaEntries.some(function (m) { return m.ext === 'png'; });
    const hasSvg = mediaEntries.some(function (m) { return m.ext === 'svg'; });
    const contentTypes = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      (hasPng ? '<Default Extension="png" ContentType="image/png"/>' : '') +
      (hasSvg ? '<Default Extension="svg" ContentType="image/svg+xml"/>' : '') +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' +
      '</Types>';
    const rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>';
    const extraRels = mediaEntries.map(function (m) {
      return '<Relationship Id="' + m.rId + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/' + m.file + '"/>';
    }).join('');
    const docRels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' +
      extraRels +
      '</Relationships>';
    const fld = function (instr) {
      const rp = '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="22"/></w:rPr>';
      return '<w:r>' + rp + '<w:fldChar w:fldCharType="begin"/></w:r>' +
        '<w:r>' + rp + '<w:instrText xml:space="preserve"> ' + instr + ' </w:instrText></w:r>' +
        '<w:r>' + rp + '<w:fldChar w:fldCharType="separate"/></w:r>' +
        '<w:r>' + rp + '<w:t>1</w:t></w:r>' +
        '<w:r>' + rp + '<w:fldChar w:fldCharType="end"/></w:r>';
    };
    const footerXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:pPr><w:jc w:val="right"/></w:pPr>' +
      wRun('Trang ', { pt: 11 }) + fld('PAGE') + wRun('/', { pt: 11 }) + fld('NUMPAGES') + '</w:p></w:ftr>';
    const docXml = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" ' +
      'xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" ' +
      'xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" ' +
      'xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<w:body>' + bodyXml +
      '<w:sectPr><w:footerReference w:type="default" r:id="rId1"/><w:pgSz w:w="11906" w:h="16838"/>' +
      '<w:pgMar w:top="1020" w:right="1020" w:bottom="1020" w:left="1248" w:header="567" w:footer="450" w:gutter="0"/>' +
      '</w:sectPr></w:body></w:document>';

    const zipEntries = [
      { name: '[Content_Types].xml', data: contentTypes },
      { name: '_rels/.rels', data: rels },
      { name: 'word/document.xml', data: docXml },
      { name: 'word/_rels/document.xml.rels', data: docRels },
      { name: 'word/footer1.xml', data: footerXml }
    ].concat(mediaEntries.map(function (m) {
      return { name: 'word/media/' + m.file, data: m.data };
    }));
    return global.D1Zip.buildZipBytes(zipEntries);
  }

  function buildExamDocxBytes(exam, pngPair) {
    const parts = [];
    const totalPts = fmtPt(sumRubric(exam));
    const ill = getIllustrationSvgs(exam);
    const mediaEntries = [];

    if (pngPair && pngPair.startBytes && pngPair.endBytes) {
      mediaEntries.push(
        { rId: 'rId2', file: 'hinh1.png', ext: 'png', data: pngPair.startBytes }
      );
      if (pngPair.midBytes) {
        mediaEntries.push(
          { rId: 'rId3', file: 'hinh2.png', ext: 'png', data: pngPair.midBytes },
          { rId: 'rId4', file: 'hinh3.png', ext: 'png', data: pngPair.endBytes }
        );
      } else {
        mediaEntries.push(
          { rId: 'rId3', file: 'hinh2.png', ext: 'png', data: pngPair.endBytes }
        );
      }
    } else if (ill) {
      mediaEntries.push(
        { rId: 'rId2', file: 'hinh1.svg', ext: 'svg', data: global.D1Zip.utf8Encode(ill.startSvg) }
      );
      if (ill.midSvg) {
        mediaEntries.push(
          { rId: 'rId3', file: 'hinh2.svg', ext: 'svg', data: global.D1Zip.utf8Encode(ill.midSvg) },
          { rId: 'rId4', file: 'hinh3.svg', ext: 'svg', data: global.D1Zip.utf8Encode(ill.endSvg) }
        );
      } else {
        mediaEntries.push(
          { rId: 'rId3', file: 'hinh2.svg', ext: 'svg', data: global.D1Zip.utf8Encode(ill.endSvg) }
        );
      }
    }

    const leftCell = headingLines(exam).map(function (line, i, lines) {
      const opts = i === lines.length - 1
        ? { align: 'center', before: 0, after: 0, indentLR: 680, borderBottom: true }
        : { align: 'center', before: 0, after: 15 };
      return wPara(wRun(line, { bold: true, pt: 11 }), opts);
    }).join('');

    const rightCell =
      wPara(wRun('CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM', { bold: true, pt: 11 }), { align: 'center', before: 0, after: 15 }) +
      wPara(wRun('Độc lập - Tự do - Hạnh phúc', { bold: true, pt: 11.5 }), { align: 'center', before: 0, after: 0, indentLR: 820, borderBottom: true });

    parts.push(wTable([{ header: false, cells: [leftCell, rightCell] }], [4700, 4938], true));
    parts.push(wPara(wRun('ĐỀ THI TIN HỌC TRẺ BẢNG D1 – KHỐI TIỂU HỌC', { bold: true, pt: 14 }), { align: 'center', before: 130, after: 35 }));
    parts.push(wPara(wRun(headerMetaText(exam), { italic: true, pt: 11.5 }), { align: 'center', before: 0, after: 80 }));

    parts.push(wPara(
      wRun('Họ và tên thí sinh: ....................................................................... Lớp: .................\nSố báo danh: ............................... Phòng thi: .................... Ngày thi: ....../....../...........\nThời gian làm bài: ' + (exam.duration || 60) + ' phút (không kể thời gian phát đề và sao chép tài nguyên)', { pt: 11.5 }),
      { boxBorder: true, before: 30, after: 100, line: 290 }
    ));

    parts.push(wTable([
      {
        header: true,
        cells: [
          wPara(wRun('TT', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Tên sản phẩm', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Tệp kết quả', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Chủ đề', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('Điểm', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 })
        ]
      },
      {
        header: false,
        cells: [
          wPara(wRun('1', { pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(exam.title, { bold: true, pt: 11.5 }), { before: 20, after: 20 }),
          wPara(wRun(exam.submitFile || 'D1.sb3', { mono: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(exam.topic || '', { pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(totalPts, { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 })
        ]
      }
    ], [700, 3900, 1700, 2238, 1100], false));

    const isLong = exam.format === 'long';
    parts.push(wPara(wRun(isLong ? 'I. CÂU CHUYỆN MỞ ĐẦU VÀ HÌNH MINH HỌA SẢN PHẨM' : 'I. GIỚI THIỆU KỊCH BẢN VÀ HÌNH MINH HỌA SẢN PHẨM', { bold: true, pt: 13 }), { before: 120, after: 45, keepNext: true }));
    parts.push(wPara(wRun(exam.story, { pt: 12.5 }), { align: 'both' }));
    if (!isLong) {
      parts.push(wPara(wRun('Phông nền sân khấu: ', { bold: true, pt: 12.5 }) + wRun((exam.backdrops || []).map(function (b) { return b.name; }).join(', ') + '.', { pt: 12.5 }), { align: 'both' }));
      parts.push(wPara(wRun('Các nhân vật sử dụng: ', { bold: true, pt: 12.5 }) + wRun((exam.sprites || []).map(function (s) { return s.name + ' (' + (s.role || 'nhân vật') + ')'; }).join('; ') + '.', { pt: 12.5 }), { align: 'both' }));
    }

    if (mediaEntries.length === 3) {
      const cap1 = (ill && ill.startCaption) || 'Hình 1. Cảnh bắt đầu';
      const cap2 = (ill && ill.midCaption) || 'Hình 2. Bước xử lý giữa';
      const cap3 = (ill && ill.endCaption) || 'Hình 3. Kết quả mong đợi';
      parts.push(wTable([{
        header: false,
        cells: [
          wPara(wInlineImageRun('rId2', 11, 'Hinh 1', 7.6, 5.7), { align: 'center', before: 20, after: 30 }) +
          wPara(wRun(cap1, { italic: true, pt: 11 }), { align: 'center', before: 0, after: 20 }),
          wPara(wInlineImageRun('rId3', 12, 'Hinh 2', 7.6, 5.7), { align: 'center', before: 20, after: 30 }) +
          wPara(wRun(cap2, { italic: true, pt: 11 }), { align: 'center', before: 0, after: 20 })
        ]
      }], [4819, 4819], true));
      parts.push(wPara(wInlineImageRun('rId4', 13, 'Hinh 3', 8.2, 6.15), { align: 'center', before: 40, after: 25 }));
      parts.push(wPara(wRun(cap3, { italic: true, pt: 11 }), { align: 'center', before: 0, after: 40 }));
    } else if (mediaEntries.length === 2) {
      const cap1 = (ill && ill.startCaption) || 'Hình 1. Cảnh bắt đầu';
      const cap2 = (ill && ill.endCaption) || 'Hình 2. Kết quả mong đợi';
      parts.push(wTable([{
        header: false,
        cells: [
          wPara(wInlineImageRun('rId2', 11, 'Hinh 1', 7.6, 5.7), { align: 'center', before: 20, after: 30 }) +
          wPara(wRun(cap1, { italic: true, pt: 11 }), { align: 'center', before: 0, after: 20 }),
          wPara(wInlineImageRun('rId3', 12, 'Hinh 2', 7.6, 5.7), { align: 'center', before: 20, after: 30 }) +
          wPara(wRun(cap2, { italic: true, pt: 11 }), { align: 'center', before: 0, after: 20 })
        ]
      }], [4819, 4819], true));
    }

    if (!isLong) {
      parts.push(wPara(wRun('II. PHẦN 1 – KỊCH BẢN CƠ BẢN (BẮT BUỘC)', { bold: true, pt: 13 }), { before: 110, after: 45, keepNext: true }));
      (exam.part1 || []).forEach(function (req, idx) {
        parts.push(wPara(wRun((idx + 1) + '. ' + req, { pt: 12.5 }), { indent: 260, align: 'both', before: 20, after: 40 }));
      });

      parts.push(wPara(wRun('III. PHẦN 2 – MỞ RỘNG SÁNG TẠO', { bold: true, pt: 13 }), { before: 110, after: 45, keepNext: true }));
      parts.push(wPara(wRun('Sau khi hoàn thành Phần 1, em có thể mở rộng thêm các tính năng gợi ý sau:', { italic: true, pt: 12.5 }), { before: 10, after: 35 }));
      (exam.part2 || []).forEach(function (ext) {
        parts.push(wPara(wRun('• ' + ext, { pt: 12.5 }), { indent: 260, align: 'both', before: 20, after: 40 }));
      });

      parts.push(wPara(wRun('IV. QUY ĐỊNH NỘP BÀI', { bold: true, pt: 13 }), { before: 110, after: 35, keepNext: true }));
      parts.push(wPara(wRun('• Em lập trình trên phần mềm Scratch 3, kiểm tra chạy thử không lỗi và lưu đúng tên tệp ' + (exam.submitFile || 'D1.sb3') + '.', { pt: 12.5 }), { indent: 260 }));
      parts.push(wPara(wRun('----- HẾT -----', { bold: true, pt: 13 }), { align: 'center', before: 140, after: 0 }));
      return wrapDocxBytes(parts.join(''), mediaEntries);
    }

    // Đề dài chuẩn A4 (8 phần đầy đủ)
    parts.push(wPara(wRun('II. BẢNG NHÂN VẬT VÀ PHÔNG NỀN', { bold: true, pt: 13 }), { before: 110, after: 45, keepNext: true }));
    const castW = [{
      header: true,
      cells: [
        wPara(wRun('TT', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Tên nhân vật / Phông nền', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Vai trò', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Vị trí ban đầu', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 })
      ]
    }];
    (exam.sprites || []).forEach(function (s, idx) {
      castW.push({
        header: false,
        cells: [
          wPara(wRun(String(idx + 1), { pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(s.name + ' (Nhân vật)', { bold: true, pt: 11 }), { before: 20, after: 20 }),
          wPara(wRun(s.role || '', { pt: 11 }), { before: 20, after: 20 }),
          wPara(wRun(s.initialPos || ('x=' + (s.x || 0) + ', y=' + (s.y || 0)), { pt: 10.5 }), { before: 20, after: 20 })
        ]
      });
    });
    (exam.backdrops || []).forEach(function (b, idx) {
      castW.push({
        header: false,
        cells: [
          wPara(wRun(String((exam.sprites || []).length + idx + 1), { pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(b.name + ' (Phông nền)', { bold: true, pt: 11 }), { before: 20, after: 20 }),
          wPara(wRun(b.role || 'Phông nền sân khấu', { pt: 11 }), { before: 20, after: 20 }),
          wPara(wRun(idx === 0 ? 'Hiển thị đầu tiên khi bấm lá cờ xanh' : 'Chuyển cảnh tự động theo kịch bản', { pt: 10.5 }), { before: 20, after: 20 })
        ]
      });
    });
    parts.push(wTable(castW, [650, 2350, 3538, 3100], false));

    parts.push(wPara(wRun('III. YÊU CẦU LẬP TRÌNH CHI TIẾT', { bold: true, pt: 13 }), { before: 120, after: 40, keepNext: true }));
    parts.push(wPara(wRun('1. Phần 1 – Yêu cầu cơ bản (Bắt buộc):', { bold: true, pt: 12.5 }), { before: 40, after: 30, keepNext: true }));
    (exam.part1 || []).forEach(function (req, idx) {
      parts.push(wPara(wRun((idx + 1) + '. ' + req, { pt: 12 }), { indent: 240, align: 'both', before: 20, after: 35 }));
    });
    parts.push(wPara(wRun('2. Phần 2 – Yêu cầu mở rộng:', { bold: true, pt: 12.5 }), { before: 60, after: 30, keepNext: true }));
    (exam.part2 || []).forEach(function (req, idx) {
      parts.push(wPara(wRun((idx + 1) + '. ' + req, { pt: 12 }), { indent: 240, align: 'both', before: 20, after: 35 }));
    });
    parts.push(wPara(wRun('3. Phần 3 – Yêu cầu sáng tạo:', { bold: true, pt: 12.5 }), { before: 60, after: 30, keepNext: true }));
    (exam.part3 || []).forEach(function (req, idx) {
      parts.push(wPara(wRun((idx + 1) + '. ' + req, { pt: 12 }), { indent: 240, align: 'both', before: 20, after: 35 }));
    });

    parts.push(wPara(wRun('IV. BẢNG THANG ĐIỂM CHI TIẾT (THANG 10,0 ĐIỂM)', { bold: true, pt: 13 }), { before: 120, after: 45, keepNext: true }));
    const rubW = [{
      header: true,
      cells: [
        wPara(wRun('TT', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Nội dung yêu cầu đánh giá', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Điểm', { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 })
      ]
    }];
    (exam.rubric || []).forEach(function (r, idx) {
      rubW.push({
        header: false,
        cells: [
          wPara(wRun(String(idx + 1), { pt: 11 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(r.criteria, { pt: 11 }), { before: 20, after: 20 }),
          wPara(wRun(fmtPt(r.maxPoints), { bold: true, pt: 11 }), { align: 'center', before: 20, after: 20 })
        ]
      });
    });
    rubW.push({
      header: false,
      cells: [
        wPara(wRun('', { pt: 11 }), { align: 'center' }),
        wPara(wRun('TỔNG CỘNG', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun(totalPts, { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 })
      ]
    });
    parts.push(wTable(rubW, [700, 7638, 1300], false));

    parts.push(wPara(wRun('V. TIÊU CHÍ CHẤM ĐIỂM SÁNG TẠO', { bold: true, pt: 13 }), { before: 110, after: 40, keepNext: true }));
    (exam.creativityCriteria || []).forEach(function (c) {
      parts.push(wPara(wRun('• ' + c, { pt: 12 }), { indent: 240, align: 'both', before: 15, after: 30 }));
    });

    parts.push(wPara(wRun('VI. GỢI Ý CHẤM VÀ CÁC LỖI HỌC SINH HAY MẮC', { bold: true, pt: 13 }), { before: 110, after: 40, keepNext: true }));
    parts.push(wPara(wRun('Gợi ý chấm: ', { bold: true, pt: 12 }) + wRun(exam.answerGuide || '', { pt: 12 }), { align: 'both', before: 15, after: 35 }));
    (exam.commonErrors || []).forEach(function (er) {
      parts.push(wPara(wRun('• ' + er, { pt: 12 }), { indent: 240, align: 'both', before: 15, after: 30 }));
    });

    parts.push(wPara(wRun('VII. LƯU Ý KHI NỘP BÀI', { bold: true, pt: 13 }), { before: 110, after: 40, keepNext: true }));
    (exam.submissionNotes || []).forEach(function (n) {
      parts.push(wPara(wRun('• ' + n, { pt: 12 }), { indent: 240, align: 'both', before: 15, after: 30 }));
    });

    parts.push(wPara(wRun('----- HẾT -----', { bold: true, pt: 13 }), { align: 'center', before: 140, after: 0 }));
    return wrapDocxBytes(parts.join(''), mediaEntries);
  }

  async function rasterizeIllustrationPair(exam) {
    const ill = getIllustrationSvgs(exam);
    if (!ill || !global.D1Illust || typeof global.D1Illust.svgToPngBytes !== 'function') return null;
    try {
      const startBytes = await global.D1Illust.svgToPngBytes(ill.startSvg, 480, 360);
      const midBytes = ill.midSvg ? await global.D1Illust.svgToPngBytes(ill.midSvg, 480, 360) : null;
      const endBytes = await global.D1Illust.svgToPngBytes(ill.endSvg, 480, 360);
      return { startBytes: startBytes, midBytes: midBytes, endBytes: endBytes };
    } catch (_) {
      return null;
    }
  }

  async function buildExamDocxAsync(exam) {
    const pair = await rasterizeIllustrationPair(exam);
    return new Blob([buildExamDocxBytes(exam, pair)], {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    });
  }

  function buildAnswerDocxBytes(exam) {
    const parts = [];
    const totalPts = fmtPt(sumRubric(exam));

    headingLines(exam).forEach(function (line) {
      parts.push(wPara(wRun(line, { bold: true, pt: 12.5 }), { align: 'center', before: 0, after: 20 }));
    });
    parts.push(wPara(wRun('ĐÁP ÁN MẪU VÀ HƯỚNG DẪN CHẤM – TIN HỌC TRẺ BẢNG D1', { bold: true, pt: 13.5 }), { align: 'center', before: 20, after: 40 }));
    parts.push(wPara(wRun(headerMetaText(exam), { italic: true, pt: 11.5 }), { align: 'center', before: 0, after: 30 }));
    parts.push(wPara(wRun(exam.title, { bold: true, pt: 11.5 }), { align: 'center', before: 0, after: 100 }));

    parts.push(wPara(wRun('1. BẢNG TIÊU CHÍ CHẤM ĐIỂM (THANG 10,0 ĐIỂM)', { bold: true, pt: 13 }), { before: 80, after: 60, keepNext: true }));
    const rows = [{
      header: true,
      cells: [
        wPara(wRun('TT', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Nội dung tiêu chí đánh giá', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Điểm tối đa', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
        wPara(wRun('Điểm đạt', { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 })
      ]
    }];
    (exam.rubric || []).forEach(function (r, idx) {
      rows.push({
        header: false,
        cells: [
          wPara(wRun(String(idx + 1), { pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun(r.criteria, { pt: 11.5 }), { before: 20, after: 20 }),
          wPara(wRun(fmtPt(r.maxPoints), { bold: true, pt: 11.5 }), { align: 'center', before: 20, after: 20 }),
          wPara(wRun('', { pt: 11.5 }), { align: 'center', before: 20, after: 20 })
        ]
      });
    });
    rows.push({
      header: false,
      cells: [
        wPara(wRun('', { pt: 11.5 }), { align: 'center' }),
        wPara(wRun('TỔNG CỘNG', { bold: true, pt: 12 }), { align: 'center', before: 25, after: 25 }),
        wPara(wRun(totalPts, { bold: true, pt: 12 }), { align: 'center', before: 25, after: 25 }),
        wPara(wRun('', { pt: 11.5 }), { align: 'center' })
      ]
    });
    parts.push(wTable(rows, [750, 6288, 1300, 1300], false));

    parts.push(wPara(wRun('2. TIÊU CHÍ CHẤM ĐIỂM SÁNG TẠO', { bold: true, pt: 13 }), { before: 140, after: 50, keepNext: true }));
    (exam.creativityCriteria || []).forEach(function (c) {
      parts.push(wPara(wRun('• ' + c, { pt: 12.5 }), { indent: 260, align: 'both' }));
    });

    parts.push(wPara(wRun('3. GỢI Ý KỊCH BẢN VÀ ĐÁP ÁN MẪU (.SB3)', { bold: true, pt: 13 }), { before: 140, after: 50, keepNext: true }));
    parts.push(wPara(wRun(exam.answerGuide || '', { pt: 12.5 }), { align: 'both' }));
    parts.push(wPara(wRun('Lưu ý: Tệp đáp án mẫu ' + slugFile(exam.code) + '_dap_an.sb3 đi kèm trong bộ xuất. Thí sinh có thể lập trình theo hướng khác nhưng chạy đúng và đủ chức năng vẫn đạt điểm tối đa.', { italic: true, pt: 12 }), { align: 'both', before: 60 }));

    return wrapDocxBytes(parts.join(''));
  }

  /* ===== 3. XUẤT PDF A4 TRỰC TIẾP TRONG TRÌNH DUYỆT (HTML2CANVAS + PDF-1.4 TỐI GIẢN) ===== */
  function dataUrlBytes(url) {
    const b64 = String(url || '').split(',')[1] || '';
    return global.D1Zip.base64ToBytes(b64);
  }

  function buildPdfBlob(pageImgs) {
    const enc = new TextEncoder();
    const chunks = [];
    let len = 0;
    const offs = [];
    function push(x) { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; }
    function obj(n, body, stream) {
      offs[n] = len;
      push(n + ' 0 obj\n' + body);
      if (stream) { push('\nstream\n'); push(stream); push('\nendstream'); }
      push('\nendobj\n');
    }
    const W = 595.28, H = 841.89;
    const marginY = 28;
    const usableH = H - marginY * 2;
    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    let n = 3;
    const kids = [];
    const pageObjs = [];
    pageImgs.forEach(function (pg) {
      const ids = { page: n++, content: n++, img: n++ };
      kids.push(ids.page + ' 0 R');
      pageObjs.push({ pg: pg, ids: ids });
    });
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>');
    pageObjs.forEach(function (o) {
      const pg = o.pg, ids = o.ids;
      const rawH = usableH * pg.hFrac;
      const fitScale = rawH > usableH ? (usableH / rawH) : 1;
      const drawW = W * fitScale;
      const drawH = rawH * fitScale;
      const xPos = (W - drawW) / 2;
      const yPos = H - marginY - drawH;
      const cs = 'q ' + drawW.toFixed(2) + ' 0 0 ' + drawH.toFixed(2) + ' ' + xPos.toFixed(2) + ' ' + yPos.toFixed(2) + ' cm /Im0 Do Q\n';
      obj(ids.page, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + W + ' ' + H + '] /Resources << /XObject << /Im0 ' + ids.img + ' 0 R >> >> /Contents ' + ids.content + ' 0 R >>');
      obj(ids.content, '<< /Length ' + enc.encode(cs).length + ' >>', enc.encode(cs));
      obj(ids.img, '<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.bytes.length + ' >>', pg.bytes);
    });
    const xref = len;
    let x = 'xref\n0 ' + n + '\n0000000000 65535 f \n';
    for (let i = 1; i < n; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + 'trailer\n<< /Size ' + n + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF');
    return new Blob(chunks, { type: 'application/pdf' });
  }

  // Work in the actual html2canvas clone, not the responsive preview DOM.
  // The clone is rendered at 960px even if the preview is on a phone/tablet.
  // Coordinates from a different layout must never be used to cut a raster.
  function measurePdfBlocks(root, scale) {
    const rect = root.getBoundingClientRect();
    const nodes = Array.from(root.querySelectorAll('.ep-top, .ep-exam-title, .ep-exam-sub, .ep-student-box, .ep-sec-title, .ep-p, .ep-illust-grid, .ep-list > li, .ep-table tr, .ep-end, .ep-foot-note'));
    const blocks = nodes.map(function (nd) {
      const r = nd.getBoundingClientRect();
      return {
        top: Math.max(0, Math.floor((r.top - rect.top) * scale)),
        bottom: Math.ceil((r.bottom - rect.top) * scale),
        heading: nd.classList.contains('ep-sec-title') ||
          (nd.classList.contains('ep-p') && nd.children.length === 1 &&
           nd.firstElementChild.tagName === 'B' && nd.textContent.trim() === nd.firstElementChild.textContent.trim()),
        end: nd.classList.contains('ep-end'),
        row: nd.tagName === 'TR',
        splittable: nd.tagName === 'P' || nd.tagName === 'LI',
        headerRow: nd.tagName === 'TR' && nd.parentElement.tagName === 'THEAD'
      };
    }).filter(b => b.bottom > b.top).sort((a, b) => a.top - b.top);
    // Keep headings with following content, header rows with first data row,
    // and HẾT with the footer. Rows otherwise remain independently breakable.
    const keep = blocks.map(function (b, i) {
      const next = blocks[i + 1];
      return {top: b.top, bottom: next && (b.heading || b.headerRow || b.end) ? next.bottom : b.bottom};
    });
    return {blocks: blocks, keep: keep};
  }

  // A cut must preserve an entire measured block. For adjacent table rows
  // allow their common border; a blank raster band is preferred everywhere else.
  function choosePdfCut(curY, limitY, totalH, layout, blankRows) {
    if (limitY >= totalH) return totalH;
    const minY = curY + 1;
    const legal = y => !layout.keep.some(b => b.top < y && y < b.bottom);
    const clear = y => blankRows[y - 1] && blankRows[y] && blankRows[y + 1];
    // Scan only backwards; prefer a reasonably filled page, then an earlier
    // valid boundary if a large illustration needs to move as one block.
    for (let y = limitY; y >= minY; y--) {
      if (legal(y) && clear(y)) return y;
      // Rounded borders of consecutive table rows can overlap by one pixel.
      if (layout.blocks.some(b => b.row && (y === b.top || y === b.bottom)) &&
          !layout.keep.some(b => b.top + 2 < y && y < b.bottom - 2)) return y;
    }
    // An unusually long paragraph may be taller than one A4 page. It can be
    // split between complete lines, but never across visible ink.
    const oversized = layout.blocks.find(b => b.top <= curY + 4 && b.bottom > limitY);
    if (oversized && oversized.splittable) {
      for (let y = limitY; y >= minY + 8; y--) if (clear(y)) return y;
    }
    throw new Error('Không tìm được điểm ngắt trang an toàn; chưa xuất PDF để tránh mất chữ.');
  }

  function rasterBlankRows(canvas) {
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const rows = new Uint8Array(h + 1);
    // Scan every pixel (not just sampled columns), in small bands to bound
    // memory. Off-white anti-aliased glyphs are treated as ink.
    for (let y = 0; y < h; y += 128) {
      const n = Math.min(128, h - y), data = ctx.getImageData(0, y, w, n).data;
      for (let j = 0; j < n; j++) {
        let blank = 1;
        for (let x = j * w * 4, end = x + w * 4; x < end; x += 4) {
          if (data[x] < 250 || data[x + 1] < 250 || data[x + 2] < 250) { blank = 0; break; }
        }
        rows[y + j] = blank;
      }
    }
    rows[h] = 1;
    return rows;
  }

  async function renderElementToPdfBlob(el) {
    if (typeof global.html2canvas !== 'function') throw new Error('Không tìm thấy thư viện html2canvas.');
    // A separate fixed-width sheet leaves the user's preview untouched.
    const sheet = el.cloneNode(true);
    sheet.removeAttribute('id');
    sheet.classList.add('d1-pdf-export-sheet');
    const is120 = el.classList.contains('d120-export-sheet');
    Object.assign(sheet.style, {
      position: 'absolute', left: '-10000px', top: '0px',
      width: '794px', minWidth: '794px', maxWidth: '794px',
      minHeight: '0', height: 'auto', display: 'flow-root',
      padding: is120 ? '0 24px' : '0 16mm 0 18mm',
      margin: '0', border: 'none', boxShadow: 'none',
      boxSizing: 'border-box', background: '#fff', fontSize: '13pt',
      colorScheme: 'light', transform: 'none'
    });
    document.body.append(sheet);
    let canvas, layout;
    const scale = 2;
    try {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      // html2canvas can clip nested inline SVGs at their intrinsic dimensions.
      // Rasterize the complete 4:3 scene first and let the full PNG fit the frame.
      await Promise.all(Array.from(sheet.querySelectorAll('.ep-illust-frame > svg')).map(async function (svg) {
        const bytes = await global.D1Illust.svgToPngBytes(svg.outerHTML, 960, 720);
        const img = new Image();
        img.alt = 'Hình minh họa sản phẩm';
        img.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain';
        const reader = new FileReader();
        img.src = await new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result);
          reader.onerror = reject;
          reader.readAsDataURL(new Blob([bytes], {type: 'image/png'}));
        });
        await img.decode();
        svg.replaceWith(img);
      }));
      await Promise.all(Array.from(sheet.querySelectorAll('img')).map(img => img.decode()));
      canvas = await global.html2canvas(sheet, {
        scale: scale, backgroundColor: '#ffffff', logging: false, windowWidth: 960,
        onclone: function (doc, clonedSheet) {
          // Measurements use exactly the same fixed layout and scale as the capture.
          layout = measurePdfBlocks(clonedSheet, scale);
        }
      });
      if (!layout || !layout.blocks.length || !canvas.width || !canvas.height ||
          layout.blocks.some(b => b.bottom > canvas.height + 2)) {
        throw new Error('Khung PDF chưa được đo đầy đủ; không xuất tệp bị mất chữ.');
      }
      const pageW = canvas.width;
      const maxSliceH = Math.floor(pageW * ((841.89 - 56) / 595.28));
      const totalH = canvas.height;
      const blankRows = rasterBlankRows(canvas);
      const pageImgs = [];
      let curY = 0;
      while (curY < totalH) {
        const cutY = choosePdfCut(curY, Math.min(totalH, curY + maxSliceH), totalH, layout, blankRows);
        const sliceH = cutY - curY;
        if (sliceH <= 0 || sliceH > maxSliceH) throw new Error('Khoảng trang PDF không hợp lệ.');
        const sub = document.createElement('canvas');
        sub.width = pageW; sub.height = sliceH;
        const ctx = sub.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, pageW, sliceH);
        ctx.drawImage(canvas, 0, curY, pageW, sliceH, 0, 0, pageW, sliceH);
        // Do not discard faint/sparse content. Only skip truly blank slices.
        if (blankRows.subarray(curY, cutY).some(v => !v)) {
          pageImgs.push({w: pageW, h: sliceH, hFrac: sliceH / maxSliceH,
            bytes: dataUrlBytes(sub.toDataURL('image/jpeg', 0.94))});
        }
        sub.width = sub.height = 0;
        curY = cutY;
      }
      if (!pageImgs.length) throw new Error('PDF không có nội dung.');
      return buildPdfBlob(pageImgs);
    } finally {
      sheet.remove();
      if (canvas) canvas.width = canvas.height = 0;
    }
  }

  /* ===== 4. TẢI TRỌN BỘ (.ZIP KÈM 2 HÌNH MINH HỌA) ===== */
  function buildFullPackageZipBytes(exam, includeAnswer, pngPair) {
    const slug = slugFile(exam.code || 'D1');
    const ill = getIllustrationSvgs(exam);
    const entries = [
      { name: '01_De_thi_' + slug + '.docx', data: buildExamDocxBytes(exam, pngPair) },
      { name: '02_Khoi_dau_' + slug + '.sb3', data: global.D1ScratchGen.buildStarterSb3Bytes(exam) }
    ];

    const sp3List = (exam.sprites || []).filter(function (s) { return s.needSprite3; });
    const exportSprites = sp3List.length ? sp3List : (exam.sprites || []).slice(0, 2);
    exportSprites.forEach(function (sp, idx) {
      const spSlug = slugFile(sp.name || ('nhanvat_' + (idx + 1)));
      entries.push({
        name: '03_Nhan_vat/' + spSlug + '.sprite3',
        data: global.D1ScratchGen.buildSprite3Bytes(sp)
      });
    });

    if (ill) {
      entries.push({ name: '04_Minh_hoa/' + slug + '_hinh1_bat_dau.svg', data: ill.startSvg });
      if (ill.midSvg) {
        entries.push({ name: '04_Minh_hoa/' + slug + '_hinh2_buoc_giua.svg', data: ill.midSvg });
        entries.push({ name: '04_Minh_hoa/' + slug + '_hinh3_ket_qua.svg', data: ill.endSvg });
      } else {
        entries.push({ name: '04_Minh_hoa/' + slug + '_hinh2_ket_qua.svg', data: ill.endSvg });
      }
    }

    if (includeAnswer) {
      entries.push(
        { name: '05_Dap_an_Cham_diem_' + slug + '.docx', data: buildAnswerDocxBytes(exam) },
        { name: '06_Dap_an_mau_' + slug + '.sb3', data: global.D1ScratchGen.buildAnswerSb3Bytes(exam) }
      );
    }

    const readme = [
      'BỘ ĐỀ THI TIN HỌC TRẺ BẢNG D1' + (unitName(exam) ? ' – ' + unitName(exam) : ''),
      'Nội dung đề và ứng dụng: © 2026 Lê Bảo Tú, Trường Tiểu học Huỳnh Ngọc Huệ. Dùng miễn phí cho mục đích giáo dục, không thương mại.',
      '',
      'Mã đề: ' + (exam.code || 'D1-001'),
      'Tên đề: ' + (exam.title || ''),
      'Mức độ: ' + (exam.levelLabel || '') + ' | Thời gian: ' + (exam.duration || 60) + ' phút',
      '',
      'Danh sách tệp trong gói:',
      '- 01_De_thi_' + slug + '.docx : Đề thi khổ A4 kèm 2 hình minh họa (Word)',
      '- 02_Khoi_dau_' + slug + '.sb3 : Tệp dự án khởi đầu cho học sinh (đã đặt sẵn sân khấu & nhân vật)',
      '- 03_Nhan_vat/*.sprite3 : Các tệp nhân vật rời để học sinh nạp thêm',
      '- 04_Minh_hoa/*.svg : 2 hình minh họa (Cảnh bắt đầu và Kết quả mong đợi)',
      includeAnswer ? ('- 05_Dap_an_Cham_diem_' + slug + '.docx : Bảng chấm điểm 10 điểm và hướng dẫn chấm') : '',
      includeAnswer ? ('- 06_Dap_an_mau_' + slug + '.sb3 : Tệp đáp án mẫu hoàn chỉnh mở bằng Scratch 3') : '',
      '',
      'Giấy phép và ghi công:',
      '- Scratch là dự án của Scratch Foundation (scratch.mit.edu). Ứng dụng này không liên kết và không được Scratch Foundation bảo trợ.',
      '- Nhân vật, phông nền và âm thanh lấy từ thư viện Scratch theo giấy phép CC BY-SA 2.0.'
    ].filter(Boolean).join('\n');

    entries.push({ name: 'HUONG_DAN.txt', data: readme });
    return global.D1Zip.buildZipBytes(entries);
  }

  async function buildFullPackageZipAsync(exam, includeAnswer) {
    const pair = await rasterizeIllustrationPair(exam);
    return new Blob([buildFullPackageZipBytes(exam, includeAnswer, pair)], { type: 'application/zip' });
  }

  function buildSpritesZipBytes(exam) {
    const sp3List = (exam.sprites || []).filter(function (s) { return s.needSprite3; });
    const list = sp3List.length ? sp3List : (exam.sprites || []);
    const entries = list.map(function (sp, idx) {
      return {
        name: slugFile(sp.name || ('nhan_vat_' + (idx + 1))) + '.sprite3',
        data: global.D1ScratchGen.buildSprite3Bytes(sp)
      };
    });
    return global.D1Zip.buildZipBytes(entries);
  }

  global.D1Export = {
    slugFile: slugFile,
    fmtPt: fmtPt,
    sumRubric: sumRubric,
    renderExamPaperHtml: renderExamPaperHtml,
    renderAnswerPaperHtml: renderAnswerPaperHtml,
    buildExamDocxBytes: buildExamDocxBytes,
    buildExamDocxAsync: buildExamDocxAsync,
    buildAnswerDocxBytes: buildAnswerDocxBytes,
    buildExamDocx: function (exam) {
      return new Blob([buildExamDocxBytes(exam)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    },
    buildAnswerDocx: function (exam) {
      return new Blob([buildAnswerDocxBytes(exam)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
    },
    renderElementToPdfBlob: renderElementToPdfBlob,
    buildFullPackageZipBytes: buildFullPackageZipBytes,
    buildFullPackageZipAsync: buildFullPackageZipAsync,
    buildFullPackageZip: function (exam, includeAnswer) {
      return new Blob([buildFullPackageZipBytes(exam, includeAnswer)], { type: 'application/zip' });
    },
    buildSpritesZipBytes: buildSpritesZipBytes
  };
})(typeof window !== 'undefined' ? window : globalThis);
