/* Xử lý tiếng Việt: chuẩn hóa, tìm câu hỏi gần nghĩa, nhận diện ngành, đổi ý tưởng sang từ khóa tiếng Anh. */
(function () {
  'use strict';
  var CN = window.CN;
  var T = CN.text = {};

  /* Bỏ dấu, chữ thường, chỉ giữ chữ số và chữ cái Latinh. */
  T.strip = function (s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  };
  T.norm = function (s) {
    return T.strip(s).replace(/[^a-z0-9]+/g, ' ').trim();
  };
  /* Giữ dấu tiếng Việt (để phân biệt "được" với "dược"), chỉ bỏ ký tự đặc biệt. */
  T.normDia = function (s) {
    return String(s == null ? '' : s).toLowerCase().normalize('NFC').replace(/[^0-9a-zàáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]+/g, ' ').trim();
  };
  T.hasDia = function (s) {
    return /[àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(String(s || '').normalize('NFC'));
  };

  /* Từ ít mang nghĩa khi so khớp câu hỏi (dạng đã bỏ dấu). */
  var STOP = {};
  ('va cua cac nhung trong tai o voi doi cho ve giua theo tu qua bang mot la co duoc den toi len nham thong hay hoac nhu nay do khi thi ma ' +
    'nao gi cung da dang se rat hon nhat moi tren duoi sau truoc ra vao cai chiec nhieu it toi minh ban em anh chi a oi nhe vay the sao khong ' +
    'the of and in on for to a an is are be how what why which with by from at as or do does can should').split(' ').forEach(function (w) { STOP[w] = 1; });
  T.STOP = STOP;
  var FILLER_W = {};
  'xu huong trend trends nganh'.split(' ').forEach(function (w) { FILLER_W[w] = 1; });

  T.tokens = function (s) {
    return T.norm(s).split(' ').filter(function (w) { return w && !STOP[w]; });
  };

  /* ---------------- Tìm câu hỏi (BM25 rút gọn, có thưởng cụm 2 từ) ---------------- */
  /*
   * docs: [{ id, fields: [{ text, w, h }] }] — w: trọng số; h: true nếu là phần "đầu" (câu hỏi, nhãn, từ khóa).
   * Điểm "đầu" (hScore, hCover) dùng để quyết định câu gõ vào có phải là câu hỏi đã có lời giải hay không.
   */
  T.buildIndex = function (docs) {
    var df = {}, N = docs.length;
    var items = docs.map(function (d) {
      var tf = {}, bi = {}, tfH = {}, biH = {};
      d.fields.forEach(function (f) {
        var toks = T.tokens(f.text);
        toks.forEach(function (t, i) {
          tf[t] = Math.max(tf[t] || 0, f.w);
          if (f.h) tfH[t] = Math.max(tfH[t] || 0, f.w);
          if (i > 0) {
            var b = toks[i - 1] + ' ' + t;
            bi[b] = Math.max(bi[b] || 0, f.w);
            if (f.h) biH[b] = Math.max(biH[b] || 0, f.w);
          }
        });
      });
      Object.keys(tf).forEach(function (t) { df[t] = (df[t] || 0) + 1; });
      return {
        id: d.id, tf: tf, bi: bi, tfH: tfH, biH: biH, title: T.norm(d.fields[0].text),
        all: ' ' + d.fields.map(function (f) { return T.norm(f.text); }).join(' | ') + ' ',
        head: ' ' + d.fields.filter(function (f) { return f.h; }).map(function (f) { return T.norm(f.text); }).join(' | ') + ' '
      };
    });
    return { items: items, df: df, N: N };
  };

  T.search = function (index, query, limit) {
    var qt = T.tokens(query);
    if (!qt.length || !index) return [];
    var qn = T.norm(query);
    var uniq = qt.filter(function (t, i) { return qt.indexOf(t) === i; });
    var res = index.items.map(function (d) {
      var s = 0, sH = 0, hit = 0, idfSum = 0, idfHit = 0, idfHitH = 0;
      uniq.forEach(function (t) {
        var idf = Math.log(1 + (index.N + 1) / ((index.df[t] || 0) + 0.5));
        idfSum += idf;
        var w = d.tf[t];
        if (w) { s += w * idf; hit++; idfHit += idf; }
        var wh = d.tfH[t];
        if (wh) { sH += wh * idf; idfHitH += idf; }
      });
      for (var i = 1; i < qt.length; i++) {
        var b = qt[i - 1] + ' ' + qt[i];
        if (d.bi[b]) s += d.bi[b] * 1.2;
        if (d.biH[b]) sH += d.biH[b] * 1.2;
      }
      if (qn.length >= 8 && d.all.indexOf(' ' + qn + ' ') >= 0) s += 6;
      if (qn.length >= 8 && d.head.indexOf(' ' + qn + ' ') >= 0) sH += 6;
      if (qn.length >= 8 && d.title === qn) { s += 10; sH += 10; }
      var cover = idfSum ? idfHit / idfSum : 0, coverH = idfSum ? idfHitH / idfSum : 0;
      return { id: d.id, score: s * (0.35 + cover), cover: cover, hScore: sH * (0.35 + coverH), hCover: coverH, hit: hit };
    }).filter(function (r) { return r.hit > 0; });
    res.sort(function (a, b) { return b.score - a.score; });
    return res.slice(0, limit || 8);
  };

  /* Ngưỡng tin cậy: >= MANH là câu trả lời phù hợp; >= YEU là gợi ý. */
  T.MANH = 9; T.YEU = 4;

  /* ---------------- Bảng thuật ngữ Việt – Anh ---------------- */
  var DICT = null, DICT_ND = null, DICT_MAX = 1;
  T.buildDict = function () {
    DICT = {}; DICT_ND = {}; DICT_MAX = 1;
    (CN.data.tuDien || []).forEach(function (g) {
      g.muc.forEach(function (e) {
        e[0].split('|').forEach(function (vi) {
          var k1 = T.normDia(vi), k2 = T.norm(vi);
          if (!k1) return;
          var v = { en: e[1] || '', bc: e[2] === 'bc', nhom: g.id };
          if (!(k1 in DICT)) DICT[k1] = v;
          if (k2 && !(k2 in DICT_ND)) DICT_ND[k2] = v;
          DICT_MAX = Math.max(DICT_MAX, k1.split(' ').length, k2.split(' ').length);
        });
      });
    });
  };

  /* Âm tiết tiếng Việt không dấu (để đoán từ nào là tiếng Anh). */
  var VN_SYL = /^(ngh|ng|nh|ch|gh|gi|kh|ph|qu|th|tr|[bcdghklmnpqrstvx])?(o|u)?[aeiouy]{1,3}(ch|ng|nh|[cmnpt])?$/;
  var EN_STOP = {};
  ('the of and in on for to a an by from at as its their between among into within across using based study evidence case analysis role impact impacts effect effects influence ' +
    'relationship relationships determinants factors toward towards how does do what why which new').split(' ').forEach(function (w) { EN_STOP[w] = 1; });

  function looksEnglish(tok) {
    var n = T.norm(tok);
    if (!n || /[^a-z0-9\- &+]/i.test(tok)) return false;
    if (/^[A-Z0-9&+\-]{2,}$/.test(tok)) return true;           // viết tắt: ESG, AI, FDI, PLS-SEM
    if (/\d/.test(tok) || /-/.test(tok)) return true;
    return !VN_SYL.test(n);
  }

  /* Câu có phải tiếng Anh hoàn toàn không (không dấu, đa số từ không giống âm tiết tiếng Việt). */
  T.isEnglish = function (q) {
    if (T.hasDia(q)) return false;
    var toks = String(q).split(/[\s,;:.!?()\[\]"“”']+/).filter(Boolean);
    if (!toks.length) return false;
    var en = toks.filter(function (t) { return EN_STOP[t.toLowerCase()] || looksEnglish(t); }).length;
    return en / toks.length >= 0.6;
  };

  /*
   * Đổi ý tưởng sang từ khóa tiếng Anh.
   * Trả về { en: [...], bc: [...], chuaDich: [...], tiengAnh: bool }
   */
  T.translate = function (q) {
    if (!DICT) T.buildDict();
    q = String(q || '').trim();
    var out = { en: [], bc: [], chuaDich: [], nhom: [], tiengAnh: false };
    if (!q) return out;

    if (T.isEnglish(q)) {
      out.tiengAnh = true;
      q.split(/\s*(?:[,;:.!?|]|\s[-–—]\s|\band\b|&(?!\w))\s*/i).forEach(function (part) {
        var words = part.split(/\s+/).filter(Boolean);
        while (words.length && EN_STOP[words[0].toLowerCase()]) words.shift();
        while (words.length && EN_STOP[words[words.length - 1].toLowerCase()]) words.pop();
        var term = words.join(' ').replace(/[“”"()\[\]]/g, '').trim();
        if (term) out.en.push(term);
      });
      /* Tách từ chỉ bối cảnh (Vietnam, ASEAN…) thành gợi ý, không đưa vào truy vấn. */
      var CTX = /\b(?:in\s+|of\s+|from\s+)?(vietnam(?:ese)?|viet nam|asean|southeast asia|emerging (?:markets?|economies)|developing countries)\b/ig;
      out.en = out.en.map(function (term) {
        return term.replace(CTX, function (m, w) {
          var k = w.toLowerCase();
          out.bc.push(/^viet/.test(k) ? 'Vietnam' : /^asean$/.test(k) ? 'ASEAN' : w);
          return ' ';
        }).replace(/\s+/g, ' ').trim();
      }).filter(Boolean);
      out.en = U().uniq(out.en);
      out.bc = U().uniq(out.bc);
      return out;
    }

    var useDia = T.hasDia(q);
    var dict = useDia ? DICT : DICT_ND;
    var raw = q.split(/[\s,;:.!?()\[\]{}"“”‘’\/]+/).filter(Boolean);
    var toks = raw.map(function (o) { return { o: o, n: useDia ? T.normDia(o) : T.norm(o) }; }).filter(function (t) { return t.n; });
    var i = 0, lastEn = false;
    while (i < toks.length) {
      var found = null;
      for (var L = Math.min(DICT_MAX, toks.length - i); L >= 1; L--) {
        var key = toks.slice(i, i + L).map(function (t) { return t.n; }).join(' ');
        if (key in dict) { found = { L: L, v: dict[key] }; break; }
      }
      if (found) {
        if (found.v.en) (found.v.bc ? out.bc : out.en).push(found.v.en);
        if (found.v.en && !found.v.bc) out.nhom.push(found.v.nhom);
        i += found.L; lastEn = false; continue;
      }
      var t = toks[i];
      var plain = T.norm(t.o);
      if (STOP[plain] || EN_STOP[plain] || FILLER_W[plain]) { i++; lastEn = false; continue; }
      if (!T.hasDia(t.o) && looksEnglish(t.o)) {
        if (lastEn && out.en.length) out.en[out.en.length - 1] += ' ' + t.o; else out.en.push(t.o);
        lastEn = true;
      } else {
        out.chuaDich.push(t.o);
        lastEn = false;
      }
      i++;
    }
    out.en = U().uniq(out.en);
    out.bc = U().uniq(out.bc).filter(function (b) { return out.en.indexOf(b) < 0; });
    return out;
  };

  function U() { return CN.util; }

  /* Ngành suy ra từ nhóm thuật ngữ của các từ khóa đã dịch (ví dụ "công bố thông tin ESG" thuộc nhóm Kế toán). */
  T.fieldFromTerms = function (tr) {
    var cnt = {}, best = null;
    (tr && tr.nhom || []).forEach(function (g) {
      if (g === 'chung' || g === 'bo-qua') return;
      cnt[g] = (cnt[g] || 0) + 1;
      if (!best || cnt[g] > cnt[best]) best = g;
    });
    return best ? (CN.data.nganh || []).filter(function (f) { return f.id === best; })[0] || null : null;
  };

  /* Làm sạch truy vấn trước khi gửi OpenAlex (bộ lọc không được chứa dấu phẩy, gạch đứng, hai chấm). */
  T.cleanQuery = function (s) {
    s = String(s || '').replace(/[“”]/g, '"').replace(/[,;|:()[\]{}<>]+/g, ' ');
    if ((s.match(/"/g) || []).length % 2) s = s.replace(/"/g, ' ');
    return s.replace(/\s+/g, ' ').trim().slice(0, 200);
  };

  /* ---------------- Nhận diện ngành ---------------- */
  var FILLER = /\b(nganh|chuyen nganh|linh vuc|xu huong|xu huong nghien cuu|chu de|nghien cuu|khoa|hot|moi|nam|gan day|hien nay|trend|trends|research)\b/g;
  T.detectField = function (q) {
    var list = CN.data.nganh || [];
    var useDia = T.hasDia(q);
    var n = useDia ? T.normDia(q) : T.norm(q);
    var bare = T.norm(q).replace(FILLER, ' ').replace(/\s+/g, ' ').trim();
    var best = null;
    list.forEach(function (f) {
      f.alias.concat([f.ten, f.ngan]).forEach(function (a) {
        var an = useDia ? T.normDia(a) : T.norm(a);
        var ab = T.norm(a);
        if (!an) return;
        var exact = bare === ab;
        var contained = (' ' + n + ' ').indexOf(' ' + an + ' ') >= 0;
        if (exact || contained) {
          var score = (exact ? 100 : 0) + an.length;
          if (!best || score > best.score) best = { nganh: f, exact: exact, score: score };
        }
      });
    });
    return best;
  };

  /* ---------------- Nhận diện ý định ---------------- */
  var Q_WORDS = /\b(la gi|the nao|nhu the nao|ra sao|tai sao|vi sao|bao nhieu|bao lau|co nen|co duoc|co can|co phai|lam sao|lam the nao|cach nao|lam cach|cach (?:viet|chon|tim|tra|kiem tra|lam|tinh|doc|nop|tra loi|dat|xu ly|trich dan|dang ky|nhan biet|phan biet)|o dau|khi nao|khac nhau|giong nhau|phan biet|nghia la|y nghia|nen|can gi|what|how|why|when|which|should|difference|vs)\b/;
  T.intent = function (q, qaIndex) {
    var n = ' ' + T.norm(q) + ' ';
    var field = T.detectField(q);
    var qa = T.search(qaIndex, q, 6);
    var top = qa[0] || null;
    var isQuestion = /\?/.test(q) || Q_WORDS.test(n);
    var wantsChecklist = /\b(bang kiem|checklist|kiem tra truoc khi nop|truoc khi gui bai|truoc khi nop bai)\b/.test(n);
    var wantsTrend = /\b(xu huong|trend|trends|chu de nong|chu de moi)\b/.test(n);
    /* Câu hỏi đã có lời giải: khớp mạnh với phần câu hỏi, nhãn, từ khóa (không tính phần giải thích). */
    var strong = !!(top && top.hScore >= T.MANH && top.hCover >= 0.75);
    var primary;
    if (wantsChecklist) primary = 'bang-kiem';
    else if (field && field.exact) primary = 'xu-huong';
    else if (wantsTrend && field) primary = 'xu-huong';
    else if (isQuestion || strong) primary = 'giai-dap';
    else primary = 'tap-chi';
    return { primary: primary, field: field, qa: qa, top: top, strong: strong, isQuestion: isQuestion, wantsTrend: wantsTrend };
  };
})();
