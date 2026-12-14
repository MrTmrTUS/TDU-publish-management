/* Thành phần giao diện dùng chung: thẻ, giải đáp, danh sách bài báo, biểu đồ cột nhỏ, gợi ý tìm kiếm. */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, T = CN.text, C = CN.config || {}, D = CN.data;
  var UI = CN.ui = {};

  /* ---------------- Chỉ mục dữ liệu ---------------- */
  var QA = {}, HD = {}, NG = {};
  D.hoiDap.forEach(function (q) { QA[q.id] = q; });
  D.huongDan.forEach(function (h) { HD[h.id] = h; });
  D.nganh.forEach(function (n) { NG[n.id] = n; });
  UI.qa = function (id) { return QA[id] || null; };
  UI.guide = function (id) { return HD[id] || null; };
  UI.field = function (id) { return NG[id] || null; };
  UI.Y = new Date().getFullYear();

  function plain(s) {
    return String(s || '').replace(/\((?:https?:)?[^)\s]*\)/g, ' ').replace(/[*`>#|_\[\]()]/g, ' ');
  }
  var IDX = null;
  UI.qaIndex = function () {
    if (!IDX) {
      IDX = T.buildIndex(D.hoiDap.map(function (q) {
        return {
          id: q.id, fields: [
            { text: q.hoi, w: 3, h: 1 }, { text: q.nhan, w: 3, h: 1 }, { text: q.tuKhoa, w: 2.5, h: 1 },
            { text: plain(q.ngan), w: 1 }, { text: plain(q.noiDung), w: 0.5 }
          ]
        };
      }));
    }
    return IDX;
  };

  /* Ngành người dùng chọn (để ưu tiên ví dụ, xu hướng). */
  UI.prefField = function () { var id = U.store.get('nganh', ''); return NG[id] ? id : ''; };
  UI.setPrefField = function (id) { if (NG[id]) U.store.set('nganh', id); else U.store.del('nganh'); };

  /* ---------------- Kênh sự kiện giữa các thẻ trên cùng trang ---------------- */
  var BUS = {};
  CN.bus = {
    on: function (ev, fn) { (BUS[ev] = BUS[ev] || []).push(fn); },
    emit: function (ev, data) {
      (BUS[ev] || []).slice().forEach(function (fn) { try { fn(data); } catch (e) { if (window.console) console.error(e); } });
    },
    clear: function () { BUS = {}; }
  };

  /* ---------------- Khung thẻ ---------------- */
  UI.card = function (o) {
    return '<section class="card' + (o.cls ? ' ' + o.cls : '') + '"' + (o.id ? ' id="' + o.id + '"' : '') + '>' +
      '<div class="card-h">' + (o.num ? '<span class="cnum" aria-hidden="true">' + o.num + '</span>' : '') +
      '<h2>' + U.esc(o.title) + '</h2>' + (o.right ? '<div class="card-r">' + o.right + '</div>' : '') + '</div>' +
      '<div class="card-b"' + (o.bodyId ? ' id="' + o.bodyId + '"' : '') + '>' + (o.body || '') + '</div></section>';
  };

  UI.loading = function (t) {
    return '<div class="loading" role="status"><span class="spin" aria-hidden="true"></span>' + U.esc(t || 'Đang tải dữ liệu…') + '</div>';
  };
  UI.showError = function (el, err, retry) {
    if (!U.isAlive(el)) return;
    el.innerHTML = '<div class="alert">' + U.esc(CN.api.errorText(err)) + (retry ? ' <button type="button" class="btn-link">Thử lại</button>' : '') + '</div>';
    if (retry) el.querySelector('button').addEventListener('click', retry);
  };

  UI.icon = {
    ext: '<svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M9 2h5v5M14 2 7.5 8.5M12 9.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* ---------------- Nguồn tham khảo ---------------- */
  UI.refs = function (list) {
    return '<ol class="refs">' + (list || []).map(function (n) {
      return '<li>' + U.esc(n.t) + (n.u ? ' ' + U.link(n.u, n.u.replace(/^https?:\/\/(www\.)?/, '')) : '') + '</li>';
    }).join('') + '</ol>';
  };

  /* Trích dẫn ngắn: "Varpio và cộng sự (2020)". */
  UI.shortCite = function (t) {
    t = String(t || '');
    var m = t.match(/^(.+?)\s*\((\d{4})[a-z]?\)/);
    if (!m) { var p = t.split(/\.\s/)[0]; return p.length > 70 ? p.slice(0, 68) + '…' : p; }
    var authors = m[1], first = authors.split(',')[0].trim();
    var n = (authors.match(/&/g) || []).length + (authors.match(/\.,\s+[A-ZÀ-Ỹ]/g) || []).length;
    if (/et al/.test(authors) || n >= 2) return first + ' và cộng sự (' + m[2] + ')';
    if (n === 1) {
      var second = (authors.split('&')[1] || '').trim().split(',')[0];
      return first + ' và ' + second + ' (' + m[2] + ')';
    }
    return first + ' (' + m[2] + ')';
  };

  /* ---------------- Giải đáp ---------------- */
  function examplesOf(q, pref) {
    return (q.viDu || []).slice().sort(function (a, b) { return (b.nganh === pref) - (a.nganh === pref); });
  }

  UI.seeAlso = function (q, max) {
    var links = (q.lienQuan || []).slice(0, max || 6).map(function (id) {
      var r = QA[id]; return r ? '<a href="#/hoi-dap/' + id + '">' + U.esc(r.nhan) + '</a>' : '';
    }).filter(Boolean);
    if ((q.viDu || []).length) links.push('<a href="#/hoi-dap/' + q.id + '?muc=vi-du">Ví dụ</a>');
    var h = links.length ? '<p class="see-also"><strong>Xem thêm:</strong> ' + links.join(' · ') + '</p>' : '';
    var g = (q.huongDan || []).map(function (id) {
      var r = HD[id]; return r ? '<a href="#/huong-dan/' + id + '">' + U.esc(r.tieuDe) + '</a>' : '';
    }).filter(Boolean);
    if (g.length) h += '<p class="see-also"><strong>Hướng dẫn:</strong> ' + g.join(' · ') + '</p>';
    return h;
  };

  UI.feedback = function (id, q) {
    return '<div class="fb" data-fb="' + U.esc(id) + '" data-q="' + U.esc(q || '') + '"><span>Câu trả lời có giúp ích không?</span>' +
      '<button type="button" class="btn-sm" data-act="fb" data-v="1">Có</button>' +
      '<button type="button" class="btn-sm" data-act="fb" data-v="-1">Chưa</button></div>';
  };

  UI.qaFull = function (q, opts) {
    opts = opts || {};
    var pref = opts.field || UI.prefField();
    var ex = examplesOf(q, pref);
    var h = '<article class="qa" data-qa="' + q.id + '">';
    h += '<div class="quote"><p class="quote-q">' + U.esc(q.hoi) + '</p></div>';
    h += '<div class="qa-short">' + U.inline(q.ngan) + '</div>';
    h += '<div class="md">' + U.md(q.noiDung) + '</div>';
    if (ex.length) {
      h += '<h3 id="vi-du">Ví dụ theo ngành</h3><ul class="ex-list">' + ex.map(function (v) {
        var f = NG[v.nganh];
        return '<li' + (v.nganh === pref ? ' class="pref"' : '') + '><span class="tag">' + U.esc(f ? f.ngan : v.nganh) + '</span> ' + U.inline(v.text) + '</li>';
      }).join('') + '</ul>';
    }
    if (q.nguon && q.nguon.length) h += '<h3>Nguồn</h3>' + UI.refs(q.nguon);
    h += UI.seeAlso(q);
    h += UI.feedback(q.id, opts.q);
    return h + '</article>';
  };

  var STARTERS = ['khoang-trong-nghien-cuu', 'ly-thuyet-khung-khai-niem', 'phat-trien-gia-thuyet', 'chon-tap-chi', 'tu-choi-ngay'];

  /* Thẻ giải đáp rút gọn (trên trang kết quả của một ý tưởng). */
  UI.qaCompact = function (it, opts) {
    opts = opts || {};
    /* Chỉ hiện câu hỏi thật sự gần với ý tưởng (khớp phần lớn từ khóa). */
    var list = (it.qa || []).filter(function (r) { return (r.score >= T.MANH && r.cover >= 0.75) || (r.hScore >= T.YEU && r.hCover >= 0.6); });
    var q = list.length ? QA[list[0].id] : null;
    if (!q) {
      return '<p>Câu hỏi thường gặp khi bắt đầu một bài báo:</p><ul class="link-list">' + STARTERS.map(function (id) {
        return '<li><a href="#/hoi-dap/' + id + '">' + U.esc(QA[id].hoi) + '</a></li>';
      }).join('') + '</ul><p class="see-also"><a href="#/hoi-dap">Tất cả câu hỏi →</a></p>';
    }
    var pref = opts.field || UI.prefField();
    var ex = examplesOf(q, pref)[0];
    var h = '<div class="quote"><p class="quote-q"><a href="#/hoi-dap/' + q.id + '">' + U.esc(q.hoi) + '</a></p></div>';
    h += '<div class="qa-short">' + U.inline(q.ngan) + '</div>';
    if (ex) h += '<p class="ex"><span class="tag">' + U.esc((NG[ex.nganh] || {}).ngan || '') + '</span> ' + U.inline(ex.text) + '</p>';
    if (q.nguon && q.nguon.length) {
      h += '<p class="src">Nguồn: ' + q.nguon.slice(0, 2).map(function (n) {
        return n.u ? U.link(n.u, UI.shortCite(n.t)) : U.esc(UI.shortCite(n.t));
      }).join('; ') + '.</p>';
    }
    h += UI.seeAlso({ id: q.id, lienQuan: (q.lienQuan || []).slice(0, 3), viDu: q.viDu });
    var others = list.slice(1, 3).map(function (r) { return '<a href="#/hoi-dap/' + r.id + '">' + U.esc(QA[r.id].nhan) + '</a>'; });
    if (others.length) h += '<p class="see-also"><strong>Câu hỏi gần:</strong> ' + others.join(' · ') + '</p>';
    return h;
  };

  /* ---------------- Danh sách bài báo (OpenAlex) ---------------- */
  UI.workItem = function (w) {
    var title = String(w.title || '').replace(/<[^>]+>/g, '');
    var url = U.safeUrl(w.url);
    return '<li>' + (url ? '<a href="' + U.esc(url) + '" target="_blank" rel="noopener noreferrer">' + U.esc(title) + '</a>' : U.esc(title)) +
      '<div class="meta">' + [U.esc(w.authors), w.journal ? '<em>' + U.esc(w.journal) + '</em>' : '', w.year || '',
        U.fmtNum(w.cited) + ' trích dẫn', w.oaUrl ? U.link(w.oaUrl, 'Bản truy cập mở') : ''].filter(Boolean).join(' · ') + '</div></li>';
  };

  UI.works = function (el, o, title) {
    el.innerHTML = UI.loading('Đang tải danh sách bài báo…');
    CN.api.works(o).then(function (e) {
      if (!U.isAlive(el)) return;
      var r = e.v;
      if (!r.list.length) { el.innerHTML = '<p class="muted">Không có bài phù hợp.</p>'; return; }
      el.innerHTML = (title ? '<p class="works-h">' + title + '</p>' : '') +
        '<ol class="works">' + r.list.map(UI.workItem).join('') + '</ol>' +
        '<p class="src">Nguồn: OpenAlex (' + U.fmtNum(r.total) + ' bài phù hợp). Ngày tra: ' + U.fmtDate(e.t) + '.</p>';
    }, function (err) { UI.showError(el, err, function () { UI.works(el, o, title); }); });
  };

  /* Bật/tắt một dòng mở rộng ngay dưới một dòng của bảng. */
  UI.toggleRow = function (tr, key, colspan, fill) {
    var next = tr.nextElementSibling;
    if (next && next.classList.contains('sub-row')) {
      var same = next.getAttribute('data-key') === key;
      next.parentNode.removeChild(next);
      if (same) return null;
    }
    var row = document.createElement('tr');
    row.className = 'sub-row'; row.setAttribute('data-key', key);
    row.innerHTML = '<td colspan="' + colspan + '"><div class="sub-box"></div></td>';
    tr.parentNode.insertBefore(row, tr.nextSibling);
    var box = row.querySelector('.sub-box');
    fill(box);
    return box;
  };

  /* ---------------- Biểu đồ cột nhỏ (một chuỗi số liệu theo năm) ---------------- */
  /* pts: [{ x: '2021', v: 120, partial: false }] */
  UI.columns = function (pts, o) {
    o = o || {};
    var W = o.w || 300, H = o.h || 120, padT = 18, padB = 20, n = pts.length;
    var max = Math.max.apply(null, pts.map(function (p) { return p.v || 0; })) || 1;
    var slot = W / n, bw = Math.min(24, slot * 0.6);
    var labelIdx = {};
    /* Ghi số ở cột đầu, cột năm đủ gần nhất và cột cao nhất; các cột khác xem khi rê chuột hoặc ở bảng. */
    var lastFull = -1; pts.forEach(function (p, i) { if (!p.partial) lastFull = i; });
    labelIdx[0] = 1; if (lastFull >= 0) labelIdx[lastFull] = 1;
    var maxI = 0; pts.forEach(function (p, i) { if ((p.v || 0) > (pts[maxI].v || 0)) maxI = i; }); labelIdx[maxI] = 1;
    var s = '<svg class="cols" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + U.esc(o.label || 'Biểu đồ cột') + '">';
    s += '<line x1="0" x2="' + W + '" y1="' + (H - padB) + '" y2="' + (H - padB) + '" class="cols-base"/>';
    pts.forEach(function (p, i) {
      var v = p.v || 0, ph = H - padT - padB, h = Math.max(v > 0 ? 2 : 0, Math.round(v / max * ph));
      var x = i * slot + (slot - bw) / 2, y = H - padB - h, r = Math.min(4, h);
      var path = h ? 'M' + x + ',' + (H - padB) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + bw - r) +
        'Q' + (x + bw) + ',' + y + ' ' + (x + bw) + ',' + (y + r) + 'V' + (H - padB) + 'Z' : '';
      s += '<g class="col' + (p.partial ? ' partial' : '') + '">';
      s += '<rect class="hit" x="' + (i * slot) + '" y="0" width="' + slot + '" height="' + H + '"><title>' + U.esc(p.x + (p.partial ? ' (đến nay)' : '') + ': ' + U.fmtNum(v) + ' bài') + '</title></rect>';
      if (path) s += '<path d="' + path + '"/>';
      if (labelIdx[i]) s += '<text class="v" x="' + (x + bw / 2) + '" y="' + (y - 5) + '" text-anchor="middle">' + U.fmtNum(v) + '</text>';
      s += '<text class="x" x="' + (x + bw / 2) + '" y="' + (H - 5) + '" text-anchor="middle">' + U.esc(p.x) + (p.partial ? '*' : '') + '</text>';
      s += '</g>';
    });
    return s + '</svg>';
  };

  /* Bốn cột rất nhỏ trong một ô bảng (xu hướng của một chủ đề). */
  UI.spark = function (vals, partialLast) {
    var W = 44, H = 18, n = vals.length, max = Math.max.apply(null, vals.map(function (v) { return v || 0; })) || 1;
    var slot = W / n, bw = Math.min(7, slot - 3);
    var s = '<svg class="spark" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true">';
    vals.forEach(function (v, i) {
      var h = Math.max(v > 0 ? 1 : 0, Math.round((v || 0) / max * (H - 1)));
      s += '<rect x="' + (i * slot + (slot - bw) / 2) + '" y="' + (H - h) + '" width="' + bw + '" height="' + h + '" rx="1"' +
        (partialLast && i === n - 1 ? ' class="partial"' : '') + '/>';
    });
    return s + '</svg>';
  };

  /* Mức tăng: +120% ↑ (màu theo chiều tăng/giảm, kèm mũi tên để không phụ thuộc màu). */
  UI.growth = function (g) {
    if (g == null) return '<span class="muted">–</span>';
    if (g === Infinity) return '<span class="up">mới</span>';
    var cls = g > 0.1 ? 'up' : g < -0.1 ? 'down' : 'flat';
    var arrow = g > 0.1 ? '↑' : g < -0.1 ? '↓' : '→';
    if (g >= 1.95) return '<span class="' + cls + '">' + arrow + ' gấp ' + (Math.round((1 + g) * 10) / 10).toString().replace('.', ',') + ' lần</span>';
    return '<span class="' + cls + '">' + arrow + ' ' + U.fmtPct(g) + '</span>';
  };

  UI.growthText = function (g) {
    if (g == null || g === Infinity) return '';
    if (g >= 0.95) return 'gấp ' + (Math.round((1 + g) * 10) / 10).toString().replace('.', ',') + ' lần';
    if (g > 0.02) return 'tăng ' + U.fmtPct(g).replace('+', '');
    if (g < -0.02) return 'giảm ' + U.fmtPct(-g).replace('+', '');
    return 'tương đương';
  };

  /* ---------------- Gợi ý khi gõ vào ô tìm kiếm ---------------- */
  UI.bindSuggest = function (form, input, list, go) {
    var items = [], active = -1;
    function close() { list.hidden = true; list.innerHTML = ''; items = []; active = -1; input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); }
    function paint() {
      list.querySelectorAll('li').forEach(function (li, i) { li.classList.toggle('active', i === active); li.setAttribute('aria-selected', i === active ? 'true' : 'false'); });
      if (active >= 0) input.setAttribute('aria-activedescendant', 'sg-' + active); else input.removeAttribute('aria-activedescendant');
    }
    function build() {
      var q = input.value.trim();
      if (q.length < 2) { close(); return; }
      var out = [];
      var field = T.detectField(q);
      T.search(UI.qaIndex(), q, 5).filter(function (r) { return r.score >= T.YEU; }).forEach(function (r) {
        out.push({ kind: 'Hỏi đáp', text: QA[r.id].hoi, href: '#/hoi-dap/' + r.id });
      });
      if (field) out.unshift({ kind: 'Xu hướng', text: 'Ngành ' + field.nganh.ten, href: '#/xu-huong/' + field.nganh.id });
      var tr = T.translate(q);
      if (tr.en.length && !(field && field.exact)) out.push({ kind: 'Tìm tạp chí', text: tr.en.join(', '), href: U.hash('/tim', { q: q, 'che-do': 'tap-chi' }) });
      items = out.slice(0, 7);
      if (!items.length) { close(); return; }
      list.innerHTML = items.map(function (it, i) {
        return '<li id="sg-' + i + '" role="option" aria-selected="false" data-i="' + i + '"><span class="sg-k">' + U.esc(it.kind) + '</span><span class="sg-t">' + U.esc(it.text) + '</span></li>';
      }).join('');
      list.hidden = false; active = -1; input.setAttribute('aria-expanded', 'true');
    }
    var deb = U.debounce(build, 120);
    input.addEventListener('input', deb);
    input.addEventListener('focus', function () { if (input.value.trim().length >= 2) build(); });
    input.addEventListener('keydown', function (e) {
      if (list.hidden || !items.length) return;
      if (e.key === 'ArrowDown') { active = (active + 1) % items.length; paint(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { active = active <= 0 ? items.length - 1 : active - 1; paint(); e.preventDefault(); }
      else if (e.key === 'Escape') { close(); }
      else if (e.key === 'Enter' && active >= 0) { e.preventDefault(); var it = items[active]; close(); go(it.href); }
    });
    list.addEventListener('mousedown', function (e) {
      var li = e.target.closest('li[data-i]');
      if (!li) return;
      e.preventDefault();
      var it = items[+li.getAttribute('data-i')]; close(); go(it.href);
    });
    input.addEventListener('blur', function () { setTimeout(close, 150); });
    form.addEventListener('submit', close);
    return { close: close };
  };
})();
