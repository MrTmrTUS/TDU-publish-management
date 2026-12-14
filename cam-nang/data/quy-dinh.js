/*
 * QUY ĐỊNH CỦA TRƯỜNG
 * ------------------------------------------------------------------
 * Cập nhật mỗi học kỳ hoặc khi có văn bản mới.
 *
 * DANH MỤC TẠP CHÍ (theo Thông báo số 735/TB-ĐHTĐ):
 *   Nhập tạp chí vào `khuyenKhich` / `khongKhuyenKhich` theo mẫu:
 *     { ten: 'Tên tạp chí', issn: ['1234-5678', '8765-4321'], ghiChu: 'ghi chú (nếu có)' }
 *   Nhà xuất bản không khuyến khích (nếu văn bản quy định theo nhà xuất bản):
 *     { ten: 'Tên nhà xuất bản', ghiChu: '...' }
 *   Khi tìm tạp chí, cẩm nang tự gắn nhãn "Trường khuyến khích" / "Trường không khuyến khích"
 *   theo ISSN (hoặc theo tên nhà xuất bản).
 *   Danh mục để trống cho đến khi đơn vị quản lý khoa học nhập theo văn bản gốc.
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.quyDinh = {
  capNhat: '14/12/2026',

  vanBan: [
    {
      so: '648/TB-ĐHTĐ', ngay: '10/9/2026', coQuan: 'Trường Đại học Thành Đông',
      ten: 'Thông báo về chỉ tiêu công bố khoa học năm học 2026–2027',
      tomTat: 'Bình quân mỗi giảng viên toàn thời gian có ít nhất 0,6 bài báo khoa học/năm, trong đó ít nhất 0,3 bài/năm thuộc danh mục Web of Science hoặc Scopus.',
      u: ''
    },
    {
      so: '735/TB-ĐHTĐ', ngay: '09/10/2026', coQuan: 'Trường Đại học Thành Đông',
      ten: 'Thông báo về danh mục tạp chí khuyến khích, không khuyến khích công bố và quy định xét hỗ trợ kinh phí',
      tomTat: 'Danh mục tạp chí Trường khuyến khích, không khuyến khích; điều kiện xét hỗ trợ kinh phí công bố.',
      u: ''
    },
    {
      so: 'Quy chế chi tiêu nội bộ', ngay: '', coQuan: 'Trường Đại học Thành Đông',
      ten: 'Quy chế chi tiêu nội bộ',
      tomTat: 'Chính sách hỗ trợ, khen thưởng bài báo quốc tế.',
      u: ''
    },
    {
      so: '83/2026/TT-BGDĐT', ngay: '30/9/2026', coQuan: 'Bộ Giáo dục và Đào tạo',
      ten: 'Thông tư quy định Chuẩn cơ sở giáo dục đại học',
      tomTat: 'Quy định mức tối thiểu về sản phẩm nghiên cứu trên mỗi giảng viên.',
      u: ''
    },
    {
      so: '28/2026/NQ-HĐND', ngay: '25/9/2026', coQuan: 'Hội đồng nhân dân thành phố Hải Phòng',
      ten: 'Nghị quyết về kinh phí, mức hỗ trợ và sản phẩm khoa học',
      tomTat: 'Quy định kinh phí, mức hỗ trợ và sản phẩm khoa học trên địa bàn thành phố.',
      u: ''
    }
  ],

  chiTieu: {
    namHoc: '2026–2027',
    baiMoiGv: 0.6,
    baiWosScopusMoiGv: 0.3,
    vanBan: '648/TB-ĐHTĐ'
  },

  /* Danh mục tạp chí theo Thông báo số 735/TB-ĐHTĐ — nhập theo văn bản gốc. */
  khuyenKhich: [],
  khongKhuyenKhich: [],
  nhaXuatBanKhongKhuyenKhich: [],

  ghiChuDanhMuc: 'Danh mục tạp chí theo Thông báo số 735/TB-ĐHTĐ chưa được nhập vào cẩm nang. Trong thời gian này, đối chiếu trực tiếp với văn bản gốc trước khi nộp bài.'
};
