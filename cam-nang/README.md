# Cẩm nang điện tử công bố quốc tế

Trang web: <https://mrtmrtus.github.io/TDU-publish-management/cam-nang/>

Cẩm nang giúp giảng viên và người học tra cứu nhanh khi viết và công bố bài báo quốc tế. Trang chỉ có một ô tìm kiếm, không cần tài khoản, dùng được trên máy tính và điện thoại. Từ nội dung người dùng gõ, cẩm nang trả về bốn chức năng:

| # | Chức năng | Nội dung |
|---|-----------|----------|
| 1 | Giải đáp vướng mắc | Trả lời ngắn bằng tiếng Việt, có giải thích, ví dụ theo ngành và nguồn tham khảo (51 câu hỏi, 13 bài hướng dẫn, 53 thuật ngữ) |
| 2 | Xu hướng nghiên cứu | Số bài mỗi năm của các chủ đề trong ngành (14 ngành, 103 chủ đề), kèm bài mới và bài được trích dẫn nhiều |
| 3 | Tìm tạp chí mục tiêu | Từ ý tưởng tiếng Việt → từ khóa tiếng Anh → các tạp chí đăng nhiều bài gần chủ đề, số ngày từ nhận đến đăng, phí đăng, liên kết kiểm tra Scopus/WoS |
| 4 | Bảng kiểm cho bài này | Các mục cần kiểm tra trước khi nộp, theo loại bài (định lượng, định tính, tổng quan, khái niệm), gắn với tạp chí đã chọn |

Cẩm nang có thêm các trang Hỏi đáp, Hướng dẫn, Xu hướng, Tạp chí, Bảng kiểm, Thuật ngữ, Quy định, Tự kiểm tra và Giới thiệu. Trang Tự kiểm tra có 10 câu, dùng để đo trước và sau khi dùng cẩm nang.

Nguồn ý tưởng: sáng kiến kinh nghiệm “Cẩm nang điện tử công bố quốc tế” của Khoa Kinh tế và Quản trị Kinh doanh. Cẩm nang nằm trong cùng kho với Cổng hỗ trợ và quản lý nghiên cứu (thư mục gốc). Hai bên có liên kết qua lại.

## Cách hoạt động

