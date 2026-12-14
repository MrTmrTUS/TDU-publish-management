/*
 * Chức năng 3: Tìm tạp chí mục tiêu.
 * Ý tưởng (tiếng Việt/Anh) → từ khóa tiếng Anh → các tạp chí đăng nhiều bài gần chủ đề (OpenAlex)
 * → số ngày từ nhận đến đăng (Crossref), phí đăng (DOAJ/OpenAlex), nhãn danh mục của Trường.
 */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, A = CN.api, UI = CN.ui, T = CN.text, C = CN.config || {}, D = CN.data;
  var J = CN.journal = {};

  J.dates = function () {
    var now = new Date(), Y = now.getFullYear();
    var nY = C.SO_NAM_TAP_CHI || 2, nM = C.SO_THANG_THOI_GIAN || 12;
    var from = new Date(now.getFullYear(), now.getMonth() - nM, now.getDate());
    return {
      since: (Y - nY) + '-01-01', sinceLabel: '01/01/' + (Y - nY), sinceYear: Y - nY, until: U.isoDate(now),
      rtFrom: U.isoDate(from), rtTo: U.isoDate(now), rtFromLabel: (from.getMonth() + 1) + '/' + from.getFullYear()
    };
  };

  /* ---------------- Danh mục của Trường ---------------- */
  function normIssn(s) {
    s = String(s || '').toUpperCase().replace(/[^0-9X]/g, '');
    return s.length === 8 ? s.slice(0, 4) + '-' + s.slice(4) : '';
  }
  J.normIssn = normIssn;
  var QD = D.quyDinh || {}, GOOD = {}, BAD = {};
  (QD.khuyenKhich || []).forEach(function (e) { (e.issn || []).forEach(function (i) { if (normIssn(i)) GOOD[normIssn(i)] = e; }); });
  (QD.khongKhuyenKhich || []).forEach(function (e) { (e.issn || []).forEach(function (i) { if (normIssn(i)) BAD[normIssn(i)] = e; }); });
  var BADPUB = (QD.nhaXuatBanKhongKhuyenKhich || []).map(function (e) { return { n: T.norm(e.ten), e: e }; }).filter(function (x) { return x.n; });
  J.listsReady = Object.keys(GOOD).length + Object.keys(BAD).length + BADPUB.length > 0;

  /* Nhà xuất bản chỉ xuất bản tạp chí truy cập mở (OpenAlex đôi khi ghi thiếu). */
  var OA_PUB = /\b(multidisciplinary digital publishing institute|mdpi|frontiers media|hindawi|public library of science|plos|biomed central|copernicus|peerj|elife|cogent|aims press|pensoft|f1000)\b/i;
  J.isOa = function (src, dj) { return !!(src.isOa || src.inDoaj || (dj && dj.inDoaj) || OA_PUB.test(src.publisher || '')); };

  function issnsOf(src) { return U.uniq([src.issnL].concat(src.issn || []).filter(Boolean)); }
  J.issnsOf = issnsOf;

  J.school = function (src) {
    var list = issnsOf(src).map(normIssn).filter(Boolean), i;
    for (i = 0; i < list.length; i++) if (BAD[list[i]]) return { cls: 'bad', t: 'Trường không khuyến khích', note: BAD[list[i]].ghiChu || '' };
    var pub = ' ' + T.norm(src.publisher) + ' ';
    for (i = 0; i < BADPUB.length; i++) if (pub.indexOf(' ' + BADPUB[i].n + ' ') >= 0) return { cls: 'bad', t: 'Trường không khuyến khích (nhà xuất bản)', note: BADPUB[i].e.ghiChu || '' };
    for (i = 0; i < list.length; i++) if (GOOD[list[i]]) return { cls: 'good', t: 'Trường khuyến khích', note: GOOD[list[i]].ghiChu || '' };
    return null;
  };

  var LISTED = { 'abdc-a-star': 'ABDC A*', 'abdc-a': 'ABDC A', 'abdc-b': 'ABDC B', 'abdc-c': 'ABDC C', ft50: 'FT50', utd24: 'UTD24' };
  J.badges = function (src, dj) {
    var b = [], sc = J.school(src);
    if (sc) b.push('<span class="badge ' + sc.cls + '"' + (sc.note ? ' title="' + U.esc(sc.note) + '"' : '') + '>' + U.esc(sc.t) + '</span>');
    if (src.hijacked) b.push('<span class="badge bad" title="OpenAlex đánh dấu tạp chí này nghi bị giả mạo (hijacked). Kiểm tra kỹ trước khi nộp.">Nghi bị giả mạo</span>');
    (src.listed || []).forEach(function (l) { if (LISTED[l]) b.push('<span class="badge rank" title="Theo danh sách ' + U.esc(LISTED[l].split(' ')[0]) + ' (dữ liệu OpenAlex)">' + LISTED[l] + '</span>'); });
    if (src.inDoaj || (dj && dj.inDoaj)) b.push('<span class="badge oa" title="Có trong DOAJ – danh bạ tạp chí truy cập mở">DOAJ</span>');
    else if (J.isOa(src, dj)) b.push('<span class="badge oa">Truy cập mở</span>');
    return b.join(' ');
  };

  /* ---------------- Phí đăng ---------------- */
  function pickPrice(prices) {
    if (!prices || !prices.length) return null;
    return prices.filter(function (p) { return p.currency === 'USD'; })[0] || prices[0];
  }
  J.apc = function (src, dj) {
    if (dj && dj.inDoaj) {
      if (!dj.hasApc) return { h: '<strong>Không thu phí</strong><small>DOAJ</small>', v: 0 };
      var p = pickPrice(dj.prices);
      var more = (dj.apcUrl ? '<small>' + U.link(dj.apcUrl, 'chi tiết phí') + '</small>' : '') + (dj.waiver ? '<small>có chính sách miễn, giảm</small>' : '');
      if (p) return { h: '<strong>' + U.fmtNum(p.price) + ' ' + U.esc(p.currency) + '</strong><small>DOAJ</small>' + more, v: p.currency === 'USD' ? p.price : (src.apcUsd || p.price) };
      return { h: 'Có thu phí' + more, v: src.apcUsd || 99999 };
    }
    if (J.isOa(src, dj)) {
      if (src.apcUsd) return { h: '<strong>≈ ' + U.fmtNum(src.apcUsd) + ' USD</strong><small>OpenAlex</small>', v: src.apcUsd };
      return { h: '<span class="muted">Xem trang tạp chí</span>', v: null };
    }
    return { h: 'Chỉ khi chọn truy cập mở' + (src.apcUsd ? '<small>≈ ' + U.fmtNum(src.apcUsd) + ' USD (OpenAlex)</small>' : ''), v: 0.5 };
  };

  /* ---------------- Đường dẫn ---------------- */
  J.links = function (src, dj) {
    var issn = src.issnL || (src.issn || [])[0] || '';
    return {
      home: (dj && dj.journalUrl) || src.homepage || (issn ? A.links.issnPortal(issn) : ''),
      guide: (dj && dj.authorInstructions) || A.links.guidelinesSearch(src.name),
      scopus: issn ? A.links.scimago(issn) : '', wos: issn ? A.links.mjl(issn) : '', issn: issn
    };
  };
  J.linksHtml = function (L) {
    var parts = [];
    if (L.home) parts.push(U.link(L.home, 'Trang tạp chí'));
    parts.push(U.link(L.guide, 'Hướng dẫn tác giả'));
    if (L.scopus) parts.push('Kiểm tra ' + U.link(L.scopus, 'Scopus') + ', ' + U.link(L.wos, 'WoS'));
    return '<div class="j-links">' + parts.join(' · ') + '</div>';
  };

  /* ---------------- Số ngày từ nhận đến đăng ---------------- */
  J.rtHtml = function (rt, dj, home) {
    var w = dj && dj.inDoaj && dj.weeks ? '<small>DOAJ công bố: ' + dj.weeks + ' tuần</small>' : '';
    if (rt == null || rt === 'loading') return '<span class="ph-text"><span class="spin sm" aria-hidden="true"></span>đang tính</span>' + w;
    if (rt.err) return '<span class="muted">chưa tải được</span> <button type="button" class="btn-link" data-act="rt-retry">thử lại</button>' + w;
    if (rt.n >= 5 && rt.median != null) return '<strong>' + U.fmtNum(rt.median) + '</strong> ngày<small>trung vị của ' + rt.n + ' bài</small>' + w;
    var why = rt.items && !rt.withRec ? 'Nhà xuất bản chưa cung cấp ngày nhận bài cho Crossref.' : 'Chưa đủ 5 bài có ngày nhận và ngày đăng.';
    return '<span class="muted" title="' + U.esc(why) + '">chưa có dữ liệu</span>' + (home ? '<small>' + U.link(home, 'xem trên trang tạp chí') + '</small>' : '') + w;
  };

  /* ---------------- Danh sách tạp chí đã chọn ---------------- */
  J.shortlist = {
    get: function () { var a = U.store.get('shortlist', []); return Array.isArray(a) ? a : []; },
    has: function (id) { return J.shortlist.get().some(function (x) { return x.id === id; }); },
    add: function (src) {
      var a = J.shortlist.get().filter(function (x) { return x.id !== src.id; });
      a.push({ id: src.id, name: src.name, issn: src.issnL || (src.issn || [])[0] || '', publisher: src.publisher || '' });
      U.store.set('shortlist', a.slice(-8)); return a;
    },
    remove: function (id) { var a = J.shortlist.get().filter(function (x) { return x.id !== id; }); U.store.set('shortlist', a); return a; }
  };
  J.shortlistHtml = function () {
    var a = J.shortlist.get();
    if (!a.length) return '<p class="hint">Bấm <strong>Chọn</strong> để đưa tạp chí vào danh sách. Nên chọn 1 tạp chí chính và 2 tạp chí dự phòng.</p>';
    return '<div class="sl"><span class="sl-h">Tạp chí đã chọn (' + a.length + '):</span> ' + a.map(function (x, i) {
      return '<span class="chip sel">' + (i === 0 ? '<span class="sl-main" title="Tạp chí chính">1</span>' : '') + U.esc(x.name) +
        '<button type="button" data-act="sl-del" data-id="' + U.esc(x.id) + '" aria-label="Bỏ ' + U.esc(x.name) + '">×</button></span>';
    }).join(' ') + ' <a class="btn-sm primary" href="#/bang-kiem?tc=' + encodeURIComponent(a[0].id) + '">Lập bảng kiểm</a></div>';
  };

  function fmtDur(ms) {
    var s = Math.round(ms / 1000), m = Math.floor(s / 60);
    return (m ? m + ' phút ' : '') + (s % 60) + ' giây';
  }
  J.fmtDur = fmtDur;

  /* Tải thông tin một tạp chí (dùng cho bảng kiểm). */
  J.loadOne = function (id) {
    return A.source(id).then(function (src) {
      if (!src) return null;
      var pDj = A.doaj(issnsOf(src)).then(function (e) { return e.v; }, function () { return null; });
      return pDj.then(function (dj) { return { src: src, dj: dj }; });
    });
  };
  J.loadRt = function (src) {
    var d = J.dates();
    return A.reviewTime(issnsOf(src), d.rtFrom, d.rtTo).then(function (e) { return e.v; }, function (err) { return { err: err }; });
  };

  var METHOD = function (d) {
    return '<details class="method"><summary>Cách tính</summary><ul>' +
      '<li><strong>Bài gần chủ đề</strong>: số bài báo (loại <em>article</em>) đăng từ ' + d.sinceLabel + ' có tiêu đề hoặc tóm tắt chứa đủ các từ khóa tiếng Anh (OpenAlex).</li>' +
      '<li><strong>Số ngày từ nhận đến đăng</strong>: trung vị trên các bài đăng từ tháng ' + d.rtFromLabel + ' có ngày nhận và ngày đăng do nhà xuất bản gửi Crossref; chỉ tính khi có từ 5 bài. Một số nhà xuất bản (như Elsevier, Emerald) chưa gửi ngày nhận bài nên hiện "chưa có dữ liệu". Thời gian DOAJ công bố do tạp chí tự khai, có thể khác thực tế.</li>' +
      '<li><strong>Phí đăng</strong>: theo DOAJ với tạp chí truy cập mở, hoặc mức tham khảo của OpenAlex. Tạp chí thuê bao (hybrid) chỉ thu phí khi tác giả chọn truy cập mở. Luôn kiểm tra lại trên trang tạp chí.</li>' +
      '<li><strong>Nhãn</strong>: ABDC, FT50 theo dữ liệu OpenAlex; "Trường khuyến khích / không khuyến khích" theo danh mục đã nhập trong cẩm nang (Thông báo số 735/TB-ĐHTĐ)' +
      (J.listsReady ? '' : ' — <em>danh mục chưa được nhập, xem trang <a href="#/quy-dinh">Quy định của Trường</a></em>') + '.</li>' +
      '<li>Gợi ý chỉ là điểm khởi đầu: đọc <em>Aims &amp; Scope</em> và các bài tạp chí đã đăng trước khi quyết định. Có thể so sánh thêm bằng công cụ của nhà xuất bản: ' +
      U.link('https://journalfinder.elsevier.com/', 'Elsevier') + ', ' + U.link('https://journalsuggester.springer.com/', 'Springer Nature') + ', ' +
      U.link('https://journalfinder.wiley.com/', 'Wiley') + ', ' + U.link('https://authorservices.taylorandfrancis.com/publishing-your-research/choosing-a-journal/journal-suggester/', 'Taylor &amp; Francis') + '.</li>' +
      '</ul></details>';
  };

  /*
   * Bảng tìm tạp chí.
   * o = { q: ý tưởng, terms: [từ khóa tiếng Anh] (tùy chọn), onTerms: function(terms) khi người dùng sửa từ khóa }
   */
  J.finder = function (el, o) {
    o = o || {};
    var d = J.dates();
    var tr = T.translate(o.q || '');
    var st = {
      q: o.q || '', terms: (o.terms && o.terms.length ? o.terms : tr.en).slice(), ctx: tr.bc || [], chuaDich: tr.chuaDich || [],
      list: null, src: {}, dj: {}, rt: {}, shown: C.SO_TAP_CHI || 10, filter: 'tat-ca', sort: 'bai',
      start: Date.now(), picks: 0, timerDone: false, total: 0, t: 0, gen: 0
    };
    el.innerHTML = '<div class="jf">' +
      (st.q && !tr.tiengAnh ? '<div class="quote"><p class="quote-q">“' + U.esc(st.q) + '”</p></div>' : '') +
      '<div class="kw" data-kw></div>' +
      '<form class="kw-form" data-kwform hidden><label for="kw-in">Từ khóa tiếng Anh, cách nhau bởi dấu phẩy</label>' +
      '<div class="kw-row"><input id="kw-in" name="kw" type="text" autocomplete="off" spellcheck="false"><button type="submit" class="btn">Tìm lại</button></div></form>' +
      '<div data-shortlist></div><div data-result></div></div>';
    var res = el.querySelector('[data-result]'), kwEl = el.querySelector('[data-kw]'), form = el.querySelector('[data-kwform]');
    var slEl = el.querySelector('[data-shortlist]');

    function paintKw() {
      var h = '<p class="kw-line"><span class="kw-label">Từ khóa tiếng Anh:</span> ' + (st.terms.length ? st.terms.map(function (t, i) {
        return '<span class="chip kwc">' + U.esc(t) + (st.terms.length > 1 ? '<button type="button" data-act="kw-del" data-i="' + i + '" aria-label="Bỏ từ khóa ' + U.esc(t) + '">×</button>' : '') + '</span>';
      }).join(' ') : '<em class="muted">chưa có</em>');
      st.ctx.filter(function (c) { return st.terms.indexOf(c) < 0; }).forEach(function (c) {
        h += ' <button type="button" class="chip add" data-act="kw-add" data-v="' + U.esc(c) + '" title="Thêm từ khóa bối cảnh (kết quả sẽ hẹp hơn)">+ ' + U.esc(c) + '</button>';
      });
      h += ' <button type="button" class="btn-link" data-act="kw-edit">Sửa từ khóa</button></p>';
      if (st.chuaDich.length && !o.terms) h += '<p class="hint">Chưa dịch được: <em>' + U.esc(st.chuaDich.join(', ')) + '</em>. Nếu đây là từ quan trọng, bấm "Sửa từ khóa" để thêm từ tiếng Anh.</p>';
      kwEl.innerHTML = h;
      form.kw.value = st.terms.join(', ');
    }
    function paintShortlist() { slEl.innerHTML = J.shortlistHtml(); }

    function setTerms(terms) {
      st.terms = U.uniq(terms.map(function (t) { return t.replace(/[“”"]/g, '').trim(); }).filter(Boolean)).slice(0, 6);
      st.chuaDich = [];
      st.shown = C.SO_TAP_CHI || 10;
      if (o.onTerms) o.onTerms(st.terms);
      run();
    }

    function run() {
      var gen = ++st.gen;
      paintKw(); paintShortlist();
      if (!st.terms.length) {
        res.innerHTML = '<div class="alert">Chưa đổi được ý tưởng sang từ khóa tiếng Anh. Nhập từ khóa tiếng Anh vào ô trên (ví dụ: <em>ESG disclosure, firm performance</em>).</div>';
        form.hidden = false; return;
      }
      res.innerHTML = UI.loading('Đang tìm các tạp chí đăng nhiều bài gần chủ đề…');
      var query = st.terms.join(' ');
      A.journalCounts(query, d.since, d.until).then(function (e) {
        if (gen !== st.gen || !U.isAlive(res)) return;
        st.total = e.v.total; st.t = e.t;
        st.list = e.v.list.slice(0, C.TOI_DA_TAP_CHI || 25);
        if (!st.list.length) { res.innerHTML = noResult(); return; }
        return A.sources(st.list.map(function (x) { return x.id; })).then(function (m) {
          if (gen !== st.gen || !U.isAlive(res)) return;
          st.src = m; render();
        });
      }).catch(function (err) { if (gen === st.gen) UI.showError(res, err, run); });
    }

    function noResult() {
      var h = '<div class="alert">Không có bài báo nào từ ' + d.sinceYear + ' có tiêu đề hoặc tóm tắt chứa đủ các từ khóa: <strong>' + U.esc(st.terms.join(', ')) + '</strong>.</div>';
      if (st.terms.length > 1) h += '<p>Thử bỏ bớt một từ khóa: ' + st.terms.map(function (t, i) {
        return '<button type="button" class="btn-sm" data-act="kw-drop" data-i="' + i + '">Bỏ “' + U.esc(t) + '”</button>';
      }).join(' ') + '</p>';
      else h += '<p>Thử từ khóa khác hoặc từ đồng nghĩa (xem <a href="#/thuat-ngu">Thuật ngữ</a>).</p>';
      return h;
    }

    function rtKey(id) { var r = st.rt[id]; return r && r.n >= 5 && r.median != null ? r.median : 1e9; }
    function apcKey(id) { var a = J.apc(st.src[id], st.dj[id] && st.dj[id] !== 'loading' ? st.dj[id] : null).v; return a == null ? 1e9 : a; }
    function visible() {
      var arr = st.list.filter(function (x) { return st.src[x.id]; });
      function oa(x) { var dj = st.dj[x.id]; return J.isOa(st.src[x.id], dj && dj !== 'loading' ? dj : null); }
      if (st.filter === 'oa') arr = arr.filter(oa);
      if (st.filter === 'tb') arr = arr.filter(function (x) { return !oa(x); });
      if (st.sort === 'nhanh') arr = arr.slice().sort(function (a, b) { return rtKey(a.id) - rtKey(b.id) || b.count - a.count; });
      if (st.sort === 'phi') arr = arr.slice().sort(function (a, b) { return apcKey(a.id) - apcKey(b.id) || b.count - a.count; });
      return arr;
    }

    function rowInner(x) {
      var src = st.src[x.id], dj = st.dj[x.id] && st.dj[x.id] !== 'loading' ? st.dj[x.id] : null;
      var L = J.links(src, dj), picked = J.shortlist.has(x.id);
      var apc = st.dj[x.id] === 'loading' ? { h: '<span class="ph-text"><span class="spin sm" aria-hidden="true"></span>đang tra</span>' } : J.apc(src, dj);
      return '<td class="j-name" data-label="Tạp chí">' +
        (L.home ? '<a class="j-title" href="' + U.esc(U.safeUrl(L.home)) + '" target="_blank" rel="noopener noreferrer">' + U.esc(src.name) + '</a>' : '<span class="j-title">' + U.esc(src.name) + '</span>') +
        '<div class="j-meta">' + U.esc([src.publisher, L.issn ? 'ISSN ' + L.issn : ''].filter(Boolean).join(' · ')) + '</div>' +
        '<div class="j-badges">' + J.badges(src, dj) + '</div>' + J.linksHtml(L) + '</td>' +
        '<td class="num" data-label="Bài gần chủ đề"><button type="button" class="count" data-act="j-works" title="Xem các bài gần chủ đề trên tạp chí này">' + U.fmtNum(x.count) + '</button></td>' +
        '<td data-label="Số ngày từ nhận đến đăng" class="rt">' + J.rtHtml(st.rt[x.id], dj, L.home) + '</td>' +
        '<td data-label="Phí đăng" class="apc">' + apc.h + '</td>' +
        '<td class="pick"><button type="button" class="btn-pick" data-act="j-pick" aria-pressed="' + picked + '">' + (picked ? '✓ Đã chọn' : 'Chọn') + '</button></td>';
    }
    function patchRow(id) {
      if (!U.isAlive(res)) return;
      var tr = res.querySelector('tr[data-id="' + id + '"]');
      var x = st.list.filter(function (y) { return y.id === id; })[0];
      if (tr && x) tr.innerHTML = rowInner(x);
    }

    function render() {
      var arr = visible(), shown = arr.slice(0, st.shown);
      var seg = function (v, t) { return '<button type="button" class="seg" data-act="j-filter" data-v="' + v + '" aria-pressed="' + (st.filter === v) + '">' + t + '</button>'; };
      res.innerHTML =
        '<p class="jf-sum"><strong>' + U.fmtNum(st.total) + '</strong> bài báo từ ' + d.sinceLabel + ' có tiêu đề hoặc tóm tắt chứa đủ các từ khóa. Các tạp chí đăng nhiều nhất:</p>' +
        '<div class="toolbar">' + '<div class="segs" role="group" aria-label="Lọc">' + seg('tat-ca', 'Tất cả') + seg('oa', 'Truy cập mở') + seg('tb', 'Thuê bao, hybrid') + '</div>' +
        '<label class="sort">Sắp xếp <select data-act="j-sort"><option value="bai">Bài gần chủ đề</option><option value="nhanh">Số ngày từ nhận đến đăng</option><option value="phi">Phí đăng</option></select></label></div>' +
        (shown.length ? '<div class="table-wrap"><table class="tbl jt"><thead><tr><th scope="col">Tạp chí, đường dẫn</th><th scope="col" class="num">Bài gần chủ đề</th>' +
          '<th scope="col">Số ngày từ nhận đến đăng</th><th scope="col">Phí đăng</th><th scope="col"><span class="sr-only">Chọn</span></th></tr></thead><tbody>' +
          shown.map(function (x) { return '<tr data-id="' + U.esc(x.id) + '">' + rowInner(x) + '</tr>'; }).join('') + '</tbody></table></div>'
          : '<p class="muted">Không có tạp chí phù hợp bộ lọc.</p>') +
        (arr.length > st.shown ? '<p class="more"><button type="button" class="btn" data-act="j-more">Xem thêm ' + Math.min(10, arr.length - st.shown) + ' tạp chí</button></p>' : '') +
        '<p class="src">Nguồn: OpenAlex, Crossref, DOAJ. Ngày tra: ' + U.fmtDate(st.t) + '.</p>' + METHOD(d);
      res.querySelector('[data-act="j-sort"]').value = st.sort;
      loadDetails(shown.map(function (x) { return x.id; }));
    }

    function loadDetails(ids) {
      ids.forEach(function (id) {
        var src = st.src[id];
        if (!src || st.dj[id] !== undefined) return;
        st.dj[id] = 'loading';
        A.doaj(issnsOf(src)).then(function (e) { st.dj[id] = e.v; }, function () { st.dj[id] = null; }).then(function () { patchRow(id); });
      });
      var pending = ids.filter(function (id) { return st.rt[id] === undefined && st.src[id]; });
      pending.forEach(function (id) { st.rt[id] = 'loading'; });
      (function next(i) {
        if (i >= pending.length) return;
        if (!U.isAlive(res)) { pending.slice(i).forEach(function (id) { if (st.rt[id] === 'loading') delete st.rt[id]; }); return; }
        var id = pending[i];
        A.reviewTime(issnsOf(st.src[id]), d.rtFrom, d.rtTo).then(function (e) { st.rt[id] = e.v; }, function (err) { st.rt[id] = { err: err }; })
          .then(function () { patchRow(id); next(i + 1); });
      })(0);
    }

    function pick(id, btn) {
      var src = st.src[id];
      if (!src) return;
      if (J.shortlist.has(id)) { J.shortlist.remove(id); }
      else {
        J.shortlist.add(src); st.picks++;
        if (st.picks === 3 && !st.timerDone) {
          st.timerDone = true;
          var ms = Date.now() - st.start;
          U.store.push('log:timer', { t: Date.now(), q: st.q || st.terms.join(', '), ms: ms }, 300);
          U.toast('Bạn đã chọn 3 tạp chí sau ' + fmtDur(ms) + '.');
        }
        CN.bus.emit('journal:pick', { id: id, src: src, dj: st.dj[id] !== 'loading' ? st.dj[id] : null, rt: st.rt[id] });
      }
      patchRow(id); paintShortlist();
      if (btn && btn.focus) { var nb = res.querySelector('tr[data-id="' + id + '"] [data-act="j-pick"]'); if (nb) nb.focus(); }
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b || !el.contains(b)) return;
      var act = b.getAttribute('data-act');
      var tr = b.closest('tr[data-id]'), id = tr && tr.getAttribute('data-id');
      if (act === 'kw-del') { var a = st.terms.slice(); a.splice(+b.getAttribute('data-i'), 1); setTerms(a); }
      else if (act === 'kw-drop') { var a2 = st.terms.slice(); a2.splice(+b.getAttribute('data-i'), 1); setTerms(a2); }
      else if (act === 'kw-add') setTerms(st.terms.concat([b.getAttribute('data-v')]));
      else if (act === 'kw-edit') { form.hidden = !form.hidden; if (!form.hidden) form.kw.focus(); }
      else if (act === 'j-filter') { st.filter = b.getAttribute('data-v'); st.shown = C.SO_TAP_CHI || 10; render(); }
      else if (act === 'j-more') { st.shown = Math.min(st.shown + 10, C.TOI_DA_TAP_CHI || 25); render(); }
      else if (act === 'j-pick') pick(id, b);
      else if (act === 'sl-del') { J.shortlist.remove(b.getAttribute('data-id')); paintShortlist(); if (st.list) st.list.forEach(function (x) { patchRow(x.id); }); }
      else if (act === 'rt-retry' && id) { delete st.rt[id]; loadDetails([id]); }
      else if (act === 'j-works' && id) {
        var src = st.src[id];
        UI.toggleRow(tr, 'works', 5, function (box) {
          UI.works(box, { q: st.terms.join(' '), field: 'title_and_abstract', source: id, sort: 'moi', n: 10, from: d.since },
            'Bài gần chủ đề trên <em>' + U.esc(src.name) + '</em> (mới nhất trước)');
        });
      }
    });
    el.addEventListener('change', function (e) {
      if (e.target.matches('[data-act="j-sort"]')) { st.sort = e.target.value; render(); }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = form.kw.value.split(/[,;]+/);
      form.hidden = true;
      setTerms(v);
    });
    CN.bus.on('shortlist:change', function () { if (U.isAlive(el)) { paintShortlist(); if (st.list) st.list.forEach(function (x) { patchRow(x.id); }); } });

    run();
    return st;
  };

  /* Thông tin một tạp chí (dùng trong bảng kiểm). */
  J.infoHtml = function (src, dj, rt) {
    var L = J.links(src, dj), apc = J.apc(src, dj);
    return '<div class="j-info"><p class="j-title-lg">' + U.esc(src.name) + '</p>' +
      '<p class="j-meta">' + U.esc([src.publisher, L.issn ? 'ISSN ' + L.issn : ''].filter(Boolean).join(' · ')) + '</p>' +
      '<div class="j-badges">' + J.badges(src, dj) + '</div>' +
      '<dl class="j-facts"><div><dt>Số ngày từ nhận đến đăng</dt><dd data-cell="rt">' + J.rtHtml(rt, dj, L.home) + '</dd></div>' +
      '<div><dt>Phí đăng</dt><dd>' + apc.h + '</dd></div></dl>' + J.linksHtml(L) + '</div>';
  };
})();
