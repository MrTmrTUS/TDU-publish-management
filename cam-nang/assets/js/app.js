/* Khởi động: định tuyến theo #/đường-dẫn, ô tìm kiếm chung, ghi nhận đánh giá câu trả lời. */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, UI = CN.ui, C = CN.config || {}, P = CN.pages;
  var app = document.getElementById('app');
  var ROUTES = {
    '': P.home, tim: P.search, 'hoi-dap': P.qa, 'huong-dan': P.guides, 'xu-huong': P.trends, 'tap-chi': P.journals,
    'bang-kiem': P.checklist, 'thuat-ngu': P.thuatNgu || P.glossary, 'quy-dinh': P.rules, 'tu-kiem-tra': P.quiz, 'gioi-thieu': P.about
  };
  var lastKey = null;

  function render() {
    var r = U.parseHash();
    var key = r.parts[0] || '';
    var fn = ROUTES.hasOwnProperty(key) ? ROUTES[key] : P.notFound;
    CN.bus.clear();
    var pg = document.createElement('div');
    pg.className = 'page page-' + (key || 'home');
    app.innerHTML = '';
    app.appendChild(pg);
    var title = '';
    try { title = fn(pg, r) || ''; } catch (e) {
      if (window.console) console.error(e);
      pg.innerHTML = '<div class="alert">Có lỗi khi hiển thị trang. Vui lòng tải lại trang (F5).</div>';
    }
    document.title = (title ? title + ' – ' : '') + C.TEN_TRANG;
    document.body.classList.toggle('is-home', key === '');
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      var on = a.getAttribute('data-nav') === key;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    var input = document.getElementById('q');
    if (input && document.activeElement !== input) input.value = key === 'tim' ? (r.query.q || '') : '';
    if (!(key === 'hoi-dap' && r.query.muc)) window.scrollTo(0, 0);
    if (lastKey !== null) {
      /* Chuyển trang bằng bàn phím: đưa tiêu điểm về nội dung chính. */
      app.focus({ preventScroll: true });
    }
    lastKey = key;
  }

  function go(h) {
    if (window.location.hash === h) render(); else window.location.hash = h;
  }

  CN.app = { render: render, go: go };

  /* Ô tìm kiếm chung */
  var form = document.getElementById('search-form'), input = document.getElementById('q');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) { input.focus(); return; }
    input.blur();
    go(U.hash('/tim', { q: q }));
  });
  UI.bindSuggest(form, input, document.getElementById('suggest'), go);

  /* Đánh giá câu trả lời */
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act="fb"]');
    if (!b) return;
    var box = b.closest('[data-fb]'), v = +b.getAttribute('data-v');
    U.store.push('log:fb', { t: Date.now(), id: box.getAttribute('data-fb'), v: v, q: box.getAttribute('data-q') || '' }, 1000);
    box.innerHTML = '<span>' + (v > 0 ? 'Cảm ơn bạn đã đánh giá.' : 'Cảm ơn bạn. Câu trả lời sẽ được xem lại trong lần rà soát tới.') + '</span>' +
      (v < 0 && C.LINK_GOP_Y ? ' ' + U.link(C.LINK_GOP_Y, 'Gửi góp ý chi tiết') : '');
  });

  /* Chân trang theo cấu hình */
  var foot = document.getElementById('foot-info');
  if (foot) {
    foot.innerHTML = '<strong>' + U.esc(C.TEN_TRANG) + '</strong> — ' + U.esc(C.DON_VI_BIEN_SOAN) + '.<br>Phiên bản ' + U.esc(C.PHIEN_BAN) +
      ' · Rà soát nội dung: ' + U.esc(C.NGAY_RA_SOAT) + ' · Dữ liệu tra cứu: OpenAlex, Crossref, DOAJ.';
  }
  var portal = document.getElementById('link-cong');
  if (portal) { if (C.LINK_CONG) portal.href = C.LINK_CONG; else portal.hidden = true; }

  window.addEventListener('hashchange', render);
  render();
})();
