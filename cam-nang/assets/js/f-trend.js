/* Chức năng 2: Xu hướng nghiên cứu theo ngành và theo ý tưởng (dữ liệu OpenAlex). */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, A = CN.api, UI = CN.ui, D = CN.data;
  var TR = CN.trend = {};
  var Y = UI.Y;
  var YRS = [Y - 3, Y - 2, Y - 1, Y];

  function growth(a, b) {
    if (a == null || b == null) return null;
    if (!a) return b ? Infinity : null;
    return (b - a) / a;
  }
  TR.growth = growth;
  function gKey(g) { return g == null ? -1e9 : g === Infinity ? 1e9 : g; }
  function plainEn(en) { return String(en || '').replace(/"/g, '').trim(); }

  /* Số bài mỗi năm của tất cả chủ đề trong ngành. */
  TR.loadField = function (f, onEach) {
    var rows = f.chuDe.map(function (cd, i) { return { i: i, cd: cd, c: null, g: null, err: null, t: 0 }; });
    return Promise.all(rows.map(function (r) {
      return A.yearCounts(r.cd.en, YRS[0], YRS[3], 'title', true).then(function (e) {
        r.c = e.v; r.t = e.t; r.g = growth(r.c[Y - 3] || 0, r.c[Y - 1] || 0);
        if (onEach) onEach(r);
      }, function (err) { r.err = err; if (onEach) onEach(r); });
    })).then(function () { return rows; });
  };

  function sortRows(rows, mode) {
    return rows.slice().sort(function (a, b) {
      if (a.err || !a.c) return 1;
      if (b.err || !b.c) return -1;
      if (mode === 'nhieu') return (b.c[Y - 1] || 0) - (a.c[Y - 1] || 0);
      return gKey(b.g) - gKey(a.g);
    });
  }

  function nameCell(cd) {
    return '<th scope="row"><span class="t-vi">' + U.esc(cd.vi) + '</span><span class="t-en">' + U.esc(plainEn(cd.en)) + '</span></th>';
  }

  function fullRow(r) {
    var h = '<tr data-i="' + r.i + '">' + nameCell(r.cd);
    if (r.err) return h + '<td colspan="6" class="muted">Chưa tải được. <button type="button" class="btn-link" data-act="tr-retry">Thử lại</button></td></tr>';
    if (!r.c) return h + YRS.map(function (y) { return '<td class="num" data-y="' + y + (y === Y ? '*' : '') + '"><span class="ph"></span></td>'; }).join('') + '<td></td><td></td></tr>';
    h += YRS.map(function (y) { return '<td class="num' + (y === Y ? ' partial-c' : '') + '" data-y="' + y + (y === Y ? '*' : '') + '">' + U.fmtNum(r.c[y] || 0) + '</td>'; }).join('');
    h += '<td class="num g">' + UI.spark(YRS.map(function (y) { return r.c[y] || 0; }), true) + UI.growth(r.g) + '</td>';
    h += '<td class="links"><button type="button" class="btn-link" data-act="tr-works" data-sort="moi">Bài mới</button> · ' +
      '<button type="button" class="btn-link" data-act="tr-works" data-sort="trich-dan">Bài được trích dẫn nhiều</button> · ' +
      '<a href="' + U.esc(U.hash('/tim', { q: plainEn(r.cd.en), 'che-do': 'tap-chi' })) + '">Tìm tạp chí</a></td>';
    return h + '</tr>';
  }

  function compactRow(r) {
    var h = '<tr>' + nameCell(r.cd);
    if (r.err || !r.c) return h + '<td colspan="3" class="muted">–</td></tr>';
    return h + '<td class="num">' + U.fmtNum(r.c[Y - 3] || 0) + '</td><td class="num">' + U.fmtNum(r.c[Y - 1] || 0) + '</td><td class="num g">' + UI.growth(r.g) + '</td></tr>';
  }

  var METHOD = '<details class="method"><summary>Cách tính</summary><ul>' +
    '<li>Số bài báo (loại <em>article</em>) có <strong>tên bài</strong> chứa từ khóa tiếng Anh của chủ đề, đếm theo năm xuất bản trên OpenAlex.</li>' +
    '<li>Năm ' + Y + '* tính đến ngày tra; số liệu các năm gần nhất còn tăng thêm do cơ sở dữ liệu cập nhật chậm.</li>' +
    '<li>Mức tăng so sánh năm ' + (Y - 1) + ' với năm ' + (Y - 3) + '. Chủ đề có ít bài thì mức tăng dễ dao động.</li>' +
    '<li>Danh sách chủ đề của từng ngành được rà soát mỗi học kỳ (tệp <code>data/nganh.js</code>).</li></ul></details>';

  /* Bảng xu hướng đầy đủ của một ngành. */
  TR.fieldFull = function (el, f) {
    var sortMode = U.store.get('xh-sort', 'tang');
    var rows = null;
    el.innerHTML =
      '<div class="toolbar"><span class="muted">Sắp xếp:</span><div class="segs" role="group" aria-label="Sắp xếp">' +
      '<button type="button" class="seg" data-act="tr-sort" data-v="tang">Tăng nhanh nhất</button>' +
      '<button type="button" class="seg" data-act="tr-sort" data-v="nhieu">Nhiều bài nhất</button></div></div>' +
      '<div class="table-wrap"><table class="tbl trend-tbl"><thead><tr><th scope="col">Chủ đề (số bài mỗi năm)</th>' +
      YRS.map(function (y) { return '<th scope="col" class="num">' + y + (y === Y ? '*' : '') + '</th>'; }).join('') +
      '<th scope="col" class="num">' + (Y - 1) + ' so với ' + (Y - 3) + '</th><th scope="col">Xem</th></tr></thead><tbody></tbody></table></div>' +
      '<p class="src" data-src>Nguồn: OpenAlex.</p>' + METHOD +
      '<h3>Chủ đề tăng nhanh theo phân loại tự động của OpenAlex</h3>' +
      '<p class="muted small">Các chủ đề (topic) OpenAlex tự gán cho bài báo thuộc nhóm ngành này; xếp theo mức tăng số bài năm ' + (Y - 1) + ' so với ' + (Y - 3) + ' (chủ đề có từ 40 bài/năm).</p>' +
      '<div data-topics></div>';
    var tbody = el.querySelector('tbody');
    function paintSort() {
      el.querySelectorAll('[data-act="tr-sort"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === sortMode ? 'true' : 'false'); });
    }
    function render() {
      if (!U.isAlive(el)) return;
      var list = rows.every(function (r) { return r.c || r.err; }) ? sortRows(rows, sortMode) : rows;
      tbody.innerHTML = list.map(fullRow).join('');
      var t = Math.max.apply(null, rows.map(function (r) { return r.t || 0; }));
      if (t) el.querySelector('[data-src]').innerHTML = 'Nguồn: OpenAlex. Ngày tra: ' + U.fmtDate(t) + '. *Năm ' + Y + ' tính đến ngày tra.';
    }
    rows = f.chuDe.map(function (cd, i) { return { i: i, cd: cd, c: null, g: null, err: null, t: 0 }; });
    paintSort(); render();
    function load(list) {
      list.forEach(function (r) {
        r.err = null;
        A.yearCounts(r.cd.en, YRS[0], YRS[3], 'title', true).then(function (e) {
          r.c = e.v; r.t = e.t; r.g = growth(r.c[Y - 3] || 0, r.c[Y - 1] || 0);
        }, function (err) { r.err = err; }).then(render);
      });
    }
    load(rows);

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b || !el.contains(b)) return;
      var act = b.getAttribute('data-act');
      if (act === 'tr-sort') { sortMode = b.getAttribute('data-v'); U.store.set('xh-sort', sortMode); paintSort(); render(); return; }
      var tr = b.closest('tr[data-i]');
      if (!tr) return;
      var r = rows[+tr.getAttribute('data-i')];
      if (act === 'tr-retry') { load([r]); return; }
      if (act === 'tr-works') {
        var sort = b.getAttribute('data-sort');
        UI.toggleRow(tr, sort, 7, function (box) {
          UI.works(box, { q: r.cd.en, raw: true, field: 'title', sort: sort, n: 8, from: (sort === 'moi' ? Y - 1 : Y - 3) + '-01-01' },
            (sort === 'moi' ? 'Bài mới nhất' : 'Bài được trích dẫn nhiều nhất từ ' + (Y - 3)) + ' — ' + U.esc(r.cd.vi));
        });
      }
    });

    TR.topics(el.querySelector('[data-topics]'), f);
  };

  /* Chủ đề tăng nhanh theo phân loại tự động của OpenAlex. */
  TR.topics = function (el, f) {
    if (!f.subfield || !f.subfield.length) { el.innerHTML = '<p class="muted">Ngành này chưa gán nhóm ngành OpenAlex.</p>'; return; }
    el.innerHTML = UI.loading('Đang tải phân loại chủ đề của OpenAlex…');
    Promise.all([A.topicCounts(f.subfield, Y - 3), A.topicCounts(f.subfield, Y - 1)]).then(function (res) {
      if (!U.isAlive(el)) return;
      var a = {};
      res[0].v.forEach(function (x) { a[x.id] = x.count; });
      var list = res[1].v.filter(function (x) { return x.count >= 40; }).map(function (x) {
        return { id: x.id, name: x.name, c1: a[x.id] || 0, c2: x.count, g: growth(a[x.id] || 0, x.count) };
      });
      list.sort(function (p, q) { return gKey(q.g) - gKey(p.g); });
      list = list.slice(0, 10);
      if (!list.length) { el.innerHTML = '<p class="muted">Chưa đủ dữ liệu.</p>'; return; }
      el.innerHTML = '<div class="table-wrap"><table class="tbl"><thead><tr><th scope="col">Chủ đề (tên theo OpenAlex)</th><th scope="col" class="num">' + (Y - 3) +
        '</th><th scope="col" class="num">' + (Y - 1) + '</th><th scope="col" class="num">Tăng</th><th scope="col">Xem</th></tr></thead><tbody>' +
        list.map(function (x, i) {
          return '<tr data-k="' + i + '"><th scope="row">' + U.esc(x.name) + '</th><td class="num">' + U.fmtNum(x.c1) + '</td><td class="num">' + U.fmtNum(x.c2) +
            '</td><td class="num g">' + UI.growth(x.g) + '</td><td class="links"><button type="button" class="btn-link" data-act="tp-works">Bài mới</button></td></tr>';
        }).join('') + '</tbody></table></div><p class="src">Nguồn: OpenAlex (phân loại chủ đề tự động). Ngày tra: ' + U.fmtDate(res[1].t) + '.</p>';
      el.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act="tp-works"]');
        if (!b) return;
        var tr = b.closest('tr'), x = list[+tr.getAttribute('data-k')];
        UI.toggleRow(tr, 'moi', 5, function (box) {
          UI.works(box, { topic: x.id, sort: 'moi', n: 8, from: (Y - 1) + '-01-01' }, 'Bài mới nhất — ' + U.esc(x.name));
        });
      });
    }, function (err) { UI.showError(el, err, function () { TR.topics(el, f); }); });
  };

  /* Bảng rút gọn: các chủ đề tăng nhanh nhất của ngành (trên trang kết quả). */
  TR.fieldCompact = function (el, f, n) {
    el.innerHTML = '<p class="sub-h">Ngành ' + U.esc(f.ten) + '</p>' + UI.loading('Đang đếm số bài theo năm…');
    TR.loadField(f).then(function (rows) {
      if (!U.isAlive(el)) return;
      var ok = rows.filter(function (r) { return r.c; });
      if (!ok.length) { UI.showError(el, rows[0] && rows[0].err, function () { TR.fieldCompact(el, f, n); }); return; }
      var list = sortRows(ok, 'tang').slice(0, n || 4);
      var t = Math.max.apply(null, ok.map(function (r) { return r.t; }));
      el.innerHTML = '<p class="sub-h">Ngành ' + U.esc(f.ten) + ' — chủ đề tăng nhanh</p>' +
        '<div class="table-wrap"><table class="tbl compact"><thead><tr><th scope="col">Chủ đề (số bài mỗi năm)</th><th scope="col" class="num">' + (Y - 3) +
        '</th><th scope="col" class="num">' + (Y - 1) + '</th><th scope="col" class="num">Tăng</th></tr></thead><tbody>' + list.map(compactRow).join('') + '</tbody></table></div>' +
        '<p class="src">Nguồn: OpenAlex (số bài có tên bài chứa từ khóa). Ngày tra: ' + U.fmtDate(t) + '.</p>' +
        '<p class="see-also"><a href="#/xu-huong/' + f.id + '">Xem đủ ' + f.chuDe.length + ' chủ đề của ngành →</a></p>';
    });
  };

  /* Xu hướng của chính ý tưởng: số bài có tiêu đề/tóm tắt chứa các từ khóa, theo năm. */
  TR.idea = function (el, terms, o) {
    o = o || {};
    var q = terms.join(' ');
    var y0 = Y - (o.years || 6) + 1;
    el.innerHTML = UI.loading('Đang đếm số bài theo năm…');
    A.yearCounts(q, y0, Y, 'title_and_abstract').then(function (e) {
      if (!U.isAlive(el)) return;
      var c = e.v, pts = [];
      for (var y = y0; y <= Y; y++) pts.push({ x: String(y), v: c[y] || 0, partial: y === Y });
      var a = c[y0] || 0, b = c[Y - 1] || 0, g = growth(a, b);
      var msg = 'Năm ' + (Y - 1) + ' có <strong>' + U.fmtNum(b) + '</strong> bài báo có tiêu đề hoặc tóm tắt chứa các từ khóa' +
        (g != null && g !== Infinity && a ? ', ' + UI.growthText(g) + ' so với năm ' + y0 : '') + '.';
      el.innerHTML = '<p class="kw-line">Từ khóa: <strong>' + U.esc(terms.join(', ')) + '</strong></p>' +
        '<div class="chart">' + UI.columns(pts, { w: o.w || 300, h: o.h || 120, label: 'Số bài báo mỗi năm chứa các từ khóa ' + terms.join(', ') }) + '</div>' +
        '<p>' + msg + '</p>' +
        '<details class="table-view"><summary>Bảng số liệu</summary><table class="tbl compact"><thead><tr>' + pts.map(function (p) { return '<th scope="col" class="num">' + p.x + (p.partial ? '*' : '') + '</th>'; }).join('') +
        '</tr></thead><tbody><tr>' + pts.map(function (p) { return '<td class="num">' + U.fmtNum(p.v) + '</td>'; }).join('') + '</tr></tbody></table></details>' +
        '<p class="see-also"><button type="button" class="btn-link" data-act="id-works" data-sort="moi">Bài mới</button> · ' +
        '<button type="button" class="btn-link" data-act="id-works" data-sort="trich-dan">Bài được trích dẫn nhiều</button></p>' +
        '<div class="works-box" data-works></div>' +
        '<p class="src">Nguồn: OpenAlex. Ngày tra: ' + U.fmtDate(e.t) + '. *Năm ' + Y + ' tính đến ngày tra.</p>';
      var box = el.querySelector('[data-works]'), cur = '';
      el.addEventListener('click', function (ev) {
        var btn = ev.target.closest('[data-act="id-works"]');
        if (!btn) return;
        var sort = btn.getAttribute('data-sort');
        if (cur === sort) { box.innerHTML = ''; cur = ''; return; }
        cur = sort;
        UI.works(box, { q: q, field: 'title_and_abstract', sort: sort, n: 6, from: (sort === 'moi' ? Y - 1 : Y - 3) + '-01-01' },
          sort === 'moi' ? 'Bài mới nhất' : 'Bài được trích dẫn nhiều nhất từ ' + (Y - 3));
      });
    }, function (err) { UI.showError(el, err, function () { TR.idea(el, terms, o); }); });
  };

  /* Lưới các ngành. */
  TR.fieldGrid = function (active) {
    return '<div class="field-grid">' + D.nganh.map(function (f) {
      return '<a class="field-tile' + (f.id === active ? ' active' : '') + '" href="#/xu-huong/' + f.id + '"><strong>' + U.esc(f.ten) + '</strong><span>' + f.chuDe.length + ' chủ đề theo dõi</span></a>';
    }).join('') + '</div>';
  };
  TR.fieldChips = function (active) {
    return '<nav class="chips" aria-label="Chọn ngành">' + D.nganh.map(function (f) {
      return '<a class="chip' + (f.id === active ? ' active' : '') + '" href="#/xu-huong/' + f.id + '"' + (f.id === active ? ' aria-current="page"' : '') + '>' + U.esc(f.ngan) + '</a>';
    }).join('') + '</nav>';
  };
})();
