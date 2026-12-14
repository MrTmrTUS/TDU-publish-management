/*
 * HỎI ĐÁP (phần 1): ý tưởng – lý thuyết, phương pháp, viết bài.
 * Mỗi mục: id, nhom, hoi (câu hỏi), nhan (nhãn ngắn), tuKhoa (từ khóa tìm kiếm, cả tiếng Anh),
 * ngan (trả lời ngắn), noiDung (giải thích, Markdown), viDu (ví dụ theo ngành – mã ngành trong nganh.js),
 * nguon (tài liệu tham khảo), lienQuan (mã câu hỏi liên quan), huongDan (mã bài hướng dẫn liên quan).
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.nhomHoiDap = [
  { id: 'y-tuong', ten: 'Ý tưởng, lý thuyết và mô hình' },
  { id: 'phuong-phap', ten: 'Phương pháp và phân tích dữ liệu' },
  { id: 'viet-bai', ten: 'Viết bài' },
  { id: 'tap-chi', ten: 'Chọn tạp chí và chỉ mục' },
  { id: 'nop-bai', ten: 'Nộp bài và phản biện' },
  { id: 'dao-duc', ten: 'Tác giả và đạo đức công bố' },
  { id: 'truong', ten: 'Quy định của Trường' }
];

CN.data.hoiDap = (CN.data.hoiDap || []).concat([
  /* ===================== Ý TƯỞNG, LÝ THUYẾT ===================== */
  {
    id: 'ly-thuyet-khung-khai-niem', nhom: 'y-tuong', nhan: 'Theory và conceptual framework',
    hoi: 'Theory (lý thuyết) và conceptual framework (khung khái niệm) khác nhau thế nào?',
    tuKhoa: 'theory conceptual conceptual framework theoretical framework lý thuyết khung lý thuyết khung khái niệm mô hình nghiên cứu research model khác nhau',
    ngan: '**Theory (lý thuyết)** giải thích vì sao một hiện tượng xảy ra. Ví dụ: Thuyết hành vi dự định. **Conceptual framework (khung khái niệm)** là sơ đồ tác giả lập cho nghiên cứu của mình: gồm khái niệm nào, quan hệ ra sao, dựa trên lý thuyết nào.',
    noiDung: `Ba thuật ngữ hay bị dùng lẫn:

- **Theory – lý thuyết**: hệ thống khái niệm và mệnh đề giải thích *vì sao* các hiện tượng liên quan với nhau. Lý thuyết có trước nghiên cứu của bạn, đã được nhiều người kiểm chứng. Ví dụ: Thuyết hành vi dự định (TPB), Lý thuyết đại diện (Agency theory), Mô hình chấp nhận công nghệ (TAM).
- **Theoretical framework – khung lý thuyết**: phần bài báo trình bày lý thuyết (hoặc vài lý thuyết) được chọn làm nền và lý do chọn.
- **Conceptual framework – khung khái niệm**: sơ đồ *của riêng nghiên cứu này*, gồm các khái niệm (biến), chiều quan hệ giữa chúng và các giả thuyết. Khung khái niệm được suy ra từ lý thuyết nền và các nghiên cứu trước.

Cách phân biệt nhanh: nếu bỏ bài của bạn đi mà khái niệm vẫn tồn tại và được nhiều người dùng, đó là *lý thuyết*. Nếu sơ đồ chỉ có trong bài của bạn, đó là *khung khái niệm* (nhiều bài gọi là *research model*).

> Lỗi phản biện hay nêu: chỉ vẽ mô hình mà không giải thích vì sao các biến có quan hệ; hoặc liệt kê nhiều lý thuyết nhưng không dùng lý thuyết nào để lập luận cho giả thuyết.`,
    viDu: [
      { nganh: 'marketing', text: 'Lý thuyết: Thuyết hành vi dự định (TPB). Khung khái niệm: Thái độ, Chuẩn chủ quan, Nhận thức kiểm soát hành vi và Hiểu biết về môi trường → Ý định mua sản phẩm xanh của sinh viên.' },
      { nganh: 'ke-toan', text: 'Lý thuyết: Lý thuyết hợp pháp (Legitimacy theory) giải thích vì sao doanh nghiệp công bố thông tin môi trường. Khung khái niệm: Áp lực của các bên liên quan → Mức độ công bố thông tin ESG → Giá trị doanh nghiệp; biến kiểm soát: quy mô, đòn bẩy.' },
      { nganh: 'nhan-luc', text: 'Lý thuyết: Lý thuyết trao đổi xã hội. Khung khái niệm: Hỗ trợ của tổ chức → Gắn kết công việc → Ý định nghỉ việc.' }
    ],
    nguon: [
      { t: 'Varpio, L., Paradis, E., Uijtdehaage, S., & Young, M. (2020). The distinctions between theory, theoretical framework, and conceptual framework. Academic Medicine, 95(7), 989–994.', u: 'https://doi.org/10.1097/ACM.0000000000003075' },
      { t: 'Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495.', u: 'https://doi.org/10.5465/amr.1989.4308371' },
      { t: 'Ajzen, I. (1991). The theory of planned behavior. Organizational Behavior and Human Decision Processes, 50(2), 179–211.', u: 'https://doi.org/10.1016/0749-5978(91)90020-T' }
    ],
    lienQuan: ['khoang-trong-nghien-cuu', 'phat-trien-gia-thuyet', 'chon-ly-thuyet-nen', 'dong-gop-ly-thuyet']
  },
  {
    id: 'khoang-trong-nghien-cuu', nhom: 'y-tuong', nhan: 'Research gap',
    hoi: 'Khoảng trống nghiên cứu (research gap) là gì? Tìm thế nào?',
    tuKhoa: 'research gap khoảng trống nghiên cứu tìm khoảng trống gap spotting problematization điểm mới tính mới chưa ai nghiên cứu',
    ngan: 'Research gap là điều các nghiên cứu trước chưa trả lời được hoặc trả lời chưa thống nhất, và câu trả lời có ý nghĩa với lý thuyết hoặc thực tiễn. "Chưa ai nghiên cứu ở Việt Nam" thường chưa đủ là một khoảng trống.',
    noiDung: `Các dạng khoảng trống thường gặp:

1. **Kết quả mâu thuẫn**: các nghiên cứu trước cho kết quả trái chiều (tác động dương, âm, không có ý nghĩa) → cần giải thích vì sao, ví dụ bằng biến điều tiết.
2. **Cơ chế chưa rõ**: đã biết X ảnh hưởng Y nhưng chưa rõ *qua đâu* (biến trung gian) hoặc *khi nào* (biến điều tiết).
3. **Bối cảnh làm thay đổi lý thuyết**: đặc điểm thể chế, văn hóa, thị trường khiến giả định của lý thuyết không còn đúng. Bối cảnh mới chỉ là khoảng trống khi bạn chỉ ra được *vì sao* kết quả có thể khác.
4. **Phương pháp, dữ liệu**: nghiên cứu trước dùng mẫu nhỏ, dữ liệu chéo, chưa xử lý nội sinh; nay có dữ liệu bảng, dữ liệu mới.
5. **Hiện tượng mới**: AI tạo sinh, báo cáo bền vững bắt buộc, thanh toán số… chưa có đủ bằng chứng.

Cách tìm: đọc 30–50 bài gần nhất trên các tạp chí tốt trong 3–5 năm; ghi vào bảng tổng hợp (tác giả, bối cảnh, lý thuyết, phương pháp, kết quả, hạn chế). Mục *Limitations and future research* của các bài này và các bài tổng quan hệ thống gần đây (mục *research agenda*) là nguồn gợi ý trực tiếp. Dùng mục **Xu hướng nghiên cứu** của cẩm nang để xem chủ đề nào đang tăng nhanh.

> Khi viết, nêu khoảng trống trong 2–3 câu ở phần Mở đầu, có trích dẫn, rồi nói rõ bài của bạn lấp khoảng trống đó thế nào.`,
    viDu: [
      { nganh: 'tai-chinh', text: 'Các nghiên cứu về tác động của fintech đến lợi nhuận ngân hàng cho kết quả trái chiều → khoảng trống: vai trò điều tiết của quy mô ngân hàng hoặc mức độ cạnh tranh.' },
      { nganh: 'du-lich', text: 'Đã có nhiều nghiên cứu về ý định quay lại điểm đến, nhưng ít nghiên cứu về du lịch nông thôn gắn với sản phẩm đặc trưng địa phương → cần chỉ ra vì sao đặc điểm này làm cơ chế khác đi.' },
      { nganh: 'ke-toan', text: 'AI trong kiểm toán tăng nhanh (xem mục Xu hướng), nhưng bằng chứng ở công ty kiểm toán quy mô nhỏ còn ít → khoảng trống về điều kiện áp dụng.' }
    ],
    nguon: [
      { t: 'Sandberg, J., & Alvesson, M. (2011). Ways of constructing research questions: Gap-spotting or problematization? Organization, 18(1), 23–44.', u: 'https://doi.org/10.1177/1350508410372151' },
      { t: 'Webster, J., & Watson, R. T. (2002). Analyzing the past to prepare for the future: Writing a literature review. MIS Quarterly, 26(2), xiii–xxiii.' },
      { t: 'Snyder, H. (2019). Literature review as a research methodology: An overview and guidelines. Journal of Business Research, 104, 333–339.', u: 'https://doi.org/10.1016/j.jbusres.2019.07.039' }
    ],
    lienQuan: ['ly-thuyet-khung-khai-niem', 'dong-gop-ly-thuyet', 'viet-mo-dau', 'tong-quan-he-thong'],
    huongDan: ['tim-tai-lieu']
  },
  {
    id: 'dong-gop-ly-thuyet', nhom: 'y-tuong', nhan: 'Theoretical contribution',
    hoi: 'Đóng góp lý thuyết (theoretical contribution) là gì? Viết thế nào cho thuyết phục?',
    tuKhoa: 'theoretical contribution đóng góp lý thuyết đóng góp mới theoretical implications hàm ý lý thuyết novelty tính mới',
    ngan: 'Đóng góp lý thuyết là điều bài báo làm thay đổi hoặc bổ sung cho hiểu biết hiện có: thêm khái niệm hay quan hệ mới, giải thích cơ chế, chỉ ra điều kiện áp dụng của lý thuyết. Kiểm định lại một mô hình quen thuộc ở Việt Nam thường chỉ là đóng góp nhỏ.',
    noiDung: `Theo Whetten (1989), một lý thuyết trả lời bốn câu hỏi: **What** (khái niệm nào), **How** (quan hệ thế nào), **Why** (vì sao – cơ chế), **Who/Where/When** (áp dụng cho ai, ở đâu, khi nào). Bài báo có đóng góp lý thuyết khi thay đổi được một trong các câu trả lời đó, đặc biệt là *Why*.

Các mức đóng góp (từ thấp đến cao):
- Kiểm định lại mô hình có sẵn ở bối cảnh mới — cần lập luận vì sao bối cảnh làm thay đổi kết quả.
- Thêm biến trung gian, biến điều tiết có cơ sở lý thuyết để giải thích *cơ chế* hoặc *điều kiện*.
- Kết hợp hai lý thuyết để giải thích hiện tượng mà một lý thuyết không giải thích được.
- Đề xuất khái niệm, thang đo, mô hình mới.

Cách viết: có tiểu mục riêng *Theoretical contributions* (hoặc *Theoretical implications*) trong phần Thảo luận; mỗi đóng góp một đoạn: hiểu biết trước đây → bài này cho thấy điều gì khác → ý nghĩa với lý thuyết. Tránh câu chung chung như "bài báo bổ sung vào tài liệu hiện có".`,
    viDu: [
      { nganh: 'ke-toan', text: 'Thay vì chỉ kiểm định "quản trị công ty → chất lượng báo cáo tài chính", bài chỉ ra sở hữu nhà nước làm yếu vai trò giám sát của thành viên HĐQT độc lập — điều kiện áp dụng của lý thuyết đại diện.' },
      { nganh: 'qtkd', text: 'Kết hợp lý thuyết nguồn lực (RBV) và năng lực động để giải thích vì sao chuyển đổi số chỉ cải thiện kết quả ở doanh nghiệp có năng lực hấp thụ cao.' }
    ],
    nguon: [
      { t: 'Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495.', u: 'https://doi.org/10.5465/amr.1989.4308371' },
      { t: 'Corley, K. G., & Gioia, D. A. (2011). Building theory about theory building: What constitutes a theoretical contribution? Academy of Management Review, 36(1), 12–32.', u: 'https://doi.org/10.5465/amr.2009.0486' }
    ],
    lienQuan: ['khoang-trong-nghien-cuu', 'ly-thuyet-khung-khai-niem', 'thao-luan-ket-luan']
  },
  {
    id: 'phat-trien-gia-thuyet', nhom: 'y-tuong', nhan: 'Hypothesis',
    hoi: 'Phát triển giả thuyết (hypothesis development) viết thế nào?',
    tuKhoa: 'hypothesis hypotheses development giả thuyết phát triển giả thuyết lập luận giả thuyết viết giả thuyết',
    ngan: 'Mỗi giả thuyết cần một đoạn lập luận: dựa vào lý thuyết nào, cơ chế ra sao, bằng chứng thực nghiệm trước đây thế nào, rồi mới phát biểu giả thuyết. Không chỉ liệt kê "tác giả A, B, C tìm thấy X ảnh hưởng Y".',
    noiDung: `Cấu trúc gợi ý cho mỗi giả thuyết (1–3 đoạn):

1. **Lập luận lý thuyết**: theo lý thuyết nền, vì sao X dẫn tới Y (cơ chế).
2. **Bằng chứng thực nghiệm**: các nghiên cứu trước tìm thấy gì; nếu kết quả trái chiều, giải thích vì sao bạn kỳ vọng chiều tác động như vậy trong bối cảnh của bạn.
3. **Phát biểu giả thuyết** rõ chiều tác động, ví dụ: *H1: Mức độ công bố thông tin ESG có tác động dương đến giá trị doanh nghiệp.*

Lưu ý:
- Giả thuyết phải kiểm định được bằng dữ liệu và phương pháp của bạn.
- Với biến trung gian, điều tiết: cần lập luận riêng cho *vai trò trung gian/điều tiết*, không chỉ cho từng quan hệ trực tiếp.
- Nếu lý thuyết cho phép dự đoán chiều tác động, tránh viết "X có ảnh hưởng đến Y".
- Nghiên cứu định tính thường dùng *câu hỏi nghiên cứu* thay cho giả thuyết; bài khái niệm dùng *mệnh đề* (propositions).`,
    viDu: [
      { nganh: 'marketing', text: 'H2: Chuẩn chủ quan có tác động dương đến ý định mua sản phẩm xanh — lập luận theo TPB: người tiêu dùng trẻ chịu ảnh hưởng của người thân, bạn bè; dẫn bằng chứng từ các nghiên cứu ở châu Á.' },
      { nganh: 'tai-chinh', text: 'H3: Quy mô ngân hàng làm yếu tác động dương của fintech đến hiệu quả ngân hàng — lập luận: ngân hàng lớn đã có hạ tầng số nên lợi ích tăng thêm thấp hơn.' }
    ],
    nguon: [
      { t: 'Whetten, D. A. (1989). What constitutes a theoretical contribution? Academy of Management Review, 14(4), 490–495.', u: 'https://doi.org/10.5465/amr.1989.4308371' },
      { t: 'Ajzen, I. (1991). The theory of planned behavior. Organizational Behavior and Human Decision Processes, 50(2), 179–211.', u: 'https://doi.org/10.1016/0749-5978(91)90020-T' }
    ],
    lienQuan: ['ly-thuyet-khung-khai-niem', 'bien-trung-gian-dieu-tiet', 'chon-ly-thuyet-nen']
  },
  {
    id: 'chon-ly-thuyet-nen', nhom: 'y-tuong', nhan: 'Lý thuyết nền',
    hoi: 'Chọn lý thuyết nền (underpinning theory) thế nào? Có cần dùng nhiều lý thuyết không?',
    tuKhoa: 'underpinning theory lý thuyết nền chọn lý thuyết agency theory legitimacy stakeholder resource based view TPB TAM UTAUT social exchange lý thuyết đại diện lý thuyết hợp pháp các bên liên quan',
    ngan: 'Chọn lý thuyết giải thích được cơ chế của các quan hệ trong mô hình và được dùng nhiều trên tạp chí bạn nhắm tới. Một lý thuyết chính, dùng nhất quán trong lập luận, tốt hơn liệt kê nhiều lý thuyết mà không dùng.',
    noiDung: `Cách chọn:
1. Xem 10–20 bài gần nhất cùng chủ đề trên tạp chí mục tiêu: họ dùng lý thuyết nào, dùng thế nào.
2. Chọn lý thuyết có *giả định* khớp với hiện tượng của bạn.
3. Dùng lý thuyết đó trong lập luận từng giả thuyết và khi thảo luận kết quả.

Một số lý thuyết hay dùng trong kinh tế – quản trị:

| Lý thuyết | Giải thích điều gì | Hay dùng trong |
|---|---|---|
| Lý thuyết đại diện (Agency theory) | Xung đột lợi ích giữa chủ sở hữu và người quản lý | Quản trị công ty, kế toán, tài chính |
| Lý thuyết hợp pháp (Legitimacy theory) | Doanh nghiệp hành động để được xã hội chấp nhận | Công bố thông tin ESG, CSR |
| Lý thuyết các bên liên quan (Stakeholder theory) | Doanh nghiệp đáp ứng kỳ vọng của nhiều bên | CSR, ESG, quản trị |
| Lý thuyết nguồn lực (RBV) | Nguồn lực quý, hiếm, khó bắt chước tạo lợi thế cạnh tranh | Chiến lược, đổi mới |
| Thuyết hành vi dự định (TPB) | Thái độ, chuẩn chủ quan, nhận thức kiểm soát → ý định | Hành vi tiêu dùng, khởi nghiệp, du lịch |
| TAM, UTAUT | Nhận thức hữu ích, dễ sử dụng… → chấp nhận công nghệ | Thương mại điện tử, ngân hàng số, giáo dục |
| Lý thuyết trao đổi xã hội | Quan hệ có đi có lại giữa người lao động và tổ chức | Quản trị nhân lực |

Dùng hai lý thuyết khi mỗi lý thuyết giải thích một phần khác nhau của mô hình; nói rõ phần nào dựa vào lý thuyết nào.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Tác động của sở hữu nước ngoài đến chất lượng báo cáo tài chính: Lý thuyết đại diện (vai trò giám sát) kết hợp Lý thuyết tín hiệu.' },
      { nganh: 'du-lich', text: 'Ý định quay lại điểm đến: TPB hoặc mô hình Kích thích – Chủ thể – Phản ứng (S-O-R).' },
      { nganh: 'tmdt', text: 'Ý định dùng ví điện tử: UTAUT2, bổ sung niềm tin và rủi ro cảm nhận.' }
    ],
    nguon: [
      { t: 'Jensen, M. C., & Meckling, W. H. (1976). Theory of the firm: Managerial behavior, agency costs and ownership structure. Journal of Financial Economics, 3(4), 305–360.', u: 'https://doi.org/10.1016/0304-405X(76)90026-X' },
      { t: 'Suchman, M. C. (1995). Managing legitimacy: Strategic and institutional approaches. Academy of Management Review, 20(3), 571–610.', u: 'https://doi.org/10.5465/amr.1995.9508080331' },
      { t: 'Barney, J. (1991). Firm resources and sustained competitive advantage. Journal of Management, 17(1), 99–120.', u: 'https://doi.org/10.1177/014920639101700108' },
      { t: 'Davis, F. D. (1989). Perceived usefulness, perceived ease of use, and user acceptance of information technology. MIS Quarterly, 13(3), 319–340.', u: 'https://doi.org/10.2307/249008' },
      { t: 'Venkatesh, V., Morris, M. G., Davis, G. B., & Davis, F. D. (2003). User acceptance of information technology: Toward a unified view. MIS Quarterly, 27(3), 425–478.', u: 'https://doi.org/10.2307/30036540' }
    ],
    lienQuan: ['ly-thuyet-khung-khai-niem', 'phat-trien-gia-thuyet', 'dong-gop-ly-thuyet']
  },
  {
    id: 'bien-trung-gian-dieu-tiet', nhom: 'y-tuong', nhan: 'Mediator và moderator',
    hoi: 'Biến trung gian (mediator) và biến điều tiết (moderator) khác nhau thế nào?',
    tuKhoa: 'mediator moderator mediation moderation biến trung gian biến điều tiết tác động gián tiếp indirect effect interaction tương tác PROCESS Hayes Baron Kenny',
    ngan: '**Biến trung gian** trả lời câu hỏi *X tác động đến Y qua con đường nào* (X → M → Y). **Biến điều tiết** trả lời *tác động của X đến Y mạnh hay yếu tùy điều kiện nào* (W làm thay đổi độ lớn hoặc chiều của X → Y).',
    noiDung: `- **Trung gian (mediation)**: X → M → Y. Kiểm định bằng tác động gián tiếp (indirect effect) với khoảng tin cậy bootstrap; hiện không còn khuyến nghị chỉ dựa vào các bước của Baron & Kenny (1986).
- **Điều tiết (moderation)**: tác động của X lên Y phụ thuộc W. Kiểm định bằng biến tương tác X×W (hồi quy) hoặc phân tích đa nhóm (PLS-SEM, CB-SEM); nên vẽ đồ thị độ dốc đơn (simple slope).
- **Trung gian có điều kiện (moderated mediation)**: tác động gián tiếp thay đổi theo W — dùng PROCESS (Hayes) hoặc PLS-SEM.

Mỗi vai trò trung gian/điều tiết cần lập luận lý thuyết riêng. Không thêm biến điều tiết chỉ vì "có dữ liệu".`,
    viDu: [
      { nganh: 'nhan-luc', text: 'Trung gian: Lãnh đạo phục vụ → Gắn kết công việc → Kết quả công việc.' },
      { nganh: 'marketing', text: 'Điều tiết: Hiểu biết về môi trường làm mạnh thêm quan hệ giữa thái độ và ý định mua sản phẩm xanh.' },
      { nganh: 'tai-chinh', text: 'Điều tiết: tác động của fintech đến lợi nhuận yếu hơn ở ngân hàng quy mô lớn (biến tương tác Fintech × Quy mô).' }
    ],
    nguon: [
      { t: 'Baron, R. M., & Kenny, D. A. (1986). The moderator–mediator variable distinction in social psychological research. Journal of Personality and Social Psychology, 51(6), 1173–1182.', u: 'https://doi.org/10.1037/0022-3514.51.6.1173' },
      { t: 'Zhao, X., Lynch, J. G., & Chen, Q. (2010). Reconsidering Baron and Kenny: Myths and truths about mediation analysis. Journal of Consumer Research, 37(2), 197–206.', u: 'https://doi.org/10.1086/651257' },
      { t: 'Hayes, A. F. (2022). Introduction to mediation, moderation, and conditional process analysis (3rd ed.). Guilford Press.' }
    ],
    lienQuan: ['phat-trien-gia-thuyet', 'pls-hay-cb-sem']
  },

  /* ===================== PHƯƠNG PHÁP ===================== */
  {
    id: 'co-mau', nhom: 'phuong-phap', nhan: 'Cỡ mẫu',
    hoi: 'Cỡ mẫu khảo sát bao nhiêu là đủ (hồi quy, PLS-SEM, CB-SEM)?',
    tuKhoa: 'sample size cỡ mẫu bao nhiêu mẫu số phiếu khảo sát G*Power power analysis inverse square root quy tắc 10 lần 5 lần biến quan sát',
    ngan: 'Không có một con số chung. Nên tính cỡ mẫu tối thiểu bằng phân tích công suất (power analysis, ví dụ G*Power) hoặc phương pháp căn bậc hai nghịch đảo cho PLS-SEM, rồi giải thích cách chọn mẫu. Quy tắc "gấp 5 hoặc 10 lần số biến quan sát" chỉ nên dùng để tham khảo.',
    noiDung: `- **Hồi quy, PLS-SEM**: dùng G*Power theo số biến độc lập nhiều nhất cùng trỏ vào một biến phụ thuộc, mức ý nghĩa 5%, công suất 80%, cỡ hiệu ứng dự kiến. Ví dụ: 5 biến độc lập, cỡ hiệu ứng trung bình (f² = 0,15) → tối thiểu 92 quan sát.
- **PLS-SEM, phương pháp căn bậc hai nghịch đảo** (Kock & Hadaya, 2018): nếu hệ số đường dẫn nhỏ nhất kỳ vọng khoảng 0,2 và mức ý nghĩa 5% thì cần khoảng 155 quan sát.
- **CB-SEM**: mô hình càng phức tạp, hệ số tải càng thấp, dữ liệu càng lệch chuẩn thì càng cần mẫu lớn; nhiều tạp chí kỳ vọng từ khoảng 200 quan sát trở lên.
- **Quy tắc kinh nghiệm** (5 hoặc 10 quan sát cho mỗi biến quan sát; "quy tắc 10 lần" trong PLS-SEM) bị phản biện nhiều; nếu dùng, nên kèm phân tích công suất.

Phản biện quan tâm đến *cách chọn mẫu* không kém cỡ mẫu: nêu tổng thể, cách tiếp cận người trả lời, thời gian thu, tỷ lệ phản hồi, kiểm tra sai lệch do không phản hồi (non-response bias) và sai lệch phương pháp chung.`,
    viDu: [
      { nganh: 'marketing', text: 'Mô hình có tối đa 5 mũi tên trỏ vào ý định mua → G*Power cho tối thiểu 92 quan sát; thu 350 phiếu hợp lệ để dự phòng và để phân tích đa nhóm.' },
      { nganh: 'du-lich', text: 'Khảo sát du khách tại điểm đến: nêu cách chọn thời điểm, địa điểm phát phiếu, số phiếu phát ra và thu về.' }
    ],
    nguon: [
      { t: 'Kock, N., & Hadaya, P. (2018). Minimum sample size estimation in PLS-SEM: The inverse square root and gamma-exponential methods. Information Systems Journal, 28(1), 227–261.', u: 'https://doi.org/10.1111/isj.12131' },
      { t: 'Faul, F., Erdfelder, E., Buchner, A., & Lang, A.-G. (2009). Statistical power analyses using G*Power 3.1. Behavior Research Methods, 41(4), 1149–1160.', u: 'https://doi.org/10.3758/BRM.41.4.1149' },
      { t: 'Hair, J. F., Hult, G. T. M., Ringle, C. M., & Sarstedt, M. (2022). A primer on partial least squares structural equation modeling (PLS-SEM) (3rd ed.). Sage.' }
    ],
    lienQuan: ['pls-hay-cb-sem', 'sai-lech-phuong-phap-chung', 'do-tin-cay-gia-tri']
  },
  {
    id: 'pls-hay-cb-sem', nhom: 'phuong-phap', nhan: 'PLS-SEM hay CB-SEM',
    hoi: 'Khi nào dùng PLS-SEM, khi nào dùng CB-SEM?',
    tuKhoa: 'PLS-SEM CB-SEM SmartPLS AMOS lavaan SEM mô hình cấu trúc tuyến tính chọn phương pháp formative reflective',
    ngan: 'CB-SEM (AMOS, lavaan…) phù hợp khi mục tiêu là kiểm định, xác nhận lý thuyết với thang đo kết quả (reflective) đã được kiểm chứng. PLS-SEM (SmartPLS…) phù hợp khi mục tiêu là dự báo, giải thích biến phụ thuộc, mô hình phức tạp hoặc có thang đo cấu tạo (formative).',
    noiDung: `| Tiêu chí | CB-SEM | PLS-SEM |
|---|---|---|
| Mục tiêu chính | Kiểm định, xác nhận lý thuyết | Dự báo, giải thích, mở rộng lý thuyết |
| Thang đo | Chủ yếu kết quả (reflective) | Cả kết quả và cấu tạo (formative) |
| Đánh giá mô hình | Chỉ số phù hợp (CFI, TLI, RMSEA, SRMR) | R², f², Q², PLSpredict; ít dựa vào chỉ số phù hợp tổng thể |
| Dữ liệu | Cần mẫu lớn hơn, giả định phân phối chặt hơn | Linh hoạt hơn, nhưng "mẫu nhỏ" không phải lý do đủ |

Nhiều phản biện không chấp nhận "dữ liệu không chuẩn, mẫu nhỏ" là lý do duy nhất để dùng PLS-SEM. Hãy nêu lý do theo *mục tiêu nghiên cứu* và *loại thang đo* (Hair và cộng sự, 2019).

Báo cáo đủ: mô hình đo lường (độ tin cậy, giá trị hội tụ, phân biệt), mô hình cấu trúc (hệ số, khoảng tin cậy bootstrap, R², f², Q² hoặc PLSpredict), đa cộng tuyến (VIF).`,
    viDu: [
      { nganh: 'tmdt', text: 'Mô hình UTAUT2 mở rộng giải thích ý định dùng ví điện tử, có biến cấu tạo "chất lượng hệ thống", mục tiêu dự báo → PLS-SEM.' },
      { nganh: 'nhan-luc', text: 'Kiểm định lại thang đo văn hóa tổ chức đã có, mô hình đơn giản, mẫu 450 → CB-SEM.' }
    ],
    nguon: [
      { t: 'Hair, J. F., Risher, J. J., Sarstedt, M., & Ringle, C. M. (2019). When to use and how to report the results of PLS-SEM. European Business Review, 31(1), 2–24.', u: 'https://doi.org/10.1108/EBR-11-2018-0203' },
      { t: 'Hair, J. F., Hult, G. T. M., Ringle, C. M., & Sarstedt, M. (2022). A primer on partial least squares structural equation modeling (PLS-SEM) (3rd ed.). Sage.' }
    ],
    lienQuan: ['co-mau', 'do-tin-cay-gia-tri', 'bien-trung-gian-dieu-tiet']
  },
  {
    id: 'do-tin-cay-gia-tri', nhom: 'phuong-phap', nhan: 'Độ tin cậy, giá trị thang đo',
    hoi: 'Cần báo cáo những chỉ số độ tin cậy và giá trị thang đo nào?',
    tuKhoa: 'reliability validity độ tin cậy giá trị hội tụ phân biệt Cronbach alpha CR composite reliability AVE HTMT Fornell Larcker hệ số tải outer loading EFA CFA KMO',
    ngan: 'Với thang đo kết quả (reflective): hệ số tải từ 0,708; Cronbach’s alpha và độ tin cậy tổng hợp (CR) từ 0,7; AVE từ 0,5; giá trị phân biệt nên dùng HTMT (dưới 0,85 hoặc 0,90) thay vì chỉ dùng tiêu chí Fornell–Larcker.',
    noiDung: `**Thang đo kết quả (reflective)**
- *Độ tin cậy nhất quán nội tại*: Cronbach’s alpha, CR (rho_c), rho_A; ngưỡng 0,70 (0,60 chấp nhận với nghiên cứu khám phá); trên 0,95 có thể do câu hỏi trùng lặp.
- *Giá trị hội tụ*: hệ số tải ngoài từ 0,708 (câu có hệ số 0,40–0,70 chỉ loại khi việc loại làm tăng CR, AVE); AVE từ 0,50.
- *Giá trị phân biệt*: HTMT dưới 0,85 (khái niệm khác nhau rõ) hoặc dưới 0,90 (khái niệm gần nhau), kèm khoảng tin cậy bootstrap. Tiêu chí Fornell–Larcker có thể nêu thêm nhưng không đủ một mình.

**Thang đo cấu tạo (formative)**: phân tích dư thừa (redundancy) để kiểm tra giá trị hội tụ, đa cộng tuyến (VIF dưới 3–5), ý nghĩa và độ lớn của trọng số.

**EFA** (nếu dùng): KMO, kiểm định Bartlett, phương sai trích, hệ số tải; với thang đo đã có, CFA hoặc đánh giá mô hình đo lường mới là bước chính.

Trình bày bằng bảng: khái niệm – biến quan sát – nguồn thang đo – hệ số tải – alpha – CR – AVE.`,
    viDu: [
      { nganh: 'nhan-luc', text: 'Thang đo gắn kết công việc UWES-9: báo cáo hệ số tải từng câu, alpha, CR, AVE; HTMT giữa gắn kết và hài lòng công việc là 0,78 (< 0,85).' }
    ],
    nguon: [
      { t: 'Fornell, C., & Larcker, D. F. (1981). Evaluating structural equation models with unobservable variables and measurement error. Journal of Marketing Research, 18(1), 39–50.', u: 'https://doi.org/10.1177/002224378101800104' },
      { t: 'Henseler, J., Ringle, C. M., & Sarstedt, M. (2015). A new criterion for assessing discriminant validity in variance-based structural equation modeling. Journal of the Academy of Marketing Science, 43(1), 115–135.', u: 'https://doi.org/10.1007/s11747-014-0403-8' },
      { t: 'Hair, J. F., Risher, J. J., Sarstedt, M., & Ringle, C. M. (2019). When to use and how to report the results of PLS-SEM. European Business Review, 31(1), 2–24.', u: 'https://doi.org/10.1108/EBR-11-2018-0203' }
    ],
    lienQuan: ['pls-hay-cb-sem', 'sai-lech-phuong-phap-chung', 'dich-thang-do']
  },
  {
    id: 'sai-lech-phuong-phap-chung', nhom: 'phuong-phap', nhan: 'Common method bias',
    hoi: 'Sai lệch phương pháp chung (common method bias) là gì? Xử lý thế nào?',
    tuKhoa: 'common method bias CMB CMV sai lệch phương pháp chung Harman single factor full collinearity VIF marker variable khảo sát một nguồn',
    ngan: 'Là sai lệch khi biến độc lập và biến phụ thuộc cùng đo bằng một bảng hỏi, cùng người trả lời, cùng thời điểm, làm quan hệ giữa các biến bị phóng đại. Cần phòng ngừa khi thiết kế khảo sát và kiểm tra bằng thống kê khi phân tích.',
    noiDung: `**Phòng ngừa khi thiết kế** (quan trọng nhất, theo Podsakoff và cộng sự, 2003):
- Lấy biến phụ thuộc từ nguồn khác (dữ liệu thứ cấp, người đánh giá khác) hoặc thu dữ liệu ở hai thời điểm.
- Bảo đảm ẩn danh, nói rõ không có câu trả lời đúng/sai; xáo trộn thứ tự câu hỏi; tránh câu gợi ý.
- Dùng định dạng thang đo khác nhau cho một số biến.

**Kiểm tra khi phân tích**:
- Kiểm định một nhân tố của Harman: dễ làm nhưng yếu; nhiều phản biện không chấp nhận nếu chỉ dùng cách này.
- Đa cộng tuyến toàn phần (full collinearity VIF ≤ 3,3) trong PLS-SEM (Kock, 2015).
- Biến đánh dấu (marker variable) hoặc nhân tố phương pháp không đo lường (ULMC) trong CB-SEM.

Trong bài, viết tiểu mục *Common method bias* nêu cả biện pháp phòng ngừa và kết quả kiểm tra.`,
    viDu: [
      { nganh: 'marketing', text: 'Khảo sát ý định mua và các tiền đề trên cùng một phiếu → nêu biện pháp ẩn danh, đảo thứ tự câu hỏi; báo cáo full collinearity VIF của mọi biến đều dưới 3,3.' }
    ],
    nguon: [
      { t: 'Podsakoff, P. M., MacKenzie, S. B., Lee, J.-Y., & Podsakoff, N. P. (2003). Common method biases in behavioral research. Journal of Applied Psychology, 88(5), 879–903.', u: 'https://doi.org/10.1037/0021-9010.88.5.879' },
      { t: 'Kock, N. (2015). Common method bias in PLS-SEM: A full collinearity assessment approach. International Journal of e-Collaboration, 11(4), 1–10.', u: 'https://doi.org/10.4018/ijec.2015100101' }
    ],
    lienQuan: ['co-mau', 'do-tin-cay-gia-tri', 'pls-hay-cb-sem']
  },
  {
    id: 'noi-sinh', nhom: 'phuong-phap', nhan: 'Endogeneity',
    hoi: 'Nội sinh (endogeneity) là gì? Vì sao phản biện hay yêu cầu xử lý?',
    tuKhoa: 'endogeneity nội sinh GMM system GMM biến công cụ instrumental variable 2SLS PSM DiD sai phân kép nhân quả ngược bỏ sót biến robustness',
    ngan: 'Nội sinh xảy ra khi biến giải thích tương quan với sai số của mô hình — do bỏ sót biến, quan hệ nhân quả hai chiều hoặc sai số đo lường — làm ước lượng bị chệch. Bài dùng dữ liệu thứ cấp (kế toán, tài chính, kinh tế) gần như luôn được hỏi về vấn đề này.',
    noiDung: `Nguồn gốc thường gặp:
- **Bỏ sót biến**: ví dụ năng lực nhà quản lý ảnh hưởng cả quản trị công ty và kết quả kinh doanh.
- **Nhân quả ngược**: doanh nghiệp làm ăn tốt mới công bố ESG nhiều, không chỉ ngược lại.
- **Sai lệch chọn mẫu** và **sai số đo lường**.

Cách xử lý (chọn theo nguồn gốc và giải thích vì sao phù hợp):
- Hiệu ứng cố định (doanh nghiệp, năm) cho biến bỏ sót không đổi theo thời gian.
- Biến trễ của biến giải thích (chỉ giảm nhẹ nhân quả ngược).
- Biến công cụ (IV/2SLS) — cần lập luận biến công cụ thỏa điều kiện liên quan và loại trừ.
- GMM hệ thống cho dữ liệu bảng động: báo cáo kiểm định AR(2), Hansen; số biến công cụ không vượt số nhóm.
- Ghép điểm xu hướng (PSM), sai phân kép (DiD) khi có cú sốc chính sách.

Nên có mục *Robustness and endogeneity tests* cho thấy kết quả chính không đổi khi xử lý nội sinh.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Công bố ESG và giá trị doanh nghiệp: hiệu ứng cố định, biến trễ một năm và GMM hệ thống; thêm PSM so sánh doanh nghiệp có và không lập báo cáo bền vững.' },
      { nganh: 'kinh-te', text: 'FDI và tăng trưởng cấp tỉnh: GMM hệ thống; biến công cụ dựa trên đặc điểm địa lý được lập luận kỹ.' }
    ],
    nguon: [
      { t: 'Ullah, S., Akhtar, P., & Zaefarian, G. (2018). Dealing with endogeneity bias: The generalized method of moments (GMM) for panel data. Industrial Marketing Management, 71, 69–78.', u: 'https://doi.org/10.1016/j.indmarman.2017.11.010' },
      { t: 'Arellano, M., & Bond, S. (1991). Some tests of specification for panel data. The Review of Economic Studies, 58(2), 277–297.', u: 'https://doi.org/10.2307/2297968' },
      { t: 'Wooldridge, J. M. (2010). Econometric analysis of cross section and panel data (2nd ed.). MIT Press.' }
    ],
    lienQuan: ['du-lieu-bang', 'phat-trien-gia-thuyet']
  },
  {
    id: 'du-lieu-bang', nhom: 'phuong-phap', nhan: 'Dữ liệu bảng',
    hoi: 'Dữ liệu bảng: chọn Pooled OLS, FEM hay REM?',
    tuKhoa: 'panel data dữ liệu bảng pooled OLS FEM REM fixed effects random effects Hausman Breusch Pagan sai số chuẩn cụm cluster robust Stata',
    ngan: 'Dùng kiểm định F (hoặc Breusch–Pagan LM) để chọn giữa Pooled OLS và mô hình có hiệu ứng; kiểm định Hausman để chọn giữa FEM và REM. Sau đó kiểm tra phương sai sai số thay đổi, tự tương quan và dùng sai số chuẩn vững theo cụm.',
    noiDung: `Quy trình thường dùng:
1. **Pooled OLS hay FEM**: kiểm định F cho hiệu ứng cố định. **Pooled OLS hay REM**: kiểm định Breusch–Pagan LM.
2. **FEM hay REM**: kiểm định Hausman (bác bỏ H0 → chọn FEM). FEM không ước lượng được biến không đổi theo thời gian (ngành, giới tính CEO…).
3. **Khuyết tật**: phương sai sai số thay đổi, tự tương quan, phụ thuộc chéo (khi T dài). Khắc phục bằng sai số chuẩn vững theo cụm doanh nghiệp, FGLS hoặc Driscoll–Kraay.
4. **Nội sinh**: nếu nghi ngờ, dùng IV/GMM (xem mục Nội sinh).

Trình bày: thống kê mô tả, ma trận tương quan, VIF, bảng hồi quy ghi rõ loại sai số chuẩn, hiệu ứng cố định năm/ngành, số quan sát, R² và kết quả các kiểm định chọn mô hình.

Nhiều tạp chí quốc tế dùng hồi quy hiệu ứng cố định (doanh nghiệp và năm) với sai số chuẩn theo cụm làm mô hình chính, các mô hình khác làm kiểm định độ vững.`,
    viDu: [
      { nganh: 'tai-chinh', text: 'Mẫu 27 ngân hàng thương mại giai đoạn 2012–2024: FEM với sai số chuẩn theo cụm ngân hàng; kiểm định độ vững bằng GMM hệ thống.' }
    ],
    nguon: [
      { t: 'Hausman, J. A. (1978). Specification tests in econometrics. Econometrica, 46(6), 1251–1271.', u: 'https://doi.org/10.2307/1913827' },
      { t: 'Wooldridge, J. M. (2010). Econometric analysis of cross section and panel data (2nd ed.). MIT Press.' }
    ],
    lienQuan: ['noi-sinh']
  },
  {
    id: 'dinh-tinh-phong-van', nhom: 'phuong-phap', nhan: 'Định tính, bão hòa',
    hoi: 'Nghiên cứu định tính cần phỏng vấn bao nhiêu người? "Bão hòa" là gì?',
    tuKhoa: 'qualitative định tính phỏng vấn sâu bao nhiêu người saturation bão hòa thematic analysis phân tích chủ đề Gioia NVivo COREQ case study nghiên cứu tình huống',
    ngan: 'Không có con số cố định. Số người phỏng vấn phụ thuộc mục tiêu, độ đồng nhất của người tham gia và độ sâu dữ liệu; với nhóm khá đồng nhất, nhiều nghiên cứu đạt bão hòa chủ đề sau khoảng 12 cuộc phỏng vấn. Quan trọng là giải thích cách chọn người tham gia và khi nào dừng thu thập.',
    noiDung: `- **Bão hòa (saturation)**: khi phỏng vấn thêm không còn xuất hiện mã (code) hoặc chủ đề mới quan trọng. Nên lập bảng theo dõi số mã mới qua từng cuộc phỏng vấn để chứng minh.
- **Chọn mẫu có mục đích (purposive)**, quả cầu tuyết: nêu tiêu chí chọn, vì sao những người này có thông tin phù hợp.
- **Phân tích**: phân tích chủ đề (thematic analysis) theo 6 bước của Braun & Clarke (2006), hoặc phương pháp Gioia (khái niệm bậc 1 → chủ đề bậc 2 → khía cạnh tổng hợp) hay dùng trong quản trị.
- **Độ tin cậy (trustworthiness)**: hai người cùng mã hóa, đối chiếu với người tham gia, ghi nhật ký phân tích, trích dẫn nguyên văn.
- Báo cáo theo hướng dẫn **COREQ** hoặc **SRQR** nếu tạp chí yêu cầu.`,
    viDu: [
      { nganh: 'du-lich', text: 'Phỏng vấn sâu 18 chủ homestay ở hai tỉnh; dừng khi 3 cuộc liên tiếp không xuất hiện mã mới.' },
      { nganh: 'qtkd', text: 'Nghiên cứu tình huống 4 doanh nghiệp gia đình về chuyển đổi số, phân tích theo phương pháp Gioia.' }
    ],
    nguon: [
      { t: 'Guest, G., Bunce, A., & Johnson, L. (2006). How many interviews are enough? An experiment with data saturation and variability. Field Methods, 18(1), 59–82.', u: 'https://doi.org/10.1177/1525822X05279903' },
      { t: 'Braun, V., & Clarke, V. (2006). Using thematic analysis in psychology. Qualitative Research in Psychology, 3(2), 77–101.', u: 'https://doi.org/10.1191/1478088706qp063oa' },
      { t: 'Gioia, D. A., Corley, K. G., & Hamilton, A. L. (2013). Seeking qualitative rigor in inductive research: Notes on the Gioia methodology. Organizational Research Methods, 16(1), 15–31.', u: 'https://doi.org/10.1177/1094428112452151' },
      { t: 'Tong, A., Sainsbury, P., & Craig, J. (2007). Consolidated criteria for reporting qualitative research (COREQ). International Journal for Quality in Health Care, 19(6), 349–357.', u: 'https://doi.org/10.1093/intqhc/mzm042' }
    ],
    lienQuan: ['tong-quan-he-thong', 'dao-duc-khao-sat']
  },
  {
    id: 'tong-quan-he-thong', nhom: 'phuong-phap', nhan: 'Systematic review, bibliometric',
    hoi: 'Tổng quan tường thuật, tổng quan hệ thống và trắc lượng thư mục (bibliometric) khác nhau thế nào?',
    tuKhoa: 'systematic review literature review narrative review bibliometric bibliometrics tổng quan hệ thống tổng quan tài liệu trắc lượng thư mục PRISMA VOSviewer bibliometrix meta-analysis phân tích gộp',
    ngan: 'Tổng quan tường thuật tóm lược tài liệu theo lập luận của tác giả. Tổng quan hệ thống theo quy trình tìm, lọc, đánh giá minh bạch, lặp lại được (PRISMA). Trắc lượng thư mục phân tích định lượng dữ liệu thư mục (trích dẫn, đồng tác giả, từ khóa) của một lượng lớn bài.',
    noiDung: `| Loại | Khi nào dùng | Yêu cầu chính |
|---|---|---|
| Tổng quan tường thuật | Bài lý thuyết, giới thiệu chủ đề | Lập luận chặt; tạp chí tốt ít nhận bài chỉ tóm lược |
| Tổng quan hệ thống | Tổng hợp bằng chứng cho một câu hỏi rõ | Giao thức, chuỗi tìm kiếm, cơ sở dữ liệu, tiêu chí chọn/loại, sơ đồ PRISMA 2020, đánh giá chất lượng |
| Phân tích gộp (meta-analysis) | Gộp định lượng các hệ số tác động | Dữ liệu hệ số, kiểm tra không đồng nhất, sai lệch công bố |
| Trắc lượng thư mục | Bản đồ một lĩnh vực lớn (hàng trăm, hàng nghìn bài) | Nguồn dữ liệu (Scopus/WoS), làm sạch dữ liệu, phần mềm (VOSviewer, bibliometrix), diễn giải nội dung |

Các tạp chí ngày càng từ chối bài trắc lượng thư mục chỉ có số liệu mô tả. Bài cần câu hỏi nghiên cứu rõ, phân tích nội dung các cụm chủ đề và đề xuất chương trình nghiên cứu tương lai.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Tổng quan hệ thống 85 bài về AI trong kiểm toán (Scopus, WoS, 2015–2025) theo PRISMA 2020, kết thúc bằng chương trình nghiên cứu.' },
      { nganh: 'du-lich', text: 'Trắc lượng thư mục 1.200 bài về du lịch thông minh bằng bibliometrix: đồng trích dẫn, bản đồ chủ đề, kèm phân tích nội dung các cụm.' }
    ],
    nguon: [
      { t: 'Snyder, H. (2019). Literature review as a research methodology: An overview and guidelines. Journal of Business Research, 104, 333–339.', u: 'https://doi.org/10.1016/j.jbusres.2019.07.039' },
      { t: 'Page, M. J., et al. (2021). The PRISMA 2020 statement: An updated guideline for reporting systematic reviews. BMJ, 372, n71.', u: 'https://doi.org/10.1136/bmj.n71' },
      { t: 'Donthu, N., Kumar, S., Mukherjee, D., Pandey, N., & Lim, W. M. (2021). How to conduct a bibliometric analysis: An overview and guidelines. Journal of Business Research, 133, 285–296.', u: 'https://doi.org/10.1016/j.jbusres.2021.04.070' }
    ],
    lienQuan: ['khoang-trong-nghien-cuu'],
    huongDan: ['tim-tai-lieu', 'b1-chon-loai-bai']
  },
  {
    id: 'dich-thang-do', nhom: 'phuong-phap', nhan: 'Dịch thang đo',
    hoi: 'Dùng thang đo tiếng Anh để khảo sát ở Việt Nam cần làm gì?',
    tuKhoa: 'back translation dịch ngược dịch thang đo bảng hỏi questionnaire scale adaptation khảo sát thử pilot test',
    ngan: 'Dịch sang tiếng Việt rồi dịch ngược (back-translation) bởi người độc lập, so sánh và điều chỉnh; khảo sát thử với một nhóm nhỏ trước khi khảo sát chính thức; ghi rõ nguồn thang đo và các điều chỉnh trong bài.',
    noiDung: `Quy trình gợi ý:
1. Chọn thang đo đã được kiểm định; ghi nguồn (tác giả, năm) cho từng khái niệm.
2. Dịch xuôi (Anh → Việt) bởi hai người; dịch ngược (Việt → Anh) bởi người không xem bản gốc.
3. So sánh bản dịch ngược với bản gốc, thống nhất các câu lệch nghĩa; hỏi ý kiến chuyên gia về sự phù hợp với bối cảnh.
4. Phỏng vấn thử hoặc khảo sát thử 20–50 người để kiểm tra mức dễ hiểu và độ tin cậy sơ bộ.
5. Trong bài: phụ lục bảng hỏi (tiếng Anh); nêu các bước trên, các điều chỉnh (bỏ, sửa câu) và lý do.

Không tự đặt câu hỏi mới rồi gán tên thang đo của tác giả khác.`,
    viDu: [
      { nganh: 'marketing', text: 'Thang đo "nhận thức hữu ích" của Davis (1989) được dịch ngược; sửa ví dụ "công việc" thành "việc mua sắm" cho phù hợp với người tiêu dùng, nêu rõ trong phụ lục.' }
    ],
    nguon: [
      { t: 'Brislin, R. W. (1970). Back-translation for cross-cultural research. Journal of Cross-Cultural Psychology, 1(3), 185–216.', u: 'https://doi.org/10.1177/135910457000100301' }
    ],
    lienQuan: ['do-tin-cay-gia-tri', 'dao-duc-khao-sat']
  },
  {
    id: 'dao-duc-khao-sat', nhom: 'phuong-phap', nhan: 'Đạo đức khảo sát',
    hoi: 'Khảo sát, phỏng vấn có cần phê duyệt đạo đức (ethics approval) không?',
    tuKhoa: 'ethics approval ethical statement informed consent đạo đức nghiên cứu phê duyệt đạo đức hội đồng đạo đức đồng ý tham gia IRB khảo sát phỏng vấn',
    ngan: 'Nhiều tạp chí yêu cầu tuyên bố đạo đức cho mọi nghiên cứu có con người tham gia: đã được hội đồng đạo đức phê duyệt hoặc được miễn theo quy định, có sự đồng ý tham gia (informed consent), bảo mật dữ liệu. Cần chuẩn bị trước khi thu dữ liệu.',
    noiDung: `Chuẩn bị trước khi thu dữ liệu:
- Trang đầu bảng hỏi nêu mục đích, tính tự nguyện, ẩn danh, quyền dừng bất kỳ lúc nào, cách lưu trữ dữ liệu; người tham gia xác nhận đồng ý.
- Không thu thông tin định danh nếu không cần; phỏng vấn ghi âm phải xin phép.
- Lưu bằng chứng: mẫu phiếu đồng ý, văn bản phê duyệt (nếu có), thời gian thu dữ liệu.

Khi nộp bài, mục *Ethics statement* thường gồm: tên hội đồng, số/ngày phê duyệt, hoặc lý do được miễn; xác nhận có sự đồng ý của người tham gia. Nghiên cứu y sinh phải tuân thủ Tuyên bố Helsinki và có phê duyệt.

Hỏi đơn vị quản lý khoa học của Trường về thủ tục xác nhận đạo đức *trước khi* khảo sát, vì nhiều tạp chí không nhận lời giải thích sau khi đã thu dữ liệu.`,
    viDu: [
      { nganh: 'giao-duc', text: 'Khảo sát sinh viên: không thu mã sinh viên; giải thích khảo sát không ảnh hưởng đến điểm số; giảng viên đang dạy lớp không trực tiếp phát phiếu.' },
      { nganh: 'y-duoc', text: 'Khảo sát người bệnh tại bệnh viện: cần phê duyệt của hội đồng đạo đức trong nghiên cứu y sinh học trước khi thu dữ liệu.' }
    ],
    nguon: [
      { t: 'ICMJE. Recommendations for the conduct, reporting, editing, and publication of scholarly work in medical journals (mục Protection of Research Participants).', u: 'https://www.icmje.org/recommendations/' },
      { t: 'World Medical Association. Declaration of Helsinki.', u: 'https://www.wma.net/policies-post/wma-declaration-of-helsinki/' },
      { t: 'COPE – Committee on Publication Ethics.', u: 'https://publicationethics.org/' }
    ],
    lienQuan: ['khai-bao-ai', 'tieu-chuan-tac-gia', 'dinh-tinh-phong-van']
  },

  /* ===================== VIẾT BÀI ===================== */
  {
    id: 'cau-truc-bai', nhom: 'viet-bai', nhan: 'Cấu trúc IMRaD',
    hoi: 'Bài báo khoa học nên có cấu trúc thế nào (IMRaD)?',
    tuKhoa: 'IMRaD cấu trúc bài báo bố cục introduction method results discussion conclusion độ dài số từ word count outline dàn ý',
    ngan: 'Phần lớn bài thực nghiệm theo cấu trúc IMRaD: Introduction (Mở đầu), Methods (Phương pháp), Results (Kết quả), Discussion (Thảo luận); bài kinh tế – quản trị thường thêm Literature review/Hypothesis development và Conclusion. Luôn theo hướng dẫn của tạp chí mục tiêu.',
    noiDung: `Cấu trúc phổ biến của bài thực nghiệm trong kinh tế – quản trị:

1. **Title, Abstract, Keywords** (thêm mã JEL với tạp chí kinh tế; Highlights với nhiều tạp chí Elsevier).
2. **Introduction**: bối cảnh → vấn đề → khoảng trống → mục tiêu, câu hỏi → đóng góp → cấu trúc bài.
3. **Literature review & Hypothesis development**: lý thuyết nền, khái niệm, lập luận giả thuyết, mô hình.
4. **Methodology**: thiết kế, mẫu, thu thập dữ liệu, đo lường biến, phương pháp phân tích.
5. **Results**: thống kê mô tả, kiểm định thang đo/mô hình, kiểm định giả thuyết, kiểm định độ vững.
6. **Discussion**: giải thích kết quả, so sánh với nghiên cứu trước; hàm ý lý thuyết và thực tiễn.
7. **Conclusion**: tóm tắt, hạn chế, hướng nghiên cứu tiếp.
8. **Declarations** (tài trợ, xung đột lợi ích, đạo đức, dữ liệu, sử dụng AI, đóng góp tác giả), **References**, **Appendix**.

Giới hạn số từ khác nhau nhiều giữa các tạp chí (từ khoảng 5.000 đến hơn 10.000 từ) và có thể tính hoặc không tính tài liệu tham khảo, bảng — xem hướng dẫn tác giả của tạp chí.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Bài dữ liệu thứ cấp: phần Methodology mô tả mẫu doanh nghiệp niêm yết, cách đo từng biến (bảng định nghĩa biến), mô hình hồi quy; phần Results có thêm mục kiểm định độ vững và nội sinh.' }
    ],
    nguon: [
      { t: 'ICMJE. Recommendations… (mục Manuscript Preparation).', u: 'https://www.icmje.org/recommendations/' },
      { t: 'Nguyễn Văn Tuấn (2013). Từ nghiên cứu đến công bố: Kỹ năng mềm cho nhà khoa học. NXB Tổng hợp TP.HCM.' }
    ],
    lienQuan: ['viet-tom-tat', 'viet-mo-dau', 'thao-luan-ket-luan'],
    huongDan: ['b3-chuan-bi-ho-so']
  },
  {
    id: 'viet-tom-tat', nhom: 'viet-bai', nhan: 'Abstract',
    hoi: 'Viết tóm tắt (abstract) thế nào? Tóm tắt có cấu trúc là gì?',
    tuKhoa: 'abstract tóm tắt structured abstract tóm tắt có cấu trúc purpose design methodology approach findings originality value Emerald số từ',
    ngan: 'Tóm tắt nêu đủ: mục đích, phương pháp (dữ liệu, mẫu), kết quả chính, đóng góp — trong giới hạn từ của tạp chí (thường 150–250 từ). Nhiều tạp chí (như của Emerald) yêu cầu tóm tắt có cấu trúc với các tiêu đề cố định.',
    noiDung: `Tóm tắt có cấu trúc (structured abstract) kiểu Emerald gồm: **Purpose**, **Design/methodology/approach**, **Findings**, **Originality/value**, và có thể thêm **Research limitations/implications**, **Practical implications**, **Social implications**.

Mẹo viết:
- Viết sau cùng, khi bài đã hoàn chỉnh; mỗi phần 1–2 câu.
- Câu đầu nêu ngay mục đích, không mở bài dài về bối cảnh.
- Nêu dữ liệu cụ thể: *"Using panel data of 312 listed firms in Vietnam from 2015 to 2024…"*.
- Nêu kết quả chính và hàm ý; tránh câu "the results are discussed".
- Không trích dẫn, không viết tắt chưa giải thích.

Tóm tắt và tiêu đề là phần biên tập viên đọc đầu tiên khi quyết định có gửi phản biện hay không.`,
    viDu: [
      { nganh: 'ke-toan', text: 'Purpose – This study examines whether ESG disclosure affects the value of Vietnamese listed firms. Design/methodology/approach – Using panel data of … firms from 2015 to 2024 and system GMM… Findings – … Originality/value – …' }
    ],
    nguon: [
      { t: 'Emerald Publishing. How to write an article abstract.', u: 'https://www.emeraldgrouppublishing.com/how-to/authoring-editing-reviewing/write-article-abstract' },
      { t: 'Elsevier Researcher Academy (các khóa học miễn phí về viết và công bố).', u: 'https://researcheracademy.elsevier.com/' }
    ],
    lienQuan: ['ten-bai-tu-khoa', 'cau-truc-bai']
  },
  {
    id: 'viet-mo-dau', nhom: 'viet-bai', nhan: 'Introduction',
    hoi: 'Phần Mở đầu (Introduction) nên gồm những ý nào?',
    tuKhoa: 'introduction mở đầu đặt vấn đề CARS Swales lý do chọn đề tài motivation viết phần mở đầu',
    ngan: 'Theo mô hình CARS của Swales: (1) xác lập lĩnh vực — chủ đề quan trọng thế nào; (2) chỉ ra khoảng trống — điều chưa biết; (3) chiếm lĩnh khoảng trống — bài này làm gì, đóng góp gì. Thường dài 1–1,5 trang.',
    noiDung: `Khung 5 đoạn hay dùng:
1. **Vấn đề và tầm quan trọng**: hiện tượng thực tiễn, số liệu ngắn gọn, vì sao đáng nghiên cứu.
2. **Hiểu biết hiện có**: các nghiên cứu chính đã làm gì (trích dẫn chọn lọc, không liệt kê).
3. **Khoảng trống**: điều chưa biết hoặc chưa thống nhất, vì sao quan trọng.
4. **Mục tiêu và cách làm**: câu hỏi nghiên cứu, dữ liệu, phương pháp chính.
5. **Đóng góp**: 2–3 đóng góp cụ thể (lý thuyết, phương pháp, thực tiễn) và cấu trúc phần còn lại của bài.

Tránh: mở đầu bằng lịch sử dài, viết chung chung về "toàn cầu hóa", mô tả bối cảnh Việt Nam quá chi tiết mà không gắn với khoảng trống, hoặc để đóng góp xuất hiện lần đầu ở cuối bài.`,
    viDu: [
      { nganh: 'tai-chinh', text: 'Đoạn 1: tỷ lệ giao dịch không dùng tiền mặt tăng nhanh; đoạn 3: bằng chứng về tác động đến rủi ro ngân hàng ở thị trường mới nổi còn trái chiều; đoạn 5: ba đóng góp.' }
    ],
    nguon: [
      { t: 'Swales, J. M. (1990). Genre analysis: English in academic and research settings. Cambridge University Press.' },
      { t: 'Swales, J. M., & Feak, C. B. (2012). Academic writing for graduate students (3rd ed.). University of Michigan Press.' }
    ],
    lienQuan: ['khoang-trong-nghien-cuu', 'dong-gop-ly-thuyet', 'cau-truc-bai']
  },
  {
    id: 'ten-bai-tu-khoa', nhom: 'viet-bai', nhan: 'Tiêu đề, từ khóa',
    hoi: 'Đặt tiêu đề và chọn từ khóa thế nào để bài dễ được tìm thấy?',
    tuKhoa: 'title tiêu đề tên bài keywords từ khóa đặt tên bài SEO tìm thấy',
    ngan: 'Tiêu đề nên nêu biến/hiện tượng chính và bối cảnh, khoảng 10–15 từ, dùng thuật ngữ người trong ngành hay tìm. Từ khóa nên bổ sung cho tiêu đề (không lặp lại y nguyên), gồm khái niệm chính, phương pháp, bối cảnh.',
    noiDung: `- Tiêu đề kiểu mô tả: *"ESG disclosure and firm value: Evidence from Vietnam"*. Kiểu nêu kết quả: *"Fintech adoption improves efficiency only for small banks"*.
- Dùng đúng thuật ngữ phổ biến (thử tìm trong mục **Xu hướng nghiên cứu** để xem cụm từ nào nhiều bài hơn).
- Tránh viết tắt ít người biết, tránh mở đầu "A study of…", "An investigation into…".
- Từ khóa: 4–6 cụm; có thể gồm lý thuyết (agency theory), phương pháp (PLS-SEM, GMM), bối cảnh (Vietnam, emerging markets).
- Tên tác giả và tên đơn vị viết thống nhất ở mọi bài để hồ sơ tác giả trên Scopus, Google Scholar không bị tách.`,
    viDu: [
      { nganh: 'du-lich', text: '"Memorable tourism experiences and revisit intention in rural destinations: The role of place attachment" — có biến chính, bối cảnh và cơ chế.' }
    ],
    nguon: [
      { t: 'Elsevier Researcher Academy.', u: 'https://researcheracademy.elsevier.com/' }
    ],
    lienQuan: ['viet-tom-tat', 'orcid-ten-tac-gia']
  },
  {
    id: 'thao-luan-ket-luan', nhom: 'viet-bai', nhan: 'Discussion, Conclusion',
    hoi: 'Thảo luận (Discussion) khác Kết luận (Conclusion) thế nào? Viết hàm ý và hạn chế ra sao?',
    tuKhoa: 'discussion conclusion thảo luận kết luận implications hàm ý hàm ý quản trị practical implications limitations hạn chế future research hướng nghiên cứu',
    ngan: 'Thảo luận giải thích *vì sao* có kết quả, so sánh với nghiên cứu trước và nêu hàm ý lý thuyết, thực tiễn. Kết luận ngắn gọn: trả lời câu hỏi nghiên cứu, hạn chế và hướng nghiên cứu tiếp. Không nhắc lại bảng số liệu trong kết luận.',
    noiDung: `**Discussion**
- Mỗi giả thuyết hoặc nhóm kết quả: kết quả là gì → giống/khác nghiên cứu trước → giải thích bằng lý thuyết và bối cảnh.
- Kết quả không ủng hộ giả thuyết cũng cần giải thích nghiêm túc — thường là chỗ phản biện đọc kỹ nhất.

**Implications**
- *Lý thuyết*: bài làm thay đổi hiểu biết gì (xem mục Đóng góp lý thuyết).
- *Thực tiễn*: gợi ý cụ thể cho đối tượng cụ thể (nhà quản lý ngân hàng, cơ quan quản lý, doanh nghiệp du lịch), gắn với kết quả; tránh khuyến nghị chung chung kiểu "nhà nước cần quan tâm hơn".

**Limitations & future research**: nêu thẳng hạn chế quan trọng (mẫu, dữ liệu chéo, đo lường tự báo cáo, bối cảnh một quốc gia) và hướng khắc phục.`,
    viDu: [
      { nganh: 'nhan-luc', text: 'Hàm ý thực tiễn: doanh nghiệp nên đào tạo kỹ năng lãnh đạo phục vụ cho quản lý cấp trung vì tác động lên gắn kết mạnh nhất ở nhóm nhân viên mới.' }
    ],
    nguon: [
      { t: 'Nguyễn Văn Tuấn (2013). Từ nghiên cứu đến công bố: Kỹ năng mềm cho nhà khoa học. NXB Tổng hợp TP.HCM.' },
      { t: 'Elsevier Researcher Academy.', u: 'https://researcheracademy.elsevier.com/' }
    ],
    lienQuan: ['dong-gop-ly-thuyet', 'cau-truc-bai']
  },
  {
    id: 'trich-dan', nhom: 'viet-bai', nhan: 'Trích dẫn, Zotero',
    hoi: 'Nên dùng kiểu trích dẫn nào (APA, Harvard…)? Dùng phần mềm gì để quản lý tài liệu?',
    tuKhoa: 'citation style trích dẫn APA Harvard tài liệu tham khảo references Zotero Mendeley EndNote quản lý tài liệu reference manager',
    ngan: 'Dùng đúng kiểu trích dẫn tạp chí yêu cầu; phần lớn tạp chí kinh tế – quản trị dùng kiểu tác giả–năm (APA 7, Harvard). Nên dùng phần mềm quản lý tài liệu như Zotero (miễn phí), Mendeley hoặc EndNote để tự định dạng và đổi kiểu khi chuyển tạp chí.',
    noiDung: `- Xem mục *References/Citation style* trong hướng dẫn tác giả; một số tạp chí chấp nhận "any consistent style" ở lần nộp đầu, nhưng trích dẫn đúng chuẩn vẫn tạo ấn tượng tốt.
- **Zotero**: cài trình cắm cho Word/LibreOffice, lưu tài liệu từ trình duyệt bằng một cú nhấp; chọn kiểu trích dẫn của tạp chí (hàng nghìn kiểu CSL có sẵn).
- Mỗi trích dẫn trong bài phải có trong danh mục tài liệu và ngược lại; ghi DOI.
- Ưu tiên tài liệu gốc, mới (5–10 năm gần đây) trên tạp chí có uy tín; hạn chế trích website, luận văn, tài liệu chưa qua phản biện.
- Không trích bài đã bị rút (retracted) — Zotero có cảnh báo bài bị rút; có thể tra Retraction Watch Database.
- Tránh tự trích dẫn quá mức và không chấp nhận yêu cầu trích dẫn ép buộc (coercive citation).`,
    viDu: [
      { nganh: 'kinh-te', text: 'Tạp chí dùng kiểu Harvard: (Nguyen & Tran, 2023); APA 7: (Nguyen & Tran, 2023) và danh mục có DOI dạng https://doi.org/….' }
    ],
    nguon: [
      { t: 'APA Style (7th edition).', u: 'https://apastyle.apa.org/' },
      { t: 'Zotero – phần mềm quản lý tài liệu miễn phí.', u: 'https://www.zotero.org/' },
      { t: 'Retraction Watch Database.', u: 'https://retractiondatabase.org/' }
    ],
    lienQuan: ['trich-dan-tieng-viet', 'dinh-chinh-rut-bai'],
    huongDan: ['tim-tai-lieu']
  },
  {
    id: 'trich-dan-tieng-viet', nhom: 'viet-bai', nhan: 'Trích tài liệu tiếng Việt',
    hoi: 'Có nên trích dẫn tài liệu tiếng Việt trong bài tiếng Anh không? Trích thế nào?',
    tuKhoa: 'trích dẫn tài liệu tiếng Việt non-English references văn bản pháp luật thông tư nghị định tên tác giả Việt Nam',
    ngan: 'Có thể, khi tài liệu đó cần thiết (văn bản pháp luật, số liệu thống kê, nghiên cứu trong nước quan trọng). Theo APA 7, giữ tên gốc tiếng Việt và thêm bản dịch tiếng Anh trong ngoặc vuông; không nên dựa quá nhiều vào tài liệu mà phản biện quốc tế không đọc được.',
    noiDung: `Ví dụ theo APA 7:

- Bài báo: Nguyễn, V. A. (2023). Tác động của công bố thông tin đến giá cổ phiếu [The impact of disclosure on stock prices]. *Tạp chí Kinh tế và Phát triển*, 310, 25–34.
- Văn bản pháp luật (cách hay dùng): Ministry of Finance. (2014). *Circular No. 200/2014/TT-BTC guiding the enterprise accounting regime*.

Lưu ý:
- Tên tác giả Việt Nam: họ đứng đầu (Nguyễn), tên đệm và tên viết tắt (V. A.); giữ hay bỏ dấu tùy quy định của tạp chí, nhưng thống nhất.
- Luận điểm quan trọng nên có thêm tài liệu quốc tế ủng hộ.
- Nhiều tạp chí trong nước có số tiếng Anh — có thể trích phiên bản đó.`,
    viDu: [
      { nganh: 'luat', text: 'Trích Luật Bảo vệ dữ liệu cá nhân: ghi số hiệu, năm ban hành, tên tiếng Việt kèm bản dịch tiếng Anh trong ngoặc vuông.' }
    ],
    nguon: [
      { t: 'American Psychological Association. (2020). Publication manual of the American Psychological Association (7th ed.).', u: 'https://apastyle.apa.org/' }
    ],
    lienQuan: ['trich-dan']
  },
  {
    id: 'khai-bao-ai', nhom: 'viet-bai', nhan: 'Sử dụng AI',
    hoi: 'Có được dùng ChatGPT, AI để viết hoặc sửa bài không? Khai báo thế nào?',
    tuKhoa: 'ChatGPT AI trí tuệ nhân tạo generative AI khai báo AI declaration sử dụng AI viết bài sửa tiếng Anh Gemini Copilot chính sách AI',
    ngan: 'Được dùng AI để hỗ trợ (sửa ngôn ngữ, gợi ý cấu trúc) nếu tạp chí cho phép, nhưng phải khai báo theo chính sách của nhà xuất bản và tác giả chịu trách nhiệm toàn bộ nội dung. AI không được đứng tên tác giả.',
    noiDung: `Nguyên tắc chung (COPE, ICMJE và chính sách của các nhà xuất bản lớn):
- **AI không phải tác giả** vì không thể chịu trách nhiệm về công trình.
- **Khai báo**: ghi rõ công cụ và mục đích sử dụng, ví dụ *"During the preparation of this work the authors used ChatGPT to improve language. The authors reviewed and edited the content and take full responsibility for it."* — đặt ở vị trí tạp chí quy định (mục khai báo, phương pháp hoặc lời cảm ơn). Kiểm tra chính tả, ngữ pháp cơ bản thường không cần khai báo — xem chính sách cụ thể.
- **Trách nhiệm**: kiểm tra mọi nội dung AI gợi ý — AI có thể bịa tài liệu tham khảo, số liệu.
- **Hình ảnh, dữ liệu**: phần lớn nhà xuất bản không cho dùng AI tạo hoặc chỉnh sửa hình ảnh, dữ liệu trong bài (trừ khi AI là đối tượng/phương pháp nghiên cứu và được mô tả).
- **Khi làm phản biện**: không tải bản thảo được mời phản biện lên công cụ AI vì vi phạm bảo mật.`,
    viDu: [
      { nganh: 'ngon-ngu', text: 'Bài về ChatGPT trong học viết tiếng Anh: AI là đối tượng nghiên cứu → mô tả công cụ, phiên bản, cách dùng trong phần phương pháp; nếu dùng AI sửa câu chữ của bài, khai báo riêng.' }
    ],
    nguon: [
      { t: 'COPE (2023). Authorship and AI tools – COPE position statement.', u: 'https://publicationethics.org/cope-position-statements/ai-author' },
      { t: 'ICMJE. Recommendations… (mục Artificial Intelligence (AI)-Assisted Technology).', u: 'https://www.icmje.org/recommendations/' },
      { t: 'Elsevier. The use of generative AI and AI-assisted technologies in writing for Elsevier.', u: 'https://www.elsevier.com/about/policies-and-standards/the-use-of-generative-ai-and-ai-assisted-technologies-in-writing-for-elsevier' }
    ],
    lienQuan: ['tieu-chuan-tac-gia', 'hieu-dinh-tieng-anh', 'trung-lap-dao-van']
  },
  {
    id: 'hieu-dinh-tieng-anh', nhom: 'viet-bai', nhan: 'Hiệu đính tiếng Anh',
    hoi: 'Có cần thuê hiệu đính tiếng Anh (language editing) trước khi nộp không?',
    tuKhoa: 'language editing proofreading hiệu đính tiếng Anh sửa tiếng Anh dịch vụ hiệu đính native speaker editing certificate ngữ pháp',
    ngan: 'Không bắt buộc, nhưng tiếng Anh khó đọc là lý do hay gặp khiến bài bị từ chối ngay. Nên nhờ đồng nghiệp giỏi tiếng Anh hoặc dịch vụ hiệu đính đọc lại; dịch vụ của nhà xuất bản không bảo đảm bài được nhận.',
    noiDung: `- Tự sửa trước: câu ngắn, mỗi câu một ý; dùng thì nhất quán (thường quá khứ cho phương pháp, kết quả; hiện tại cho điều đã được thừa nhận).
- Có thể dùng công cụ kiểm tra ngữ pháp và AI để sửa ngôn ngữ, nhưng phải tự đọc lại và khai báo nếu tạp chí yêu cầu (xem mục Sử dụng AI).
- Dịch vụ hiệu đính: các nhà xuất bản lớn có dịch vụ trả phí; cũng có thể nhờ đồng nghiệp đã có bài quốc tế đọc chéo.
- Chứng nhận hiệu đính (editing certificate) chỉ cần khi tạp chí yêu cầu.
- Cẩn trọng với "dịch vụ" hứa bảo đảm đăng bài — xem mục Tạp chí săn mồi.`,
    viDu: [
      { nganh: 'qtkd', text: 'Nhóm nghiên cứu lập "đọc chéo": mỗi bài trước khi nộp được một đồng nghiệp ngoài nhóm đọc phần tóm tắt, mở đầu và kết luận.' }
    ],
    nguon: [
      { t: 'Taylor & Francis Author Services.', u: 'https://authorservices.taylorandfrancis.com/' },
      { t: 'Wiley Author Services.', u: 'https://authorservices.wiley.com/' }
    ],
    lienQuan: ['khai-bao-ai', 'tu-choi-ngay']
  }
]);
