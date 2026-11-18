/* Kê khai bài báo để nhận hỗ trợ theo quy chế.
   Giảng viên khai thông tin + tải ảnh minh chứng; quản trị viên kiểm tra (danh sách kiểm tra, đối chiếu DOI với Crossref,
   phát hiện trùng DOI), xác nhận kèm mức hỗ trợ, yêu cầu bổ sung, từ chối, ghi nhận đã chi; lãnh đạo chỉ xem. */
(function () {
  const App = window.App, CFG = window.APP_CONFIG;
  const { T, DECL_STATUS, DECL_OPEN, DECL_EDITABLE, INDEXES, DECL_Q, AUTHOR_ROLES, RANK_SOURCES, CHECKLIST, DS, IX, DQ, AR, RS, DOI_RE, normDoi, suggestAmount } = window.Domain;
  const { esc, NA, orNA, link, safeUrl, tag, formHtml, readForm, modal, confirmBox, toast } = window.UI;
  const forms = App.forms;
  const S = () => window.Store;
  const done = msg => { toast(msg); App.rerender(); };
  const now = () => new Date().toISOString();
  const MAX_FILES = 6, MAX_BYTES = 10 * 1024 * 1024;
  const money = n => n ? new Intl.NumberFormat("vi-VN").format(n) + " đ" : "—";
  const fmtSize = b => b >= 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";
  const statusTag = st => { const d = DS[st] || [st, st, "muted"]; return tag(d[2], d[1]); };
  const adminIds = () => App.roleUsers("quan_tri").map(u => u.id);
  const affNames = () => CFG.AFFILIATION_NAMES && CFG.AFFILIATION_NAMES.length ? CFG.AFFILIATION_NAMES : [CFG.ORG_NAME];
  const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/<[^>]+>/g, " ").replace(/[^a-z0-9]+/g, " ").trim();
  const similar = (a, b) => {
    const A = new Set(norm(a).split(" ").filter(w => w.length > 2)), B = new Set(norm(b).split(" ").filter(w => w.length > 2));
    if (!A.size || !B.size) return 0;
    let n = 0; A.forEach(w => { if (B.has(w)) n++; });
    return n / Math.max(A.size, B.size);
  };
  const qText = d => (d.review && d.review.verifiedQ && ["da_xac_nhan", "da_chi_tra"].includes(d.status)) ? d.review.verifiedQ : d.selfQ;
  const dupes = d => App.all("declarations").filter(x => x.id !== d.id && x.status !== "da_rut" && normDoi(x.doi).toLowerCase() === normDoi(d.doi).toLowerCase());

  async function saveDecl(next, text) {
    next.updatedAt = now();
    next.readers = [next.ownerId];
    if (text) next.history = [...(next.history || []), { at: now(), by: App.me().id, text }];
    await S().save("declarations", next);
    return next;
  }

  /* ---------- Tệp minh chứng: vẽ trước, nạp ảnh sau (ảnh nằm trong IndexedDB hoặc Supabase Storage) ---------- */
  const fileRefs = new Map();
  const thumb = ref => { fileRefs.set(ref.id, ref); return ref.type === "application/pdf" ? `<span class="file-pdf">PDF</span>` : `<img data-fref="${esc(ref.id)}" alt="${esc(ref.name)}">`; };
  async function hydrate(el) {
    for (const img of el.querySelectorAll("img[data-fref]")) {
      const ref = fileRefs.get(img.dataset.fref);
      try { const url = ref && await S().fileUrl(ref); if (url) img.src = url; else img.replaceWith(Object.assign(document.createElement("span"), { className: "file-missing", textContent: "Không tải được ảnh" })); }
      catch (e) { img.replaceWith(Object.assign(document.createElement("span"), { className: "file-missing", textContent: "Không tải được ảnh" })); }
    }
  }
  async function openFile(ref) {
    let url = "";
    try { url = await S().fileUrl(ref); } catch (e) { url = ""; }
    if (!url) { toast("Không mở được tệp minh chứng.", "crit"); return; }
    if (ref.type === "application/pdf") { window.open(url, "_blank", "noopener"); return; }
    modal({ title: ref.name, wide: true, body: `<div class="lightbox"><img src="${esc(url)}" alt="${esc(ref.name)}"></div><p><a href="${esc(url)}" target="_blank" rel="noopener">Mở ảnh ở tab mới ↗</a></p>` });
  }

  /* Ảnh lớn được thu nhỏ (cạnh dài ≤ 2000 px) và nén JPEG để tải nhanh, đỡ tốn chỗ lưu.
     Ảnh định dạng trình duyệt khó hiển thị (HEIC, TIFF, BMP…) được chuyển sang JPG; không đọc được thì báo lỗi. */
  const WEB_IMG = /^image\/(jpeg|png|webp|gif)$/;
  async function compressImage(file) {
    if (file.type === "application/pdf" || file.type === "image/gif") return file;
    if (file.type === "image/svg+xml") throw new Error(`${file.name}: không nhận ảnh SVG — hãy dùng JPG, PNG hoặc PDF`);
    if (WEB_IMG.test(file.type) && file.size <= 600 * 1024) return file;
    let bmp = null;
    try { bmp = await createImageBitmap(file); }
    catch (e) { if (WEB_IMG.test(file.type)) return file; throw new Error(`${file.name}: không đọc được ảnh định dạng này — hãy chụp màn hình hoặc lưu lại thành JPG/PNG`); }
    const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    if (bmp.close) bmp.close();
    const blob = await new Promise(ok => c.toBlob(ok, "image/jpeg", 0.85));
    if (blob && (blob.size < file.size || !WEB_IMG.test(file.type))) return new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
    if (!WEB_IMG.test(file.type)) throw new Error(`${file.name}: không chuyển được ảnh sang JPG`);
    return file;
  }

  /* Tra cứu DOI trên Crossref (API công khai) để tự điền và để đối chiếu */
  async function crossref(doi) {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
    try {
      const res = await fetch("https://api.crossref.org/works/" + normDoi(doi).split("/").map(encodeURIComponent).join("/"), { signal: ctl.signal });
      if (res.status === 404) throw new Error("Không tìm thấy DOI này trên Crossref.");
      if (!res.ok) throw new Error("Crossref trả lỗi " + res.status + ".");
      const m = (await res.json()).message || {};
      const dp = (m.issued || m["published-print"] || m["published-online"] || {})["date-parts"];
      const affs = (m.author || []).flatMap(a => (a.affiliation || []).map(x => x.name)).filter(Boolean);
      return { title: ((m.title || [])[0] || "").replace(/<[^>]+>/g, ""), journal: (m["container-title"] || [])[0] || "", issn: (m.ISSN || []).join(", "),
        year: dp && dp[0] && dp[0][0] ? String(dp[0][0]) : "", authors: (m.author || []).length, affiliations: [...new Set(affs)] };
    } catch (e) {
      if (e.name === "AbortError") throw new Error("Crossref không phản hồi, thử lại sau.");
      if (e instanceof TypeError) throw new Error("Không kết nối được Crossref (kiểm tra mạng).");
      throw e;
    } finally { clearTimeout(timer); }
  }

  /* ================= Danh sách thẻ kê khai ================= */
  function card(d, staff) {
    const u = App.user(d.ownerId) || {}, rv = d.review || {};
    const first = (d.files || [])[0];
    const tone = d.status === "can_bo_sung" ? " warn" : d.status === "tu_choi" ? " crit" : ["da_xac_nhan", "da_chi_tra"].includes(d.status) ? " ok" : "";
    const dup = staff ? dupes(d).length : 0;
    return `<a class="dcard${tone}" href="#/ke-khai/${esc(d.id)}">
      <div class="dcard-thumb">${first ? thumb(first) : `<span class="muted">Chưa có minh chứng</span>`}${(d.files || []).length > 1 ? `<span class="dcard-count">${d.files.length} tệp</span>` : ""}</div>
      <div class="dcard-body">
        <div class="dcard-top"><span class="code">${esc(d.id)}</span>${statusTag(d.status)}</div>
        <div class="dcard-title">${esc(d.title)}</div>
        <div class="dcard-sub">${esc(d.journal)} · ${esc(d.year)}</div>
        <div class="dcard-tags">${(d.indexes || []).map(k => tag("info", (IX[k] || [k, k])[1])).join(" ")} ${tag("muted", "Q tự khai: " + ((DQ[d.selfQ] || ["", d.selfQ])[1]))}</div>
        <div class="dcard-meta">${esc((AR[d.role] || ["", d.role])[1])}${staff ? ` · <b>${esc(u.name || "")}</b> · ${esc(u.unit || "")}` : ""} · gửi ${T.fmt(d.submittedAt)}</div>
        ${d.status === "can_bo_sung" && rv.requestNote ? `<div class="dcard-note">Cần bổ sung: ${esc(rv.requestNote)}</div>` : ""}
        ${d.status === "tu_choi" && rv.rejectReason ? `<div class="dcard-note crit">Lý do: ${esc(rv.rejectReason)}</div>` : ""}
        ${["da_xac_nhan", "da_chi_tra"].includes(d.status) ? `<div class="dcard-money">Hỗ trợ: ${money(rv.amount)}${rv.verifiedQ ? ` · Q xác nhận: ${esc(rv.verifiedQ)}` : ""}</div>` : ""}
        ${dup ? `<div>${tag("warn", `DOI trùng với ${dup} kê khai khác`, "!")}</div>` : ""}
      </div></a>`;
  }

  App.views.declarations = function (el, _m, q) {
    const me = App.me(), admin = App.isAdmin(), staff = admin || App.isLeader();
    const mine = App.all("declarations").filter(d => d.ownerId === me.id);
    const all = App.visibleDecls();
    const SCOPES = [["can_xu_ly", "Cần xử lý", d => ["cho_kiem_tra", "dang_kiem_tra"].includes(d.status)], ["can_bo_sung", "Chờ giảng viên bổ sung", d => d.status === "can_bo_sung"],
      ["da_xac_nhan", "Đã xác nhận", d => d.status === "da_xac_nhan"], ["da_chi_tra", "Đã chi hỗ trợ", d => d.status === "da_chi_tra"],
      ["tu_choi", "Từ chối / đã rút", d => ["tu_choi", "da_rut"].includes(d.status)], ["tat_ca", "Tất cả", () => true]];
    const scope = staff ? (SCOPES.some(s => s[0] === q.pham_vi) || q.pham_vi === "cua_toi" ? q.pham_vi : (admin ? "can_xu_ly" : "tat_ca")) : "cua_toi";
    const units = App.settings().units;
    let list;
    if (scope === "cua_toi") list = mine;
    else {
      const fn = SCOPES.find(s => s[0] === scope)[2];
      list = all.filter(fn).filter(d => {
        const u = App.user(d.ownerId) || {};
        if (q.khoa && u.unit !== q.khoa) return false;
        if (q.nam && String(d.year) !== q.nam) return false;
        if (q.q && ![d.id, d.title, d.doi, d.journal, u.name].join(" ").toLowerCase().includes(q.q.toLowerCase())) return false;
        return true;
      });
    }
    list = [...list].sort(scope === "can_xu_ly" ? (a, b) => a.submittedAt.localeCompare(b.submittedAt) : (a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    const mineStats = { open: mine.filter(d => DECL_OPEN.includes(d.status)).length, fix: mine.filter(d => d.status === "can_bo_sung").length,
      ok: mine.filter(d => ["da_xac_nhan", "da_chi_tra"].includes(d.status)), };
    const years = [...new Set(all.map(d => String(d.year)))].sort().reverse();
    const rates = App.settings().rewardRates;
    const tile = (lab, val, sub) => `<div class="tile"><div class="t-label">${esc(lab)}</div><div class="t-value">${val}</div>${sub ? `<div class="t-sub">${sub}</div>` : ""}</div>`;

    el.innerHTML = `
      <div class="page-head"><div><h1>Kê khai bài báo</h1><p>Giảng viên kê khai bài báo đã xuất bản để nhận hỗ trợ theo quy chế. Quản trị viên kiểm tra thông tin và minh chứng, rồi xác nhận, yêu cầu bổ sung hoặc từ chối.</p></div>
        <div class="actions"><button class="btn primary" id="add">+ Kê khai bài báo</button></div></div>
      ${staff ? `<div class="seg wrap" role="group" aria-label="Lọc theo trạng thái" style="margin-bottom:12px">${SCOPES.map(([k, l, fn]) => `<button data-scope="${k}" aria-pressed="${scope === k}">${esc(l)} (${all.filter(fn).length})</button>`).join("")}
          ${mine.length ? `<button data-scope="cua_toi" aria-pressed="${scope === "cua_toi"}">Của tôi (${mine.length})</button>` : ""}</div>
        ${scope !== "cua_toi" ? `<form class="filters" id="df"><label class="grow">Tìm<input name="q" value="${esc(q.q || "")}" placeholder="Mã, tên bài, DOI, tạp chí, giảng viên…"></label>
          <label>Khoa<select name="khoa"><option value="">Tất cả</option>${units.map(u => `<option${u === q.khoa ? " selected" : ""}>${esc(u)}</option>`).join("")}</select></label>
          <label>Năm xuất bản<select name="nam"><option value="">Tất cả</option>${years.map(y => `<option${y === q.nam ? " selected" : ""}>${y}</option>`).join("")}</select></label></form>` : ""}`
      : `<div class="grid g4" style="margin-bottom:16px">${tile("Đã kê khai", mine.length, "")}${tile("Đang xử lý", mineStats.open, mineStats.fix ? tag("warn", `${mineStats.fix} cần bổ sung`, "!") : "")}
          ${tile("Đã xác nhận", mineStats.ok.length, "")}${tile("Tổng hỗ trợ được duyệt", money(mineStats.ok.reduce((a, d) => a + Number((d.review || {}).amount || 0), 0)), "")}</div>
        <div class="banner neutral" style="font-size:13px">Mức hỗ trợ theo quy chế (tham khảo): Q1 ${money(rates.Q1)} · Q2 ${money(rates.Q2)} · Q3 ${money(rates.Q3)} · Q4 ${money(rates.Q4)} · Scopus/WoS chưa có Q ${money(rates.khong)} · tạp chí trong nước ${money(rates.trong_nuoc)}${Number(rates.coAuthorPct) !== 100 ? ` · đồng tác giả nhận ${esc(rates.coAuthorPct)}%` : ""}. Mức chính thức do quản trị viên xác nhận.</div>`}
      ${list.length ? `<div class="dgrid">${list.map(d => card(d, staff && scope !== "cua_toi")).join("")}</div>`
        : `<div class="card empty">${scope === "cua_toi" ? `Bạn chưa kê khai bài báo nào. <button class="btn primary sm" id="add2">+ Kê khai bài báo đầu tiên</button>` : "Không có kê khai nào trong mục này."}</div>`}`;
    el.querySelectorAll("[data-scope]").forEach(b => b.onclick = () => App.go("#/ke-khai?pham_vi=" + b.dataset.scope));
    const df = el.querySelector("#df");
    if (df) {
      const apply = () => { const p = new URLSearchParams({ pham_vi: scope }); ["q", "khoa", "nam"].forEach(k => { if (df.elements[k].value) p.set(k, df.elements[k].value); }); App.go("#/ke-khai?" + p); };
      df.addEventListener("change", apply);
      df.elements.q.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); apply(); } });
    }
    el.querySelector("#add").onclick = () => forms.declaration();
    const a2 = el.querySelector("#add2"); if (a2) a2.onclick = () => forms.declaration();
    hydrate(el);
  };

  /* ================= Chi tiết + kiểm tra ================= */
  App.views.declaration = function (el, m) {
    const d = App.find("declarations", decodeURIComponent(m[1]));
    if (!d || !App.canSeeDecl(d)) { el.innerHTML = `<div class="card empty">Không tìm thấy kê khai hoặc bạn không có quyền xem. <a href="#/ke-khai">Về danh sách</a></div>`; return; }
    const me = App.me(), admin = App.isAdmin(), own = d.ownerId === me.id, staff = admin || App.isLeader();
    const rv = d.review || {}, u = App.user(d.ownerId) || {};
    const checking = ["cho_kiem_tra", "dang_kiem_tra"].includes(d.status);
    const dup = staff ? dupes(d) : [];
    const acts = [];
    if (own && DECL_EDITABLE.includes(d.status)) acts.push(["edit", d.status === "can_bo_sung" ? "Bổ sung và gửi lại" : "Sửa kê khai", d.status === "can_bo_sung"], ["withdraw", "Rút kê khai", false]);
    if (admin && d.status === "cho_kiem_tra") acts.push(["start", "Nhận kiểm tra", true]);
    if (admin && checking) acts.push(["confirm", "Xác nhận", d.status === "dang_kiem_tra"], ["request", "Yêu cầu bổ sung", false], ["reject", "Từ chối", false]);
    if (admin && d.status === "da_xac_nhan") acts.push(["paid", "Ghi nhận đã chi hỗ trợ", true]);
    if (admin && ["da_xac_nhan", "tu_choi"].includes(d.status)) acts.push(["reopen", "Mở lại kiểm tra", false]);
    const dl = (k, v) => `<dt>${esc(k)}</dt><dd>${v}</dd>`;
    const issn = (d.issn || "").split(/[,;\s]+/).filter(Boolean)[0] || "";
    const checklist = rv.checklist || {};
    const doneCk = CHECKLIST.filter(([k]) => checklist[k]).length;
    const resultBox = ["da_xac_nhan", "da_chi_tra"].includes(d.status) ? `<div class="result-box"><b>${d.status === "da_chi_tra" ? "Đã chi hỗ trợ" : "Đã xác nhận"}</b> — mức hỗ trợ <b>${money(rv.amount)}</b>.
        Hạng Q xác nhận: <b>${esc(rv.verifiedQ ? (DQ[rv.verifiedQ] || ["", rv.verifiedQ])[1] : "—")}</b>${rv.rankSource ? ` (${esc((RS[rv.rankSource] || ["", rv.rankSource])[1])}${rv.rankYear ? " " + esc(rv.rankYear) : ""})` : ""};
        danh mục: ${(rv.verifiedIndexes || []).map(k => esc((IX[k] || [k, k])[1])).join(", ") || "—"}. ${rv.note ? "Ghi chú: " + esc(rv.note) + "." : ""}
        ${d.status === "da_chi_tra" ? `<br>Đã chi ngày ${T.fmt(rv.paidAt)}${rv.paidRef ? ` — ${esc(rv.paidRef)}` : ""}.` : ""}</div>`
      : d.status === "tu_choi" ? `<div class="result-box crit"><b>Từ chối</b> ngày ${T.fmt(rv.decidedAt)}: ${esc(rv.rejectReason || "")}</div>`
      : d.status === "can_bo_sung" ? `<div class="result-box warn"><b>Cần bổ sung</b> (yêu cầu ngày ${T.fmt(rv.requestedAt)}): ${esc(rv.requestNote || "")}${own ? `<br>Bấm <b>Bổ sung và gửi lại</b> để cập nhật thông tin hoặc ảnh minh chứng.` : ""}</div>`
      : d.status === "da_rut" ? `<div class="result-box warn"><b>Đã rút</b> kê khai.</div>` : "";

    el.innerHTML = `
      <div class="detail-head"><div><div class="muted"><a href="#/ke-khai">← Kê khai bài báo</a></div>
        <h1><span class="code" style="font-size:16px">${esc(d.id)}</span> ${esc(d.title)}</h1>
        <div class="meta">${statusTag(d.status)} <span><a href="#/ly-lich/${esc(d.ownerId)}">${esc(u.name || "")}</a> · ${esc(u.unit || "")}</span><span>Gửi ${T.fmt(d.submittedAt)}</span>
          ${rv.checkerId ? `<span>Người kiểm tra: ${esc(App.userName(rv.checkerId))}</span>` : ""}</div></div>
        <div class="actions">${acts.map(([k, l, p]) => `<button class="btn${p ? " primary" : ""}" data-act="${k}">${esc(l)}</button>`).join("")}</div></div>
      ${resultBox}
      ${dup.length ? `<div class="banner" style="margin-top:12px"><b>DOI trùng:</b> bài này cũng được kê khai bởi ${dup.map(x => `<a href="#/ke-khai/${esc(x.id)}">${esc(x.id)}</a> (${esc(App.userName(x.ownerId))}, ${esc((DS[x.status] || ["", x.status])[1].toLowerCase())})`).join("; ")}. Kiểm tra quy chế về chia mức hỗ trợ giữa các đồng tác giả.</div>` : ""}
      <div class="grid g2" style="margin-top:16px">
        <section class="card"><h2>Thông tin kê khai</h2><dl class="dl">
          ${dl("Tên bài báo", esc(d.title))}${dl("DOI", link("https://doi.org/" + normDoi(d.doi), normDoi(d.doi)))}${dl("Tạp chí", esc(d.journal))}${dl("ISSN", orNA(d.issn))}
          ${dl("Năm xuất bản", esc(d.year))}${dl("Danh mục tạp chí", (d.indexes || []).map(k => tag("info", (IX[k] || [k, k])[1])).join(" ") || NA)}
          ${dl("Hạng Q tự khai", `<b>${esc((DQ[d.selfQ] || ["", d.selfQ])[1])}</b>${d.rankSource ? ` theo ${esc((RS[d.rankSource] || ["", d.rankSource])[1])}${d.rankYear ? " " + esc(d.rankYear) : ""}` : ""}`)}
          ${dl("Vai trò", esc((AR[d.role] || ["", d.role])[1]))}${dl("Số tác giả", d.authorsTotal ? `${esc(d.authorsTotal)} (thuộc Trường: ${esc(d.authorsUni || "?")})` : NA)}
          ${dl("Hồ sơ nghiên cứu", d.recordId ? `<a href="#/ho-so/${esc(d.recordId)}">${esc(d.recordId)}</a>` : NA)}${dl("Liên kết bài báo", d.articleUrl ? link(d.articleUrl, "Mở bài báo") : NA)}
          ${dl("Xác nhận đơn vị", d.affirmed ? tag("good", "Đã cam kết ghi đúng tên đơn vị", "✓") + `<span class="sub">${esc(affNames().join(" / "))}</span>` : tag("crit", "Chưa xác nhận", "!"))}
          ${dl("Ghi chú", orNA(d.note))}</dl></section>
        <section class="card"><h2>Minh chứng <span class="muted">(${(d.files || []).length})</span></h2>
          ${(d.files || []).length ? `<div class="gallery">${d.files.map((f, i) => `<button type="button" data-file="${i}" aria-label="Xem ${esc(f.name)}">${thumb(f)}<span>${esc(f.name)}</span></button>`).join("")}</div>` : `<p class="empty">Chưa có minh chứng.</p>`}
        </section>
      </div>
      ${staff ? `<section class="card" style="margin-top:16px"><div class="card-head"><h2>Kiểm tra <span class="muted">(${doneCk}/${CHECKLIST.length})</span></h2>
          ${admin && checking ? `<button class="btn sm" id="xrefBtn">Đối chiếu DOI với Crossref</button>` : ""}</div>
        <div class="grid g2">
          <div><div class="checklist">${CHECKLIST.map(([k, l]) => `<label><input type="checkbox" data-ck="${k}"${checklist[k] ? " checked" : ""}${admin && checking ? "" : " disabled"}> <span>${esc(l)}</span></label>`).join("")}</div>
            <p class="muted" style="font-size:12px">${admin && checking ? "Đánh dấu từng mục khi đã kiểm tra; cần đủ các mục mới xác nhận được." : "Chỉ quản trị viên đánh dấu khi kê khai đang chờ hoặc đang kiểm tra."}</p></div>
          <div><b>Tra cứu nhanh</b><ul class="plain small">
            <li>${link("https://doi.org/" + normDoi(d.doi), "Mở DOI")}</li>
            <li>${link("https://www.scimagojr.com/journalsearch.php?q=" + encodeURIComponent(issn || d.journal), "Tra hạng Q trên SJR (Scimago)")}</li>
            ${issn ? `<li>${link("https://mjl.clarivate.com/search-results?issn=" + encodeURIComponent(issn), "Tra danh mục WoS (Master Journal List)")}</li>` : ""}
            <li>${link("https://scholar.google.com/scholar?q=" + encodeURIComponent('"' + d.title + '"'), "Tìm bài trên Google Scholar")}</li></ul>
            <div id="xref">${rv.crossref ? xrefSummary(rv.crossref) : ""}</div></div>
        </div></section>` : ""}
      <section class="card" style="margin-top:16px"><h2>Lịch sử</h2>
        <ul class="timeline">${[...(d.history || [])].reverse().map(h => `<li><div class="when">${esc(T.fmtTime(h.at))} · ${esc(App.userName(h.by))}</div><div>${esc(h.text)}</div></li>`).join("")}</ul></section>`;

    el.querySelectorAll("[data-file]").forEach(b => b.onclick = () => openFile(d.files[Number(b.dataset.file)]));
    el.querySelectorAll("[data-act]").forEach(b => b.onclick = () => forms.declAction(d.id, b.dataset.act));
    // Đánh dấu mục kiểm tra / đối chiếu Crossref khi kê khai đang "chờ kiểm tra" = nhận kiểm tra luôn (giảng viên thôi sửa được)
    const startIfWaiting = (cur, next) => {
      if (cur.status !== "cho_kiem_tra") return "";
      next.status = "dang_kiem_tra"; next.review.checkerId = me.id; next.review.startedAt = now();
      return "Nhận kiểm tra";
    };
    el.querySelectorAll("[data-ck]").forEach(cb => cb.onchange = async () => {
      const cur = App.find("declarations", d.id);
      const next = Object.assign({}, cur, { review: Object.assign({}, cur.review, { checklist: Object.assign({}, (cur.review || {}).checklist, { [cb.dataset.ck]: cb.checked }) }) });
      const text = startIfWaiting(cur, next);
      try { await saveDecl(next, text); }
      catch (e) { cb.checked = !cb.checked; toast("Chưa lưu được: " + e.message, "crit"); return; }
      if (text) App.rerender();
      else el.querySelector(".card-head h2 .muted").textContent = `(${CHECKLIST.filter(([k]) => next.review.checklist[k]).length}/${CHECKLIST.length})`;
    });
    const xb = el.querySelector("#xrefBtn");
    if (xb) xb.onclick = async () => {
      const box = el.querySelector("#xref");
      box.innerHTML = `<p class="muted">Đang tra cứu Crossref…</p>`;
      try {
        const r = await crossref(d.doi);
        const keys = affNames().map(norm).concat(["thanh dong"]);
        const res = { at: now(), title: r.title, journal: r.journal, year: r.year, authors: r.authors,
          titleScore: Math.round(similar(r.title, d.title) * 100), journalMatch: norm(r.journal) === norm(d.journal) || similar(r.journal, d.journal) >= 0.6,
          yearMatch: !r.year || String(r.year) === String(d.year),
          affiliation: r.affiliations.length ? (r.affiliations.some(a => keys.some(k => norm(a).includes(k))) ? "co" : "khong") : "khong_ro" };
        const cur = App.find("declarations", d.id);
        const next = Object.assign({}, cur, { review: Object.assign({}, cur.review, { crossref: res }) });
        const text = startIfWaiting(cur, next);
        await saveDecl(next, text);
        if (text) App.rerender(); else box.innerHTML = xrefSummary(res);
      } catch (e) { box.innerHTML = `<div class="result-box warn" style="margin-top:8px">${esc(e.message)} Hãy kiểm tra thủ công qua các liên kết ở trên.</div>`; }
    };
    hydrate(el);
  };

  function xrefSummary(x) {
    const okTag = (ok, yes, no) => ok ? tag("good", yes, "✓") : tag("warn", no, "!");
    return `<div class="xref"><b>Kết quả đối chiếu Crossref</b> <small class="muted">${esc(T.fmtTime(x.at))}</small><ul class="plain small">
      <li>Tên bài: ${x.titleScore >= 80 ? tag("good", `khớp ${x.titleScore}%`, "✓") : tag(x.titleScore >= 50 ? "warn" : "crit", `chỉ khớp ${x.titleScore}%`, "!")}<span class="sub">${esc(x.title || "")}</span></li>
      <li>Tạp chí: ${okTag(x.journalMatch, "khớp", "khác tên đã khai")}<span class="sub">${esc(x.journal || "")}</span></li>
      <li>Năm: ${okTag(x.yearMatch, "khớp", "khác năm đã khai")} <span class="muted">${esc(x.year || "?")}</span> · Số tác giả trên Crossref: ${esc(x.authors || "?")}</li>
      <li>Đơn vị: ${x.affiliation === "co" ? tag("good", "có tên Trường", "✓") : x.affiliation === "khong" ? tag("crit", "không thấy tên Trường trong đơn vị tác giả", "!") : tag("muted", "Crossref không có thông tin đơn vị — xem ảnh minh chứng")}</li>
    </ul></div>`;
  }

  /* ================= Biểu mẫu kê khai (tạo / sửa / bổ sung) ================= */
  forms.declaration = function (id, preset = {}) {
    const d = id ? App.find("declarations", id) : null, me = App.me();
    const resubmit = d && d.status === "can_bo_sung";
    const thisYear = Number(App.state.today.slice(0, 4));
    const myRecs = App.all("records").filter(App.isTeam);
    const fields = [
      { type: "html", html: `<div class="field full"><label for="f-doi">Mã DOI <span class="req">*</span></label>
        <div class="doi-row"><input id="f-doi" name="doi" required placeholder="VD: 10.1016/j.heliyon.2026.e12345 hoặc https://doi.org/…" value="${esc(d ? d.doi : preset.doi || "")}">
        <button type="button" class="btn" id="doiBtn">Tra cứu DOI</button></div><small class="help" id="doiStatus">Bấm “Tra cứu DOI” để tự điền tên bài, tạp chí, ISSN, năm từ Crossref.</small></div>` },
      { name: "title", label: "Tên bài báo", required: true, full: true },
      { name: "journal", label: "Tên tạp chí", required: true }, { name: "issn", label: "ISSN / eISSN" },
      { name: "year", label: "Năm xuất bản", type: "number", required: true, min: 1990 },
      { name: "indexes", label: "Danh mục tạp chí (chọn mọi danh mục tạp chí thuộc)", type: "multi", options: INDEXES },
      { name: "selfQ", label: "Hạng Q tự khai", type: "select", required: true, empty: "— Chọn hạng Q —", options: DECL_Q },
      { name: "rankSource", label: "Theo nguồn xếp hạng", type: "select", options: RANK_SOURCES }, { name: "rankYear", label: "Năm xếp hạng", type: "number", min: 2000 },
      { name: "role", label: "Vai trò của bạn trong bài báo", type: "select", required: true, empty: "— Chọn vai trò —", options: AUTHOR_ROLES },
      { name: "authorsTotal", label: "Tổng số tác giả", type: "number", min: 1 }, { name: "authorsUni", label: "Số tác giả thuộc Trường", type: "number", min: 1 },
      { name: "recordId", label: "Hồ sơ nghiên cứu liên quan", type: "select", empty: "— Không —", options: myRecs.map(r => [r.id, `${r.id} · ${r.shortTitle || r.title}`]) },
      { name: "articleUrl", label: "Liên kết bài báo (nếu có)", type: "url" },
      { type: "html", html: `<div class="field full"><span class="flabel">Minh chứng hình ảnh <span class="req">*</span></span><div class="uploader"><div class="up-list" id="upList"></div>
        <div class="up-actions"><button type="button" class="btn" id="upBtn">${App.icon("file", 16)} Tải ảnh minh chứng</button><input type="file" id="upInput" accept="image/*,application/pdf" multiple hidden><span class="muted" id="upStatus" aria-live="polite"></span></div>
        <small class="help">Ảnh trang đầu bài báo (thấy tên tác giả và tên đơn vị), trang tạp chí trên Scopus / WoS, thư chấp nhận… Tối đa ${MAX_FILES} tệp; ảnh lớn được tự nén. Nhận JPG, PNG, WebP hoặc PDF.</small></div></div>` },
      { name: "note", label: resubmit ? "Nội dung đã bổ sung (gửi quản trị viên)" : "Ghi chú cho người kiểm tra", type: "textarea", rows: 2, required: resubmit },
      { type: "html", html: `<div class="field full affirm"><label class="check"><input type="checkbox" id="affirm"${d && d.affirmed ? " checked" : ""}>
        <span>Tôi xác nhận bài báo ghi đúng tên đơn vị <b>${esc(affNames().join(" / "))}</b> và mọi thông tin kê khai là trung thực. <span class="req">*</span></span></label></div>` }
    ];
    const init = d ? Object.assign({}, d, { note: resubmit ? "" : d.note }) : Object.assign({ year: thisYear, indexes: [], role: "", selfQ: "", rankSource: "sjr", rankYear: thisYear - 1 }, preset);
    const items = (d ? d.files || [] : []).map(ref => ({ ref, name: ref.name, type: ref.type, size: ref.size }));
    const removed = [];

    const form = modal({ title: d ? (resubmit ? `Bổ sung kê khai ${d.id}` : `Sửa kê khai ${d.id}`) : "Kê khai bài báo", wide: true, sticky: true, body: formHtml(fields, init),
      submitLabel: resubmit ? "Gửi lại" : d ? "Lưu" : "Gửi kê khai", onSubmit: async f => {
        const v = readForm(f, fields);
        const doi = normDoi(f.elements.doi.value);
        if (!DOI_RE.test(doi)) throw new Error("Mã DOI chưa đúng dạng (bắt đầu bằng 10., ví dụ 10.1016/j.heliyon.2026.e12345).");
        const same = App.all("declarations").find(x => x.id !== (d && d.id) && x.ownerId === me.id && !["da_rut", "tu_choi"].includes(x.status) && normDoi(x.doi).toLowerCase() === doi.toLowerCase());
        if (same) throw new Error(`Bạn đã kê khai DOI này ở ${same.id}.`);
        if (!(v.year >= 1990 && v.year <= thisYear + 1)) throw new Error("Năm xuất bản không hợp lệ.");
        if (!v.indexes.length) throw new Error("Chọn ít nhất một danh mục tạp chí.");
        if (v.authorsTotal && v.authorsUni && v.authorsUni > v.authorsTotal) throw new Error("Số tác giả thuộc Trường không được lớn hơn tổng số tác giả.");
        if (v.articleUrl && !safeUrl(v.articleUrl)) throw new Error("Liên kết bài báo phải bắt đầu bằng http:// hoặc https://");
        if (!items.length) throw new Error("Tải lên ít nhất một ảnh minh chứng.");
        if (!f.querySelector("#affirm").checked) throw new Error("Đánh dấu xác nhận đã ghi đúng tên đơn vị của Trường.");
        if (f.querySelector("#upStatus").dataset.busy) throw new Error("Đợi xử lý xong ảnh minh chứng.");
        const uploaded = [];
        try {
          for (const it of items) if (!it.ref) { it.ref = await S().putFile(it.file, { name: it.name, type: it.type }); uploaded.push(it.ref); }
          const files = items.map(it => it.ref);
          const base = d ? Object.assign({}, d) : { id: await App.nextCode("KK-", "declarations"), ownerId: me.id, status: "cho_kiem_tra", submittedAt: now(), review: {}, history: [] };
          const next = Object.assign(base, v, { doi, files, affirmed: true, affirmedAt: now(), note: resubmit ? (d.note || "") : v.note });
          let text = d ? "Sửa kê khai" : "Gửi kê khai";
          if (resubmit) { next.status = "cho_kiem_tra"; text = "Đã bổ sung: " + v.note; }
          await saveDecl(next, text);
          for (const ref of removed) await S().removeFile(ref).catch(() => {});
          if (!d) { await App.notify(adminIds(), `Kê khai bài báo mới ${next.id} của ${me.name} — cần kiểm tra`, "#/ke-khai/" + next.id); await App.log(`Gửi kê khai bài báo ${next.id}`, "#/ke-khai/" + next.id); }
          if (resubmit) await App.notify([(d.review || {}).checkerId, ...adminIds()], `${next.id}: ${me.name} đã bổ sung kê khai — mời kiểm tra lại`, "#/ke-khai/" + next.id);
          items.forEach(it => { if (it.url) URL.revokeObjectURL(it.url); });
          toast(d ? (resubmit ? "Đã gửi lại kê khai." : "Đã lưu.") : `Đã gửi kê khai ${next.id}. Quản trị viên sẽ kiểm tra.`);
          App.go("#/ke-khai/" + next.id);
        } catch (e) {
          for (const ref of uploaded) await S().removeFile(ref).catch(() => {});
          items.forEach(it => { if (uploaded.includes(it.ref)) it.ref = null; });
          throw e;
        }
      } });

    // --- tải ảnh minh chứng ---
    const list = form.querySelector("#upList"), input = form.querySelector("#upInput"), status = form.querySelector("#upStatus");
    const renderUp = () => {
      list.innerHTML = items.map((it, i) => `<div class="up-item">${it.type === "application/pdf" ? `<span class="up-pdf">PDF</span>` : `<img alt="" data-i="${i}">`}
        <span class="up-name" title="${esc(it.name)}">${esc(it.name)}</span><small>${fmtSize(it.size || 0)}</small>
        <button type="button" class="icon-btn up-del" data-del="${i}" aria-label="Xóa ${esc(it.name)}">✕</button></div>`).join("") || `<p class="muted" style="margin:0">Chưa có tệp nào.</p>`;
      list.querySelectorAll("img[data-i]").forEach(async img => { const it = items[Number(img.dataset.i)]; img.src = it.url || await S().fileUrl(it.ref).catch(() => "") || ""; });
      list.querySelectorAll("[data-del]").forEach(b => b.onclick = () => {
        const it = items.splice(Number(b.dataset.del), 1)[0];
        if (it.url) URL.revokeObjectURL(it.url);
        if (it.ref && d && (d.files || []).some(r => r.id === it.ref.id)) removed.push(it.ref);
        renderUp();
      });
    };
    form.querySelector("#upBtn").onclick = () => input.click();
    input.onchange = async () => {
      const picked = [...input.files]; input.value = "";
      status.dataset.busy = "1"; status.textContent = "Đang xử lý ảnh…";
      const errs = [];
      for (const file of picked) {
        if (items.length >= MAX_FILES) { errs.push(`Tối đa ${MAX_FILES} tệp`); break; }
        if (!file.type.startsWith("image/") && file.type !== "application/pdf") { errs.push(`${file.name}: chỉ nhận ảnh hoặc PDF`); continue; }
        let out;
        try { out = await compressImage(file); } catch (e) { errs.push(e.message); continue; }
        if (out.size > MAX_BYTES) { errs.push(`${file.name}: lớn hơn ${fmtSize(MAX_BYTES)}`); continue; }
        items.push({ file: out, name: out.name || file.name, type: out.type || file.type, size: out.size, url: URL.createObjectURL(out) });
      }
      delete status.dataset.busy;
      status.textContent = errs.length ? errs.join("; ") : "";
      renderUp();
    };
    renderUp();

    // --- tra cứu DOI ---
    form.querySelector("#doiBtn").onclick = async () => {
      const st = form.querySelector("#doiStatus"), doi = normDoi(form.elements.doi.value);
      if (!DOI_RE.test(doi)) { st.innerHTML = tag("warn", "DOI chưa đúng dạng 10.xxxx/…", "!"); return; }
      st.textContent = "Đang tra cứu Crossref…";
      try {
        const x = await crossref(doi);
        form.elements.doi.value = doi;
        if (x.title) form.elements.title.value = x.title;
        if (x.journal) form.elements.journal.value = x.journal;
        if (x.issn) form.elements.issn.value = x.issn;
        if (x.year) form.elements.year.value = x.year;
        if (x.authors && !form.elements.authorsTotal.value) form.elements.authorsTotal.value = x.authors;
        st.innerHTML = tag("good", "Đã điền từ Crossref — kiểm tra lại, rồi tự chọn danh mục, hạng Q và vai trò", "✓");
      } catch (e) { st.innerHTML = tag("warn", e.message + " Hãy nhập tay.", "!"); }
    };
  };

  /* ================= Thao tác trên kê khai ================= */
  forms.declAction = function (id, act) {
    const d = App.find("declarations", id), me = App.me(), rv = d.review || {};
    const rates = App.settings().rewardRates;
    const notifyOwner = (text) => App.notify([d.ownerId], text, "#/ke-khai/" + d.id);
    if (act === "edit") return forms.declaration(id);
    if (act === "withdraw") return confirmBox("Rút kê khai", `Rút kê khai ${d.id}? Bạn có thể kê khai lại bài này sau.`, async () => {
      await saveDecl(Object.assign({}, d, { status: "da_rut" }), "Rút kê khai"); done("Đã rút kê khai.");
    }, "Rút kê khai");
    if (act === "start") return (async () => {
      try {
        await saveDecl(Object.assign({}, d, { status: "dang_kiem_tra", review: Object.assign({}, rv, { checkerId: me.id, startedAt: now() }) }), "Nhận kiểm tra");
        await notifyOwner(`${d.id}: quản trị viên đang kiểm tra kê khai của bạn`); done("Đã nhận kiểm tra.");
      } catch (e) { toast("Chưa nhận kiểm tra được: " + e.message, "crit"); }
    })();
    const F = {
      confirm: [
        { name: "verifiedIndexes", label: "Danh mục tạp chí đã xác minh", type: "multi", options: INDEXES },
        { name: "verifiedQ", label: "Hạng Q xác nhận", type: "select", required: true, options: DECL_Q },
        { name: "rankSource", label: "Nguồn xếp hạng", type: "select", required: true, options: RANK_SOURCES }, { name: "rankYear", label: "Năm xếp hạng", type: "number", min: 2000 },
        { name: "amount", label: "Mức hỗ trợ được duyệt (đồng)", type: "number", min: 0, required: true, help: "Tự gợi ý theo bảng mức trong quy chế (Quản trị › Danh mục); có thể sửa." },
        { name: "note", label: "Ghi chú gửi giảng viên", type: "textarea", rows: 2 }],
      request: [{ name: "requestNote", label: "Cần bổ sung gì (gửi giảng viên)", type: "textarea", rows: 3, required: true, placeholder: "VD: Ảnh trang đầu chưa thấy tên đơn vị; bổ sung ảnh danh mục Scopus năm 2025" }],
      reject: [{ name: "rejectReason", label: "Lý do từ chối (gửi giảng viên)", type: "textarea", rows: 3, required: true }],
      paid: [{ name: "paidAt", label: "Ngày chi", type: "date", required: true }, { name: "paidRef", label: "Số chứng từ / đợt chi", full: true }],
      reopen: [{ name: "reason", label: "Lý do mở lại", required: true, full: true }]
    }[act];
    const titles = { confirm: "Xác nhận kê khai", request: "Yêu cầu bổ sung", reject: "Từ chối kê khai", paid: "Ghi nhận đã chi hỗ trợ", reopen: "Mở lại kiểm tra" };
    const init = { verifiedIndexes: rv.verifiedIndexes || d.indexes, verifiedQ: rv.verifiedQ || d.selfQ, rankSource: rv.rankSource || d.rankSource || "sjr", rankYear: rv.rankYear || d.rankYear || "",
      amount: rv.amount || suggestAmount(d, rates, rv.verifiedQ || d.selfQ), paidAt: App.state.today };
    const form = modal({ title: `${titles[act]} — ${d.id}`, wide: act === "confirm", danger: act === "reject", submitLabel: titles[act], body: formHtml(F, init), onSubmit: async f => {
      const v = readForm(f, F);
      const cur = App.find("declarations", id), crv = Object.assign({}, cur.review);
      let next = Object.assign({}, cur), text = "", msg = "";
      switch (act) {
        case "confirm": {
          const miss = CHECKLIST.filter(([k]) => !(crv.checklist || {})[k]).map(([, l]) => l);
          if (miss.length) throw new Error("Chưa đánh dấu đủ mục kiểm tra: " + miss.join("; ") + ".");
          if (!v.verifiedIndexes.length) throw new Error("Chọn danh mục tạp chí đã xác minh.");
          if (!(v.amount >= 0)) throw new Error("Nhập mức hỗ trợ (đồng).");
          next.status = "da_xac_nhan";
          next.review = Object.assign(crv, v, { decidedAt: now(), decidedBy: me.id, checkerId: crv.checkerId || me.id });
          text = `Xác nhận: Q ${v.verifiedQ}, mức hỗ trợ ${money(v.amount)}${v.note ? " — " + v.note : ""}`;
          msg = `${d.id} đã được xác nhận — mức hỗ trợ ${money(v.amount)}`; break;
        }
        case "request":
          next.status = "can_bo_sung"; next.review = Object.assign(crv, { requestNote: v.requestNote, requestedAt: now(), checkerId: crv.checkerId || me.id });
          text = "Yêu cầu bổ sung: " + v.requestNote; msg = `${d.id} cần bổ sung: ${v.requestNote}`; break;
        case "reject":
          next.status = "tu_choi"; next.review = Object.assign(crv, { rejectReason: v.rejectReason, decidedAt: now(), decidedBy: me.id });
          text = "Từ chối: " + v.rejectReason; msg = `${d.id} không được xác nhận: ${v.rejectReason}`; break;
        case "paid":
          next.status = "da_chi_tra"; next.review = Object.assign(crv, { paidAt: v.paidAt, paidRef: v.paidRef });
          text = `Đã chi hỗ trợ ${money(crv.amount)} ngày ${T.fmt(v.paidAt)}${v.paidRef ? " — " + v.paidRef : ""}`; msg = `${d.id}: đã chi hỗ trợ ${money(crv.amount)}`; break;
        case "reopen":
          next.status = "dang_kiem_tra"; next.review = Object.assign(crv, { checkerId: me.id, reopenedAt: now() });
          text = "Mở lại kiểm tra: " + v.reason; msg = `${d.id} được mở lại để kiểm tra: ${v.reason}`; break;
      }
      await saveDecl(next, text);
      await notifyOwner(msg);
      await App.log(`${titles[act]} ${d.id}`, "#/ke-khai/" + d.id);
      done(`${titles[act]}: xong.`);
    } });
    if (act === "confirm") { // mức gợi ý đổi theo hạng Q xác nhận, nếu người kiểm tra chưa tự sửa mức
      let touched = false;
      form.elements.amount.addEventListener("input", () => { touched = true; });
      form.elements.verifiedQ.addEventListener("change", () => { if (!touched) form.elements.amount.value = suggestAmount(d, rates, form.elements.verifiedQ.value); });
    }
  };

  App.declHydrate = hydrate;
})();
