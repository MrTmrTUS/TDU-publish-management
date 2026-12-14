/* Chức năng 4: Bảng kiểm cho bài này (lưu đánh dấu trên trình duyệt, theo từng tạp chí). */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, UI = CN.ui, J = CN.journal, D = CN.data, A = CN.api;
  var BK = D.bangKiem;
  var CK = CN.check = {};
  var ITEMS = {};
  BK.nhom.forEach(function (g) {
    (g.muc || []).forEach(function (m) { ITEMS[m.id] = m; });
    Object.keys(g.theoLoai || {}).forEach(function (k) { g.theoLoai[k].forEach(function (m) { ITEMS[m.id] = m; }); });
  });
  CK.item = function (id) { return ITEMS[id]; };

  function key(jid) { return 'bk:' + (jid || 'chung'); }
  CK.state = function (jid) { var s = U.store.get(key(jid), {}); return s && typeof s === 'object' ? s : {}; };
  CK.setItem = function (jid, id, v) { var s = CK.state(jid); if (v) s[id] = 1; else delete s[id]; U.store.set(key(jid), s); };
  CK.clear = function (jid) { U.store.del(key(jid)); };

  function hostOf(u) { var m = String(u || '').match(/^https?:\/\/([^/]+)/i); return m ? m[1].replace(/^www\./, '') : u; }

  /* Thông tin riêng của tạp chí đã chọn cho từng mục. */
  CK.extra = function (m, j) {
    if (!j || !j.src || !m.tc) return '';
    var src = j.src, dj = j.dj, L = J.links(src, dj);
    switch (m.id) {
      case 'pv1': return L.home ? U.link(L.home, 'Trang tạp chí (Aims & Scope)') : '';
      case 'pv2': return L.scopus ? 'Kiểm tra ' + U.link(L.scopus, 'Scopus (SCImago)') + ' · ' + U.link(L.wos, 'Web of Science (MJL)') : '';
      case 'pv3':
        var sc = J.school(src);
        return sc ? '<span class="badge ' + sc.cls + '">' + U.esc(sc.t) + '</span>' :
          (J.listsReady ? 'Không có trong danh mục đã nhập.' : 'Danh mục của Trường chưa được nhập vào cẩm nang — đối chiếu văn bản gốc.') + ' <a href="#/quy-dinh">Xem quy định</a>';
      case 'pv4':
        return (src.hijacked ? '<span class="badge bad">OpenAlex: nghi bị giả mạo</span> ' : '') +
          (L.home ? 'Trang chính thức: ' + U.link(L.home, hostOf(L.home)) + ' · ' : '') + U.link(A.links.hijackChecker, 'Hijacked Journal Checker');
      case 'pv5': return 'Phí đăng: ' + J.apc(src, dj).h;
      case 'ct1': case 'kb1': return U.link(L.guide, 'Hướng dẫn tác giả');
    }
    return '';
  };

  function itemHtml(m, st, j, compact) {
    var id = 'ck-' + m.id, segs = [], links = [];
    if (m.g && !compact) segs.push(U.inline(m.g));
    var ex = CK.extra(m, j);
    if (ex) segs.push('<span class="ck-x">' + ex + '</span>');
    if (m.hd && UI.qa(m.hd)) links.push('<a href="#/hoi-dap/' + m.hd + '">Giải đáp</a>');
    if (m.hdg && UI.guide(m.hdg) && !compact) links.push('<a href="#/huong-dan/' + m.hdg + '">Hướng dẫn</a>');
    if (links.length) segs.push('<span class="ck-links">' + links.join(' · ') + '</span>');
    return '<li class="ck' + (st[m.id] ? ' done' : '') + '" data-li="' + m.id + '"><input type="checkbox" id="' + id + '" data-ck="' + m.id + '"' + (st[m.id] ? ' checked' : '') + '>' +
      '<label for="' + id + '">' + U.esc(m.t) + '</label>' +
      (segs.length ? '<div class="ck-help">' + segs.join(' <span class="sep" aria-hidden="true">·</span> ') + '</div>' : '') + '</li>';
  }

  function progress(done, total) {
    var pct = total ? Math.round(done / total * 100) : 0;
    return '<span class="prog-t">Đã kiểm <strong>' + done + '/' + total + '</strong> mục</span><span class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '"><span style="width:' + pct + '%"></span></span>';
  }

  /* Gắn xử lý đánh dấu: cập nhật trạng thái mà không vẽ lại (giữ vị trí con trỏ bàn phím). */
  function bindChecks(el, getJid, onChange) {
    el.addEventListener('change', function (e) {
      var cb = e.target.closest('[data-ck]');
      if (!cb) return;
      CK.setItem(getJid(), cb.getAttribute('data-ck'), cb.checked);
      var li = cb.closest('li'); if (li) li.classList.toggle('done', cb.checked);
      if (onChange) onChange();
    });
  }

  /* ---------------- Thẻ rút gọn: 6 mục chính ---------------- */
  CK.compact = function (el, o) {
    o = o || {};
    var cur = { id: o.journalId || (J.shortlist.get()[0] || {}).id || '', j: null };
    var items = BK.chinh.map(function (id) { return ITEMS[id]; });
    var total = Object.keys(ITEMS).length;
    function updProg() {
      var st = CK.state(cur.id), done = items.filter(function (m) { return st[m.id]; }).length;
      var p = el.querySelector('[data-prog]'); if (p) p.innerHTML = progress(done, items.length);
    }
    function render() {
      if (!U.isAlive(el)) return;
      var st = CK.state(cur.id), sl = J.shortlist.get();
      var opts = sl.map(function (x) { return { id: x.id, name: x.name }; });
      if (cur.id && !opts.some(function (x) { return x.id === cur.id; }) && cur.j) opts.unshift({ id: cur.id, name: cur.j.src.name });
      el.innerHTML = '<div class="ck-top"><label class="ck-j">Tạp chí: <select data-ck-j><option value="">— chưa chọn tạp chí —</option>' + opts.map(function (x) {
        return '<option value="' + U.esc(x.id) + '"' + (x.id === cur.id ? ' selected' : '') + '>' + U.esc(x.name) + '</option>';
      }).join('') + '</select></label><div class="ck-prog" data-prog></div></div>' +
        (cur.id && !cur.j ? UI.loading('Đang tải thông tin tạp chí…') : '') +
        (!cur.id ? '<p class="hint">Chọn tạp chí ở bảng trên (nút <strong>Chọn</strong>) để bảng kiểm kèm đường dẫn của tạp chí đó.</p>' : '') +
        '<ul class="ck-list">' + items.map(function (m) { return itemHtml(m, st, cur.j, true); }).join('') + '</ul>' +
        '<p class="see-also"><a href="' + U.esc(U.hash('/bang-kiem', { tc: cur.id })) + '">Mở bảng kiểm đầy đủ (' + total + ' mục, theo loại bài) →</a></p>';
      updProg();
    }
    function setJournal(id, pre) {
      cur.id = id || ''; cur.j = pre && pre.src ? pre : null; render();
      if (cur.id && !cur.j) {
        J.loadOne(cur.id).then(function (j) { if (cur.id === id) { cur.j = j; render(); } }, function () { if (cur.id === id) { cur.j = null; render(); } });
      }
    }
    el.addEventListener('change', function (e) { if (e.target.matches('[data-ck-j]')) setJournal(e.target.value); });
    bindChecks(el, function () { return cur.id; }, updProg);
    CN.bus.on('journal:pick', function (d) { if (U.isAlive(el)) setJournal(d.id, { src: d.src, dj: d.dj }); });
    setJournal(cur.id);
  };

  /* ---------------- Trang bảng kiểm đầy đủ ---------------- */
  CK.full = function (el, query, opts) {
    opts = opts || {};
    var cur = { id: query.tc || '', loai: query.loai || U.store.get('bk-loai', 'dinh-luong'), j: null, rt: null };
    if (!BK.loaiBai.some(function (l) { return l.id === cur.loai; })) cur.loai = 'dinh-luong';

    function groups() {
      return BK.nhom.map(function (g) {
        return { id: g.id, ten: g.ten, muc: g.muc || (g.theoLoai && g.theoLoai[cur.loai]) || [] };
      });
    }
    function allItems() { return [].concat.apply([], groups().map(function (g) { return g.muc; })); }
    function updProg() {
      var st = CK.state(cur.id), list = allItems(), done = list.filter(function (m) { return st[m.id]; }).length;
      var p = el.querySelector('[data-prog]'); if (p) p.innerHTML = progress(done, list.length);
    }
    function syncUrl() { if (opts.sync !== false) U.replaceHash(U.hash('/bang-kiem', { tc: cur.id, loai: cur.loai })); }

    function journalBox() {
      var sl = J.shortlist.get();
      var h = '';
      if (cur.id && !cur.j) h += UI.loading('Đang tải thông tin tạp chí…');
      else if (cur.j) h += J.infoHtml(cur.j.src, cur.j.dj, cur.rt) +
        '<p class="ck-jact">' + (J.shortlist.has(cur.id) ? '' : '<button type="button" class="btn-sm" data-act="ck-addsl">Thêm vào danh sách đã chọn</button> ') +
        '<button type="button" class="btn-sm" data-act="ck-unset">Bỏ chọn tạp chí</button></p>';
      else h += '<p class="muted">Chưa chọn tạp chí. Bảng kiểm vẫn dùng được; chọn tạp chí để có đường dẫn, phí, thời gian xử lý của tạp chí đó.</p>';
      if (sl.length) h += '<p class="sl-pick"><span class="muted">Đã chọn trước đó:</span> ' + sl.map(function (x) {
        return '<button type="button" class="chip' + (x.id === cur.id ? ' active' : '') + '" data-act="ck-pick" data-id="' + U.esc(x.id) + '">' + U.esc(x.name) + '</button>';
      }).join(' ') + '</p>';
      h += '<form class="ck-search" data-ck-search><label for="ck-sq">Tìm tạp chí theo tên hoặc ISSN</label><div class="kw-row"><input id="ck-sq" name="q" type="search" autocomplete="off" placeholder="Ví dụ: Business Strategy and the Environment hoặc 0964-4733"><button type="submit" class="btn">Tìm</button></div></form><div data-ck-results></div>';
      return h;
    }

    function render() {
      if (!U.isAlive(el)) return;
      var st = CK.state(cur.id);
      el.innerHTML =
        '<div class="ck-setup"><fieldset class="ck-step"><legend>1. Loại bài</legend><div class="segs wrap">' + BK.loaiBai.map(function (l) {
          return '<button type="button" class="seg" data-act="ck-loai" data-v="' + l.id + '" aria-pressed="' + (l.id === cur.loai) + '">' + U.esc(l.ten) + '</button>';
        }).join('') + '</div></fieldset>' +
        '<fieldset class="ck-step"><legend>2. Tạp chí dự định nộp</legend><div data-jbox>' + journalBox() + '</div></fieldset></div>' +
        '<div class="ck-bar"><div class="ck-prog" data-prog></div><div class="ck-tools">' +
        '<button type="button" class="btn-sm" data-act="ck-print">In</button><button type="button" class="btn-sm" data-act="ck-copy">Sao chép</button>' +
        '<button type="button" class="btn-sm" data-act="ck-reset">Bỏ hết đánh dấu</button></div></div>' +
        groups().map(function (g) {
          return '<section class="ck-group"><h3>' + U.esc(g.ten) + '</h3><ul class="ck-list">' + g.muc.map(function (m) { return itemHtml(m, st, cur.j, false); }).join('') + '</ul></section>';
        }).join('') +
        '<p class="muted small">Đánh dấu được lưu trên trình duyệt này, riêng cho từng tạp chí. Sáu mục chính: ' +
        BK.chinh.map(function (id) { return '“' + U.esc(ITEMS[id].t) + '”'; }).join('; ') + '.</p>';
      updProg();
    }

    function setJournal(id) {
      cur.id = id || ''; cur.j = null; cur.rt = null; syncUrl(); render();
      if (!cur.id) return;
      J.loadOne(id).then(function (j) {
        if (cur.id !== id) return;
        if (!j) { cur.id = ''; syncUrl(); render(); U.toast('Không tìm thấy tạp chí.'); return; }
        cur.j = j; render();
        J.loadRt(j.src).then(function (rt) {
          if (cur.id !== id || !U.isAlive(el)) return;
          cur.rt = rt;
          var cell = el.querySelector('[data-cell="rt"]');
          if (cell) cell.innerHTML = J.rtHtml(rt, j.dj, J.links(j.src, j.dj).home);
        });
      }, function (err) { if (cur.id === id) { var b = el.querySelector('[data-jbox]'); if (b) UI.showError(b, err, function () { setJournal(id); }); } });
    }

    function asText() {
      var st = CK.state(cur.id);
      var lines = ['BẢNG KIỂM TRƯỚC KHI NỘP BÀI', 'Loại bài: ' + BK.loaiBai.filter(function (l) { return l.id === cur.loai; })[0].ten];
      if (cur.j) lines.push('Tạp chí: ' + cur.j.src.name + (cur.j.src.issnL ? ' (ISSN ' + cur.j.src.issnL + ')' : ''));
      groups().forEach(function (g) {
        lines.push('', g.ten.toUpperCase());
        g.muc.forEach(function (m) { lines.push((st[m.id] ? '[x] ' : '[ ] ') + m.t); });
      });
      lines.push('', 'Nguồn: ' + (CN.config.TEN_TRANG || '') + ' – ' + window.location.href.split('#')[0]);
      return lines.join('\n');
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b || !el.contains(b)) return;
      var act = b.getAttribute('data-act');
      if (act === 'ck-loai') { cur.loai = b.getAttribute('data-v'); U.store.set('bk-loai', cur.loai); syncUrl(); render(); }
      else if (act === 'ck-pick') setJournal(b.getAttribute('data-id'));
      else if (act === 'ck-unset') setJournal('');
      else if (act === 'ck-addsl' && cur.j) { J.shortlist.add(cur.j.src); render(); U.toast('Đã thêm vào danh sách tạp chí đã chọn.'); }
      else if (act === 'ck-print') window.print();
      else if (act === 'ck-copy') U.copy(asText()).then(function () { U.toast('Đã sao chép bảng kiểm.'); }, function () { U.toast('Không sao chép được.'); });
      else if (act === 'ck-reset') { if (window.confirm('Bỏ hết đánh dấu của bảng kiểm này?')) { CK.clear(cur.id); render(); } }
    });
    el.addEventListener('submit', function (e) {
      var f = e.target.closest('[data-ck-search]');
      if (!f) return;
      e.preventDefault();
      var q = f.q.value.trim(), box = el.querySelector('[data-ck-results]');
      if (q.length < 3) { box.innerHTML = '<p class="muted">Nhập ít nhất 3 ký tự.</p>'; return; }
      box.innerHTML = UI.loading('Đang tìm tạp chí…');
      A.searchSources(q).then(function (e2) {
        if (!U.isAlive(box)) return;
        var list = e2.v || [];
        if (!list.length) { box.innerHTML = '<p class="muted">Không tìm thấy tạp chí. Kiểm tra lại tên hoặc ISSN.</p>'; return; }
        box.innerHTML = '<ul class="src-results">' + list.map(function (s) {
          return '<li><button type="button" class="btn-link" data-act="ck-pick" data-id="' + U.esc(s.id) + '">' + U.esc(s.name) + '</button>' +
            '<span class="muted small"> ' + U.esc([s.publisher, s.issnL ? 'ISSN ' + s.issnL : '', U.fmtNum(s.works) + ' bài'].filter(Boolean).join(' · ')) + '</span></li>';
        }).join('') + '</ul>';
      }, function (err) { UI.showError(box, err); });
    });
    bindChecks(el, function () { return cur.id; }, updProg);
    setJournal(cur.id);
  };
})();
