/*
 * HỎI ĐÁP (phần 2): chọn tạp chí – chỉ mục, nộp bài – phản biện, đạo đức, quy định của Trường.
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.hoiDap = (CN.data.hoiDap || []).concat([
  /* ===================== CHỌN TẠP CHÍ, CHỈ MỤC ===================== */
  {
    id: 'scopus-wos', nhom: 'tap-chi', nhan: 'Scopus và WoS',
    hoi: 'Scopus và Web of Science khác nhau thế nào? SCIE, SSCI, ESCI là gì?',
    tuKhoa: 'Scopus Web of Science WoS ISI SCIE SSCI AHCI ESCI Clarivate Elsevier chỉ mục danh mục cơ sở dữ liệu trích dẫn khác nhau',
    ngan: 'Scopus (Elsevier) và Web of Science (Clarivate) là hai cơ sở dữ liệu trích dẫn lớn, mỗi bên tự chọn tạp chí theo tiêu chí riêng. Web of Science Core Collection gồm SCIE (khoa học tự nhiên – kỹ thuật), SSCI (khoa học xã hội), AHCI (nghệ thuật – nhân văn) và ESCI (nguồn mới nổi).',
    noiDung: `| | Scopus | Web of Science Core Collection |
|---|---|---|
| Đơn vị quản lý | Elsevier | Clarivate |
| Tra tạp chí miễn phí | Scopus Sources; SCImago (dùng dữ liệu Scopus) | Master Journal List (MJL) |
| Chỉ số tạp chí | CiteScore, SJR, SNIP | Journal Impact Factor (JIF), JCI |
| Phân hạng Q | Theo CiteScore (Scopus) hoặc SJR (SCImago) | Theo JIF trong Journal Citation Reports (JCR) |

Các chỉ mục trong Web of Science Core Collection:
- **SCIE**, **SSCI**, **AHCI**: tạp chí đạt cả tiêu chí chất lượng và tiêu chí ảnh hưởng.
- **ESCI** (Emerging Sources Citation Index): đạt tiêu chí chất lượng nhưng chưa đạt tiêu chí ảnh hưởng. Từ bản JCR năm 2023, tạp chí ESCI và AHCI cũng có JIF.

Một tạp chí có thể thuộc cả Scopus và WoS, hoặc chỉ một bên. Văn bản của Trường và của Bộ có thể tính khác nhau cho từng nhóm — xem mục Quy định của Trường.`,
    viDu: [
      { nganh: 'kinh-te', text: 'Tạp chí A có trong SSCI và Scopus; tạp chí B chỉ có trong Scopus; tạp chí C thuộc ESCI. Ghi rõ nhóm khi kê khai.' }
    ],
    nguon: [
      { t: 'Clarivate – Master Journal List.', u: 'https://mjl.clarivate.com/' },
      { t: 'Elsevier – Scopus content coverage.', u: 'https://www.elsevier.com/products/scopus/content/content-policy-and-selection' },
      { t: 'SCImago Journal & Country Rank.', u: 'https://www.scimagojr.com/' }
    ],
    lienQuan: ['q1-q4', 'chi-so-tap-chi', 'con-chi-muc'],
    huongDan: ['he-thong-chi-muc']
  },
  {
    id: 'q1-q4', nhom: 'tap-chi', nhan: 'Q1 – Q4',
    hoi: 'Q1, Q2, Q3, Q4 là gì? Tra hạng tạp chí ở đâu?',
    tuKhoa: 'Q1 Q2 Q3 Q4 quartile tứ phân vị hạng tạp chí xếp hạng SCImago SJR JCR tra hạng tạp chí rank',
    ngan: 'Q (quartile – tứ phân vị) là thứ hạng của tạp chí trong *một lĩnh vực* theo một chỉ số trích dẫn: Q1 là nhóm 25% cao nhất, Q4 là 25% thấp nhất. Cách tra miễn phí phổ biến là SCImago (theo SJR, dữ liệu Scopus); Q theo JIF của Web of Science xem trong JCR (cần tài khoản).',
    noiDung: `Những điểm hay bị hiểu nhầm:
- **Q gắn với lĩnh vực và năm**: một tạp chí có thể Q1 ở lĩnh vực này nhưng Q2 ở lĩnh vực khác; hạng thay đổi theo năm. Nên ghi rõ, ví dụ "Q1 (SJR 2024, Accounting)".
- **Có nhiều hệ thống Q**: SCImago (SJR), Scopus (CiteScore percentile), JCR (JIF). Áp dụng hệ thống nào phải theo văn bản của Trường.
- **Năm tính hạng**: theo quy định cụ thể (năm bài được chấp nhận, năm đăng hoặc năm gần nhất đã công bố).

Cách tra trên SCImago:
1. Vào scimagojr.com → ô tìm kiếm → nhập tên hoặc ISSN.
2. Xem bảng *Quartiles* theo từng *Subject Category* và năm; xem dòng *Coverage* để biết các năm được Scopus lập chỉ mục.
3. Chụp màn hình có ngày tra để lưu minh chứng.

Trong cẩm nang, nút **Kiểm tra Scopus** và **WoS** ở mỗi tạp chí dẫn thẳng đến SCImago và Master Journal List.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Một tạp chí có thể Q1 ở "Accounting" nhưng Q2 ở "Business and International Management" trong cùng năm — ghi theo lĩnh vực được quy định tính.' }
    ],
    nguon: [
      { t: 'González-Pereira, B., Guerrero-Bote, V. P., & Moya-Anegón, F. (2010). A new approach to the metric of journals’ scientific prestige: The SJR indicator. Journal of Informetrics, 4(3), 379–391.', u: 'https://doi.org/10.1016/j.joi.2010.03.002' },
      { t: 'SCImago Journal & Country Rank.', u: 'https://www.scimagojr.com/' },
      { t: 'Clarivate – Journal Citation Reports.', u: 'https://jcr.clarivate.com/' }
    ],
    lienQuan: ['scopus-wos', 'chi-so-tap-chi', 'con-chi-muc'],
    huongDan: ['he-thong-chi-muc', 'kiem-tra-chi-muc']
  },
  {
    id: 'chi-so-tap-chi', nhom: 'tap-chi', nhan: 'IF, CiteScore, SJR',
    hoi: 'Impact Factor, CiteScore, SJR, h-index khác nhau thế nào?',
    tuKhoa: 'impact factor IF JIF CiteScore SJR SNIP h-index chỉ số ảnh hưởng chỉ số trích dẫn tạp chí',
    ngan: '**JIF** (Clarivate): trích dẫn trung bình trong một năm đến các bài đăng 2 năm trước. **CiteScore** (Scopus): trích dẫn trung bình trong cửa sổ 4 năm. **SJR** (SCImago): trích dẫn có trọng số theo uy tín của nguồn trích dẫn. **h-index**: h bài có ít nhất h trích dẫn.',
    noiDung: `| Chỉ số | Nguồn | Cách tính (tóm tắt) |
|---|---|---|
| Journal Impact Factor (JIF) | Web of Science – JCR | Trích dẫn năm Y đến các bài năm Y−1, Y−2 chia cho số bài "citable" của hai năm đó |
| CiteScore | Scopus | Trích dẫn trong 4 năm (Y−3 đến Y) đến tài liệu xuất bản trong 4 năm đó, chia cho số tài liệu |
| SJR | SCImago (dữ liệu Scopus) | Trích dẫn có trọng số theo uy tín nguồn trích dẫn, cửa sổ 3 năm |
| SNIP | Scopus (CWTS) | Chuẩn hóa theo thói quen trích dẫn của lĩnh vực |
| h-index | Nhiều nguồn | h bài có ít nhất h trích dẫn |

Chỉ so sánh chỉ số trong *cùng lĩnh vực*; chỉ số tạp chí không phản ánh chất lượng từng bài. Tuyên bố DORA khuyến nghị không dùng chỉ số tạp chí thay cho đánh giá chất lượng bài báo.`,
    viDu: [
      { nganh: 'tai-chinh', text: 'JIF của tạp chí tài chính thường khác xa tạp chí y học — không so sánh JIF giữa các ngành.' }
    ],
    nguon: [
      { t: 'Garfield, E. (2006). The history and meaning of the journal impact factor. JAMA, 295(1), 90–93.', u: 'https://doi.org/10.1001/jama.295.1.90' },
      { t: 'Hirsch, J. E. (2005). An index to quantify an individual’s scientific research output. PNAS, 102(46), 16569–16572.', u: 'https://doi.org/10.1073/pnas.0507655102' },
      { t: 'San Francisco Declaration on Research Assessment (DORA).', u: 'https://sfdora.org/read/' }
    ],
    lienQuan: ['q1-q4', 'scopus-wos']
  },
  {
    id: 'con-chi-muc', nhom: 'tap-chi', nhan: 'Còn được chỉ mục?',
    hoi: 'Làm sao biết tạp chí còn được Scopus, Web of Science lập chỉ mục hay đã bị loại?',
    tuKhoa: 'discontinued bị loại khỏi Scopus còn trong Scopus còn trong WoS kiểm tra chỉ mục coverage on hold delisted ngừng lập chỉ mục',
    ngan: 'Tra trực tiếp trên Scopus Sources hoặc SCImago (dòng Coverage) và Master Journal List của Clarivate tại thời điểm nộp bài; đối chiếu danh sách tạp chí bị Scopus ngừng lập chỉ mục (discontinued titles). Bài đăng sau thời điểm tạp chí bị loại sẽ không được lập chỉ mục.',
    noiDung: `Các bước (nên làm cả khi chọn tạp chí và trước khi đóng phí):
1. Lấy **ISSN** từ trang chính thức của tạp chí, đối chiếu với ISSN Portal.
2. **Scopus**: tra trong Scopus Sources hoặc SCImago; xem *Coverage*. Tải danh sách *Discontinued titles* trên trang nội dung Scopus của Elsevier.
3. **Web of Science**: tra Master Journal List theo ISSN; xem tạp chí thuộc chỉ mục nào. Clarivate cập nhật danh sách hằng tháng và có thể loại tạp chí giữa năm.
4. **Đối chiếu website**: đường dẫn trên Scopus/MJL có trùng với trang bạn định nộp không (tránh tạp chí giả mạo).
5. **Lưu minh chứng**: ảnh chụp màn hình có ngày tra, dùng cho hồ sơ đề nghị hỗ trợ.

Tín hiệu cần thận trọng: số bài tăng đột biến, thời gian đăng rất nhanh, quá nhiều số đặc biệt, nhiều bài ngoài phạm vi — thường là lý do tạp chí bị xem xét lại.`,
    viDu: [
      { nganh: 'qtkd', text: 'Tạp chí X bị Scopus ngừng lập chỉ mục từ tháng 6: bài đăng tháng 9 cùng năm không được Scopus lập chỉ mục, dù nộp từ tháng 3.' }
    ],
    nguon: [
      { t: 'Elsevier – Scopus content policy and selection (danh sách discontinued titles).', u: 'https://www.elsevier.com/products/scopus/content/content-policy-and-selection' },
      { t: 'Clarivate – Master Journal List.', u: 'https://mjl.clarivate.com/' },
      { t: 'ISSN Portal.', u: 'https://portal.issn.org/' }
    ],
    lienQuan: ['tap-chi-gia-mao', 'tap-chi-san-moi', 'q1-q4'],
    huongDan: ['kiem-tra-chi-muc']
  },
  {
    id: 'tap-chi-san-moi', nhom: 'tap-chi', nhan: 'Tạp chí săn mồi',
    hoi: 'Nhận biết tạp chí săn mồi (predatory journal) như thế nào?',
    tuKhoa: 'predatory journal tạp chí săn mồi tạp chí kém uy tín tạp chí ma Beall email mời viết bài đăng nhanh Think Check Submit',
    ngan: 'Tạp chí săn mồi đặt việc thu phí lên trên chất lượng: thông tin sai lệch, không phản biện thực chất, mời viết bài ồ ạt qua email, hứa đăng nhanh. Kiểm tra theo danh mục Think. Check. Submit. và tra chỉ mục trực tiếp trên Scopus, WoS, DOAJ thay vì tin thông tin trên website tạp chí.',
    noiDung: `Dấu hiệu cảnh báo:
- Email mời nộp bài hoặc mời làm biên tập dồn dập, lời khen chung chung, phạm vi rất rộng ("all fields of science").
- Hứa phản biện trong vài ngày, bảo đảm được nhận, đăng trong 1–2 tuần.
- Ghi "indexed in" nhiều danh mục không có giá trị, hoặc chỉ số giả (ví dụ "Global Impact Factor").
- Ban biên tập không rõ ràng, không kiểm chứng được đơn vị công tác; địa chỉ liên hệ không rõ.
- Phí đăng không công khai trước, chỉ báo sau khi chấp nhận.
- Bài đã đăng chất lượng kém, nhiều lỗi, ngoài phạm vi.

Định nghĩa đồng thuận (Grudniewicz và cộng sự, 2019): tạp chí và nhà xuất bản săn mồi đặt lợi ích riêng lên trên học thuật, có thông tin sai lệch hoặc gây hiểu lầm, đi chệch thực hành biên tập và xuất bản tốt, thiếu minh bạch, và/hoặc mời chào ồ ạt, mang tính ép buộc.`,
    viDu: [
      { nganh: 'giao-duc', text: 'Email "Call for papers – publish within 7 days, indexed in Google Scholar" gửi đến địa chỉ cá nhân → dấu hiệu săn mồi, không phản hồi.' }
    ],
    nguon: [
      { t: 'Grudniewicz, A., et al. (2019). Predatory journals: No definition, no defence. Nature, 576, 210–212.', u: 'https://doi.org/10.1038/d41586-019-03759-y' },
      { t: 'Think. Check. Submit.', u: 'https://thinkchecksubmit.org/' },
      { t: 'DOAJ – Directory of Open Access Journals.', u: 'https://doaj.org/' }
    ],
    lienQuan: ['tap-chi-gia-mao', 'con-chi-muc', 'so-dac-biet'],
    huongDan: ['nhan-biet-tap-chi-kem']
  },
  {
    id: 'tap-chi-gia-mao', nhom: 'tap-chi', nhan: 'Tạp chí giả mạo',
    hoi: 'Tạp chí giả mạo (hijacked journal) là gì? Kiểm tra ra sao?',
    tuKhoa: 'hijacked journal tạp chí giả mạo tạp chí bị chiếm đoạt website giả clone journal trang giả mạo Retraction Watch',
    ngan: 'Là website giả mạo một tạp chí thật (dùng tên, ISSN của tạp chí thật) để thu phí. Bài đăng trên trang giả không được lập chỉ mục dù tên tạp chí có trong Scopus. Luôn vào tạp chí qua đường dẫn trên Scopus/SCImago, MJL hoặc trang nhà xuất bản, và tra Retraction Watch Hijacked Journal Checker.',
    noiDung: `Cách kiểm tra:
1. Mở hồ sơ tạp chí trên Scopus Sources/SCImago hoặc MJL → dùng đường dẫn trang chủ ở đó, không dùng đường dẫn trong email mời.
2. So sánh tên miền: trang giả thường dùng tên miền mới đăng ký, giao diện đơn giản, nhận bài qua email, thu phí qua tài khoản cá nhân.
3. Tra **Retraction Watch Hijacked Journal Checker**.
4. Trong cẩm nang, nếu OpenAlex đánh dấu một nguồn là "nghi bị giả mạo", bảng kết quả hiện cảnh báo đỏ — khi đó phải kiểm tra thật kỹ.
5. Kiểm tra bài đã đăng: DOI phải mở được qua doi.org và dẫn về trang nhà xuất bản thật.

Nếu đã lỡ nộp: dừng thanh toán, liên hệ tạp chí thật qua trang nhà xuất bản, báo đơn vị quản lý khoa học của Trường.`,
    viDu: [
      { nganh: 'kinh-te', text: 'Email mời đăng vào "Journal of …" kèm đường dẫn tên miền lạ, trong khi SCImago ghi trang chủ của tạp chí ở một nhà xuất bản đại học → trang giả mạo.' }
    ],
    nguon: [
      { t: 'Retraction Watch Hijacked Journal Checker.', u: 'https://retractionwatch.com/the-retraction-watch-hijacked-journal-checker/' },
      { t: 'Abalkina, A. (2021). Detecting a network of hijacked journals by its archive. Scientometrics, 126, 7123–7148.' }
    ],
    lienQuan: ['tap-chi-san-moi', 'con-chi-muc'],
    huongDan: ['nhan-biet-tap-chi-kem', 'kiem-tra-chi-muc']
  },
  {
    id: 'so-dac-biet', nhom: 'tap-chi', nhan: 'Số đặc biệt',
    hoi: 'Có nên gửi bài vào số đặc biệt (special issue)?',
    tuKhoa: 'special issue số đặc biệt call for papers guest editor biên tập khách mời',
    ngan: 'Số đặc biệt của tạp chí uy tín là cơ hội tốt nếu bài khớp chủ đề. Cần thận trọng khi tạp chí có quá nhiều số đặc biệt, biên tập khách mời không rõ ràng hoặc hứa đăng nhanh — đây là dấu hiệu từng khiến nhiều tạp chí bị loại khỏi chỉ mục.',
    noiDung: `Nên kiểm tra:
- Lời mời (call for papers) có trên trang chính thức của tạp chí không; hạn nộp, phạm vi chủ đề.
- Biên tập khách mời là ai, có công trình về chủ đề không, có đến từ nhiều đơn vị khác nhau không.
- Tạp chí có bao nhiêu số đặc biệt mỗi năm; tỷ lệ bài đăng qua số đặc biệt.
- Bài vẫn qua quy trình phản biện thông thường; phí đăng như số thường.

Ưu điểm: chủ đề rõ, được quan tâm, thường xử lý nhanh hơn. Nhược điểm: nếu không kịp vào số, bài có thể bị chuyển sang số thường hoặc bị từ chối.`,
    viDu: [
      { nganh: 'logistics', text: 'Số đặc biệt "Supply chain resilience in emerging markets" của một tạp chí Q1, biên tập khách mời từ 3 trường đại học có nhiều công trình liên quan → đáng cân nhắc.' }
    ],
    nguon: [
      { t: 'Think. Check. Submit.', u: 'https://thinkchecksubmit.org/' },
      { t: 'COPE – Committee on Publication Ethics.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['tap-chi-san-moi', 'chon-tap-chi']
  },
  {
    id: 'apc-truy-cap-mo', nhom: 'tap-chi', nhan: 'APC, truy cập mở',
    hoi: 'Phí đăng bài (APC) là gì? Truy cập mở vàng, xanh, lai (hybrid), kim cương khác nhau thế nào?',
    tuKhoa: 'APC article processing charge phí đăng bài phí công bố open access truy cập mở gold green hybrid diamond vàng xanh lai kim cương miễn phí',
    ngan: 'APC là phí tác giả trả để bài được truy cập mở. Vàng: tạp chí truy cập mở hoàn toàn, thường thu APC. Lai (hybrid): tạp chí thuê bao cho phép trả APC để mở riêng bài của mình — không chọn mở thì không mất phí. Xanh: tự lưu bản thảo vào kho lưu trữ, không mất phí. Kim cương: truy cập mở, không thu phí tác giả.',
    noiDung: `| Hình thức | Tác giả trả phí? | Ghi chú |
|---|---|---|
| Thuê bao (subscription) | Không | Người đọc/thư viện trả tiền; một số tạp chí có phí trang, phí in màu |
| Lai (hybrid) | Chỉ khi chọn truy cập mở | Cẩm nang ghi "Chỉ khi chọn truy cập mở" |
| Vàng (gold) | Thường có | Tra mức phí trên DOAJ hoặc trang tạp chí |
| Kim cương (diamond) | Không | Thường do trường, hội khoa học tài trợ |
| Xanh (green) | Không | Tự lưu bản thảo theo chính sách của tạp chí (xem Sherpa Romeo) |

Mức phí trong cẩm nang lấy từ DOAJ (tạp chí truy cập mở) và OpenAlex (giá tham khảo, có thể chưa cập nhật); luôn kiểm tra lại trên trang tạp chí trước khi nộp. Phí cao không có nghĩa là tạp chí tốt hơn.`,
    viDu: [
      { nganh: 'qtkd', text: 'Cogent Business & Management (truy cập mở, có trong DOAJ): DOAJ ghi phí 2.840 USD. Business Strategy and the Environment (hybrid): chỉ trả phí nếu chọn truy cập mở.' }
    ],
    nguon: [
      { t: 'Piwowar, H., et al. (2018). The state of OA: A large-scale analysis of the prevalence and impact of Open Access articles. PeerJ, 6, e4375.', u: 'https://doi.org/10.7717/peerj.4375' },
      { t: 'DOAJ – Directory of Open Access Journals.', u: 'https://doaj.org/' },
      { t: 'Sherpa Romeo – chính sách tự lưu trữ của tạp chí.', u: 'https://v2.sherpa.ac.uk/romeo/' }
    ],
    lienQuan: ['mien-giam-apc', 'chon-tap-chi', 'ho-tro-kinh-phi']
  },
  {
    id: 'mien-giam-apc', nhom: 'tap-chi', nhan: 'Miễn, giảm APC',
    hoi: 'Có cách nào được miễn, giảm phí đăng bài (APC)?',
    tuKhoa: 'waiver miễn phí giảm phí APC discount Research4Life miễn giảm phí đăng bài transformative agreement',
    ngan: 'Có thể: xem chính sách miễn/giảm (waiver) của từng nhà xuất bản — một số áp dụng theo danh sách quốc gia (thường dựa trên Research4Life hoặc phân loại thu nhập của Ngân hàng Thế giới); đề nghị khi nộp bài; hoặc chọn tạp chí kim cương, tạp chí thuê bao/hybrid không chọn mở.',
    noiDung: `- **Chính sách waiver**: xem trên DOAJ (mục APC/Waiver) và trang nhà xuất bản. Kiểm tra Việt Nam có trong danh sách được miễn/giảm *của năm hiện hành* hay không — danh sách thay đổi theo năm.
- **Đề nghị khi nộp**: nhiều tạp chí chỉ xét miễn/giảm nếu tác giả đề nghị ngay lúc nộp bài.
- **Thỏa thuận chuyển đổi (transformative agreements)**: một số trường, hiệp hội có thỏa thuận với nhà xuất bản để tác giả không phải trả APC — hỏi thư viện Trường.
- **Hỗ trợ của Trường**: xem quy định xét hỗ trợ kinh phí trước khi cam kết trả phí.
- Cảnh giác khi tạp chí chủ động giảm giá sâu kèm hứa đăng nhanh.`,
    viDu: [
      { nganh: 'y-duoc', text: 'Trước khi nộp vào một tạp chí truy cập mở, xem mục Waiver trên DOAJ và gửi đề nghị giảm phí kèm thư gửi biên tập.' }
    ],
    nguon: [
      { t: 'Research4Life.', u: 'https://www.research4life.org/' },
      { t: 'DOAJ – Directory of Open Access Journals.', u: 'https://doaj.org/' }
    ],
    lienQuan: ['apc-truy-cap-mo', 'ho-tro-kinh-phi']
  },
  {
    id: 'chon-tap-chi', nhom: 'tap-chi', nhan: 'Chọn tạp chí',
    hoi: 'Chọn tạp chí mục tiêu dựa vào những tiêu chí nào?',
    tuKhoa: 'chọn tạp chí tìm tạp chí tạp chí phù hợp gửi bài ở đâu nơi gửi bài target journal journal finder journal selection aims scope',
    ngan: 'Ưu tiên theo thứ tự: (1) phạm vi tạp chí khớp chủ đề và loại bài; (2) tạp chí đã đăng các bài gần chủ đề trong 2–3 năm gần đây; (3) chỉ mục, hạng còn hiệu lực và không thuộc nhóm Trường không khuyến khích; (4) thời gian xử lý, phí đăng; (5) mức cạnh tranh phù hợp với chất lượng bài.',
    noiDung: `Quy trình gợi ý với cẩm nang:
1. Nhập ý tưởng vào ô tìm kiếm → mục **Tìm tạp chí mục tiêu** liệt kê tạp chí đang đăng nhiều bài gần chủ đề.
2. Với 5–8 tạp chí đầu: mở *Trang tạp chí* đọc **Aims & Scope**; bấm vào số bài để xem các bài gần chủ đề — bài của bạn có "nói chuyện" được với các bài này không?
3. **Kiểm tra Scopus, WoS** và danh mục của Trường.
4. So sánh **số ngày từ nhận đến đăng** (tính từ dữ liệu Crossref) và **phí đăng**.
5. Chọn 1 tạp chí chính và 2 tạp chí dự phòng (bấm **Chọn**), rồi lập **Bảng kiểm** cho tạp chí chính.

Mẹo: trích dẫn vài bài liên quan của chính tạp chí mục tiêu cho thấy bài thuộc "cuộc trao đổi" của tạp chí — nhưng chỉ khi thực sự liên quan. Nộp vào tạp chí quá cao so với chất lượng bài có thể mất 1–3 tháng nếu bị từ chối.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Ý tưởng "Công bố thông tin ESG và hiệu quả doanh nghiệp" → cẩm nang gợi ý Corporate Social Responsibility and Environmental Management, Business Strategy and the Environment, Cogent Business & Management… kèm số bài, số ngày và phí.' }
    ],
    nguon: [
      { t: 'Elsevier JournalFinder.', u: 'https://journalfinder.elsevier.com/' },
      { t: 'Springer Nature Journal Suggester.', u: 'https://journalsuggester.springer.com/' },
      { t: 'Think. Check. Submit.', u: 'https://thinkchecksubmit.org/' }
    ],
    lienQuan: ['scopus-wos', 'q1-q4', 'tap-chi-san-moi', 'apc-truy-cap-mo'],
    huongDan: ['b2-chon-tap-chi', 'cong-cu-tim-tap-chi']
  },

  /* ===================== NỘP BÀI, PHẢN BIỆN ===================== */
  {
    id: 'thu-gui-bien-tap', nhom: 'nop-bai', nhan: 'Cover letter',
    hoi: 'Thư gửi biên tập (cover letter) viết gì?',
    tuKhoa: 'cover letter thư gửi biên tập thư gửi tổng biên tập submission letter mẫu thư',
    ngan: 'Thư ngắn (khoảng 1 trang) gửi Tổng biên tập: tên bài, loại bài, vấn đề và đóng góp chính, vì sao phù hợp với tạp chí, cam kết bài chưa đăng và không gửi nơi khác, các khai báo cần thiết (xung đột lợi ích, tài trợ, đạo đức).',
    noiDung: `Bố cục gợi ý:
1. **Mở đầu**: *"Dear Professor [tên], We are pleased to submit our manuscript entitled '…' for consideration as an original research article in [tên tạp chí]."*
2. **Nội dung chính** (1–2 đoạn): câu hỏi nghiên cứu, dữ liệu/phương pháp, kết quả chính, đóng góp — viết cho người không chuyên sâu chủ đề của bạn.
3. **Sự phù hợp với tạp chí**: liên hệ với phạm vi của tạp chí.
4. **Cam kết**: bài là công trình gốc, chưa đăng, không đang được xem xét ở nơi khác; mọi tác giả đã đồng ý; khai báo xung đột lợi ích.
5. **Thông tin khác** (nếu có): bài phát triển từ báo cáo hội thảo, đã đăng preprint, người phản biện đề xuất.

Không chép nguyên tóm tắt vào thư; không dùng một thư chung cho mọi tạp chí.`,
    viDu: [
      { nganh: 'marketing', text: '"This study is among the first to examine live streaming commerce among Generation Z consumers in Vietnam, extending the S-O-R framework… which fits the journal’s interest in digital consumer behaviour."' }
    ],
    nguon: [
      { t: 'Elsevier Researcher Academy.', u: 'https://researcheracademy.elsevier.com/' },
      { t: 'Taylor & Francis Author Services.', u: 'https://authorservices.taylorandfrancis.com/' }
    ],
    lienQuan: ['tu-choi-ngay', 'de-xuat-phan-bien'],
    huongDan: ['b3-chuan-bi-ho-so']
  },
  {
    id: 'tu-choi-ngay', nhom: 'nop-bai', nhan: 'Desk reject',
    hoi: 'Vì sao bài bị từ chối ngay (desk reject)? Làm gì tiếp theo?',
    tuKhoa: 'desk reject từ chối ngay bị từ chối rejection reject không gửi phản biện out of scope bị loại',
    ngan: 'Lý do hay gặp: ngoài phạm vi tạp chí, đóng góp không rõ hoặc quá nhỏ, phương pháp yếu, không theo hướng dẫn tác giả, tiếng Anh khó đọc, trùng lặp cao. Hãy đọc kỹ lý do, sửa bài rồi gửi tạp chí phù hợp hơn — không gửi lại nguyên bản.',
    noiDung: `Kiểm tra trước khi nộp để tránh bị từ chối ngay:
- Bài có đúng loại bài và phạm vi? Tạp chí đã đăng bài tương tự gần đây chưa?
- Đóng góp có được nêu rõ trong tóm tắt và phần mở đầu?
- Định dạng, độ dài, kiểu trích dẫn, tóm tắt có cấu trúc… đúng hướng dẫn chưa?
- Tài liệu tham khảo có cập nhật và có bài của các tạp chí trong lĩnh vực?

Sau khi bị từ chối:
1. Đọc lại góp ý (nếu có), ghi các điểm sửa được.
2. Cân nhắc đề nghị chuyển bài (transfer) sang tạp chí khác cùng nhà xuất bản nếu có.
3. Chọn tạp chí tiếp theo trong danh sách dự phòng; chỉnh bài theo hướng dẫn của tạp chí đó (định dạng, độ dài, thư gửi biên tập mới).`,
    viDu: [
      { nganh: 'tai-chinh', text: 'Bị từ chối vì "limited contribution": bổ sung phân tích kênh truyền dẫn và kiểm định nội sinh, viết lại phần đóng góp, gửi tạp chí chuyên ngành hẹp hơn.' }
    ],
    nguon: [
      { t: 'Elsevier Researcher Academy.', u: 'https://researcheracademy.elsevier.com/' },
      { t: 'Nguyễn Văn Tuấn (2013). Từ nghiên cứu đến công bố: Kỹ năng mềm cho nhà khoa học. NXB Tổng hợp TP.HCM.' }
    ],
    lienQuan: ['chon-tap-chi', 'thu-gui-bien-tap', 'tra-loi-phan-bien']
  },
  {
    id: 'tra-loi-phan-bien', nhom: 'nop-bai', nhan: 'Trả lời phản biện',
    hoi: 'Trả lời phản biện (response to reviewers) thế nào?',
    tuKhoa: 'response to reviewers trả lời phản biện revision major revision minor revision sửa bài response letter thư trả lời point by point',
    ngan: 'Lập thư trả lời từng ý (point-by-point): trích nguyên ý kiến → trả lời lịch sự, cụ thể → nêu vị trí đã sửa (trang, dòng) và đánh dấu thay đổi trong bản thảo. Đồng ý thì sửa; không đồng ý thì giải thích có bằng chứng, không tranh cãi.',
    noiDung: `Bố cục thư trả lời:
- Đoạn mở: cảm ơn biên tập và phản biện; tóm tắt những thay đổi lớn.
- Với mỗi phản biện: bảng 3 cột hoặc từng mục — **Comment** | **Response** | **Changes in manuscript** (trang, dòng).
- Bản thảo sửa: dùng chế độ theo dõi thay đổi hoặc tô màu phần sửa, theo yêu cầu của tạp chí.

Mẹo:
- Trả lời *mọi* ý, kể cả ý nhỏ; nhóm các ý trùng nhau và dẫn chiếu.
- Hai phản biện mâu thuẫn: nêu cách bạn xử lý và lý do; có thể hỏi biên tập.
- Thêm phân tích khi được yêu cầu; nếu không làm được (thiếu dữ liệu), giải thích và đưa vào phần hạn chế.
- Giữ giọng văn tôn trọng; thay "The reviewer misunderstood…" bằng "We have clarified … to avoid misunderstanding".
- Nộp đúng hạn; nếu cần thêm thời gian, xin gia hạn trước hạn.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Comment 2.3: "The authors should address endogeneity." → Response: "Thank you. We now employ system GMM and a PSM sample (Section 4.4, Table 6, p. 18, lines 412–440). Results remain consistent."' }
    ],
    nguon: [
      { t: 'Noble, W. S. (2017). Ten simple rules for writing a response to reviewers. PLOS Computational Biology, 13(10), e1005730.', u: 'https://doi.org/10.1371/journal.pcbi.1005730' }
    ],
    lienQuan: ['thoi-gian-xu-ly', 'tu-choi-ngay'],
    huongDan: ['b5-tra-loi-phan-bien']
  },
  {
    id: 'thoi-gian-xu-ly', nhom: 'nop-bai', nhan: 'Thời gian xử lý',
    hoi: 'Bao lâu thì có kết quả? Khi nào nên hỏi biên tập về tình trạng bài?',
    tuKhoa: 'thời gian phản biện bao lâu thời gian đăng bài turnaround time under review with editor hỏi biên tập tình trạng bài số ngày nhận đến đăng',
    ngan: 'Tùy tạp chí: kiểm tra sơ bộ vài ngày đến vài tuần; vòng phản biện đầu thường 1–4 tháng; tổng thời gian từ nhận đến đăng thường từ 4 đến 12 tháng ở tạp chí kinh tế – quản trị. Chỉ nên hỏi khi quá thời gian tạp chí công bố hoặc trạng thái không đổi quá lâu.',
    noiDung: `- Xem **số ngày từ nhận đến đăng** trong mục Tìm tạp chí: cẩm nang tính trung vị từ ngày nhận, ngày đăng của các bài đã đăng trong 12 tháng gần nhất (dữ liệu Crossref), thường sát thực tế hơn con số tạp chí tự công bố.
- Trạng thái thường gặp trên hệ thống nộp bài: *With editor* → *Under review* → *Required reviews completed* → *Decision in progress*.
- Viết email hỏi ngắn gọn, lịch sự, kèm mã bài; ví dụ sau 3–4 tháng ở trạng thái *Under review*.
- Không rút bài để gửi nơi khác chỉ vì chậm khi chưa hỏi biên tập.`,
    viDu: [
      { nganh: 'giao-duc', text: 'International Journal of Educational Technology in Higher Education: DOAJ ghi trung bình 6 tuần từ nộp đến đăng, nhưng trung vị tính từ 72 bài đăng gần đây là khoảng 183 ngày (Crossref, tra 14/12/2026).' }
    ],
    nguon: [
      { t: 'Crossref – siêu dữ liệu bài báo (ngày nhận, ngày đăng).', u: 'https://www.crossref.org/' },
      { t: 'DOAJ – Directory of Open Access Journals.', u: 'https://doaj.org/' }
    ],
    lienQuan: ['tra-loi-phan-bien', 'chon-tap-chi'],
    huongDan: ['b4-nop-bai']
  },
  {
    id: 'de-xuat-phan-bien', nhom: 'nop-bai', nhan: 'Đề xuất phản biện',
    hoi: 'Có nên đề xuất người phản biện (suggested reviewers)?',
    tuKhoa: 'suggested reviewers đề xuất phản biện người phản biện opposed reviewers xung đột lợi ích phản biện giả',
    ngan: 'Nên, nếu tạp chí cho phép: đề xuất 3–5 chuyên gia có công trình liên quan, ở các đơn vị khác nhau, không có xung đột lợi ích (không phải đồng tác giả, không cùng đơn vị). Ghi email cơ quan, đúng thông tin.',
    noiDung: `- Tìm người phản biện tiềm năng từ tài liệu tham khảo của chính bài bạn và tác giả các bài gần chủ đề trên tạp chí mục tiêu.
- Ghi rõ lý do đề xuất (chuyên môn liên quan).
- Không đề xuất người thân, đồng tác giả, đồng nghiệp cùng khoa; không dùng email cá nhân khó kiểm chứng — các vụ "phản biện giả" đã khiến nhiều bài bị rút.
- Có thể đề nghị *không mời* (opposed reviewers) một số người nếu có lý do (cạnh tranh trực tiếp), nêu ngắn gọn.
- Biên tập không bắt buộc mời người được đề xuất.`,
    viDu: [
      { nganh: 'du-lich', text: 'Đề xuất 3 tác giả có bài về du lịch nông thôn trên tạp chí mục tiêu, thuộc 3 nước khác nhau, kèm email trường đại học.' }
    ],
    nguon: [
      { t: 'COPE – Committee on Publication Ethics.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['thu-gui-bien-tap', 'tieu-chuan-tac-gia']
  },
  {
    id: 'nop-nhieu-noi', nhom: 'nop-bai', nhan: 'Gửi trùng',
    hoi: 'Có được gửi một bài cho nhiều tạp chí cùng lúc không?',
    tuKhoa: 'duplicate submission gửi nhiều tạp chí cùng lúc nộp đồng thời simultaneous submission rút bài withdraw transfer chuyển bài',
    ngan: 'Không. Gửi một bài cho nhiều tạp chí cùng lúc (duplicate submission) vi phạm đạo đức xuất bản. Chỉ gửi tạp chí khác khi đã nhận quyết định từ chối hoặc đã rút bài và được xác nhận.',
    noiDung: `- Khi nộp, tác giả phải cam kết bài chưa đăng và không đang được xem xét ở nơi khác.
- Các tạp chí dùng chung công cụ kiểm tra trùng lặp nên việc gửi trùng dễ bị phát hiện; hậu quả có thể là từ chối, cấm nộp bài, báo cho đơn vị công tác.
- Muốn rút bài: gửi yêu cầu rút trên hệ thống hoặc email biên tập, chờ xác nhận rồi mới gửi nơi khác.
- **Chuyển bài (transfer)**: nhiều nhà xuất bản đề nghị chuyển bài bị từ chối sang tạp chí khác cùng nhà xuất bản — đây là quy trình hợp lệ.
- Đăng **preprint** thường không bị coi là đăng trùng — xem mục Preprint.`,
    viDu: [
      { nganh: 'cntt', text: 'Bài đang ở trạng thái Under review của tạp chí A nhưng muốn gửi tạp chí B: phải rút bài khỏi A và có xác nhận trước.' }
    ],
    nguon: [
      { t: 'ICMJE. Recommendations… (mục Overlapping Publications).', u: 'https://www.icmje.org/recommendations/' },
      { t: 'COPE – Committee on Publication Ethics.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['bai-da-dang', 'preprint', 'trung-lap-dao-van']
  },
  {
    id: 'bai-da-dang', nhom: 'nop-bai', nhan: 'Bài đã đăng trong nước',
    hoi: 'Bài đã đăng kỷ yếu hội thảo hoặc tạp chí tiếng Việt có gửi tạp chí quốc tế được không?',
    tuKhoa: 'bài đã đăng kỷ yếu hội thảo tạp chí trong nước dịch sang tiếng Anh đăng lại secondary publication duplicate publication conference paper mở rộng',
    ngan: 'Bài đã đăng ở tạp chí (kể cả tiếng Việt) mà dịch sang tiếng Anh gửi lại thường bị coi là đăng trùng, trừ khi cả hai tạp chí đồng ý "đăng lần hai" có điều kiện. Bài kỷ yếu hội thảo có thể phát triển thành bài tạp chí nếu tạp chí cho phép, có bổ sung đáng kể và khai báo rõ.',
    noiDung: `- **Bài tạp chí trong nước → bản tiếng Anh**: ICMJE chỉ chấp nhận đăng lần hai khi có sự đồng ý của cả hai tạp chí, ghi rõ là đăng lại và trích dẫn bài gốc. Phần lớn tạp chí quốc tế không nhận dạng bài này. Cách an toàn: dữ liệu mới, câu hỏi nghiên cứu mới, phân tích mới.
- **Bài kỷ yếu → bài tạp chí**: kiểm tra chính sách của tạp chí (thường yêu cầu mở rộng đáng kể); nêu trong thư gửi biên tập và trích dẫn bài kỷ yếu; kiểm tra bản quyền đã chuyển cho ban tổ chức chưa.
- **Luận văn, luận án** đã đưa lên kho lưu trữ: phần lớn tạp chí chấp nhận, nhưng nên khai báo.
- Dữ liệu dùng chung cho nhiều bài: được, nếu mỗi bài có câu hỏi riêng và khai báo các bài liên quan.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Bài hội thảo trong nước về kế toán quản trị môi trường: thu thêm dữ liệu năm mới, bổ sung kiểm định giả thuyết điều tiết, nêu rõ trong thư gửi biên tập.' }
    ],
    nguon: [
      { t: 'ICMJE. Recommendations… (mục Acceptable Secondary Publication).', u: 'https://www.icmje.org/recommendations/' },
      { t: 'COPE – Redundant (duplicate) publication.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['nop-nhieu-noi', 'trung-lap-dao-van', 'chia-nho-bai']
  },
  {
    id: 'preprint', nhom: 'nop-bai', nhan: 'Preprint',
    hoi: 'Có nên đăng bản thảo trước (preprint) lên SSRN, Research Square…?',
    tuKhoa: 'preprint SSRN Research Square OSF arXiv bản thảo trước đăng trước working paper',
    ngan: 'Có thể, nếu tạp chí mục tiêu cho phép — phần lớn nhà xuất bản lớn cho phép preprint. Preprint giúp công bố sớm ý tưởng và nhận góp ý, nhưng không thay thế bài đã qua phản biện.',
    noiDung: `- Kiểm tra chính sách preprint của tạp chí (mục *Preprints* trong hướng dẫn tác giả) hoặc tra Sherpa Romeo.
- Nền tảng phổ biến cho kinh tế – quản trị: SSRN, Research Square, OSF Preprints, arXiv (mục econ).
- Tạp chí phản biện ẩn danh hai chiều: preprint có thể làm lộ danh tính tác giả; vẫn được phép ở nhiều tạp chí, nhưng nên khai báo khi nộp.
- Khi bài được đăng, cập nhật preprint với đường dẫn DOI đến bản chính thức.
- Preprint thường không được tính là bài báo khoa học khi xét chỉ tiêu, hỗ trợ.`,
    viDu: [
      { nganh: 'tai-chinh', text: 'Đưa working paper lên SSRN để nhận góp ý trước hội thảo, sau đó gửi tạp chí cho phép preprint và khai báo đường dẫn SSRN.' }
    ],
    nguon: [
      { t: 'Sherpa Romeo – chính sách của tạp chí về preprint và tự lưu trữ.', u: 'https://v2.sherpa.ac.uk/romeo/' },
      { t: 'SSRN.', u: 'https://www.ssrn.com/' }
    ],
    lienQuan: ['nop-nhieu-noi', 'bai-da-dang']
  },

  /* ===================== TÁC GIẢ, ĐẠO ĐỨC ===================== */
  {
    id: 'tieu-chuan-tac-gia', nhom: 'dao-duc', nhan: 'Đứng tên tác giả',
    hoi: 'Ai được đứng tên tác giả? Thứ tự tác giả và tác giả liên hệ quy định thế nào?',
    tuKhoa: 'authorship tác giả đồng tác giả đứng tên thứ tự tác giả tác giả liên hệ corresponding author first author ICMJE CRediT gift authorship',
    ngan: 'Theo ICMJE, tác giả phải đáp ứng đủ 4 tiêu chí: đóng góp đáng kể vào ý tưởng/thiết kế hoặc thu thập, phân tích dữ liệu; viết hoặc sửa nội dung quan trọng; phê duyệt bản cuối; đồng ý chịu trách nhiệm về công trình. Người chỉ hỗ trợ (cấp kinh phí, thu dữ liệu đơn thuần, sửa tiếng Anh) ghi ở phần Cảm ơn.',
    noiDung: `- **Thỏa thuận sớm**: thống nhất danh sách, thứ tự tác giả và tác giả liên hệ ngay từ đầu, ghi lại bằng văn bản (email); điều chỉnh khi đóng góp thay đổi.
- **Thứ tự tác giả**: trong kinh tế – quản trị thường theo mức đóng góp; một số lĩnh vực xếp theo vần. Tác giả liên hệ chịu trách nhiệm trao đổi với tạp chí.
- **CRediT**: nhiều tạp chí yêu cầu khai báo vai trò theo 14 vai trò CRediT (Conceptualization, Methodology, Formal analysis, Writing – original draft…).
- **Không được**: thêm "tác giả danh dự" (gift authorship), bỏ sót người có đóng góp thực (ghost authorship), mua bán vị trí tác giả.
- **Thay đổi tác giả sau khi nộp**: phải có lý do và sự đồng ý bằng văn bản của tất cả tác giả, theo quy trình của tạp chí.
- Mọi đồng tác giả phải đọc và đồng ý bản cuối trước khi nộp.`,
    viDu: [
      { nganh: 'qtkd', text: 'Nhóm 4 người: thống nhất bằng email trước khi viết — người thiết kế và phân tích chính là tác giả thứ nhất, trưởng nhóm là tác giả liên hệ; người hỗ trợ nhập liệu ghi ở phần Cảm ơn.' }
    ],
    nguon: [
      { t: 'ICMJE. Defining the role of authors and contributors.', u: 'https://www.icmje.org/recommendations/browse/roles-and-responsibilities/defining-the-role-of-authors-and-contributors.html' },
      { t: 'CRediT – Contributor Roles Taxonomy.', u: 'https://credit.niso.org/' },
      { t: 'COPE – Authorship and contributorship.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['orcid-ten-tac-gia', 'khai-bao-ai']
  },
  {
    id: 'trung-lap-dao-van', nhom: 'dao-duc', nhan: 'Trùng lặp, đạo văn',
    hoi: 'Tỷ lệ trùng lặp (similarity) bao nhiêu là chấp nhận được? Tự đạo văn là gì?',
    tuKhoa: 'similarity trùng lặp đạo văn plagiarism tự đạo văn self-plagiarism text recycling iThenticate Turnitin tỷ lệ trùng lặp paraphrase tortured phrases',
    ngan: 'Không có ngưỡng chung; biên tập xem *nội dung* trùng ở đâu chứ không chỉ con số. Trùng ở phần phương pháp, định nghĩa chuẩn ít đáng lo hơn trùng ở kết quả, thảo luận. Dùng lại nguyên văn từ bài đã đăng của chính mình mà không trích dẫn là tự đạo văn (text recycling).',
    noiDung: `- Tạp chí dùng Crossref Similarity Check (iThenticate). Biên tập xem kỹ khi tổng tỷ lệ cao hoặc trùng nhiều với một nguồn duy nhất; mỗi tạp chí có cách xử lý riêng.
- Trước khi nộp: tự kiểm tra (nếu Trường có công cụ), viết lại phần trùng bằng lời của mình và trích dẫn nguồn.
- **Tự đạo văn**: dùng lại đoạn văn, bảng, hình từ bài đã đăng của mình mà không trích dẫn; đăng lại cùng kết quả (đăng trùng).
- **Dùng công cụ diễn đạt lại** để "lách" kiểm tra trùng lặp (tạo ra các cụm từ kỳ quặc – *tortured phrases*) bị coi là vi phạm.
- Trích nguyên văn phải để trong ngoặc kép và có số trang.`,
    viDu: [
      { nganh: 'kinh-te', text: 'Báo cáo trùng 28%, trong đó phần lớn ở mục định nghĩa biến và tài liệu tham khảo → chấp nhận được; nhưng trùng 10% với một bài của chính tác giả ở phần thảo luận → phải viết lại và trích dẫn.' }
    ],
    nguon: [
      { t: 'Crossref – Similarity Check.', u: 'https://www.crossref.org/services/similarity-check/' },
      { t: 'Text Recycling Research Project.', u: 'https://textrecycling.org/' },
      { t: 'Cabanac, G., Labbé, C., & Magazinov, A. (2021). Tortured phrases: A dubious writing style emerging in science. arXiv:2107.06751.', u: 'https://arxiv.org/abs/2107.06751' }
    ],
    lienQuan: ['khai-bao-ai', 'bai-da-dang', 'chia-nho-bai']
  },
  {
    id: 'chia-nho-bai', nhom: 'dao-duc', nhan: 'Chia nhỏ bài',
    hoi: 'Chia nhỏ một nghiên cứu thành nhiều bài (salami slicing) có được không?',
    tuKhoa: 'salami slicing chia nhỏ bài cắt lát nhiều bài từ một dữ liệu redundant publication',
    ngan: 'Không nên chia một nghiên cứu thành nhiều bài nhỏ chỉ để tăng số bài. Được viết nhiều bài từ cùng một bộ dữ liệu nếu mỗi bài trả lời câu hỏi nghiên cứu khác nhau, có đóng góp riêng và khai báo các bài liên quan.',
    noiDung: `Dấu hiệu "chia nhỏ" dễ bị phát hiện: cùng mẫu, cùng thời gian, cùng phương pháp; các giả thuyết lẽ ra nằm trong một mô hình bị tách ra; không trích dẫn các bài "anh em".

Cách làm minh bạch:
- Mỗi bài có câu hỏi, lý thuyết, biến phụ thuộc hoặc phương pháp khác biệt rõ.
- Nêu trong phần phương pháp và thư gửi biên tập rằng dữ liệu đã được dùng trong bài khác (trích dẫn), giải thích sự khác biệt.
- Nếu bài kia đang được xem xét, có thể gửi kèm để biên tập tham khảo.`,
    viDu: [
      { nganh: 'marketing', text: 'Một cuộc khảo sát 800 người tiêu dùng: bài 1 về ý định mua sản phẩm xanh, bài 2 về hành vi tẩy chay thương hiệu — hai câu hỏi khác nhau, khai báo dữ liệu dùng chung.' }
    ],
    nguon: [
      { t: 'COPE – Redundant (duplicate) publication.', u: 'https://publicationethics.org/' },
      { t: 'ICMJE. Recommendations… (mục Overlapping Publications).', u: 'https://www.icmje.org/recommendations/' }
    ],
    lienQuan: ['bai-da-dang', 'trung-lap-dao-van']
  },
  {
    id: 'orcid-ten-tac-gia', nhom: 'dao-duc', nhan: 'ORCID, tên đơn vị',
    hoi: 'ORCID là gì? Ghi tên tác giả người Việt và tên Trường thế nào cho thống nhất?',
    tuKhoa: 'ORCID tên tác giả họ tên tiếng Anh affiliation tên đơn vị tên trường tiếng Anh Scopus author ID hồ sơ tác giả Google Scholar',
    ngan: 'ORCID là mã định danh tác giả miễn phí, giúp phân biệt người trùng tên và liên kết mọi công bố. Nên đăng ký ORCID, dùng một cách viết tên nhất quán, và ghi tên Trường bằng tiếng Anh đúng như Trường quy định trong mọi bài.',
    noiDung: `- Đăng ký tại orcid.org (khoảng 5 phút), liên kết với Scopus, Web of Science (ResearcherID); khai ORCID khi nộp bài.
- **Tên tác giả**: chọn một dạng và dùng lâu dài, ví dụ *Van An Nguyen* hoặc *An Van Nguyen*; khai đúng "given name" và "family name" trên hệ thống nộp bài để không bị viết thành "Nguyen V." hay "An N. V.".
- **Tên đơn vị (affiliation)**: ghi khoa, tên Trường bằng tiếng Anh theo quy định của Trường, thành phố, quốc gia; dùng thống nhất để Scopus gộp đúng hồ sơ của Trường. Ghi đúng tên Trường thường là điều kiện để bài được tính và được xét hỗ trợ.
- Kiểm tra định kỳ hồ sơ tác giả trên Scopus; nếu bị tách thành nhiều hồ sơ, gửi yêu cầu gộp cho Scopus.`,
    viDu: [
      { nganh: 'luat', text: 'Một giảng viên có 3 hồ sơ Scopus vì lúc ghi "Nguyen Van A", lúc "A. V. Nguyen", lúc thiếu tên Trường → gửi yêu cầu gộp và thống nhất cách ghi cho các bài sau.' }
    ],
    nguon: [
      { t: 'ORCID.', u: 'https://orcid.org/' }
    ],
    lienQuan: ['tieu-chuan-tac-gia', 'ten-bai-tu-khoa', 'chi-tieu-cong-bo'],
    huongDan: ['b6-sau-khi-dang']
  },
  {
    id: 'dinh-chinh-rut-bai', nhom: 'dao-duc', nhan: 'Đính chính, rút bài',
    hoi: 'Đính chính (corrigendum, erratum) và rút bài (retraction) khác nhau thế nào?',
    tuKhoa: 'corrigendum erratum correction đính chính retraction rút bài bài bị rút expression of concern sửa lỗi sau khi đăng',
    ngan: 'Đính chính dùng khi bài có lỗi không làm thay đổi kết luận (sai tên tác giả, lỗi trong bảng). Rút bài khi kết quả không còn đáng tin (lỗi nghiêm trọng, đạo văn, dữ liệu sai, đăng trùng). Phát hiện lỗi sau khi đăng, tác giả nên chủ động liên hệ biên tập.',
    noiDung: `- **Corrigendum**: lỗi do tác giả; **Erratum**: lỗi do nhà xuất bản (nhiều nơi gọi chung là "Correction").
- **Expression of concern**: tạp chí cảnh báo người đọc trong khi đang xem xét.
- **Retraction**: bài vẫn hiển thị nhưng được đánh dấu "RETRACTED" kèm thông báo lý do; ảnh hưởng uy tín tác giả và đơn vị. Rút bài do lỗi trung thực, tác giả tự báo, được nhìn nhận khác với rút bài do vi phạm.
- Tra cứu bài bị rút: Retraction Watch Database; Zotero cảnh báo khi tài liệu trong thư viện bị rút.`,
    viDu: [
      { nganh: 'cntt', text: 'Phát hiện lỗi mã nguồn làm sai một bảng phụ nhưng kết luận không đổi → đề nghị đính chính; nếu kết luận đổi → trao đổi với biên tập về việc rút bài.' }
    ],
    nguon: [
      { t: 'COPE – Retraction guidelines.', u: 'https://publicationethics.org/' },
      { t: 'Retraction Watch Database.', u: 'https://retractiondatabase.org/' }
    ],
    lienQuan: ['trung-lap-dao-van', 'trich-dan']
  },

  /* ===================== QUY ĐỊNH CỦA TRƯỜNG ===================== */
  {
    id: 'chi-tieu-cong-bo', nhom: 'truong', nhan: 'Chỉ tiêu công bố',
    hoi: 'Trường yêu cầu mỗi giảng viên công bố bao nhiêu bài mỗi năm?',
    tuKhoa: 'chỉ tiêu công bố bao nhiêu bài mỗi năm định mức nghiên cứu 0,6 bài 0,3 bài thông báo 648 yêu cầu giảng viên chuẩn cơ sở giáo dục đại học thông tư 83',
    ngan: 'Năm học 2026–2027, bình quân mỗi giảng viên toàn thời gian có ít nhất 0,6 bài báo khoa học/năm, trong đó ít nhất 0,3 bài/năm thuộc danh mục Web of Science hoặc Scopus (Thông báo số 648/TB-ĐHTĐ ngày 10/9/2026).',
    noiDung: `- Đây là chỉ tiêu *bình quân*; cách tính cho từng cá nhân, cách tính bài có nhiều đồng tác giả, năm tính bài theo văn bản hướng dẫn của Trường.
- Chuẩn cơ sở giáo dục đại học ban hành kèm Thông tư số 83/2026/TT-BGDĐT ngày 30/9/2026 của Bộ Giáo dục và Đào tạo quy định mức tối thiểu về sản phẩm nghiên cứu trên mỗi giảng viên, trong đó có bài báo thuộc danh mục Web of Science hoặc Scopus.
- Bài cần ghi đúng tên đơn vị Trường Đại học Thành Đông để được tính.

Xem đầy đủ tại mục **Quy định của Trường** và văn bản gốc.`,
    viDu: [],
    nguon: [
      { t: 'Thông báo số 648/TB-ĐHTĐ ngày 10/9/2026 của Trường Đại học Thành Đông.' },
      { t: 'Thông tư số 83/2026/TT-BGDĐT ngày 30/9/2026 của Bộ Giáo dục và Đào tạo (Chuẩn cơ sở giáo dục đại học).' }
    ],
    lienQuan: ['danh-muc-tap-chi-truong', 'ho-tro-kinh-phi', 'orcid-ten-tac-gia'],
    huongDan: ['quy-dinh-cong-bo']
  },
  {
    id: 'danh-muc-tap-chi-truong', nhom: 'truong', nhan: 'Danh mục của Trường',
    hoi: 'Tạp chí nào được Trường khuyến khích, không khuyến khích công bố?',
    tuKhoa: 'tạp chí khuyến khích không khuyến khích danh mục tạp chí của trường thông báo 735 tạp chí bị cấm tạp chí được hỗ trợ',
    ngan: 'Danh mục tạp chí khuyến khích và không khuyến khích công bố được quy định tại Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026. Cẩm nang tự gắn nhãn các tạp chí thuộc danh mục khi bạn tìm tạp chí; luôn đối chiếu văn bản gốc trước khi nộp bài.',
    noiDung: `- Mở mục **Quy định của Trường** để xem danh mục đã nhập vào cẩm nang (nếu có) và ngày cập nhật.
- Trong bảng kết quả Tìm tạp chí, tạp chí thuộc danh mục được gắn nhãn *Trường khuyến khích* hoặc *Trường không khuyến khích*.
- Tạp chí không có trong danh mục chưa có nghĩa là được hay không được hỗ trợ — xem điều kiện xét hỗ trợ trong Thông báo 735 và Quy chế chi tiêu nội bộ.
- Nếu băn khoăn, hỏi đơn vị quản lý khoa học của Trường *trước khi* nộp bài và đóng phí.`,
    viDu: [],
    nguon: [
      { t: 'Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026 của Trường Đại học Thành Đông về danh mục tạp chí khuyến khích, không khuyến khích công bố và quy định xét hỗ trợ kinh phí.' }
    ],
    lienQuan: ['ho-tro-kinh-phi', 'chi-tieu-cong-bo', 'tap-chi-san-moi'],
    huongDan: ['quy-dinh-cong-bo']
  },
  {
    id: 'ho-tro-kinh-phi', nhom: 'truong', nhan: 'Hỗ trợ kinh phí',
    hoi: 'Muốn được Trường hỗ trợ kinh phí công bố cần làm gì?',
    tuKhoa: 'hỗ trợ kinh phí thưởng bài báo khen thưởng hồ sơ đề nghị hỗ trợ kê khai bài báo quy chế chi tiêu nội bộ minh chứng',
    ngan: 'Điều kiện và mức hỗ trợ theo Quy chế chi tiêu nội bộ và Thông báo số 735/TB-ĐHTĐ. Sau khi bài được đăng, kê khai bài báo trên Cổng hỗ trợ nghiên cứu của Trường kèm minh chứng để được xét.',
    noiDung: `Chuẩn bị minh chứng ngay từ khi nộp bài (thường gồm):
- Bản PDF bài báo đã đăng (có DOI) và trang thông tin của tạp chí.
- Minh chứng chỉ mục, hạng tại thời điểm đăng (ảnh chụp Scopus/SCImago, Master Journal List có ngày tra).
- Thư chấp nhận đăng; hóa đơn, chứng từ phí đăng (nếu đề nghị hỗ trợ phí).
- Thông tin đồng tác giả, tỷ lệ đóng góp (nếu quy định yêu cầu).

Thành phần hồ sơ cụ thể theo văn bản hiện hành của Trường. Kê khai tại mục **Kê khai bài báo** trên Cổng hỗ trợ và quản lý nghiên cứu.`,
    viDu: [],
    nguon: [
      { t: 'Quy chế chi tiêu nội bộ của Trường Đại học Thành Đông.' },
      { t: 'Thông báo số 735/TB-ĐHTĐ ngày 09/10/2026 của Trường Đại học Thành Đông.' }
    ],
    lienQuan: ['danh-muc-tap-chi-truong', 'chi-tieu-cong-bo', 'apc-truy-cap-mo'],
    huongDan: ['ho-so-ho-tro']
  }
]);
