/*
 * BẢNG KIỂM TRƯỚC KHI NỘP BÀI
 * - loaiBai: các loại bài; mỗi loại có thêm mục kiểm tra phương pháp riêng.
 * - nhom: các nhóm mục kiểm tra. Mục có `chinh: true` là 6 mục chính (hiện ở trang tìm kiếm).
 * - Mục có `tc: true` được bổ sung thông tin của tạp chí đã chọn (đường dẫn, phí, thời gian).
 * Mỗi mục: id, t (nội dung), g (gợi ý cách kiểm tra, Markdown), hd (mã câu hỏi liên quan), hdg (mã bài hướng dẫn).
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.bangKiem = {
  loaiBai: [
    { id: 'dinh-luong', ten: 'Nghiên cứu định lượng' },
    { id: 'dinh-tinh', ten: 'Nghiên cứu định tính' },
    { id: 'tong-quan', ten: 'Tổng quan hệ thống / trắc lượng thư mục' },
    { id: 'khai-niem', ten: 'Bài lý thuyết – khái niệm' }
  ],

  /* 6 mục chính — giống hình minh họa trong sáng kiến. */
  chinh: ['pv1', 'pv2', 'pv3', 'ct1', 'kb1', 'tg1'],

  nhom: [
    {
      id: 'pham-vi', ten: 'Tạp chí và phạm vi',
      muc: [
        { id: 'pv1', chinh: true, tc: true, t: 'Chủ đề, loại bài đúng phạm vi tạp chí', g: 'Đọc *Aims & Scope* và mục *Article types*; xem 5–10 bài tạp chí đăng gần đây có gần chủ đề không.', hd: 'chon-tap-chi', hdg: 'b2-chon-tap-chi' },
        { id: 'pv2', chinh: true, tc: true, t: 'Tạp chí còn trong Scopus hoặc WoS', g: 'Tra ISSN trên SCImago/Scopus Sources và Master Journal List; xem năm cuối trong Coverage. Chụp màn hình có ngày tra.', hd: 'con-chi-muc', hdg: 'kiem-tra-chi-muc' },
        { id: 'pv3', chinh: true, tc: true, t: 'Không thuộc nhóm Trường không khuyến khích', g: 'Đối chiếu danh mục theo Thông báo số 735/TB-ĐHTĐ (trang Quy định của Trường).', hd: 'danh-muc-tap-chi-truong', hdg: 'quy-dinh-cong-bo' },
        { id: 'pv4', tc: true, t: 'Trang web nộp bài đúng là của tạp chí (không bị giả mạo)', g: 'Đường dẫn trên Scopus/MJL trùng với trang nộp bài; tra Retraction Watch Hijacked Journal Checker.', hd: 'tap-chi-gia-mao', hdg: 'nhan-biet-tap-chi-kem' },
        { id: 'pv5', tc: true, t: 'Đã biết phí đăng (nếu có) và nguồn chi trả', g: 'Xem trang phí của tạp chí; hỏi trước nếu dự định đề nghị Trường hỗ trợ.', hd: 'apc-truy-cap-mo' },
        { id: 'pv6', t: 'Đã có tạp chí dự phòng nếu bị từ chối', g: 'Chọn sẵn 2 tạp chí dự phòng trong mục Tìm tạp chí.', hd: 'chon-tap-chi' }
      ]
    },
    {
      id: 'cau-truc', ten: 'Bản thảo',
      muc: [
        { id: 'ct1', chinh: true, tc: true, t: 'Đúng giới hạn từ, cấu trúc, kiểu trích dẫn', g: 'Theo hướng dẫn tác giả: số từ (có tính tài liệu tham khảo, bảng không?), cấu trúc các mục, kiểu trích dẫn (APA, Harvard…).', hd: 'cau-truc-bai' },
        { id: 'ct2', t: 'Tên bài và từ khóa phản ánh đúng nội dung, dễ tìm', g: 'Tên bài 10–15 từ, chứa khái niệm chính; 4–6 từ khóa, không lặp lại tên bài.', hd: 'ten-bai-tu-khoa' },
        { id: 'ct3', t: 'Tóm tắt đủ: mục tiêu, phương pháp, kết quả, đóng góp', g: 'Đúng số từ và định dạng (có cấu trúc hay không).', hd: 'viet-tom-tat' },
        { id: 'ct4', t: 'Mở đầu nêu rõ khoảng trống, câu hỏi nghiên cứu và đóng góp', g: 'Khoảng trống có trích dẫn; đóng góp nêu cụ thể, không chung chung.', hd: 'viet-mo-dau' },
        { id: 'ct5', t: 'Thảo luận so sánh với nghiên cứu trước; có hàm ý và hạn chế', g: 'Không lặp lại kết quả; giải thích vì sao giống, khác.', hd: 'thao-luan-ket-luan' },
        { id: 'ct6', t: 'Trích dẫn trong bài và danh mục tài liệu khớp nhau, có DOI', g: 'Dùng Zotero; kiểm tra tài liệu đã bị rút; ưu tiên tài liệu quốc tế, gần đây.', hd: 'trich-dan' },
        { id: 'ct7', t: 'Tiếng Anh đã được hiệu đính', g: 'Người có chuyên môn hoặc dịch vụ hiệu đính đọc toàn bài.', hd: 'hieu-dinh-tieng-anh' }
      ]
    },
    {
      id: 'phuong-phap', ten: 'Phương pháp',
      theoLoai: {
        'dinh-luong': [
          { id: 'pp-dl1', t: 'Mô tả mẫu, cách chọn mẫu, cỡ mẫu và tỷ lệ phản hồi', hd: 'co-mau' },
          { id: 'pp-dl2', t: 'Thang đo có nguồn, quy trình dịch – dịch ngược', hd: 'dich-thang-do' },
          { id: 'pp-dl3', t: 'Báo cáo độ tin cậy, giá trị hội tụ, giá trị phân biệt', hd: 'do-tin-cay-gia-tri' },
          { id: 'pp-dl4', t: 'Kiểm tra sai lệch phương pháp chung', hd: 'sai-lech-phuong-phap-chung' },
          { id: 'pp-dl5', t: 'Xử lý nội sinh (với dữ liệu thứ cấp, dữ liệu bảng)', hd: 'noi-sinh' },
          { id: 'pp-dl6', t: 'Có kiểm định độ vững (robustness)', hd: 'du-lieu-bang' }
        ],
        'dinh-tinh': [
          { id: 'pp-dt1', t: 'Nêu lý do chọn thiết kế định tính và cách chọn người tham gia', hd: 'dinh-tinh-phong-van' },
          { id: 'pp-dt2', t: 'Mô tả quy trình thu thập (số cuộc, thời lượng, bão hòa dữ liệu)', hd: 'dinh-tinh-phong-van' },
          { id: 'pp-dt3', t: 'Mô tả quy trình mã hóa, phân tích; có trích dẫn nguyên văn minh họa', hd: 'dinh-tinh-phong-van' },
          { id: 'pp-dt4', t: 'Trình bày cách bảo đảm độ tin cậy (trustworthiness)', hd: 'dinh-tinh-phong-van' }
        ],
        'tong-quan': [
          { id: 'pp-tq1', t: 'Nêu cơ sở dữ liệu, chuỗi tìm kiếm, ngày tìm', hd: 'tong-quan-he-thong' },
          { id: 'pp-tq2', t: 'Tiêu chí chọn, loại tài liệu; sơ đồ PRISMA', hd: 'tong-quan-he-thong' },
          { id: 'pp-tq3', t: 'Mô tả cách trích xuất, tổng hợp dữ liệu, công cụ phân tích', hd: 'tong-quan-he-thong' },
          { id: 'pp-tq4', t: 'Có chương trình nghiên cứu tương lai (research agenda) cụ thể', hd: 'khoang-trong-nghien-cuu' }
        ],
        'khai-niem': [
          { id: 'pp-kn1', t: 'Nêu rõ vấn đề lý thuyết bài giải quyết', hd: 'dong-gop-ly-thuyet' },
          { id: 'pp-kn2', t: 'Mệnh đề (propositions) được lập luận chặt chẽ từ lý thuyết', hd: 'phat-trien-gia-thuyet' },
          { id: 'pp-kn3', t: 'Chỉ ra cách kiểm định mệnh đề trong nghiên cứu sau', hd: 'dong-gop-ly-thuyet' }
        ]
      }
    },
    {
      id: 'khai-bao', ten: 'Hồ sơ và khai báo',
      muc: [
        { id: 'kb1', chinh: true, tc: true, t: 'Đủ thư gửi biên tập, khai báo đạo đức, AI', g: 'Thư gửi biên tập; khai báo xung đột lợi ích, tài trợ, đạo đức và sự đồng ý; khai báo sử dụng AI theo chính sách tạp chí.', hd: 'khai-bao-ai', hdg: 'b3-chuan-bi-ho-so' },
        { id: 'kb2', t: 'Bản thảo đã ẩn danh (nếu phản biện ẩn danh)', g: 'Xóa tên, đơn vị, lời cảm ơn, thông tin trong thuộc tính tệp.' },
        { id: 'kb3', t: 'Trang thông tin tác giả: đơn vị, email, ORCID, tác giả liên hệ', g: 'Ghi đúng tên Trường bằng tiếng Anh theo quy định thống nhất.', hd: 'orcid-ten-tac-gia' },
        { id: 'kb4', t: 'Đã kiểm tra trùng lặp, kể cả với bài của chính mình', hd: 'trung-lap-dao-van' },
        { id: 'kb5', t: 'Có tuyên bố về dữ liệu (data availability statement)', g: 'Theo yêu cầu của tạp chí.' },
        { id: 'kb6', t: 'Có phê duyệt đạo đức hoặc sự đồng ý của người tham gia (nghiên cứu có con người)', hd: 'dao-duc-khao-sat' },
        { id: 'kb7', t: 'Bảng, hình đúng định dạng, đủ độ phân giải; có phụ lục bảng hỏi', g: 'Theo hướng dẫn tác giả.' },
        { id: 'kb8', t: 'Bài chưa nộp ở tạp chí khác, không chia nhỏ từ bài đã đăng', hd: 'nop-nhieu-noi' }
      ]
    },
    {
      id: 'tac-gia', ten: 'Tác giả và Trường',
      muc: [
        { id: 'tg1', chinh: true, t: 'Các đồng tác giả đồng ý bản cuối', g: 'Mọi tác giả đọc và đồng ý bản nộp, thứ tự tên và tác giả liên hệ.', hd: 'tieu-chuan-tac-gia' },
        { id: 'tg2', t: 'Thứ tự tác giả, vai trò (CRediT) đã thống nhất bằng văn bản', hd: 'tieu-chuan-tac-gia' },
        { id: 'tg3', t: 'Ghi đúng tên đơn vị: Trường Đại học Thành Đông', g: 'Tên tiếng Anh và địa chỉ theo quy định của Trường, để bài được tính cho Trường.', hd: 'orcid-ten-tac-gia' },
        { id: 'tg4', t: 'Đã lưu minh chứng cho hồ sơ đề nghị hỗ trợ', g: 'Ảnh chụp chỉ mục có ngày tra, email xác nhận nộp bài.', hd: 'ho-tro-kinh-phi', hdg: 'ho-so-ho-tro' }
      ]
    }
  ]
};