- Đây là trang tĩnh (HTML, CSS, JavaScript thuần). Trang không có máy chủ riêng, không cần cơ sở dữ liệu và không cần bước build.
- GitHub Pages tự đăng bản mới sau khi đẩy lên GitHub, thường trong 1–2 phút.
- Số liệu tạp chí và xu hướng được trình duyệt lấy trực tiếp từ các nguồn dữ liệu mở tại thời điểm tra. Kết quả được lưu đệm trên trình duyệt từ 1 đến 7 ngày.
  - [OpenAlex](https://openalex.org/): số bài theo năm, tạp chí đăng bài gần chủ đề, danh sách ABDC/FT50, phí đăng niêm yết.
  - [Crossref](https://www.crossref.org/): ngày nhận và ngày đăng của bài, dùng để tính số ngày từ nhận đến đăng (trung vị).
  - [DOAJ](https://doaj.org/): tạp chí truy cập mở, phí đăng, thời gian xử lý tạp chí công bố.
- Nội dung soạn sẵn (hỏi đáp, hướng dẫn, thuật ngữ, bảng kiểm, quy định) nằm trong thư mục `data/`.

## Cập nhật nội dung

Sửa trực tiếp trên GitHub (bấm biểu tượng bút chì ở tệp cần sửa) hoặc trên máy rồi đẩy lên.

| Muốn sửa | Tệp | Ghi chú |
|----------|-----|---------|
| Tên trang, đơn vị biên soạn, nhóm tác giả, phiên bản, ngày rà soát | `assets/config.js` | `NHOM_TAC_GIA` để trống thì trang không hiển thị |
| Biểu mẫu góp ý (Google Form…) | `assets/config.js` → `LINK_GOP_Y` | Để trống thì ẩn nút góp ý |
| Số năm, số tạp chí khi tìm tạp chí | `assets/config.js` | `SO_NAM_TAP_CHI`, `SO_THANG_THOI_GIAN`, `SO_TAP_CHI`, `TOI_DA_TAP_CHI` |
| Ngành, chủ đề theo dõi xu hướng | `data/nganh.js` | Mỗi chủ đề một dòng `{ vi: '…', en: '…' }`. `en` là từ khóa tìm trong tiêu đề bài báo; đặt cụm từ trong `"…"` để tìm đúng cụm |
| Từ khóa Việt → Anh | `data/tu-dien.js` | Mỗi dòng `['cụm tiếng Việt\|cách gõ khác', 'English term']`. Gõ có dấu hay không dấu đều được |
| Câu hỏi và trả lời | `data/hoi-dap-1.js`, `data/hoi-dap-2.js` | Trả lời viết bằng Markdown. `viDu` là ví dụ theo ngành, dùng mã ngành trong `nganh.js` |
| Bài hướng dẫn (quy trình 6 bước…) | `data/huong-dan.js` | |
| Thuật ngữ | `data/thuat-ngu.js` | |
| Bảng kiểm trước khi nộp | `data/bang-kiem.js` | `chinh` là 6 mục hiện trong kết quả tìm kiếm |
| Câu hỏi tự kiểm tra | `data/trac-nghiem.js` | `dung` là số thứ tự đáp án đúng, đếm từ 0 |
| Văn bản, chỉ tiêu, danh mục tạp chí của Trường | `data/quy-dinh.js` | Xem mục dưới |

**Danh mục tạp chí theo Thông báo 735/TB-ĐHTĐ hiện đang để trống.** Cẩm nang không tự soạn danh mục này. Đơn vị quản lý khoa học nhập theo văn bản gốc vào `khuyenKhich`, `khongKhuyenKhich` và `nhaXuatBanKhongKhuyenKhich` trong `data/quy-dinh.js`, theo mẫu:

```js
{ ten: 'Tên tạp chí', issn: ['1234-5678', '8765-4321'], ghiChu: 'ghi chú (nếu có)' }
```

Sau khi nhập, kết quả tìm tạp chí tự gắn nhãn “Trường khuyến khích” hoặc “Trường không khuyến khích” theo ISSN hoặc theo tên nhà xuất bản.

**Sau mỗi lần sửa**, đổi số phiên bản `?v=…` ở các dòng `<script>` và `<link>` trong `index.html`, ví dụ `?v=20261214` → `?v=20270115`. Nếu không đổi, trình duyệt có thể vẫn dùng tệp cũ.

Nên kiểm tra trên máy trước khi đẩy: mở cửa sổ dòng lệnh ở thư mục gốc của kho, chạy `python3 -m http.server 8000`, rồi mở <http://localhost:8000/cam-nang/>. Nếu trang trắng, nhấn F12 xem lỗi. Lỗi hay gặp nhất là thiếu dấu phẩy hoặc thiếu dấu nháy.

## Giới hạn của số liệu

- Số liệu chỉ để định hướng. Chỉ mục Scopus/Web of Science, hạng Q và phí đăng phải kiểm tra lại trên trang chính thức trước khi nộp. Cẩm nang chỉ dẫn liên kết đến các trang đó.
- **Số ngày từ nhận đến đăng** chỉ có khi nhà xuất bản gửi ngày nhận bài lên Crossref. Ví dụ Wiley, Springer thường có. Elsevier, Emerald, MDPI thường không gửi, nên trang hiện “chưa có dữ liệu” kèm liên kết xem trên trang tạp chí.
- Số bài theo năm phụ thuộc vào OpenAlex. Năm hiện tại được đánh dấu `*` vì chưa đủ năm.
- Bảng thuật ngữ chưa phủ hết mọi từ. Người dùng luôn xem lại từ khóa tiếng Anh và có thể sửa trước khi tìm.

## Quyền riêng tư

- Trang không thu thập dữ liệu về máy chủ và không có tài khoản người dùng.
- Số liệu chạy thử chỉ lưu trên trình duyệt của từng người. Số liệu gồm lượt tìm kiếm, đánh giá câu trả lời, câu hỏi chưa có lời giải, điểm tự kiểm tra và thời gian chọn được 3 tạp chí. Khi chạy thử, người dùng vào trang **Giới thiệu**, bấm **Tải số liệu (CSV)** và gửi tệp cho nhóm biên soạn để tổng hợp.
- Trang không đăng thông tin cá nhân của tác giả sáng kiến (ngày sinh, điện thoại…). Muốn hiển thị tên nhóm tác giả, điền `NHOM_TAC_GIA` trong `assets/config.js`.
- `EMAIL_API` và `OPENALEX_API_KEY` trong `assets/config.js` không bắt buộc. Kho này công khai, nên mọi giá trị điền vào đều ai cũng xem được. Chỉ dùng email công vụ của đơn vị, không dùng email cá nhân.

## Cấu trúc thư mục

```
cam-nang/
├── index.html            khung trang, ô tìm kiếm, thứ tự nạp tệp
├── assets/
│   ├── config.js         cấu hình
│   ├── cam-nang.css      giao diện (máy tính, điện thoại, bản in)
│   ├── img/              logo Trường (dải tiêu đề), biểu tượng trang
│   └── js/
│       ├── util.js       hàm dùng chung, lưu trữ trên trình duyệt
│       ├── text.js       bỏ dấu, nhận diện ý định, đổi Việt → Anh, chấm điểm câu hỏi
│       ├── api.js        gọi OpenAlex, Crossref, DOAJ (hàng đợi, thử lại, lưu đệm)
│       ├── ui.js         thành phần giao diện (thẻ, biểu đồ cột, danh sách bài)
│       ├── f-trend.js    chức năng 2: xu hướng
│       ├── f-journal.js  chức năng 3: tìm tạp chí
│       ├── f-check.js    chức năng 4: bảng kiểm
│       ├── pages.js      các trang
│       └── app.js        điều hướng
└── data/                 nội dung soạn sẵn (xem bảng ở trên)
```
