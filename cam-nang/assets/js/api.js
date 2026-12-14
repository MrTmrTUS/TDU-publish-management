/*
 * Gọi dữ liệu mở, trực tiếp từ trình duyệt, tại thời điểm tra cứu:
 *  - OpenAlex: bài báo theo chủ đề, tạp chí, xu hướng (https://openalex.org)
 *  - Crossref: ngày nhận, ngày đăng của từng bài (https://www.crossref.org)
 *  - DOAJ: tạp chí truy cập mở, phí đăng (https://doaj.org)
 * Kết quả được lưu đệm trong trình duyệt (24 giờ – 7 ngày) để tra nhanh và đỡ tải cho máy chủ.
 */
(function () {
  'use strict';
  var CN = window.CN, U = CN.util, T = CN.text;
  var C = CN.config || {};
  var A = CN.api = {};
  var HOUR = 3600e3, DAY = 24 * HOUR;

  /* Hàng đợi giới hạn số yêu cầu đồng thời (Crossref công khai chỉ cho 1). */
  function Queue(n, gapMs) { this.n = n; this.gap = gapMs || 0; this.active = 0; this.q = []; }
  Queue.prototype.push = function (fn) {
    var self = this;
    return new Promise(function (resolve, reject) { self.q.push({ fn: fn, ok: resolve, err: reject }); self.next(); });
  };
  Queue.prototype.next = function () {
    var self = this;
    while (this.active < this.n && this.q.length) {
      var job = this.q.shift();
      this.active++;
      Promise.resolve().then(job.fn).then(job.ok, job.err).then(function () {
        setTimeout(function () { self.active--; self.next(); }, self.gap);
      });
    }
  };
  var QOA = new Queue(4), QCR = new Queue(C.EMAIL_API ? 2 : 1, 220), QDOAJ = new Queue(2, 150);

  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function fetchJSON(url, timeout) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeout || 25000) : null;
    return fetch(url, { signal: ctrl ? ctrl.signal : undefined, headers: { Accept: 'application/json' } }).then(function (r) {
      if (timer) clearTimeout(timer);
      if (r.status === 404) return null;
      if (!r.ok) {
        var e = new Error('HTTP ' + r.status); e.status = r.status;
        e.retryAfter = parseFloat(r.headers.get('Retry-After')) || 0;
        throw e;
      }
      return r.json();
    }, function (err) {
      if (timer) clearTimeout(timer);
      var e = new Error(err && err.name === 'AbortError' ? 'timeout' : 'network'); e.status = 0; throw e;
    });
  }

  function withRetry(url, timeout) {
    return fetchJSON(url, timeout).catch(function (e) {
      /* 429, lỗi máy chủ, quá thời gian hoặc lỗi mạng tạm thời (kể cả phản hồi lỗi thiếu CORS): thử lại một lần. */
      if (e.status === 429 || e.status >= 500 || e.message === 'timeout' || e.message === 'network') {
        var wait = Math.min(8000, (e.retryAfter || (e.message === 'network' ? 1.5 : 2)) * 1000);
        return sleep(wait).then(function () { return fetchJSON(url, timeout); });
      }
      throw e;
    });
  }

  var MEM = {}, INFLIGHT = {};
  /* Lấy dữ liệu có lưu đệm. Trả về { v: dữ liệu, t: thời điểm tra }. */
  function cached(key, ttl, queue, url, transform, timeout) {
    if (MEM[key] && Date.now() - MEM[key].t < ttl) return Promise.resolve(MEM[key]);
    var c = U.cache.get(key, ttl);
    if (c) { MEM[key] = c; return Promise.resolve(c); }
    if (INFLIGHT[key]) return INFLIGHT[key];
    var p = queue.push(function () { return withRetry(typeof url === 'function' ? url() : url, timeout); })
      .then(function (json) {
        var v = transform ? transform(json) : json;
        var e = U.cache.set(key, v);
        MEM[key] = e;
        delete INFLIGHT[key];
        return e;
      }, function (err) { delete INFLIGHT[key]; throw err; });
    INFLIGHT[key] = p;
    return p;
  }

  A.errorText = function (e) {
    if (!e) return 'Không lấy được dữ liệu.';
    if (e.status === 429) return 'Máy chủ dữ liệu đang giới hạn số lượt tra. Vui lòng thử lại sau ít phút.';
    if (e.status === 0 || e.message === 'network') return 'Không kết nối được máy chủ dữ liệu. Kiểm tra mạng rồi thử lại.';
    if (e.message === 'timeout') return 'Máy chủ dữ liệu phản hồi quá chậm. Vui lòng thử lại.';
    return 'Không lấy được dữ liệu (' + (e.message || 'lỗi') + ').';
  };

  /* ---------------- OpenAlex ---------------- */
  function oa(path, params) {
    var p = {};
    Object.keys(params).forEach(function (k) { if (params[k] != null && params[k] !== '') p[k] = params[k]; });
    if (C.OPENALEX_API_KEY) p.api_key = C.OPENALEX_API_KEY;
    if (C.EMAIL_API) p.mailto = C.EMAIL_API;
    return 'https://api.openalex.org/' + path + '?' + Object.keys(p).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&');
  }
  function shortId(id) { return String(id || '').replace(/^https?:\/\/openalex\.org\//, ''); }
  A.shortId = shortId;

  var SRC_SELECT = 'id,display_name,host_organization_name,issn_l,issn,is_oa,is_in_doaj,apc_usd,listed_in,is_suspected_hijacked,homepage_url,works_count,type';
  function srcTransform(s) {
    return {
      id: shortId(s.id), name: s.display_name, publisher: s.host_organization_name || '',
      issnL: s.issn_l || (s.issn && s.issn[0]) || '', issn: s.issn || [],
      isOa: !!s.is_oa, inDoaj: !!s.is_in_doaj, apcUsd: s.apc_usd || null,
      listed: s.listed_in || [], hijacked: !!s.is_suspected_hijacked,
      homepage: s.homepage_url || '', works: s.works_count || 0, type: s.type || ''
    };
  }

  /* Tạp chí đăng nhiều bài có tiêu đề/tóm tắt chứa từ khóa, từ ngày `since`. */
  A.journalCounts = function (q, since, until) {
    q = T.cleanQuery(q);
    var filter = 'title_and_abstract.search:' + q + ',from_publication_date:' + since + ',to_publication_date:' + until +
      ',type:article,primary_location.source.type:journal';
    var url = oa('works', { filter: filter, group_by: 'primary_location.source.id', per_page: 50 });
    return cached('jc:' + T.norm(q) + ':' + since, DAY, QOA, url, function (j) {
      var groups = (j && j.group_by) || [];
      return {
        total: (j && j.meta && j.meta.count) || 0,
        list: groups.filter(function (g) { return g.key && g.key !== 'unknown'; })
          .map(function (g) { return { id: shortId(g.key), name: g.key_display_name, count: g.count }; })
      };
    });
  };

  /* Thông tin tạp chí (lưu đệm từng tạp chí 7 ngày). */
  A.sources = function (ids) {
    var out = {}, missing = [];
    ids.forEach(function (id) {
      var c = U.cache.get('src:' + id, 7 * DAY);
      if (c) out[id] = c.v; else missing.push(id);
    });
    if (!missing.length) return Promise.resolve(out);
    var chunks = [];
    for (var i = 0; i < missing.length; i += 40) chunks.push(missing.slice(i, i + 40));
    return Promise.all(chunks.map(function (ch) {
      var url = oa('sources', { filter: 'openalex:' + ch.join('|'), per_page: ch.length, select: SRC_SELECT });
      return QOA.push(function () { return withRetry(url); }).then(function (j) {
        ((j && j.results) || []).forEach(function (s) {
          var v = srcTransform(s);
          out[v.id] = v; U.cache.set('src:' + v.id, v);
        });
      });
    })).then(function () { return out; });
  };

  /* Tìm tạp chí theo tên hoặc ISSN (dùng cho bảng kiểm). */
  A.searchSources = function (text) {
    text = String(text || '').trim();
    var issn = text.match(/^\d{4}-?\d{3}[\dxX]$/);
    var params = { per_page: 8, select: SRC_SELECT };
    if (issn) { var v = text.replace(/^(\d{4})-?/, '$1-').toUpperCase(); params.filter = 'issn:' + v; }
    else { params.search = text; params.filter = 'type:journal'; }
    return cached('ss:' + T.norm(text), DAY, QOA, oa('sources', params), function (j) {
      return ((j && j.results) || []).map(srcTransform);
    });
  };

  A.source = function (id) {
    return A.sources([id]).then(function (m) { return m[id] || null; });
  };

  function workTransform(w) {
    var loc = w.primary_location || {};
    var src = loc.source || {};
    var authors = (w.authorships || []).map(function (a) { return a.author && a.author.display_name; }).filter(Boolean);
    var oaUrl = (w.open_access && w.open_access.oa_url) || '';
    return {
      id: shortId(w.id), doi: w.doi || '', title: w.display_name || '(không có tiêu đề)',
      year: w.publication_year, date: w.publication_date, cited: w.cited_by_count || 0,
      journal: src.display_name || '', authors: authors.slice(0, 3).join(', ') + (authors.length > 3 ? ' và cộng sự' : ''),
      url: w.doi || loc.landing_page_url || '', oaUrl: oaUrl
    };
  }

  /*
   * Danh sách bài báo.
   * o = { q, field: 'title'|'title_and_abstract', source, topic, subfield, from, to, sort: 'moi'|'trich-dan', n }
   */
  A.works = function (o) {
    var f = ['type:article'];
    if (!o.anyType) f.push('primary_location.source.type:journal');
    if (o.q) f.push((o.field || 'title_and_abstract') + '.search:' + (o.raw ? o.q : T.cleanQuery(o.q)));
    if (o.source) f.push('primary_location.source.id:' + o.source);
    if (o.topic) f.push('primary_topic.id:' + o.topic);
    if (o.from) f.push('from_publication_date:' + o.from);
    if (o.to) f.push('to_publication_date:' + o.to);
    var sort = o.sort === 'trich-dan' ? 'cited_by_count:desc' : 'publication_date:desc';
    var url = oa('works', {
      filter: f.join(','), sort: sort, per_page: o.n || 8,
      select: 'id,doi,display_name,publication_year,publication_date,cited_by_count,primary_location,authorships,open_access'
    });
    return cached('w:' + f.join(',') + ':' + sort + ':' + (o.n || 8), DAY, QOA, url, function (j) {
      return { total: (j && j.meta && j.meta.count) || 0, list: ((j && j.results) || []).map(workTransform) };
    });
  };

  /* Số bài theo năm (xu hướng). field: 'title' (mặc định) hoặc 'title_and_abstract'. */
  A.yearCounts = function (q, y1, y2, field, raw) {
    var qq = raw ? q : T.cleanQuery(q);
    var filter = (field || 'title') + '.search:' + qq + ',publication_year:' + y1 + '-' + y2 + ',type:article';
    return cached('yc:' + (field || 'title') + ':' + qq + ':' + y1 + '-' + y2, DAY, QOA, oa('works', { filter: filter, group_by: 'publication_year' }), function (j) {
      var out = {};
      ((j && j.group_by) || []).forEach(function (g) { out[g.key] = g.count; });
      return out;
    });
  };

  /* Chủ đề (phân loại tự động của OpenAlex) trong các nhóm ngành, đếm theo năm. */
  A.topicCounts = function (subfields, year) {
    var filter = 'primary_topic.subfield.id:' + subfields.join('|') + ',publication_year:' + year + ',type:article';
    return cached('tc:' + subfields.join('|') + ':' + year, DAY, QOA, oa('works', { filter: filter, group_by: 'primary_topic.id', per_page: 200 }), function (j) {
      return ((j && j.group_by) || []).map(function (g) { return { id: shortId(g.key), name: g.key_display_name, count: g.count }; });
    });
  };

  /* ---------------- Crossref: số ngày từ nhận đến đăng ---------------- */
  var MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  function parseDateAny(s) {
    if (!s) return null;
    s = String(s).trim();
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]+)\.?,?\s+(\d{4})$/);
    if (m && MONTHS[m[2].slice(0, 3).toLowerCase()] != null) return Date.UTC(+m[3], MONTHS[m[2].slice(0, 3).toLowerCase()], +m[1]);
    m = s.match(/^([A-Za-z]+)\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})$/);
    if (m && MONTHS[m[1].slice(0, 3).toLowerCase()] != null) return Date.UTC(+m[3], MONTHS[m[1].slice(0, 3).toLowerCase()], +m[2]);
    m = s.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);
    if (m) return Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return null;
  }
  A._parseDate = parseDateAny;
  function partsDate(p) {
    var d = p && p['date-parts'] && p['date-parts'][0];
    if (!d || d.length < 3 || !d[0]) return null;
    return Date.UTC(d[0], d[1] - 1, d[2]);
  }
  function first() { for (var i = 0; i < arguments.length; i++) if (arguments[i] != null) return arguments[i]; return null; }

  function reviewTransform(j) {
    var items = (j && j.message && j.message.items) || [];
    var days = [], withRec = 0;
    items.forEach(function (it) {
      var as = {};
      (it.assertion || []).forEach(function (a) { if (a && a.name) as[String(a.name).toLowerCase()] = a.value; });
      var rec = parseDateAny(first(as.received, as.date_received, as.received_date, as['manuscript received']));
      if (rec == null) return;
      withRec++;
      var pub = first(parseDateAny(first(as.published, as.first_online, as.published_online, as.online_publication, as.date_published, as.publication_date)),
        partsDate(it['published-online']), partsDate(it.published));
      if (pub == null) return;
      var d = Math.round((pub - rec) / DAY);
      if (d >= 0 && d <= 1500) days.push(d);
    });
    return { items: items.length, withRec: withRec, n: days.length, median: days.length ? Math.round(U.median(days)) : null };
  }

  /* Trung vị số ngày từ khi nhận đến khi đăng, tính trên các bài đăng từ `from` đến `to`. Thử lần lượt các ISSN. */
  A.reviewTime = function (issns, from, to) {
    issns = (issns || []).filter(Boolean);
    if (!issns.length) return Promise.resolve({ v: { n: 0, median: null, items: 0 }, t: Date.now() });
    var key = 'rt:' + issns[0] + ':' + from;
    var c = U.cache.get(key, 7 * DAY);
    if (c) return Promise.resolve(c);
    var i = 0;
    function attempt() {
      var issn = issns[i];
      var url = 'https://api.crossref.org/journals/' + encodeURIComponent(issn) + '/works?filter=from-pub-date:' + from + ',until-pub-date:' + to +
        ',type:journal-article&rows=100&sort=published&order=desc&select=DOI,assertion,published-online,published' +
        (C.EMAIL_API ? '&mailto=' + encodeURIComponent(C.EMAIL_API) : '');
      return QCR.push(function () { return withRetry(url, 40000); }).then(function (j) {
        var v = reviewTransform(j);
        if (!v.items && i + 1 < issns.length) { i++; return attempt(); }
        return U.cache.set(key, v);
      });
    }
    return attempt();
  };

  /* ---------------- DOAJ ---------------- */
  function doajTransform(j) {
    var r = j && j.results && j.results[0];
    if (!r) return { inDoaj: false };
    var b = r.bibjson || {}, apc = b.apc || {}, ref = b.ref || {};
    return {
      inDoaj: true, title: b.title || '', hasApc: !!apc.has_apc,
      prices: (apc.max || []).map(function (p) { return { price: p.price, currency: p.currency }; }),
      apcUrl: apc.url || '', waiver: !!(b.waiver && b.waiver.has_waiver), waiverUrl: (b.waiver && b.waiver.url) || '',
      weeks: b.publication_time_weeks || null, authorInstructions: ref.author_instructions || '', aims: ref.aims_scope || '',
      journalUrl: ref.journal || '', review: (b.editorial && b.editorial.review_process) || [],
      license: (b.license || []).map(function (l) { return l.type; }), plagiarism: !!(b.plagiarism && b.plagiarism.detection),
      pissn: b.pissn || '', eissn: b.eissn || ''
    };
  }
  A.doaj = function (issns) {
    issns = (issns || []).filter(Boolean);
    if (!issns.length) return Promise.resolve({ v: { inDoaj: false }, t: Date.now() });
    var key = 'doaj:' + issns[0];
    var c = U.cache.get(key, 7 * DAY);
    if (c) return Promise.resolve(c);
    var i = 0;
    function attempt() {
      var url = 'https://doaj.org/api/search/journals/' + encodeURIComponent('issn:' + issns[i]);
      return QDOAJ.push(function () { return withRetry(url, 25000); }).then(function (j) {
        var v = doajTransform(j);
        if (!v.inDoaj && i + 1 < issns.length) { i++; return attempt(); }
        return U.cache.set(key, v);
      });
    }
    return attempt();
  };

  /* ---------------- Đường dẫn ngoài ---------------- */
  A.links = {
    scimago: function (issn) { return 'https://www.scimagojr.com/journalsearch.php?q=' + encodeURIComponent(String(issn || '').replace('-', '')); },
    mjl: function (issn) { return 'https://mjl.clarivate.com/search-results?issn=' + encodeURIComponent(issn || '') + '&hide_exact_match_fl=true'; },
    issnPortal: function (issn) { return 'https://portal.issn.org/resource/ISSN/' + encodeURIComponent(issn || ''); },
    doajToc: function (issn) { return 'https://doaj.org/toc/' + encodeURIComponent(issn || ''); },
    openalexSource: function (id) { return 'https://openalex.org/' + encodeURIComponent(id || ''); },
    guidelinesSearch: function (name) { return 'https://www.google.com/search?q=' + encodeURIComponent('"' + name + '" author guidelines'); },
    hijackChecker: 'https://retractionwatch.com/the-retraction-watch-hijacked-journal-checker/',
    scopusSources: 'https://www.scopus.com/sources'
  };
})();
