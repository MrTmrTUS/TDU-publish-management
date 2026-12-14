/* Tiện ích dùng chung: thoát HTML, Markdown rút gọn, ngày tháng, lưu trữ cục bộ, bộ nhớ đệm. */
(function () {
  'use strict';
  var CN = window.CN = window.CN || {};
  var U = CN.util = {};

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  U.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  };

  /* Chỉ cho phép liên kết http(s), mailto, liên kết nội bộ (#/...) và đường dẫn tương đối. */
  U.safeUrl = function (u) {
    u = String(u == null ? '' : u).trim();
    if (/^(https?:\/\/|mailto:)/i.test(u) || /^#\//.test(u) || /^\.{1,2}\//.test(u)) return u;
    return '';
  };

  U.link = function (url, text, cls) {
    var u = U.safeUrl(url);
    if (!u) return U.esc(text);
    var ext = /^https?:/i.test(u);
    return '<a href="' + U.esc(u) + '"' + (cls ? ' class="' + cls + '"' : '') +
      (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + U.esc(text) + '</a>';
  };

  /* Markdown rút gọn: **đậm**, *nghiêng*, `mã`, [chữ](liên kết). Luôn thoát HTML trước. */
  U.inline = function (s) {
    var out = U.esc(s);
    out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[\s(“"'])\*([^*\s][^*]*?)\*(?=[\s).,;:!?”"']|$)/g, '$1<em>$2</em>');
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, text, url) {
      var u = U.safeUrl(url.replace(/&amp;/g, '&'));
      if (!u) return text;
      var ext = /^https?:/i.test(u);
      return '<a href="' + U.esc(u) + '"' + (ext ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + text + '</a>';
    });
    return out;
  };

  /* Markdown khối: đoạn, danh sách, tiêu đề (##, ###), trích dẫn (>), bảng (| a | b |). */
  U.md = function (src) {
    var lines = String(src == null ? '' : src).replace(/\r/g, '').split('\n');
    var html = [], para = [], list = null, quote = [], table = [];
    function flushPara() { if (para.length) { html.push('<p>' + U.inline(para.join(' ')) + '</p>'); para = []; } }
    function flushList() {
      if (list) {
        html.push('<' + list.type + '>' + list.items.map(function (i) { return '<li>' + U.inline(i) + '</li>'; }).join('') + '</' + list.type + '>');
        list = null;
      }
    }
    function flushQuote() { if (quote.length) { html.push('<div class="note">' + U.md(quote.join('\n')) + '</div>'); quote = []; } }
    function splitRow(r) { return r.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return c.trim(); }); }
    function flushTable() {
      if (!table.length) return;
      var rows = table.filter(function (r) { return !/^\|?\s*:?-{2,}/.test(r.trim()); });
      var head = splitRow(rows.shift() || '');
      var h = '<div class="table-wrap"><table class="md-table"><thead><tr>' + head.map(function (c) { return '<th>' + U.inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>';
      rows.forEach(function (r) { h += '<tr>' + splitRow(r).map(function (c) { return '<td>' + U.inline(c) + '</td>'; }).join('') + '</tr>'; });
      html.push(h + '</tbody></table></div>');
      table = [];
    }
    function flushAll() { flushPara(); flushList(); flushQuote(); flushTable(); }
    lines.forEach(function (line) {
      var m;
      if (/^\s*$/.test(line)) { flushAll(); return; }
      if (/^\s*\|/.test(line)) { flushPara(); flushList(); flushQuote(); table.push(line); return; }
      flushTable();
      if ((m = line.match(/^>\s?(.*)$/))) { flushPara(); flushList(); quote.push(m[1]); return; }
      flushQuote();
      if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { flushPara(); flushList(); var lv = m[1].length + 1; html.push('<h' + lv + '>' + U.inline(m[2]) + '</h' + lv + '>'); return; }
      if ((m = line.match(/^\s*[-•]\s+(.*)$/))) { flushPara(); if (!list || list.type !== 'ul') { flushList(); list = { type: 'ul', items: [] }; } list.items.push(m[1]); return; }
      if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) { flushPara(); if (!list || list.type !== 'ol') { flushList(); list = { type: 'ol', items: [] }; } list.items.push(m[1]); return; }
      if (list && /^\s{2,}\S/.test(line)) { list.items[list.items.length - 1] += ' ' + line.trim(); return; }
      flushList();
      para.push(line.trim());
    });
    flushAll();
    return html.join('\n');
  };

  /* Ngày tháng, số */
  U.pad = function (n) { return (n < 10 ? '0' : '') + n; };
  U.fmtDate = function (d) {
    d = d instanceof Date ? d : new Date(d);
    if (isNaN(d.getTime())) return '';
    return U.pad(d.getDate()) + '/' + U.pad(d.getMonth() + 1) + '/' + d.getFullYear();
  };
  U.isoDate = function (d) {
    d = d instanceof Date ? d : new Date(d);
    return d.getFullYear() + '-' + U.pad(d.getMonth() + 1) + '-' + U.pad(d.getDate());
  };
  U.fmtNum = function (n) {
    if (n == null || isNaN(n)) return '';
    var neg = n < 0; n = Math.abs(Math.round(n));
    return (neg ? '−' : '') + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };
  U.fmtPct = function (x) {
    if (x == null || !isFinite(x)) return '';
    var v = Math.round(x * 100);
    return (v > 0 ? '+' : '') + U.fmtNum(v) + '%';
  };
  U.median = function (arr) {
    if (!arr || !arr.length) return null;
    var a = arr.slice().sort(function (x, y) { return x - y; });
    var mid = Math.floor(a.length / 2);
    return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
  };
  U.uniq = function (arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { var k = String(x).toLowerCase(); if (!seen[k]) { seen[k] = 1; out.push(x); } });
    return out;
  };

  /* Lưu trữ cục bộ an toàn (trình duyệt chặn hoặc chế độ riêng tư vẫn chạy được). */
  var PREFIX = 'cn:';
  U.store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem(PREFIX + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(PREFIX + k, JSON.stringify(v)); return true; } catch (e) { return false; }
    },
    del: function (k) { try { window.localStorage.removeItem(PREFIX + k); } catch (e) { /* bỏ qua */ } },
    push: function (k, item, max) {
      var arr = U.store.get(k, []);
      if (!Array.isArray(arr)) arr = [];
      arr.push(item);
      if (max && arr.length > max) arr = arr.slice(arr.length - max);
      U.store.set(k, arr);
      return arr;
    }
  };

  /* Bộ nhớ đệm có hạn dùng, lưu trong localStorage. */
  U.cache = {
    get: function (k, ttlMs) {
      var e = U.store.get('c:' + k, null);
      if (!e || typeof e.t !== 'number') return null;
      if (Date.now() - e.t > ttlMs) return null;
      return e;
    },
    set: function (k, v) {
      var e = { t: Date.now(), v: v };
      if (!U.store.set('c:' + k, e)) { U.cache.purge(); U.store.set('c:' + k, e); }
      return e;
    },
    purge: function () {
      try {
        var keys = [];
        for (var i = 0; i < window.localStorage.length; i++) {
          var key = window.localStorage.key(i);
          if (key && key.indexOf(PREFIX + 'c:') === 0) keys.push(key);
        }
        keys.forEach(function (key) { window.localStorage.removeItem(key); });
        return keys.length;
      } catch (e) { return 0; }
    }
  };

  /* Đường dẫn dạng #/trang?khoa=gia-tri */
  U.parseHash = function () {
    var h = (window.location.hash || '').replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var path = qi >= 0 ? h.slice(0, qi) : h;
    var query = {};
    if (qi >= 0) {
      h.slice(qi + 1).split('&').forEach(function (p) {
        if (!p) return;
        var i = p.indexOf('=');
        var k = i >= 0 ? p.slice(0, i) : p, v = i >= 0 ? p.slice(i + 1) : '';
        try { query[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { query[k] = v; }
      });
    }
    var parts = path.split('/').filter(Boolean).map(function (x) { try { return decodeURIComponent(x); } catch (e) { return x; } });
    return { path: path, parts: parts, query: query };
  };
  U.hash = function (path, query) {
    var q = Object.keys(query || {}).filter(function (k) { return query[k] != null && query[k] !== ''; })
      .map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(query[k]); }).join('&');
    return '#' + path + (q ? '?' + q : '');
  };
  /* Đổi địa chỉ mà không tải lại trang (không phát sinh sự kiện hashchange). */
  U.replaceHash = function (h) {
    try { window.history.replaceState(null, '', h); } catch (e) { /* bỏ qua */ }
  };

  U.debounce = function (fn, ms) {
    var t; return function () { var a = arguments, self = this; clearTimeout(t); t = setTimeout(function () { fn.apply(self, a); }, ms); };
  };

  U.copy = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? resolve() : reject(new Error('copy')); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  };

  U.download = function (filename, text, mime) {
    var blob = new Blob(['﻿' + text], { type: (mime || 'text/csv') + ';charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = filename;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  };
  U.csv = function (rows) {
    return rows.map(function (r) {
      return r.map(function (c) { c = c == null ? '' : String(c); return /[",;\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join(',');
    }).join('\r\n');
  };

  U.toast = function (msg) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(U._toastT); U._toastT = setTimeout(function () { el.classList.remove('show'); }, 2600);
  };

  U.isAlive = function (el) { return !!(el && document.body.contains(el)); };
})();
