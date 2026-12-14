/*
 * BÀI TỰ KIỂM TRA 10 CÂU (dùng khi chạy thử: làm trước và sau khi dùng cẩm nang).
 * Mỗi câu: id, hoi, chon (các phương án), dung (thứ tự phương án đúng, tính từ 0), giaiThich, hd (mã câu hỏi liên quan).
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.tracNghiem = [
  {
    id: 'tn1',
    hoi: 'Trong bài báo, "conceptual framework" (khung khái niệm) là gì?',
    chon: [
      'Một lý thuyết kinh điển đã được nhiều nghiên cứu kiểm chứng',
      'Sơ đồ các khái niệm và quan hệ giữa chúng trong chính nghiên cứu này, suy ra từ lý thuyết nền',
      'Danh sách tài liệu tham khảo chính của bài',
      'Phần mô tả phương pháp thu thập dữ liệu'
    ],
    dung: 1,
    giaiThich: 'Lý thuyết có trước và độc lập với bài của bạn; khung khái niệm là sơ đồ riêng của nghiên cứu, được suy ra từ lý thuyết nền.',
    hd: 'ly-thuyet-khung-khai-niem'
  },
  {
    id: 'tn2',
    hoi: 'Một tạp chí được xếp Q1 theo SJR có nghĩa là gì?',
    chon: [
      'Tạp chí thuộc 25% tạp chí có chỉ số SJR cao nhất trong một lĩnh vực, trong một năm',
      'Tạp chí nằm trong top 1 thế giới',
      'Tạp chí chỉ đăng bài của giáo sư',
      'Tạp chí chắc chắn thuộc Web of Science'
    ],
    dung: 0,
    giaiThich: 'Q là tứ phân vị theo lĩnh vực và theo năm. Một tạp chí có thể Q1 ở lĩnh vực này nhưng Q2 ở lĩnh vực khác; hạng Scopus không nói lên tạp chí có thuộc WoS hay không.',
    hd: 'q1-q4'
  },
  {
    id: 'tn3',
    hoi: 'Bạn nhận email mời nộp bài vào một tạp chí có tên giống hệt một tạp chí Scopus, hứa đăng trong 2 tuần. Việc nên làm đầu tiên là gì?',
    chon: [
      'Nộp ngay vì tên tạp chí có trong Scopus',
      'Trả lời email để hỏi phí đăng',
      'Mở trang tạp chí từ đường dẫn ghi trên Scopus/SCImago và so sánh với đường dẫn trong email; tra Hijacked Journal Checker',
      'Hỏi đồng nghiệp đã từng đăng ở đó chưa rồi nộp'
    ],
    dung: 2,
    giaiThich: 'Tạp chí giả mạo sao chép tên, ISSN của tạp chí thật. Luôn vào tạp chí bằng đường dẫn chính thức trên Scopus/MJL, không dùng đường dẫn trong email.',
    hd: 'tap-chi-gia-mao'
  },
  {
    id: 'tn4',
    hoi: 'Bạn có thể nộp cùng một bản thảo cho hai tạp chí cùng lúc để tiết kiệm thời gian không?',
    chon: [
      'Được, nếu hai tạp chí khác nhà xuất bản',
      'Không được; chỉ nộp tạp chí khác sau khi đã bị từ chối hoặc đã rút bài bằng văn bản',
      'Được, nếu đổi tên bài',
      'Được, nếu một trong hai là tạp chí trong nước'
    ],
    dung: 1,
    giaiThich: 'Nộp trùng là vi phạm đạo đức công bố, có thể bị từ chối, rút bài hoặc cấm nộp.',
    hd: 'nop-nhieu-noi'
  },
  {
    id: 'tn5',
    hoi: 'Về việc dùng công cụ AI tạo sinh (như ChatGPT) khi viết bài, nhận định nào phù hợp với chính sách phổ biến của các nhà xuất bản?',
    chon: [
      'Có thể ghi AI là đồng tác giả nếu AI viết phần lớn bài',
      'Không bao giờ được dùng AI dưới bất kỳ hình thức nào',
      'AI không được đứng tên tác giả; nếu dùng phải khai báo theo chính sách của tạp chí và tác giả chịu trách nhiệm toàn bộ nội dung',
      'Không cần khai báo nếu chỉ dùng để viết phần tổng quan'
    ],
    dung: 2,
    giaiThich: 'COPE và các nhà xuất bản lớn đều quy định AI không đáp ứng tiêu chuẩn tác giả; việc sử dụng phải được khai báo minh bạch.',
    hd: 'khai-bao-ai'
  },
  {
    id: 'tn6',
    hoi: 'Theo khuyến nghị ICMJE, người nào sau đây KHÔNG đủ tiêu chuẩn đứng tên tác giả?',
    chon: [
      'Người thiết kế nghiên cứu, viết bản thảo và đồng ý bản cuối',
      'Người phân tích dữ liệu, sửa bản thảo và đồng ý bản cuối',
      'Trưởng đơn vị chỉ cấp kinh phí, không tham gia nghiên cứu và viết bài',
      'Người thu thập dữ liệu, góp ý sửa bản thảo quan trọng và đồng ý bản cuối'
    ],
    dung: 2,
    giaiThich: 'Chỉ cấp kinh phí, quản lý chung hoặc hỗ trợ kỹ thuật không đủ tiêu chuẩn tác giả; ghi nhận ở phần lời cảm ơn.',
    hd: 'tieu-chuan-tac-gia'
  },
  {
    id: 'tn7',
    hoi: 'Lý do thường gặp nhất khiến bài bị từ chối ngay (desk reject) là gì?',
    chon: [
      'Bài không phù hợp phạm vi tạp chí hoặc không nêu rõ đóng góp',
      'Bài có quá nhiều bảng',
      'Tác giả chưa có bài nào trên tạp chí đó',
      'Bài nộp vào cuối tuần'
    ],
    dung: 0,
    giaiThich: 'Biên tập từ chối ngay chủ yếu vì không phù hợp phạm vi, đóng góp không rõ, hoặc chưa theo hướng dẫn tác giả.',
    hd: 'tu-choi-ngay'
  },
  {
    id: 'tn8',
    hoi: 'Tạp chí "hybrid" (lai) là gì?',
    chon: [
      'Tạp chí vừa in vừa đăng trực tuyến',
      'Tạp chí thuê bao, tác giả có thể chọn trả phí để riêng bài của mình được truy cập mở',
      'Tạp chí đăng cả tiếng Anh và tiếng Việt',
      'Tạp chí thuộc cả Scopus và Web of Science'
    ],
    dung: 1,
    giaiThich: 'Ở tạp chí hybrid, đăng theo hình thức thường không mất phí; chỉ trả APC nếu chọn truy cập mở.',
    hd: 'apc-truy-cap-mo'
  },
  {
    id: 'tn9',
    hoi: 'Khi trả lời phản biện, cách làm nào phù hợp nhất?',
    chon: [
      'Chỉ sửa các ý dễ, bỏ qua các ý khó',
      'Trả lời gộp chung một đoạn cho tất cả ý kiến',
      'Trả lời từng ý, lịch sự; nêu rõ đã sửa ở đâu; nếu không đồng ý thì giải thích có căn cứ',
      'Phản bác các ý kiến để bảo vệ bài'
    ],
    dung: 2,
    giaiThich: 'Thư trả lời từng ý (point-by-point), ghi rõ vị trí sửa giúp biên tập và phản biện xét nhanh.',
    hd: 'tra-loi-phan-bien'
  },
  {
    id: 'tn10',
    hoi: 'Tạp chí bị Scopus ngừng lập chỉ mục (discontinued) từ tháng 6/2026. Bài của bạn đăng tháng 9/2026 trên tạp chí đó thì sao?',
    chon: [
      'Vẫn được Scopus lập chỉ mục vì bài nộp từ trước',
      'Không được Scopus lập chỉ mục',
      'Được lập chỉ mục nếu tạp chí còn trong SCImago',
      'Được lập chỉ mục nếu tác giả gửi email cho Scopus'
    ],
    dung: 1,
    giaiThich: 'Bài đăng sau thời điểm bị ngừng không được lập chỉ mục. Kiểm tra lại chỉ mục ngay trước khi nộp và trước khi đóng phí.',
    hd: 'con-chi-muc'
  }
];
