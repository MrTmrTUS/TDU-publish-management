/* Các trang của cẩm nang. Mỗi hàm nhận (pg: phần tử trang mới, r: đường dẫn) và trả về tiêu đề trang. */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, UI = CN.ui, T = CN.text, C = CN.config || {}, D = CN.data;
  var TR = CN.trend, J = CN.journal, CK = CN.check;
  var P = CN.pages = {};
  var Y = UI.Y;

  function num(x) { return String(x).replace('.', ','); }
  function crumbs(list) {
    return '<nav class="crumbs" aria-label="Vị trí">' + list.map(function (c, i) {
      return i < list.length - 1 ? '<a href="' + c[1] + '">' + U.esc(c[0]) + '</a>' : '<span aria-current="page">' + U.esc(c[0]) + '</span>';
    }).join(' <span aria-hidden="true">›</span> ') + '</nav>';
  }
  function notFound(pg, what) {
    pg.innerHTML = '<h1>Không tìm thấy ' + U.esc(what || 'trang') + '</h1><p>Đường dẫn có thể đã thay đổi. <a href="#/">Về trang chủ</a> hoặc gõ câu hỏi vào ô tìm kiếm.</p>';
    return 'Không tìm thấy';
  }
  P.notFound = function (pg) { return notFound(pg); };
  function nganhOptions(sel, blank) {
    return (blank ? '<option value="">' + blank + '</option>' : '') + D.nganh.map(function (f) {
      return '<option value="' + f.id + '"' + (f.id === sel ? ' selected' : '') + '>' + U.esc(f.ten) + '</option>';
    }).join('');
  }

  /* ---------------- Trang chủ ---------------- */
  var TILES = [
    [1, 'Giải đáp vướng mắc', 'Giải thích ngắn bằng tiếng Việt, ví dụ theo ngành, nguồn tham khảo.', '#/hoi-dap'],
    [2, 'Xu hướng nghiên cứu', 'Chủ đề đang tăng trong ngành; bài mới, bài được trích dẫn nhiều.', '#/xu-huong'],
    [3, 'Tìm tạp chí mục tiêu', 'Từ ý tưởng tiếng Việt: tạp chí đăng bài gần chủ đề, số ngày từ nhận đến đăng, phí đăng.', '#/tap-chi'],
    [4, 'Bảng kiểm cho bài này', 'Trước khi nộp: phạm vi, chỉ mục, danh mục của Trường, hồ sơ, khai báo.', '#/bang-kiem']
  ];
  var POPULAR = ['ly-thuyet-khung-khai-niem', 'khoang-trong-nghien-cuu', 'q1-q4', 'tap-chi-gia-mao', 'apc-truy-cap-mo', 'khai-bao-ai', 'tra-loi-phan-bien', 'tu-choi-ngay'];

  function rulesBox() {
    var ct = D.quyDinh.chiTieu;
    return '<div class="rule-box"><p><strong>Năm học ' + U.esc(ct.namHoc) + '</strong>: bình quân mỗi giảng viên có ít nhất <strong>' + num(ct.baiMoiGv) + ' bài báo/năm</strong>, trong đó ít nhất <strong>' + num(ct.baiWosScopusMoiGv) +
      ' bài/năm</strong> thuộc Web of Science hoặc Scopus (Thông báo số ' + U.esc(ct.vanBan) + ').</p><p class="see-also"><a href="#/quy-dinh">Quy định của Trường</a>' +
      (C.LINK_KE_KHAI ? ' · ' + '<a href="' + U.esc(U.safeUrl(C.LINK_KE_KHAI)) + '">Kê khai bài báo trên Cổng nghiên cứu</a>' : '') + '</p></div>';
  }

  P.home = function (pg) {
    pg.innerHTML =
      '<section class="tiles" aria-label="Bốn chức năng">' + TILES.map(function (t) {
        return '<a class="tile" href="' + t[3] + '"><span class="cnum" aria-hidden="true">' + t[0] + '</span><strong>' + t[1] + '</strong><span>' + t[2] + '</span></a>';
      }).join('') + '</section>' +
      '<div class="grid-2">' +
      UI.card({ title: 'Hướng dẫn', body: D.nhomHuongDan.map(function (g) {
        return '<div class="hd-group"><h3>' + U.esc(g.ten) + '</h3><ul class="link-list">' + D.huongDan.filter(function (h) { return h.nhom === g.id; }).map(function (h) {
          return '<li><a href="#/huong-dan/' + h.id + '">' + U.esc(h.tieuDe) + '</a></li>';
        }).join('') + '</ul></div>';
      }).join('') }) +
      '<div class="stack">' +
      UI.card({ title: 'Câu hỏi thường gặp', body: '<ul class="link-list">' + POPULAR.map(function (id) {
        var q = UI.qa(id); return q ? '<li><a href="#/hoi-dap/' + id + '">' + U.esc(q.hoi) + '</a></li>' : '';
      }).join('') + '</ul><p class="see-also"><a href="#/hoi-dap">Tất cả ' + D.hoiDap.length + ' câu hỏi →</a></p>' }) +
      UI.card({ title: 'Quy định của Trường', body: rulesBox() }) +
      '</div></div>';
    return '';
  };

  /* ---------------- Trang kết quả tìm kiếm ---------------- */
  var MODES = [['', 'Tất cả'], ['giai-dap', 'Giải đáp'], ['xu-huong', 'Xu hướng'], ['tap-chi', 'Tạp chí'], ['bang-kiem', 'Bảng kiểm']];

  P.search = function (pg, r) {
    var q = String(r.query.q || '').trim().slice(0, 300);
    var mode = r.query['che-do'] || '';
    if (MODES.every(function (m) { return m[0] !== mode; })) mode = '';
    if (!q) { pg.innerHTML = '<p>Gõ câu hỏi, tên ngành hoặc ý tưởng nghiên cứu vào ô tìm kiếm ở trên.</p>'; return 'Tìm kiếm'; }
    var it = T.intent(q, UI.qaIndex());
    var tr = T.translate(q);
    var detected = it.field ? it.field.nganh : null;
    var field = detected || T.fieldFromTerms(tr) || UI.field(UI.prefField());
    var primary = mode || it.primary;
    var confident = !!(it.top && (it.strong || (it.top.score >= T.MANH && it.top.cover >= 0.6)));
    var terms = r.query.tk ? String(r.query.tk).split(';').map(function (s) { return s.trim(); }).filter(Boolean) : null;

    if (!r.query._nolog) {
      U.store.push('log:q', { t: Date.now(), q: q, y: it.primary, m: mode, top: it.top ? it.top.id : '', s: it.top ? Math.round(it.top.score * 10) / 10 : 0, ok: confident ? 1 : 0 }, 1000);
    }

    var head = '<div class="result-head"><p class="rq">Kết quả cho “<strong>' + U.esc(q) + '</strong>”</p><nav class="modebar" aria-label="Chọn chức năng">' + MODES.map(function (m, i) {
      var on = mode === m[0];
      return '<a href="' + U.esc(U.hash('/tim', { q: q, 'che-do': m[0] })) + '"' + (on ? ' class="active" aria-current="page"' : '') + '>' +
        (i ? '<span class="mnum" aria-hidden="true">' + i + '</span>' : '') + m[1] + '</a>';
    }).join('') + '</nav></div>';

    var ideaHint = tr.en.length && (tr.nhom.length || tr.tiengAnh) ? '<p class="hint">Nếu đây là ý tưởng nghiên cứu: <a href="' + U.esc(U.hash('/tim', { q: q, 'che-do': 'tap-chi' })) + '">tìm tạp chí</a> · <a href="' + U.esc(U.hash('/tim', { q: q, 'che-do': 'xu-huong' })) + '">xem xu hướng</a> cho từ khóa <em>' + U.esc(tr.en.join(', ')) + '</em>.</p>' : '';

    /* 1. Giải đáp */
    if (primary === 'giai-dap') {
      var body;
      var near = (it.qa || []).filter(function (x) { return x.score >= T.YEU && x.cover >= 0.5; });
      if (confident) {
        body = UI.qaFull(UI.qa(it.top.id), { q: q, field: field ? field.id : '' });
        var others = near.slice(1, 5);
        if (others.length) body += '<div class="near"><h3>Câu hỏi gần giống</h3><ul class="link-list">' + others.map(function (x) {
          return '<li><a href="#/hoi-dap/' + x.id + '">' + U.esc(UI.qa(x.id).hoi) + '</a></li>';
        }).join('') + '</ul></div>';
      } else if (near.length) {
        body = '<p>Chưa có câu trả lời khớp hẳn với câu hỏi. Các câu hỏi gần nhất:</p><ul class="qa-list">' + near.slice(0, 5).map(function (x) {
          var qq = UI.qa(x.id); return '<li><a href="#/hoi-dap/' + x.id + '">' + U.esc(qq.hoi) + '</a><p>' + U.inline(qq.ngan) + '</p></li>';
        }).join('') + '</ul>' + UI.feedback('chua-co:' + q.slice(0, 60), q).replace('Câu trả lời có giúp ích không?', 'Các gợi ý trên có giúp ích không?');
      } else {
        body = '<div class="alert">Chưa có câu trả lời cho câu hỏi này. Câu hỏi đã được ghi lại trên máy này để nhóm biên soạn bổ sung khi rà soát.</div>' +
          '<p>Thử diễn đạt bằng từ khóa ngắn hơn (ví dụ "research gap", "Q1", "phí đăng bài"), hoặc xem <a href="#/hoi-dap">danh sách câu hỏi theo nhóm</a>.</p>' +
          (C.LINK_GOP_Y ? '<p>' + U.link(C.LINK_GOP_Y, 'Gửi câu hỏi cho nhóm biên soạn') + '</p>' : '');
      }
      pg.innerHTML = head + UI.card({ num: 1, title: 'Giải đáp vướng mắc', body: body + (confident ? '' : ideaHint) });
      if (!confident && !near.length) U.store.push('log:chua-co', { t: Date.now(), q: q }, 300);
      return q;
    }

    /* 4. Bảng kiểm */
    if (primary === 'bang-kiem') {
      pg.innerHTML = head + UI.card({ num: 4, title: 'Bảng kiểm cho bài này', bodyId: 'ck-full' });
      CK.full(pg.querySelector('#ck-full'), {}, { sync: false });
      return 'Bảng kiểm';
    }

    /* 2. Xu hướng (ngành hoặc từ khóa) */
    if (primary === 'xu-huong') {
      if (detected || (!tr.en.length && field)) {
        var f = detected || field;
        UI.setPrefField(f.id);
        pg.innerHTML = head + UI.card({ num: 2, title: 'Xu hướng nghiên cứu — ' + f.ten, bodyId: 'tr-full' }) +
          '<p class="hint">Xem ngành khác:</p>' + TR.fieldChips(f.id);
        TR.fieldFull(pg.querySelector('#tr-full'), f);
        return 'Xu hướng ' + f.ten;
      }
      var t2 = terms || tr.en;
      pg.innerHTML = head + (t2.length ? UI.card({ num: 2, title: 'Xu hướng nghiên cứu của chủ đề', bodyId: 'tr-idea' }) : '<div class="alert">Chưa nhận ra ngành hoặc từ khóa. Chọn một ngành:</div>') +
        '<h2 class="h-sec">Xu hướng theo ngành</h2>' + TR.fieldGrid(field ? field.id : '');
      if (t2.length) TR.idea(pg.querySelector('#tr-idea'), t2, { years: 10, w: 620, h: 170 });
      return 'Xu hướng';
    }

    /* 3. Ý tưởng → bố cục đủ 4 thẻ như hình minh họa */
    var onlyJournal = mode === 'tap-chi';
    var t3 = terms || tr.en;
    var html = head;
    if (!onlyJournal) {
      html += '<div class="grid-2">' +
        UI.card({ num: 1, title: 'Giải đáp vướng mắc', body: UI.qaCompact(it, { field: field ? field.id : '' }) }) +
        UI.card({ num: 2, title: 'Xu hướng nghiên cứu', body: '<div id="tr-idea"></div><div id="tr-field" class="tr-field"></div>' }) + '</div>';
    }
    html += UI.card({ num: 3, title: 'Tìm tạp chí mục tiêu', bodyId: 'jf', cls: 'wide' });
    html += UI.card({ num: 4, title: 'Bảng kiểm cho bài này', bodyId: 'ck', cls: 'wide' });
    pg.innerHTML = html;
    if (!onlyJournal) {
      if (t3.length) TR.idea(pg.querySelector('#tr-idea'), t3, { years: 6, w: 300, h: 120 });
      else pg.querySelector('#tr-idea').innerHTML = '<p class="muted">Chưa có từ khóa tiếng Anh để xem xu hướng.</p>';
      if (field) TR.fieldCompact(pg.querySelector('#tr-field'), field, 4);
    }
    J.finder(pg.querySelector('#jf'), {
      q: q, terms: terms,
      onTerms: function (list) { U.replaceHash(U.hash('/tim', { q: q, 'che-do': mode, tk: list.join(';') })); }
    });
    CK.compact(pg.querySelector('#ck'), {});
    return q;
  };

  /* ---------------- Hỏi đáp ---------------- */
  P.qa = function (pg, r) {
    var id = r.parts[1];
    if (id) {
      var q = UI.qa(id);
      if (!q) return notFound(pg, 'câu hỏi');
      var g = D.nhomHoiDap.filter(function (x) { return x.id === q.nhom; })[0] || { ten: '' };
      var same = D.hoiDap.filter(function (x) { return x.nhom === q.nhom; });
      var i = same.indexOf(q), prev = same[i - 1], next = same[i + 1];
      pg.innerHTML = crumbs([['Trang chủ', '#/'], ['Giải đáp vướng mắc', '#/hoi-dap'], [g.ten, '#/hoi-dap?nhom=' + g.id], [q.nhan, '']]) +
        UI.card({ num: 1, title: 'Giải đáp vướng mắc', body: UI.qaFull(q, {}) }) +
        '<nav class="pager">' + (prev ? '<a href="#/hoi-dap/' + prev.id + '">← ' + U.esc(prev.nhan) + '</a>' : '<span></span>') +
        (next ? '<a href="#/hoi-dap/' + next.id + '">' + U.esc(next.nhan) + ' →</a>' : '<span></span>') + '</nav>';
      if (r.query.muc === 'vi-du') {
        var ex = pg.querySelector('#vi-du');
        if (ex) setTimeout(function () { ex.scrollIntoView({ block: 'start' }); }, 30);
      }
      return q.nhan;
    }
    var pref = UI.prefField();
    var nhom = r.query.nhom || '';
    pg.innerHTML = '<h1>Giải đáp vướng mắc</h1><p class="lead">' + D.hoiDap.length + ' câu hỏi thường gặp khi viết và công bố bài báo quốc tế. Mỗi câu có giải thích ngắn bằng tiếng Việt, ví dụ theo ngành và nguồn tham khảo.</p>' +
      '<div class="filter-row"><label class="grow"><span class="sr-only">Lọc câu hỏi</span><input type="search" data-filter placeholder="Lọc câu hỏi, ví dụ: Q1, phản biện, cỡ mẫu"></label>' +
      '<label>Ví dụ ưu tiên ngành <select data-pref>' + nganhOptions(pref, '— Tất cả —') + '</select></label></div>' +
      '<nav class="chips" aria-label="Nhóm câu hỏi"><a class="chip' + (!nhom ? ' active' : '') + '" href="#/hoi-dap">Tất cả</a>' + D.nhomHoiDap.map(function (g) {
        return '<a class="chip' + (nhom === g.id ? ' active' : '') + '" href="#/hoi-dap?nhom=' + g.id + '">' + U.esc(g.ten) + '</a>';
      }).join('') + '</nav>' +
      D.nhomHoiDap.filter(function (g) { return !nhom || g.id === nhom; }).map(function (g) {
        return '<section class="qa-sec" data-sec="' + g.id + '"><h2>' + U.esc(g.ten) + '</h2><ul class="qa-list">' + D.hoiDap.filter(function (x) { return x.nhom === g.id; }).map(function (x) {
          return '<li data-id="' + x.id + '"><a href="#/hoi-dap/' + x.id + '">' + U.esc(x.hoi) + '</a><p>' + U.inline(x.ngan) + '</p></li>';
        }).join('') + '</ul></section>';
      }).join('') + '<p class="muted" data-empty hidden>Không có câu hỏi phù hợp. Thử gõ câu hỏi vào ô tìm kiếm ở trên.</p>';
    var input = pg.querySelector('[data-filter]');
    input.addEventListener('input', U.debounce(function () {
      var v = input.value.trim(), ok = null;
      if (v.length >= 2) { ok = {}; T.search(UI.qaIndex(), v, 60).forEach(function (x) { if (x.score >= 2) ok[x.id] = 1; }); }
      var any = false;
      pg.querySelectorAll('.qa-list li').forEach(function (li) { var show = !ok || ok[li.getAttribute('data-id')]; li.hidden = !show; if (show) any = true; });
      pg.querySelectorAll('.qa-sec').forEach(function (s) { s.hidden = !s.querySelector('li:not([hidden])'); });
      pg.querySelector('[data-empty]').hidden = any;
    }, 150));
    pg.querySelector('[data-pref]').addEventListener('change', function (e) { UI.setPrefField(e.target.value); U.toast(e.target.value ? 'Ví dụ của ngành này sẽ hiện trước.' : 'Đã bỏ ưu tiên ngành.'); });
    return 'Giải đáp vướng mắc';
  };

  /* ---------------- Hướng dẫn ---------------- */
  P.guides = function (pg, r) {
    var id = r.parts[1];
    if (id) {
      var h = UI.guide(id);
      if (!h) return notFound(pg, 'bài hướng dẫn');
      var g = D.nhomHuongDan.filter(function (x) { return x.id === h.nhom; })[0];
      var same = D.huongDan.filter(function (x) { return x.nhom === h.nhom; });
      var i = same.indexOf(h), prev = same[i - 1], next = same[i + 1];
      var body = '<p class="lead">' + U.esc(h.tomTat) + '</p><div class="md">' + U.md(h.noiDung) + '</div>';
      if (h.lienKetCong && C.LINK_KE_KHAI) body += '<p><a class="btn primary" href="' + U.esc(U.safeUrl(C.LINK_KE_KHAI)) + '">Kê khai bài báo trên Cổng nghiên cứu</a></p>';
      if (h.id === 'b2-chon-tap-chi') body += '<p><a class="btn primary" href="#/tap-chi">Mở công cụ Tìm tạp chí</a></p>';
      if (h.id === 'b3-chuan-bi-ho-so') body += '<p><a class="btn primary" href="#/bang-kiem">Mở Bảng kiểm</a></p>';
      if (h.nguon && h.nguon.length) body += '<h3>Nguồn</h3>' + UI.refs(h.nguon);
      var rel = (h.hoiDap || []).map(function (x) { var q = UI.qa(x); return q ? '<a href="#/hoi-dap/' + x + '">' + U.esc(q.nhan) + '</a>' : ''; }).filter(Boolean);
      if (rel.length) body += '<p class="see-also"><strong>Giải đáp liên quan:</strong> ' + rel.join(' · ') + '</p>';
      pg.innerHTML = crumbs([['Trang chủ', '#/'], ['Hướng dẫn', '#/huong-dan'], [g.ten, '#/huong-dan'], [h.tieuDe, '']]) +
        '<article class="card guide"><div class="card-h"><h1>' + U.esc(h.tieuDe) + '</h1></div><div class="card-b">' + body + '</div></article>' +
        '<nav class="pager">' + (prev ? '<a href="#/huong-dan/' + prev.id + '">← ' + U.esc(prev.tieuDe) + '</a>' : '<span></span>') +
        (next ? '<a href="#/huong-dan/' + next.id + '">' + U.esc(next.tieuDe) + ' →</a>' : '<span></span>') + '</nav>';
      return h.tieuDe;
    }
    pg.innerHTML = '<h1>Hướng dẫn</h1><p class="lead">Bài hướng dẫn ngắn theo bốn nhóm. Mỗi bài có nguồn tham khảo và liên kết đến phần giải đáp liên quan.</p>' +
      '<div class="grid-2">' + D.nhomHuongDan.map(function (g) {
        var list = D.huongDan.filter(function (h) { return h.nhom === g.id; });
        var body = '<p class="muted">' + U.esc(g.moTa) + '</p>' + (g.id === 'quy-trinh' ?
          '<ol class="steps">' + list.map(function (h) { return '<li><a href="#/huong-dan/' + h.id + '">' + U.esc(h.tieuDe.replace(/^Bước \d+\.\s*/, '')) + '</a><span>' + U.esc(h.tomTat) + '</span></li>'; }).join('') + '</ol>' :
          '<ul class="link-list">' + list.map(function (h) { return '<li><a href="#/huong-dan/' + h.id + '">' + U.esc(h.tieuDe) + '</a><span class="muted small">' + U.esc(h.tomTat) + '</span></li>'; }).join('') + '</ul>');
        return UI.card({ title: g.ten, body: body });
      }).join('') + '</div>';
    return 'Hướng dẫn';
  };

  /* ---------------- Xu hướng ---------------- */
  P.trends = function (pg, r) {
    var id = r.parts[1];
    if (id) {
      var f = UI.field(id);
      if (!f) return notFound(pg, 'ngành');
      UI.setPrefField(f.id);
      pg.innerHTML = crumbs([['Trang chủ', '#/'], ['Xu hướng nghiên cứu', '#/xu-huong'], [f.ten, '']]) + TR.fieldChips(f.id) +
        UI.card({ num: 2, title: 'Xu hướng nghiên cứu — ' + f.ten, bodyId: 'tr-full' });
      TR.fieldFull(pg.querySelector('#tr-full'), f);
      return 'Xu hướng ' + f.ten;
    }
    pg.innerHTML = '<h1>Xu hướng nghiên cứu</h1><p class="lead">Chọn ngành để xem số bài báo mỗi năm của các chủ đề đang được quan tâm, chủ đề tăng nhanh, bài mới và bài được trích dẫn nhiều. ' +
      'Muốn xem xu hướng của một ý tưởng cụ thể, gõ ý tưởng vào ô tìm kiếm ở trên.</p>' + TR.fieldGrid(UI.prefField());
    return 'Xu hướng nghiên cứu';
  };

  /* ---------------- Tìm tạp chí ---------------- */
  P.journals = function (pg, r) {
    var y = String(r.query.y || '').trim();
    var terms = r.query.tk ? String(r.query.tk).split(';').map(function (s) { return s.trim(); }).filter(Boolean) : null;
    var form = '<form class="idea-form" data-idea><label for="idea-in">Ý tưởng hoặc tên bài dự kiến (tiếng Việt hoặc tiếng Anh)</label>' +
      '<div class="kw-row"><input id="idea-in" name="y" type="text" autocomplete="off" value="' + U.esc(y) + '" placeholder="Ví dụ: Công bố thông tin ESG và hiệu quả doanh nghiệp"><button type="submit" class="btn primary">Tìm tạp chí</button></div></form>';
    pg.innerHTML = '<h1>Tìm tạp chí mục tiêu</h1>' + form +
      (y ? UI.card({ num: 3, title: 'Tìm tạp chí mục tiêu', bodyId: 'jf', cls: 'wide' }) + UI.card({ num: 4, title: 'Bảng kiểm cho bài này', bodyId: 'ck', cls: 'wide' }) :
        '<p class="lead">Cẩm nang đổi ý tưởng sang từ khóa tiếng Anh, rồi tìm các tạp chí đã đăng nhiều bài gần chủ đề từ năm ' + J.dates().sinceYear +
        ', kèm số ngày từ nhận đến đăng, phí đăng và đường dẫn kiểm tra Scopus, Web of Science.</p>' +
        '<p class="muted">Ví dụ: <a href="#/tap-chi?y=' + encodeURIComponent('Công bố thông tin ESG và hiệu quả doanh nghiệp') + '">Công bố thông tin ESG và hiệu quả doanh nghiệp</a> · ' +
        '<a href="#/tap-chi?y=' + encodeURIComponent('Ý định mua sản phẩm xanh của sinh viên') + '">Ý định mua sản phẩm xanh của sinh viên</a> · ' +
        '<a href="#/tap-chi?y=' + encodeURIComponent('fintech and bank profitability') + '">fintech and bank profitability</a></p>' +
        '<div class="sl-wrap">' + J.shortlistHtml() + '</div>');
    pg.querySelector('[data-idea]').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = e.target.y.value.trim();
      if (v) window.location.hash = U.hash('/tap-chi', { y: v });
    });
    if (!y) {
      pg.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act="sl-del"]');
        if (b) { J.shortlist.remove(b.getAttribute('data-id')); pg.querySelector('.sl-wrap').innerHTML = J.shortlistHtml(); }
      });
      return 'Tìm tạp chí mục tiêu';
    }
    J.finder(pg.querySelector('#jf'), { q: y, terms: terms, onTerms: function (list) { U.replaceHash(U.hash('/tap-chi', { y: y, tk: list.join(';') })); } });
    CK.compact(pg.querySelector('#ck'), {});
    return 'Tìm tạp chí: ' + y;
  };

  /* ---------------- Bảng kiểm ---------------- */
  P.checklist = function (pg, r) {
    pg.innerHTML = '<h1>Bảng kiểm cho bài này</h1><p class="lead">Kiểm tra trước khi nộp bài. Chọn loại bài và tạp chí dự định nộp; đánh dấu được lưu trên trình duyệt này.</p>' +
      UI.card({ num: 4, title: 'Bảng kiểm cho bài này', bodyId: 'ck-full', cls: 'wide' });
    CK.full(pg.querySelector('#ck-full'), r.query);
    return 'Bảng kiểm';
  };

  /* ---------------- Thuật ngữ ---------------- */
  P.glossary = function (pg) {
    var list = D.thuatNgu.slice().sort(function (a, b) { return a.en.localeCompare(b.en); });
    pg.innerHTML = '<h1>Thuật ngữ</h1><p class="lead">' + list.length + ' thuật ngữ thường gặp khi công bố quốc tế.</p>' +
      '<div class="filter-row"><label class="grow"><span class="sr-only">Lọc thuật ngữ</span><input type="search" data-filter placeholder="Lọc theo tiếng Anh hoặc tiếng Việt"></label></div>' +
      '<div class="table-wrap"><table class="tbl gloss"><thead><tr><th scope="col">Tiếng Anh</th><th scope="col">Tiếng Việt</th><th scope="col">Giải thích</th></tr></thead><tbody>' +
      list.map(function (t) {
        return '<tr data-k="' + U.esc(T.norm(t.en + ' ' + t.vi)) + '"><th scope="row">' + U.esc(t.en) + '</th><td>' + U.esc(t.vi) + '</td><td>' + U.esc(t.dn) +
          (t.hd && UI.qa(t.hd) ? ' <a href="#/hoi-dap/' + t.hd + '">Xem giải đáp</a>' : '') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="muted small">Bảng thuật ngữ Việt – Anh dùng để đổi ý tưởng sang từ khóa tiếng Anh có ' +
      D.tuDien.reduce(function (s, g) { return s + (g.an ? 0 : g.muc.length); }, 0) + ' mục, chia theo ngành (tệp <code>data/tu-dien.js</code>).</p>';
    var input = pg.querySelector('[data-filter]');
    input.addEventListener('input', function () {
      var v = T.norm(input.value);
      pg.querySelectorAll('tbody tr').forEach(function (tr) { tr.hidden = !!v && tr.getAttribute('data-k').indexOf(v) < 0; });
    });
    return 'Thuật ngữ';
  };

  /* ---------------- Quy định ---------------- */
  P.rules = function (pg) {
    var QD = D.quyDinh;
    function listTable(arr, pub) {
      if (!arr.length) return '<p class="muted">Chưa nhập.</p>';
      return '<div class="table-wrap"><table class="tbl"><thead><tr><th scope="col">' + (pub ? 'Nhà xuất bản' : 'Tạp chí') + '</th>' + (pub ? '' : '<th scope="col">ISSN</th>') + '<th scope="col">Ghi chú</th></tr></thead><tbody>' +
        arr.map(function (e) { return '<tr><th scope="row">' + U.esc(e.ten) + '</th>' + (pub ? '' : '<td>' + U.esc((e.issn || []).join(', ')) + '</td>') + '<td>' + U.esc(e.ghiChu || '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    }
    var empty = !QD.khuyenKhich.length && !QD.khongKhuyenKhich.length && !QD.nhaXuatBanKhongKhuyenKhich.length;
    pg.innerHTML = '<h1>Quy định của Trường</h1><p class="lead">Tóm tắt các văn bản liên quan đến công bố khoa học. Khi có khác biệt, văn bản gốc là căn cứ. Cập nhật: ' + U.esc(QD.capNhat) + '.</p>' +
      rulesBox() +
      UI.card({ title: 'Văn bản liên quan', body: '<ul class="doc-list">' + QD.vanBan.map(function (v) {
        return '<li><strong>' + U.esc(v.so) + '</strong>' + (v.ngay ? ' ngày ' + U.esc(v.ngay) : '') + ' — ' + U.esc(v.coQuan) + '<br>' + U.esc(v.ten) +
          (v.tomTat ? '<span class="muted small">' + U.esc(v.tomTat) + '</span>' : '') + (v.u ? ' ' + U.link(v.u, 'Xem văn bản') : '') + '</li>';
      }).join('') + '</ul>' }) +
      UI.card({ title: 'Danh mục tạp chí (Thông báo số 735/TB-ĐHTĐ)', body: (empty ? '<div class="alert">' + U.esc(QD.ghiChuDanhMuc) + '</div>' : '') +
        '<h3>Tạp chí Trường khuyến khích</h3>' + listTable(QD.khuyenKhich) +
        '<h3>Tạp chí Trường không khuyến khích</h3>' + listTable(QD.khongKhuyenKhich) +
        '<h3>Nhà xuất bản Trường không khuyến khích</h3>' + listTable(QD.nhaXuatBanKhongKhuyenKhich, true) +
        '<p class="muted small">Đơn vị quản lý khoa học nhập danh mục vào tệp <code>cam-nang/data/quy-dinh.js</code>; khi tìm tạp chí, cẩm nang tự gắn nhãn theo ISSN.</p>' }) +
      UI.card({ title: 'Hỗ trợ kinh phí công bố', body: '<p>Điều kiện và mức hỗ trợ theo Quy chế chi tiêu nội bộ và Thông báo số 735/TB-ĐHTĐ. Lưu minh chứng ngay từ khi nộp bài; sau khi bài được đăng, kê khai trên Cổng hỗ trợ và quản lý nghiên cứu.</p>' +
        '<p class="see-also"><a href="#/huong-dan/ho-so-ho-tro">Hồ sơ đề nghị hỗ trợ</a> · <a href="#/hoi-dap/ho-tro-kinh-phi">Giải đáp</a>' +
        (C.LINK_KE_KHAI ? ' · <a href="' + U.esc(U.safeUrl(C.LINK_KE_KHAI)) + '">Kê khai bài báo</a>' : '') + '</p>' });
    return 'Quy định của Trường';
  };

  /* ---------------- Tự kiểm tra ---------------- */
  var LAN = [['truoc', 'Trước khi dùng cẩm nang'], ['sau', 'Sau khi dùng cẩm nang'], ['on-tap', 'Ôn tập']];
  P.quiz = function (pg) {
    var Q = D.tracNghiem;
    function history() {
      var h = U.store.get('quiz', []);
      if (!h.length) return '';
      var avg = function (k) { var a = h.filter(function (x) { return x.lan === k; }); return a.length ? (a.reduce(function (s, x) { return s + x.diem; }, 0) / a.length) : null; };
      var b = avg('truoc'), s = avg('sau');
      return '<h3>Kết quả đã làm trên máy này</h3><div class="table-wrap"><table class="tbl compact"><thead><tr><th scope="col">Ngày</th><th scope="col">Lần làm</th><th scope="col" class="num">Điểm</th></tr></thead><tbody>' +
        h.slice(-10).reverse().map(function (x) {
          return '<tr><td>' + U.fmtDate(x.t) + '</td><td>' + U.esc((LAN.filter(function (l) { return l[0] === x.lan; })[0] || ['', x.lan])[1]) + '</td><td class="num">' + x.diem + '/' + x.tong + '</td></tr>';
        }).join('') + '</tbody></table></div>' +
        (b != null && s != null ? '<p>Điểm trung bình: trước <strong>' + num(Math.round(b * 10) / 10) + '</strong>, sau <strong>' + num(Math.round(s * 10) / 10) + '</strong> (chênh lệch ' + (s - b >= 0 ? '+' : '') + num(Math.round((s - b) * 10) / 10) + ' câu).</p>' : '');
    }
    pg.innerHTML = '<h1>Tự kiểm tra</h1><p class="lead">' + Q.length + ' câu trắc nghiệm, khoảng 5 phút. Khi chạy thử, làm một lần trước khi dùng cẩm nang và một lần sau vài tuần sử dụng để so sánh.</p>' +
      '<form class="quiz" data-quiz><fieldset class="lan"><legend>Lần làm</legend>' + LAN.map(function (l, i) {
        return '<label class="radio"><input type="radio" name="lan" value="' + l[0] + '"' + (i === 0 ? ' checked' : '') + '> ' + l[1] + '</label>';
      }).join('') + '</fieldset>' +
      Q.map(function (q, i) {
        return '<fieldset class="qz" data-qz="' + i + '"><legend><span class="qn">' + (i + 1) + '</span>' + U.esc(q.hoi) + '</legend>' + q.chon.map(function (c, k) {
          return '<label class="radio"><input type="radio" name="c' + i + '" value="' + k + '"> ' + U.esc(c) + '</label>';
        }).join('') + '<div class="qz-ex" hidden></div></fieldset>';
      }).join('') + '<p><button type="submit" class="btn primary">Nộp bài</button> <span class="muted small" data-left></span></p></form>' +
      '<div data-result></div><div data-hist>' + history() + '</div>';
    var form = pg.querySelector('[data-quiz]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ans = Q.map(function (q, i) { var c = form.querySelector('input[name="c' + i + '"]:checked'); return c ? +c.value : null; });
      var miss = ans.filter(function (a) { return a == null; }).length;
      if (miss && !window.confirm('Còn ' + miss + ' câu chưa trả lời. Vẫn nộp bài?')) return;
      var diem = 0;
      Q.forEach(function (q, i) {
        var ok = ans[i] === q.dung; if (ok) diem++;
        var fs = form.querySelector('[data-qz="' + i + '"]'), ex = fs.querySelector('.qz-ex');
        fs.classList.toggle('right', ok); fs.classList.toggle('wrong', !ok);
        ex.hidden = false;
        ex.innerHTML = '<strong>' + (ok ? 'Đúng.' : 'Chưa đúng. Đáp án: ' + U.esc(q.chon[q.dung]) + '.') + '</strong> ' + U.esc(q.giaiThich) +
          (q.hd && UI.qa(q.hd) ? ' <a href="#/hoi-dap/' + q.hd + '">Xem giải đáp</a>' : '');
      });
      var lan = form.querySelector('input[name="lan"]:checked').value;
      U.store.push('quiz', { t: Date.now(), lan: lan, diem: diem, tong: Q.length, ans: ans }, 200);
      var res = pg.querySelector('[data-result]');
      res.innerHTML = '<div class="score" role="status">Bạn trả lời đúng <strong>' + diem + '/' + Q.length + '</strong> câu.</div>';
      pg.querySelector('[data-hist]').innerHTML = history();
      res.scrollIntoView({ block: 'center' });
      form.querySelector('button[type="submit"]').textContent = 'Nộp lại';
    });
    return 'Tự kiểm tra';
  };

  /* ---------------- Giới thiệu và số liệu chạy thử ---------------- */
  P.about = function (pg) {
    var logQ = U.store.get('log:q', []), fb = U.store.get('log:fb', []), quiz = U.store.get('quiz', []), timer = U.store.get('log:timer', []);
    var asked = logQ.filter(function (x) { return x.y === 'giai-dap' && !x.m; });
    var okN = asked.filter(function (x) { return x.ok; }).length;
    var avgQuiz = function (k) { var a = quiz.filter(function (x) { return x.lan === k; }); return a.length ? Math.round(a.reduce(function (s, x) { return s + x.diem; }, 0) / a.length * 10) / 10 : null; };
    var tAvg = timer.length ? U.median(timer.map(function (x) { return x.ms; })) : null;
    var stats = [
      ['Số lượt tìm kiếm', U.fmtNum(logQ.length)],
      ['Câu hỏi có câu trả lời phù hợp', asked.length ? Math.round(okN / asked.length * 100) + '% (' + okN + '/' + asked.length + ')' : '–'],
      ['Đánh giá câu trả lời (có ích / chưa)', fb.filter(function (x) { return x.v > 0; }).length + ' / ' + fb.filter(function (x) { return x.v < 0; }).length],
      ['Điểm tự kiểm tra trung bình (trước → sau)', (avgQuiz('truoc') != null ? num(avgQuiz('truoc')) : '–') + ' → ' + (avgQuiz('sau') != null ? num(avgQuiz('sau')) : '–')],
      ['Thời gian chọn được 3 tạp chí (trung vị)', tAvg != null ? J.fmtDur(tAvg) + ' (' + timer.length + ' lần)' : '–']
    ];
    pg.innerHTML = '<h1>Giới thiệu</h1>' +
      UI.card({ title: C.TEN_TRANG, body:
        '<p>Cẩm nang giúp giảng viên, người học tra cứu nhanh khi viết và công bố bài báo quốc tế: một ô tìm kiếm, không cần tài khoản, dùng được trên máy tính và điện thoại.</p>' +
        '<ol class="func"><li><strong>Giải đáp vướng mắc</strong> — giải thích ngắn bằng tiếng Việt, ví dụ theo ngành, nguồn tham khảo.</li>' +
        '<li><strong>Xu hướng nghiên cứu</strong> — số bài mỗi năm của các chủ đề trong ngành; bài mới, bài được trích dẫn nhiều.</li>' +
        '<li><strong>Tìm tạp chí mục tiêu</strong> — từ ý tưởng tiếng Việt: tạp chí đăng bài gần chủ đề, số ngày từ nhận đến đăng, phí đăng.</li>' +
        '<li><strong>Bảng kiểm cho bài này</strong> — các mục cần kiểm tra trước khi nộp, gắn với tạp chí đã chọn.</li></ol>' +
        '<p><strong>Đơn vị biên soạn:</strong> ' + U.esc(C.DON_VI_BIEN_SOAN) + (C.NHOM_TAC_GIA ? '<br><strong>Nhóm tác giả:</strong> ' + U.esc(C.NHOM_TAC_GIA) : '') +
        '<br><strong>Phiên bản:</strong> ' + U.esc(C.PHIEN_BAN) + ' · <strong>Rà soát nội dung:</strong> ' + U.esc(C.NGAY_RA_SOAT) + '</p>' }) +
      UI.card({ title: 'Dữ liệu và giới hạn', body:
        '<ul><li>Số liệu tạp chí, xu hướng lấy trực tiếp tại thời điểm tra từ ' + U.link('https://openalex.org/', 'OpenAlex') + ', ' + U.link('https://www.crossref.org/', 'Crossref') + ' và ' + U.link('https://doaj.org/', 'DOAJ') +
        ' (dữ liệu mở), lưu đệm trên trình duyệt 1–7 ngày.</li>' +
        '<li>Số liệu chỉ để định hướng; chỉ mục Scopus, Web of Science, hạng Q và phí đăng phải kiểm tra lại trên trang chính thức trước khi nộp bài.</li>' +
        '<li>Đổi ý tưởng tiếng Việt sang tiếng Anh dùng bảng thuật ngữ theo ngành, chưa phủ hết mọi từ; luôn xem lại từ khóa tiếng Anh được dùng.</li>' +
        '<li>Nội dung giải đáp, hướng dẫn được rà soát mỗi học kỳ; mỗi ngành có thể bổ sung ví dụ, từ khóa (xem tệp <code>cam-nang/README.md</code> trên GitHub).</li></ul>' }) +
      UI.card({ title: 'Số liệu chạy thử trên máy này', body:
        '<p class="muted small">Cẩm nang không thu thập dữ liệu về máy chủ. Các số liệu dưới đây chỉ lưu trên trình duyệt này; khi chạy thử, người dùng tải tệp CSV và gửi cho nhóm biên soạn.</p>' +
        '<dl class="stats">' + stats.map(function (s) { return '<div><dt>' + s[0] + '</dt><dd>' + s[1] + '</dd></div>'; }).join('') + '</dl>' +
        '<p><button type="button" class="btn" data-act="exp">Tải số liệu (CSV)</button> <button type="button" class="btn-sm" data-act="clr-log">Xóa số liệu chạy thử</button> ' +
        '<button type="button" class="btn-sm" data-act="clr-cache">Xóa bộ nhớ đệm dữ liệu</button></p>' });
    pg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'exp') {
        var rows = [['loai', 'thoi_gian', 'noi_dung', 'y_dinh', 'che_do', 'ket_qua', 'diem', 'gia_tri']];
        U.store.get('log:q', []).forEach(function (x) { rows.push(['tim-kiem', new Date(x.t).toISOString(), x.q, x.y, x.m || '', x.top, x.s, x.ok]); });
        U.store.get('log:fb', []).forEach(function (x) { rows.push(['danh-gia', new Date(x.t).toISOString(), x.q, '', '', x.id, '', x.v]); });
        U.store.get('log:chua-co', []).forEach(function (x) { rows.push(['chua-co-tra-loi', new Date(x.t).toISOString(), x.q, '', '', '', '', '']); });
        U.store.get('quiz', []).forEach(function (x) { rows.push(['tu-kiem-tra', new Date(x.t).toISOString(), (x.ans || []).join(' '), x.lan, '', '', x.diem + '/' + x.tong, x.diem]); });
        U.store.get('log:timer', []).forEach(function (x) { rows.push(['chon-3-tap-chi', new Date(x.t).toISOString(), x.q, '', '', '', '', Math.round(x.ms / 1000)]); });
        U.download('cam-nang-so-lieu-chay-thu-' + U.isoDate(new Date()) + '.csv', U.csv(rows));
      } else if (act === 'clr-log') {
        if (window.confirm('Xóa toàn bộ số liệu chạy thử trên máy này?')) { ['log:q', 'log:fb', 'log:timer', 'log:chua-co', 'quiz'].forEach(U.store.del); U.toast('Đã xóa.'); CN.app.render(); }
      } else if (act === 'clr-cache') {
        var n = U.cache.purge(); U.toast('Đã xóa ' + n + ' mục lưu đệm.');
      }
    });
    return 'Giới thiệu';
  };
})();
