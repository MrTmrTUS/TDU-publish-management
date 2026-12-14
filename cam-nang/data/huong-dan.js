/*
 * BÀI HƯỚNG DẪN NGẮN — 4 nhóm theo sáng kiến:
 * Hệ thống chỉ mục; Quy trình đăng bài; Tìm nguồn; Quy định của Trường.
 * Mỗi bài: id, nhom, tieuDe, tomTat, noiDung (Markdown), nguon, hoiDap (mã câu hỏi liên quan).
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.nhomHuongDan = [
  { id: 'chi-muc', ten: 'Hệ thống chỉ mục', moTa: 'Scopus, Web of Science; phân hạng Q1–Q4; kiểm tra tạp chí còn được lập chỉ mục.' },
  { id: 'quy-trinh', ten: 'Quy trình đăng bài', moTa: 'Chọn loại bài, chọn tạp chí, chuẩn bị hồ sơ, nộp bài, trả lời phản biện, việc cần làm sau khi đăng.' },
  { id: 'tim-nguon', ten: 'Tìm nguồn', moTa: 'Tìm tài liệu tham khảo, tìm tạp chí, nhận biết tạp chí kém uy tín.' },
  { id: 'quy-dinh', ten: 'Quy định của Trường', moTa: 'Chỉ tiêu, tạp chí khuyến khích và không khuyến khích, hồ sơ đề nghị hỗ trợ.' }
];

CN.data.huongDan = [
  /* ---------------- HỆ THỐNG CHỈ MỤC ---------------- */
  {
    id: 'he-thong-chi-muc', nhom: 'chi-muc',
    tieuDe: 'Scopus, Web of Science và phân hạng Q1–Q4',
    tomTat: 'Hai hệ thống chỉ mục quốc tế chính, các nhóm chỉ mục trong Web of Science, ý nghĩa và cách tra hạng Q.',
    noiDung: `## Scopus và Web of Science

- **Scopus** do Elsevier quản lý; tra miễn phí danh sách nguồn tại Scopus Sources hoặc qua **SCImago** (scimagojr.com – dùng dữ liệu Scopus).
- **Web of Science Core Collection** do Clarivate quản lý, gồm **SCIE**, **SSCI**, **AHCI** và **ESCI**; tra miễn phí tại **Master Journal List** (mjl.clarivate.com).
- Một tạp chí có thể thuộc cả hai, hoặc chỉ một hệ thống. Khi kê khai, ghi rõ tạp chí thuộc hệ thống, nhóm nào.

## Phân hạng Q1–Q4

Q là tứ phân vị của tạp chí trong một lĩnh vực theo một chỉ số trích dẫn (SJR, CiteScore hoặc JIF). Q1 là 25% cao nhất.

| Hệ thống Q | Chỉ số | Tra ở đâu | Miễn phí? |
|---|---|---|---|
| SCImago | SJR | scimagojr.com | Có |
| Scopus | CiteScore percentile | Scopus Sources | Có (trang nguồn) |
| JCR | JIF | jcr.clarivate.com | Cần tài khoản |

Ghi hạng kèm lĩnh vực và năm, ví dụ "Q1 – SJR 2024 – Accounting". Văn bản của Trường quy định dùng hệ thống nào thì theo hệ thống đó.

> Trong mục Tìm tạp chí, mỗi tạp chí có nút **Kiểm tra Scopus** (mở SCImago theo ISSN) và **WoS** (mở Master Journal List theo ISSN).`,
    nguon: [
      { t: 'SCImago Journal & Country Rank.', u: 'https://www.scimagojr.com/' },
      { t: 'Clarivate – Master Journal List.', u: 'https://mjl.clarivate.com/' },
      { t: 'Scopus – Sources.', u: 'https://www.scopus.com/sources' }
    ],
    hoiDap: ['scopus-wos', 'q1-q4', 'chi-so-tap-chi']
  },
  {
    id: 'kiem-tra-chi-muc', nhom: 'chi-muc',
    tieuDe: 'Kiểm tra một tạp chí còn được lập chỉ mục hay không',
    tomTat: 'Năm bước kiểm tra trước khi nộp bài và trước khi đóng phí; cách lưu minh chứng.',
    noiDung: `1. **Lấy ISSN chính xác** từ trang của nhà xuất bản; đối chiếu trên ISSN Portal (portal.issn.org).
2. **Scopus**: tra tên hoặc ISSN trên SCImago hoặc Scopus Sources. Xem dòng *Coverage* (các năm được lập chỉ mục). Nếu Coverage dừng ở năm trước, tạp chí có thể đã bị ngừng. Đối chiếu danh sách *Discontinued sources* trên trang Scopus content của Elsevier.
3. **Web of Science**: tra ISSN trên Master Journal List; xem tạp chí đang thuộc chỉ mục nào (SCIE, SSCI, AHCI, ESCI).
4. **Đối chiếu trang web**: đường dẫn trang chủ trên Scopus/MJL phải trùng với trang bạn định nộp. Nếu khác, kiểm tra trên Retraction Watch Hijacked Journal Checker.
5. **Lưu minh chứng**: chụp màn hình kết quả tra cứu (có ngày tra) ở cả thời điểm nộp và thời điểm đăng; lưu cùng thư chấp nhận để làm hồ sơ đề nghị hỗ trợ.

> Bài đăng sau thời điểm tạp chí bị ngừng lập chỉ mục sẽ không được lập chỉ mục, kể cả khi đã nộp trước đó.`,
    nguon: [
      { t: 'Elsevier – Scopus content policy and selection.', u: 'https://www.elsevier.com/products/scopus/content/content-policy-and-selection' },
      { t: 'Clarivate – Master Journal List.', u: 'https://mjl.clarivate.com/' },
      { t: 'ISSN Portal.', u: 'https://portal.issn.org/' },
      { t: 'Retraction Watch Hijacked Journal Checker.', u: 'https://retractionwatch.com/the-retraction-watch-hijacked-journal-checker/' }
    ],
    hoiDap: ['con-chi-muc', 'tap-chi-gia-mao', 'q1-q4']
  },

  /* ---------------- QUY TRÌNH ĐĂNG BÀI ---------------- */
  {
    id: 'b1-chon-loai-bai', nhom: 'quy-trinh', buoc: 1,
    tieuDe: 'Bước 1. Chọn loại bài',
    tomTat: 'Các loại bài thường gặp và khi nào nên viết mỗi loại.',
    noiDung: `| Loại bài | Nội dung | Ghi chú |
|---|---|---|
| Nghiên cứu gốc định lượng (original research) | Kiểm định giả thuyết bằng dữ liệu khảo sát, thứ cấp, thực nghiệm | Loại phổ biến nhất |
| Nghiên cứu gốc định tính | Phỏng vấn, nghiên cứu tình huống, nhóm tập trung | Cần mô tả kỹ quy trình phân tích |
| Tổng quan hệ thống / trắc lượng thư mục | Tổng hợp bằng chứng, bản đồ lĩnh vực | Phải theo quy trình minh bạch (PRISMA) |
| Bài lý thuyết – khái niệm (conceptual) | Đề xuất mô hình, mệnh đề | Thường do tác giả có kinh nghiệm viết |
| Bài ngắn (research note, short communication) | Kết quả ngắn, mới | Không phải tạp chí nào cũng nhận |
| Tình huống giảng dạy (teaching case) | Tình huống kèm hướng dẫn giảng dạy | Có tạp chí chuyên về tình huống |

Cách chọn:
- Xuất phát từ câu hỏi nghiên cứu và dữ liệu bạn có.
- Xem mục *Article types* trong hướng dẫn tác giả của tạp chí: tạp chí có nhận loại bài này không, giới hạn số từ bao nhiêu.
- Người mới bắt đầu nên chọn bài định lượng hoặc định tính với thiết kế chặt chẽ.

Loại bài quyết định **bảng kiểm**: mục Bảng kiểm của cẩm nang có danh sách riêng cho từng loại.`,
    nguon: [
      { t: 'Snyder, H. (2019). Literature review as a research methodology. Journal of Business Research, 104, 333–339.', u: 'https://doi.org/10.1016/j.jbusres.2019.07.039' }
    ],
    hoiDap: ['cau-truc-bai', 'tong-quan-he-thong', 'dinh-tinh-phong-van']
  },
  {
    id: 'b2-chon-tap-chi', nhom: 'quy-trinh', buoc: 2,
    tieuDe: 'Bước 2. Chọn tạp chí',
    tomTat: 'Dùng cẩm nang để lập danh sách 1 tạp chí chính và 2 tạp chí dự phòng.',
    noiDung: `1. Gõ ý tưởng hoặc tên bài dự kiến vào ô tìm kiếm (tiếng Việt hoặc tiếng Anh). Cẩm nang đổi sang từ khóa tiếng Anh — kiểm tra và sửa từ khóa nếu cần.
2. Xem bảng **Tìm tạp chí mục tiêu**: tạp chí đang đăng nhiều bài gần chủ đề, số ngày từ nhận đến đăng, phí đăng.
3. Với mỗi tạp chí đầu bảng:
   - bấm vào **số bài** để xem các bài gần chủ đề tạp chí đã đăng;
   - mở **Trang tạp chí**, đọc *Aims & Scope*;
   - bấm **Kiểm tra Scopus**, **WoS**; xem nhãn danh mục của Trường.
4. Bấm **Chọn** cho 3 tạp chí phù hợp nhất (1 chính, 2 dự phòng), xếp theo mức độ phù hợp và khả năng được nhận.
5. Bấm **Lập bảng kiểm** cho tạp chí chính.

Tiêu chí ưu tiên: phù hợp phạm vi → có bài gần chủ đề → chỉ mục còn hiệu lực, không thuộc nhóm Trường không khuyến khích → thời gian, chi phí.`,
    nguon: [
      { t: 'Think. Check. Submit.', u: 'https://thinkchecksubmit.org/' }
    ],
    hoiDap: ['chon-tap-chi', 'q1-q4', 'apc-truy-cap-mo']
  },
  {
    id: 'b3-chuan-bi-ho-so', nhom: 'quy-trinh', buoc: 3,
    tieuDe: 'Bước 3. Chuẩn bị hồ sơ nộp bài',
    tomTat: 'Danh sách tệp và khai báo thường phải có khi nộp bài.',
    noiDung: `Tệp thường cần:
- **Bản thảo ẩn danh** (blind manuscript): không có tên tác giả, đơn vị, lời cảm ơn; định dạng theo hướng dẫn tác giả.
- **Trang thông tin (title page)**: tên bài; họ tên, đơn vị, email, ORCID của từng tác giả; tác giả liên hệ; lời cảm ơn; tài trợ.
- **Thư gửi biên tập (cover letter)**.
- **Bảng, hình** (nếu tạp chí yêu cầu tệp riêng, độ phân giải đủ).
- **Phụ lục**: bảng hỏi, thang đo, kết quả bổ sung.
- **Highlights**, **graphical abstract** (một số tạp chí, nhất là Elsevier).

Khai báo thường gặp:
- Xung đột lợi ích (conflict of interest); nguồn tài trợ (funding).
- Đạo đức nghiên cứu và sự đồng ý tham gia (với nghiên cứu có con người).
- Tính sẵn có của dữ liệu (data availability statement).
- Vai trò tác giả theo CRediT.
- Sử dụng AI (nếu có).

Trước khi nộp: kiểm tra trùng lặp; mọi đồng tác giả đọc và đồng ý bản cuối; làm hết **Bảng kiểm** của cẩm nang.`,
    nguon: [
      { t: 'ICMJE. Recommendations…', u: 'https://www.icmje.org/recommendations/' },
      { t: 'CRediT – Contributor Roles Taxonomy.', u: 'https://credit.niso.org/' }
    ],
    hoiDap: ['thu-gui-bien-tap', 'khai-bao-ai', 'dao-duc-khao-sat', 'tieu-chuan-tac-gia']
  },
  {
    id: 'b4-nop-bai', nhom: 'quy-trinh', buoc: 4,
    tieuDe: 'Bước 4. Nộp bài và theo dõi',
    tomTat: 'Nộp trên hệ thống của tạp chí, các trạng thái thường gặp và khi nào nên hỏi biên tập.',
    noiDung: `1. **Tạo tài khoản** trên hệ thống nộp bài của tạp chí (ví dụ ScholarOne Manuscripts, Editorial Manager hoặc hệ thống riêng của nhà xuất bản). Truy cập từ trang tạp chí, không theo đường dẫn trong email lạ.
2. **Nhập thông tin**: loại bài, tiêu đề, tóm tắt, từ khóa, tác giả (đúng thứ tự, đúng tên đơn vị, ORCID), khai báo; tải tệp.
3. **Kiểm tra bản PDF** hệ thống tạo ra trước khi xác nhận nộp.
4. **Theo dõi trạng thái**: With editor → Under review → Required reviews completed → Decision in progress.
5. **Hỏi biên tập** khi quá thời gian tạp chí công bố hoặc trạng thái không đổi quá lâu (ví dụ 3–4 tháng ở Under review): email ngắn, lịch sự, ghi mã bài.

Lưu email xác nhận nộp bài — đây là minh chứng cần cho hồ sơ sau này.`,
    nguon: [
      { t: 'Elsevier Researcher Academy.', u: 'https://researcheracademy.elsevier.com/' }
    ],
    hoiDap: ['thoi-gian-xu-ly', 'nop-nhieu-noi', 'de-xuat-phan-bien']
  },
  {
    id: 'b5-tra-loi-phan-bien', nhom: 'quy-trinh', buoc: 5,
    tieuDe: 'Bước 5. Trả lời phản biện',
    tomTat: 'Các loại quyết định và cách lập kế hoạch sửa bài, viết thư trả lời.',
    noiDung: `Các quyết định thường gặp:

| Quyết định | Ý nghĩa | Việc cần làm |
|---|---|---|
| Accept | Chấp nhận | Hoàn thiện thủ tục, bản quyền, phí (nếu có) |
| Minor revision | Sửa nhỏ | Sửa nhanh, trả lời từng ý |
| Major revision | Sửa lớn | Lập kế hoạch, có thể phải phân tích thêm |
| Reject and resubmit | Từ chối, mời nộp lại | Sửa căn bản rồi nộp như bài mới |
| Reject | Từ chối | Chỉnh bài, chọn tạp chí dự phòng |

Kế hoạch sửa bài:
1. Lập bảng tất cả ý kiến; đánh dấu ý dễ, ý cần phân tích thêm, ý không đồng ý.
2. Phân công trong nhóm tác giả, đặt mốc hoàn thành trước hạn nộp.
3. Viết thư trả lời từng ý (point-by-point), ghi rõ vị trí đã sửa.
4. Đánh dấu thay đổi trong bản thảo theo yêu cầu của tạp chí.
5. Mọi tác giả đọc lại trước khi nộp bản sửa.`,
    nguon: [
      { t: 'Noble, W. S. (2017). Ten simple rules for writing a response to reviewers. PLOS Computational Biology, 13(10), e1005730.', u: 'https://doi.org/10.1371/journal.pcbi.1005730' }
    ],
    hoiDap: ['tra-loi-phan-bien', 'tu-choi-ngay']
  },
  {
    id: 'b6-sau-khi-dang', nhom: 'quy-trinh', buoc: 6,
    tieuDe: 'Bước 6. Sau khi bài được đăng',
    tomTat: 'Kiểm tra bản in thử, bản quyền, cập nhật hồ sơ tác giả, kê khai với Trường.',
    noiDung: `1. **Bản in thử (proofs)**: kiểm tra kỹ tên tác giả, tên đơn vị, bảng số liệu; trả đúng hạn (thường 48–72 giờ).
2. **Bản quyền, giấy phép**: đọc thỏa thuận (chuyển bản quyền hoặc giấy phép CC BY); lưu lại.
3. **Chia sẻ đúng chính sách**: dùng đường dẫn DOI; chỉ đưa bản thảo đã chấp nhận lên kho lưu trữ theo chính sách tự lưu trữ của tạp chí (xem Sherpa Romeo).
4. **Cập nhật hồ sơ**: ORCID, Google Scholar; kiểm tra bài đã vào hồ sơ tác giả Scopus và hồ sơ của Trường chưa (thường sau vài tuần).
5. **Lưu minh chứng và kê khai**: bản PDF, DOI, ảnh chụp chỉ mục có ngày tra, thư chấp nhận, hóa đơn phí (nếu có) → kê khai trên Cổng hỗ trợ nghiên cứu của Trường (mục Kê khai bài báo).
6. **Theo dõi**: trích dẫn, phản hồi; phát hiện lỗi thì liên hệ biên tập để đính chính.`,
    nguon: [
      { t: 'Sherpa Romeo.', u: 'https://v2.sherpa.ac.uk/romeo/' },
      { t: 'ORCID.', u: 'https://orcid.org/' }
    ],
    hoiDap: ['orcid-ten-tac-gia', 'ho-tro-kinh-phi', 'dinh-chinh-rut-bai']
  },

  /* ---------------- TÌM NGUỒN ---------------- */
  {
    id: 'tim-tai-lieu', nhom: 'tim-nguon',
    tieuDe: 'Tìm và quản lý tài liệu tham khảo',
    tomTat: 'Nguồn tìm miễn phí, cách tìm có hệ thống và quản lý tài liệu bằng Zotero.',
    noiDung: `## Nguồn tìm

- **Google Scholar** (scholar.google.com): phủ rộng, có "Cited by" để tìm bài trích dẫn sau.
- **OpenAlex** (openalex.org): cơ sở dữ liệu mở, lọc theo năm, tạp chí, chủ đề; cẩm nang dùng OpenAlex cho mục Xu hướng và Tìm tạp chí.
- **Scopus, Web of Science**: nếu Trường có quyền truy cập.
- **DOAJ**: bài trên tạp chí truy cập mở; **SSRN**: bài làm việc (working paper) trong kinh tế – tài chính.
- **Unpaywall** (unpaywall.org): tìm bản truy cập mở hợp pháp của một bài.

## Cách tìm có hệ thống

1. Lập danh sách từ khóa tiếng Anh (dùng bảng thuật ngữ của cẩm nang), kết hợp AND, OR, dấu ngoặc kép cho cụm từ.
2. Bắt đầu từ 3–5 bài tổng quan gần nhất về chủ đề.
3. Lần ngược (tài liệu mà bài đó trích dẫn) và lần xuôi (các bài trích dẫn bài đó).
4. Ưu tiên bài 5–10 năm gần đây trên tạp chí có uy tín; vẫn trích các công trình kinh điển.
5. Lập bảng tổng hợp: tác giả, năm, bối cảnh, lý thuyết, phương pháp, kết quả, hạn chế.

## Quản lý tài liệu

Dùng **Zotero** (miễn phí): lưu tài liệu từ trình duyệt, chèn trích dẫn vào Word, đổi kiểu trích dẫn theo tạp chí, cảnh báo bài đã bị rút.`,
    nguon: [
      { t: 'OpenAlex.', u: 'https://openalex.org/' },
      { t: 'Unpaywall.', u: 'https://unpaywall.org/' },
      { t: 'Zotero.', u: 'https://www.zotero.org/' },
      { t: 'Webster, J., & Watson, R. T. (2002). Analyzing the past to prepare for the future: Writing a literature review. MIS Quarterly, 26(2), xiii–xxiii.' }
    ],
    hoiDap: ['khoang-trong-nghien-cuu', 'trich-dan', 'tong-quan-he-thong']
  },
  {
    id: 'cong-cu-tim-tap-chi', nhom: 'tim-nguon',
    tieuDe: 'Công cụ tìm tạp chí',
    tomTat: 'So sánh công cụ tìm tạp chí của cẩm nang với công cụ của các nhà xuất bản.',
    noiDung: `| Công cụ | Phạm vi | Ghi chú |
|---|---|---|
| Cẩm nang (mục Tìm tạp chí) | Mọi nhà xuất bản có dữ liệu trên OpenAlex | Nhập được tiếng Việt; có số ngày từ nhận đến đăng (Crossref), phí (DOAJ), nhãn danh mục của Trường |
| Elsevier JournalFinder | Chỉ tạp chí Elsevier | journalfinder.elsevier.com |
| Springer Nature Journal Suggester | Chỉ tạp chí Springer Nature | journalsuggester.springer.com |
| Wiley Journal Finder | Chỉ tạp chí Wiley | journalfinder.wiley.com |
| Taylor & Francis Journal Suggester | Chỉ tạp chí Taylor & Francis | trên trang Author Services |

Cách dùng kết hợp: lập danh sách bằng cẩm nang, sau đó dùng công cụ của nhà xuất bản để so sánh thêm các tạp chí cùng nhà xuất bản. Mọi gợi ý chỉ là điểm khởi đầu — quyết định dựa trên việc đọc *Aims & Scope* và các bài đã đăng.

Cách cẩm nang tính:
- **Bài gần chủ đề**: số bài báo có tiêu đề hoặc tóm tắt chứa đủ các từ khóa tiếng Anh, đăng từ năm (năm hiện tại − 2).
- **Số ngày từ nhận đến đăng**: trung vị trên các bài đăng 12 tháng gần nhất, theo ngày nhận và ngày đăng nhà xuất bản gửi cho Crossref. Một số nhà xuất bản (như Elsevier, Emerald) chưa cung cấp ngày nhận → hiển thị "chưa có dữ liệu".
- **Phí đăng**: theo DOAJ (tạp chí truy cập mở) hoặc giá tham khảo của OpenAlex.`,
    nguon: [
      { t: 'Elsevier JournalFinder.', u: 'https://journalfinder.elsevier.com/' },
      { t: 'Springer Nature Journal Suggester.', u: 'https://journalsuggester.springer.com/' },
      { t: 'Wiley Journal Finder.', u: 'https://journalfinder.wiley.com/' },
      { t: 'Taylor & Francis Author Services.', u: 'https://authorservices.taylorandfrancis.com/' }
    ],
    hoiDap: ['chon-tap-chi', 'thoi-gian-xu-ly', 'apc-truy-cap-mo']
  },
  {
    id: 'nhan-biet-tap-chi-kem', nhom: 'tim-nguon',
    tieuDe: 'Nhận biết tạp chí kém uy tín, săn mồi, giả mạo',
    tomTat: 'Danh sách tự kiểm tra 10 điểm trước khi nộp bài cho một tạp chí lạ.',
    noiDung: `Trả lời "có" cho các câu sau; nếu có câu "không", cần kiểm tra kỹ hơn hoặc chọn tạp chí khác:

1. Tạp chí có trong Scopus (SCImago) hoặc Web of Science (MJL) *tại thời điểm này*?
2. Đường dẫn trang chủ trên Scopus/MJL trùng với trang bạn định nộp?
3. Bạn hoặc đồng nghiệp biết tạp chí, đã đọc bài trên tạp chí?
4. Ban biên tập có tên, đơn vị kiểm chứng được?
5. Phạm vi tạp chí rõ ràng, không "nhận mọi lĩnh vực"?
6. Quy trình phản biện được mô tả rõ, không hứa đăng trong vài ngày?
7. Phí đăng công khai trên trang tạp chí trước khi nộp?
8. Bài đã đăng có DOI mở được qua doi.org?
9. Tạp chí truy cập mở có trong DOAJ (nếu tự nhận là truy cập mở)?
10. Tạp chí không thuộc nhóm Trường không khuyến khích?

Thêm: tra Retraction Watch Hijacked Journal Checker; cảnh giác với email mời viết bài, mời làm biên tập, "số đặc biệt" hứa đăng nhanh.`,
    nguon: [
      { t: 'Think. Check. Submit.', u: 'https://thinkchecksubmit.org/' },
      { t: 'Grudniewicz, A., et al. (2019). Predatory journals: No definition, no defence. Nature, 576, 210–212.', u: 'https://doi.org/10.1038/d41586-019-03759-y' },
      { t: 'Retraction Watch Hijacked Journal Checker.', u: 'https://retractionwatch.com/the-retraction-watch-hijacked-journal-checker/' }
    ],
    hoiDap: ['tap-chi-san-moi', 'tap-chi-gia-mao', 'con-chi-muc']
  },

  /* ---------------- QUY ĐỊNH CỦA TRƯỜNG ---------------- */
  {
    id: 'quy-dinh-cong-bo', nhom: 'quy-dinh',
    tieuDe: 'Chỉ tiêu công bố và danh mục tạp chí của Trường',
    tomTat: 'Các văn bản liên quan, chỉ tiêu năm học 2026–2027, danh mục tạp chí khuyến khích và không khuyến khích.',
    noiDung: `## Văn bản liên quan

- **Thông báo số 648/TB-ĐHTĐ ngày 10/9/2026**: năm học 2026–2027, bình quân mỗi giảng viên toàn thời gian có ít nhất **0,6 bài báo khoa học/năm**, trong đó ít nhất **0,3 bài/năm** thuộc danh mục Web of Science hoặc Scopus.
- **Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026**: danh mục tạp chí khuyến khích, không khuyến khích công bố và quy định xét hỗ trợ kinh phí.
- **Quy chế chi tiêu nội bộ**: chính sách hỗ trợ bài báo quốc tế.
- **Thông tư số 83/2026/TT-BGDĐT ngày 30/9/2026** của Bộ Giáo dục và Đào tạo: Chuẩn cơ sở giáo dục đại học, quy định mức tối thiểu về sản phẩm nghiên cứu trên mỗi giảng viên.
- **Nghị quyết số 28/2026/NQ-HĐND ngày 25/9/2026** của HĐND thành phố Hải Phòng: kinh phí, mức hỗ trợ và sản phẩm khoa học.

## Danh mục tạp chí

Xem trang **Quy định của Trường** để tra danh mục đã nhập vào cẩm nang. Khi tìm tạp chí, cẩm nang tự gắn nhãn *Trường khuyến khích* / *Trường không khuyến khích*.

> Cẩm nang chỉ tóm tắt; khi có khác biệt, văn bản gốc của Trường là căn cứ.`,
    nguon: [
      { t: 'Thông báo số 648/TB-ĐHTĐ ngày 10/9/2026.' },
      { t: 'Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026.' }
    ],
    hoiDap: ['chi-tieu-cong-bo', 'danh-muc-tap-chi-truong', 'ho-tro-kinh-phi']
  },
  {
    id: 'ho-so-ho-tro', nhom: 'quy-dinh',
    tieuDe: 'Hồ sơ đề nghị hỗ trợ kinh phí công bố',
    tomTat: 'Minh chứng cần lưu từ lúc nộp bài và cách kê khai trên Cổng hỗ trợ nghiên cứu.',
    noiDung: `## Lưu minh chứng ngay từ khi nộp bài

| Thời điểm | Minh chứng |
|---|---|
| Khi chọn tạp chí | Ảnh chụp SCImago/Scopus, MJL có ngày tra; nhãn danh mục của Trường |
| Khi nộp | Email xác nhận nộp bài, bản thảo đã nộp |
| Khi được nhận | Thư chấp nhận; hóa đơn, chứng từ phí đăng (nếu có) |
| Khi đăng | Bản PDF có DOI; ảnh chụp chỉ mục tại thời điểm đăng |

## Kê khai

1. Đăng nhập Cổng hỗ trợ và quản lý nghiên cứu của Trường → mục **Kê khai bài báo**.
2. Nhập thông tin bài (DOI giúp tự điền), danh mục, hạng, đồng tác giả, tỷ lệ đóng góp.
3. Tải minh chứng, gửi để đơn vị quản lý khoa học xét theo quy định.

Thành phần hồ sơ và mức hỗ trợ cụ thể theo Thông báo số 735/TB-ĐHTĐ và Quy chế chi tiêu nội bộ.`,
    nguon: [
      { t: 'Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026.' },
      { t: 'Quy chế chi tiêu nội bộ của Trường Đại học Thành Đông.' }
    ],
    hoiDap: ['ho-tro-kinh-phi', 'danh-muc-tap-chi-truong'],
    lienKetCong: true
  }
];
