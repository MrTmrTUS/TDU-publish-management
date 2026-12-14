/*
 * NGÀNH VÀ CHỦ ĐỀ XU HƯỚNG
 * ------------------------------------------------------------------
 * Mỗi ngành gồm:
 *  - id, ten (tên đầy đủ), ngan (tên ngắn dùng trong ví dụ của phần Hỏi đáp)
 *  - alias: các cách người dùng hay gõ tên ngành (có dấu hoặc không dấu đều được)
 *  - subfield: mã nhóm ngành (subfield) của OpenAlex, dùng cho mục
 *    "Chủ đề tăng nhanh theo phân loại tự động của OpenAlex"
 *    (tra mã tại https://api.openalex.org/subfields)
 *  - chuDe: các chủ đề theo dõi xu hướng.
 *      vi = tên tiếng Việt hiển thị
 *      en = từ khóa tiếng Anh tìm trong TIÊU ĐỀ bài báo (OpenAlex).
 *           Đặt cụm từ trong dấu "..." để tìm đúng cụm.
 *
 * Muốn thêm chủ đề cho ngành mình: thêm một dòng { vi: '...', en: '...' }.
 */
window.CN = window.CN || {};
CN.data = CN.data || {};

CN.data.nganh = [
  {
    id: 'ke-toan', ten: 'Kế toán – Kiểm toán', ngan: 'Kế toán',
    alias: ['kế toán', 'kiểm toán', 'kế toán kiểm toán', 'ngành kế toán', 'accounting', 'auditing', 'accounting and auditing'],
    subfield: [1402],
    chuDe: [
      { vi: 'Trí tuệ nhân tạo trong kiểm toán', en: 'artificial intelligence audit' },
      { vi: 'Công bố thông tin ESG', en: 'ESG disclosure' },
      { vi: 'Kế toán carbon', en: '"carbon accounting"' },
      { vi: 'Báo cáo tích hợp', en: '"integrated reporting"' },
      { vi: 'Báo cáo phát triển bền vững', en: '"sustainability reporting"' },
      { vi: 'Bảo đảm (assurance) báo cáo bền vững', en: '"sustainability assurance"' },
      { vi: 'Chất lượng kiểm toán', en: '"audit quality"' },
      { vi: 'Quản trị lợi nhuận', en: '"earnings management"' },
      { vi: 'Blockchain trong kế toán – kiểm toán', en: 'blockchain accounting' },
      { vi: 'Tránh thuế của doanh nghiệp', en: '"tax avoidance"' }
    ]
  },
  {
    id: 'tai-chinh', ten: 'Tài chính – Ngân hàng', ngan: 'Tài chính',
    alias: ['tài chính', 'ngân hàng', 'tài chính ngân hàng', 'tài chính - ngân hàng', 'ngành tài chính', 'finance', 'banking', 'finance and banking'],
    subfield: [2003],
    chuDe: [
      { vi: 'Công nghệ tài chính (Fintech)', en: 'fintech' },
      { vi: 'Tài chính xanh', en: '"green finance"' },
      { vi: 'Trái phiếu xanh', en: '"green bonds"' },
      { vi: 'Tài chính toàn diện', en: '"financial inclusion"' },
      { vi: 'Hiểu biết tài chính', en: '"financial literacy"' },
      { vi: 'Tài chính khí hậu', en: '"climate finance"' },
      { vi: 'Tiền mã hóa', en: 'cryptocurrency' },
      { vi: 'Tiền số của ngân hàng trung ương (CBDC)', en: '"central bank digital currency"' },
      { vi: 'Ngân hàng số', en: '"digital banking"' },
      { vi: 'Nợ xấu', en: '"non-performing loans"' }
    ]
  },
  {
    id: 'qtkd', ten: 'Quản trị kinh doanh', ngan: 'Quản trị kinh doanh',
    alias: ['quản trị kinh doanh', 'qtkd', 'kinh doanh', 'quản trị doanh nghiệp', 'business administration', 'management', 'business management'],
    subfield: [1408, 1405],
    chuDe: [
      { vi: 'Chuyển đổi số doanh nghiệp', en: '"digital transformation" firms' },
      { vi: 'AI tạo sinh trong doanh nghiệp', en: '"generative AI" business' },
      { vi: 'Kinh tế tuần hoàn trong doanh nghiệp', en: '"circular economy" business' },
      { vi: 'Đổi mới mô hình kinh doanh', en: '"business model innovation"' },
      { vi: 'Năng lực động', en: '"dynamic capabilities"' },
      { vi: 'Ý định khởi nghiệp', en: '"entrepreneurial intention"' },
      { vi: 'Đổi mới mở', en: '"open innovation"' },
      { vi: 'Doanh nghiệp gia đình', en: '"family firms"' },
      { vi: 'Đổi mới xanh', en: '"green innovation"' }
    ]
  },
  {
    id: 'marketing', ten: 'Marketing', ngan: 'Marketing',
    alias: ['marketing', 'tiếp thị', 'ngành marketing', 'digital marketing', 'marketing số'],
    subfield: [1406],
    chuDe: [
      { vi: 'Marketing người ảnh hưởng (influencer)', en: '"influencer marketing"' },
      { vi: 'Bán hàng qua livestream', en: '"live streaming" shopping' },
      { vi: 'Ý định mua sản phẩm xanh', en: '"green purchase intention"' },
      { vi: 'Trải nghiệm khách hàng', en: '"customer experience"' },
      { vi: 'Chatbot và hành vi khách hàng', en: 'chatbots consumers' },
      { vi: 'Truyền miệng điện tử (eWOM)', en: 'eWOM' },
      { vi: 'Marketing trên mạng xã hội', en: '"social media marketing"' },
      { vi: 'Trí tuệ nhân tạo trong marketing', en: '"artificial intelligence" marketing' }
    ]
  },
  {
    id: 'kinh-te', ten: 'Kinh tế (kinh tế học, phát triển, quốc tế)', ngan: 'Kinh tế',
    alias: ['kinh tế', 'kinh tế học', 'kinh tế phát triển', 'kinh tế quốc tế', 'kinh tế đầu tư', 'economics', 'development economics', 'international economics'],
    subfield: [2002],
    chuDe: [
      { vi: 'Kinh tế số', en: '"digital economy"' },
      { vi: 'Chuyển dịch năng lượng', en: '"energy transition"' },
      { vi: 'Thuế carbon', en: '"carbon tax"' },
      { vi: 'Rủi ro địa chính trị', en: '"geopolitical risk"' },
      { vi: 'Chuỗi giá trị toàn cầu', en: '"global value chains"' },
      { vi: 'Tăng trưởng xanh', en: '"green growth"' },
      { vi: 'Bất bình đẳng thu nhập', en: '"income inequality"' }
    ]
  },
  {
    id: 'du-lich', ten: 'Du lịch – Khách sạn', ngan: 'Du lịch',
    alias: ['du lịch', 'khách sạn', 'du lịch khách sạn', 'lữ hành', 'quản trị dịch vụ du lịch và lữ hành', 'nhà hàng', 'tourism', 'hospitality'],
    subfield: [1409],
    chuDe: [
      { vi: 'Du lịch thông minh', en: '"smart tourism"' },
      { vi: 'Du lịch bền vững', en: '"sustainable tourism"' },
      { vi: 'Robot dịch vụ trong khách sạn', en: 'robots hospitality' },
      { vi: 'Thực tế ảo trong du lịch', en: '"virtual reality" tourism' },
      { vi: 'Du lịch nông thôn', en: '"rural tourism"' },
      { vi: 'Du lịch chăm sóc sức khỏe', en: '"wellness tourism"' },
      { vi: 'Hình ảnh điểm đến', en: '"destination image"' },
      { vi: 'Du lịch dựa vào cộng đồng', en: '"community-based tourism"' }
    ]
  },
  {
    id: 'logistics', ten: 'Logistics – Quản lý chuỗi cung ứng', ngan: 'Logistics',
    alias: ['logistics', 'chuỗi cung ứng', 'quản lý chuỗi cung ứng', 'logistics và quản lý chuỗi cung ứng', 'supply chain', 'supply chain management'],
    subfield: [1803, 3313],
    chuDe: [
      { vi: 'Khả năng phục hồi của chuỗi cung ứng', en: '"supply chain resilience"' },
      { vi: 'Logistics xanh', en: '"green logistics"' },
      { vi: 'Blockchain trong chuỗi cung ứng', en: 'blockchain "supply chain"' },
      { vi: 'Giao hàng chặng cuối', en: '"last-mile delivery"' },
      { vi: 'Logistics ngược', en: '"reverse logistics"' },
      { vi: 'Bản sao số (digital twin) trong chuỗi cung ứng', en: '"digital twin" "supply chain"' },
      { vi: 'Số hóa chuỗi cung ứng', en: '"supply chain" digitalization' }
    ]
  },
  {
    id: 'tmdt', ten: 'Thương mại điện tử – Hệ thống thông tin quản lý', ngan: 'Thương mại điện tử',
    alias: ['thương mại điện tử', 'tmđt', 'hệ thống thông tin quản lý', 'kinh doanh số', 'e-commerce', 'ecommerce', 'information systems'],
    subfield: [1404, 1710],
    chuDe: [
      { vi: 'Thương mại xã hội (social commerce)', en: '"social commerce"' },
      { vi: 'Thanh toán số', en: '"digital payment"' },
      { vi: 'Mua trước trả sau', en: '"buy now pay later"' },
      { vi: 'Thương mại điện tử xuyên biên giới', en: '"cross-border e-commerce"' },
      { vi: 'Chấp nhận công nghệ (TAM, UTAUT)', en: 'UTAUT' },
      { vi: 'Niềm tin trong thương mại điện tử', en: 'trust "e-commerce"' }
    ]
  },
  {
    id: 'nhan-luc', ten: 'Quản trị nhân lực – Hành vi tổ chức', ngan: 'Quản trị nhân lực',
    alias: ['quản trị nhân lực', 'nhân lực', 'nhân sự', 'quản trị nguồn nhân lực', 'nguồn nhân lực', 'hành vi tổ chức', 'human resource management', 'hrm', 'organizational behavior'],
    subfield: [1407],
    chuDe: [
      { vi: 'Làm việc từ xa, làm việc kết hợp', en: '"remote work"' },
      { vi: 'Quản trị nhân lực xanh', en: '"green human resource management"' },
      { vi: 'Gắn kết với công việc', en: '"work engagement"' },
      { vi: 'Lãnh đạo phục vụ', en: '"servant leadership"' },
      { vi: 'An toàn tâm lý', en: '"psychological safety"' },
      { vi: 'Trí tuệ nhân tạo trong quản trị nhân lực', en: '"artificial intelligence" "human resource"' },
      { vi: 'Kiệt sức nghề nghiệp của nhân viên', en: 'burnout employees' }
    ]
  },
  {
    id: 'giao-duc', ten: 'Giáo dục – Giáo dục đại học', ngan: 'Giáo dục',
    alias: ['giáo dục', 'giáo dục đại học', 'giảng dạy', 'sư phạm', 'quản lý giáo dục', 'education', 'higher education'],
    subfield: [3304],
    chuDe: [
      { vi: 'ChatGPT trong giáo dục', en: 'ChatGPT education' },
      { vi: 'AI tạo sinh trong giáo dục đại học', en: '"generative AI" "higher education"' },
      { vi: 'Học tập kết hợp', en: '"blended learning"' },
      { vi: 'Lớp học đảo ngược', en: '"flipped classroom"' },
      { vi: 'Giáo dục STEM', en: '"STEM education"' },
      { vi: 'Học tập cá nhân hóa', en: '"personalized learning"' },
      { vi: 'Khả năng có việc làm của sinh viên tốt nghiệp', en: '"graduate employability"' },
      { vi: 'Chứng chỉ vi mô (micro-credentials)', en: 'micro-credentials' }
    ]
  },
  {
    id: 'luat', ten: 'Luật – Luật kinh tế', ngan: 'Luật',
    alias: ['luật', 'luật kinh tế', 'pháp luật', 'luật học', 'law', 'legal studies'],
    subfield: [3308],
    chuDe: [
      { vi: 'Pháp luật về trí tuệ nhân tạo', en: '"artificial intelligence" regulation' },
      { vi: 'Bảo vệ dữ liệu cá nhân', en: '"data protection" law' },
      { vi: 'Hợp đồng thông minh', en: '"smart contracts" law' },
      { vi: 'Tranh tụng về biến đổi khí hậu', en: '"climate litigation"' },
      { vi: 'Điều chỉnh pháp luật đối với nền tảng số', en: '"digital platforms" regulation' }
    ]
  },
  {
    id: 'cntt', ten: 'Công nghệ thông tin', ngan: 'Công nghệ thông tin',
    alias: ['công nghệ thông tin', 'cntt', 'tin học', 'khoa học máy tính', 'information technology', 'computer science'],
    subfield: [1702, 1710, 1712],
    chuDe: [
      { vi: 'Mô hình ngôn ngữ lớn (LLM)', en: '"large language models"' },
      { vi: 'Học liên kết (federated learning)', en: '"federated learning"' },
      { vi: 'Trí tuệ nhân tạo có thể giải thích (XAI)', en: '"explainable artificial intelligence"' },
      { vi: 'Phát hiện xâm nhập bằng học sâu', en: '"intrusion detection" "deep learning"' },
      { vi: 'Điện toán biên', en: '"edge computing"' },
      { vi: 'Bản sao số (digital twin)', en: '"digital twin"' }
    ]
  },
  {
    id: 'ngon-ngu', ten: 'Ngôn ngữ Anh', ngan: 'Ngôn ngữ Anh',
    alias: ['ngôn ngữ anh', 'tiếng anh', 'ngoại ngữ', 'giảng dạy tiếng anh', 'english language', 'linguistics', 'tesol'],
    subfield: [3310],
    chuDe: [
      { vi: 'ChatGPT trong học viết tiếng Anh', en: 'ChatGPT EFL' },
      { vi: 'Giảng dạy bằng tiếng Anh (EMI)', en: '"English-medium instruction"' },
      { vi: 'Học ngôn ngữ qua thiết bị di động', en: '"mobile-assisted language learning"' },
      { vi: 'Lo âu khi học ngoại ngữ', en: '"foreign language anxiety"' },
      { vi: 'Chuyển ngữ linh hoạt (translanguaging)', en: 'translanguaging' },
      { vi: 'Phản hồi tự động cho bài viết', en: '"automated writing evaluation"' }
    ]
  },
  {
    id: 'y-duoc', ten: 'Y tế – Điều dưỡng – Dược', ngan: 'Điều dưỡng – Dược',
    alias: ['điều dưỡng', 'dược', 'dược học', 'y tế', 'y học', 'sức khỏe', 'nursing', 'pharmacy', 'health'],
    subfield: [2739, 3003],
    chuDe: [
      { vi: 'Trí tuệ nhân tạo trong điều dưỡng', en: '"artificial intelligence" nursing' },
      { vi: 'Kiệt sức của điều dưỡng', en: 'burnout nurses' },
      { vi: 'Khám chữa bệnh từ xa (telehealth)', en: 'telehealth' },
      { vi: 'Quản lý sử dụng kháng sinh', en: '"antimicrobial stewardship"' },
      { vi: 'Tuân thủ dùng thuốc', en: '"medication adherence"' },
      { vi: 'Hiểu biết sức khỏe số', en: '"digital health literacy"' }
    ]
  }
];
