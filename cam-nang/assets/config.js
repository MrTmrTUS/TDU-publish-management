/*
 * CẤU HÌNH CẨM NANG
 * Sửa các giá trị dưới đây rồi đẩy lên GitHub; trang tự cập nhật sau 1–2 phút.
 */
window.CN = window.CN || {};
CN.config = {
  TEN_TRANG: 'Cẩm nang điện tử công bố quốc tế',
  TEN_TRUONG: 'Trường Đại học Thành Đông',
  DON_VI_BIEN_SOAN: 'Khoa Kinh tế và Quản trị Kinh doanh – Trường Đại học Thành Đông',
  /* Tên nhóm tác giả muốn hiển thị ở trang Giới thiệu (để trống nếu không hiển thị). */
  NHOM_TAC_GIA: '',
  PHIEN_BAN: '1.0 – bản chạy thử',
  NGAY_RA_SOAT: '14/12/2026',

  /* Liên kết với Cổng hỗ trợ và quản lý nghiên cứu (cùng kho GitHub). */
  LINK_CONG: '../',
  LINK_KE_KHAI: '../#/ke-khai',

  /* Biểu mẫu góp ý / gửi câu hỏi chưa có lời giải (ví dụ Google Form). Để trống nếu chưa có. */
  LINK_GOP_Y: '',

  /*
   * Email công vụ (không bắt buộc). Nếu điền, cẩm nang gửi kèm email này khi tra OpenAlex và Crossref
   * để được xếp vào nhóm "polite pool" (tra nhanh hơn). Không điền email cá nhân.
   */
  EMAIL_API: '',
  /* Khóa API OpenAlex (không bắt buộc; miễn phí tại openalex.org). */
  OPENALEX_API_KEY: '',

  /* Tìm tạp chí: đếm bài đăng từ ngày 1/1 của (năm hiện tại − SO_NAM_TAP_CHI). Ví dụ năm 2026 → từ 2024. */
  SO_NAM_TAP_CHI: 2,
  /* Số ngày từ nhận đến đăng: tính trên các bài đăng trong SO_THANG_THOI_GIAN tháng gần nhất. */
  SO_THANG_THOI_GIAN: 12,
  /* Số tạp chí hiển thị trước, tối đa khi bấm "Xem thêm". */
  SO_TAP_CHI: 10,
  TOI_DA_TAP_CHI: 25
};
