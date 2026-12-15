// ⚠️ THAY THÔNG TIN THẬT TẠI ĐÂY – các giá trị có chữ "TODO" chỉ là nội dung mẫu.
export const site = {
  name: "HCOM GROUP",
  legalName: "Công ty TNHH HCOM GROUP",
  slogan: "Giải pháp số – Tăng trưởng vượt trội",
  sloganEn: "Digital Solutions – Exceptional Growth",
  url: "https://hcomgroup.vn", // TODO: tên miền thật
  hotlines: [
    { label: "0989.286.544", href: "tel:0989286544" },
    { label: "0898.733.888", href: "tel:0898733888" },
  ],
  zalos: [
    { label: "0989.286.544", href: "https://zalo.me/0989286544" },
    { label: "0898.733.888", href: "https://zalo.me/0898733888" },
  ],
  email: "hcomgroup.congviec@gmail.com",
  address: "298/137 Ngọc Hồi, xã Đại Thanh, thành phố Hà Nội, Việt Nam",
  facebook: "https://facebook.com/", // TODO
  tiktok: "https://tiktok.com/", // TODO
};

export const stats = [
  { value: "2", label: "Sàn TMĐT trọng tâm: Shopee & TikTok" },
  { value: "5", label: "Nhóm dịch vụ chuyên biệt" },
  { value: "AI", label: "Ứng dụng Livestream AI cho Shopee" },
  { value: "1:1", label: "Tư vấn trực tiếp qua Zalo & hotline" },
];

export const services = [
  { id: "van-hanh", icon: "store", title: "Vận hành Gian hàng Shopee & TikTok", desc: "Trọn gói từ thiết lập shop, đăng sản phẩm, tối ưu listing, chăm sóc khách đến đối soát – giúp bạn tập trung vào sản phẩm và nguồn hàng.", points: ["Setup & chuẩn hoá gian hàng", "Tối ưu SEO sản phẩm, hình ảnh", "Quản lý đơn hàng, chăm sóc khách", "Báo cáo hiệu quả hằng tuần"] },
  { id: "quang-cao", icon: "chart", title: "Tối ưu Quảng cáo", desc: "Chạy và tối ưu quảng cáo Shopee Ads, TikTok Shop Ads theo dữ liệu thật để giảm chi phí, tăng ROAS và đơn hàng ổn định.", points: ["Phân tích từ khoá & ngân sách", "Tối ưu ROAS / ACOS liên tục", "Thử nghiệm A/B nội dung", "Minh bạch số liệu theo ngày"] },
  { id: "vi-pham", icon: "shield", title: "Xử lý Vi phạm Shop", desc: "Hỗ trợ khiếu nại, gỡ cảnh báo, khôi phục sản phẩm và điểm phạt đúng quy định sàn – bảo vệ doanh thu và uy tín gian hàng.", points: ["Phân tích nguyên nhân vi phạm", "Soạn hồ sơ khiếu nại chuẩn sàn", "Khôi phục sản phẩm, gian hàng", "Tư vấn phòng ngừa rủi ro"] },
  { id: "livestream-ai", icon: "live", title: "Livestream AI Shopee", desc: "Giải pháp livestream bằng AI vận hành liên tục, giúp shop duy trì lượt xem, tương tác và chuyển đổi mà không phụ thuộc nhân sự.", points: ["Phát sóng ổn định nhiều khung giờ", "Kịch bản bán hàng tối ưu chuyển đổi", "Tiết kiệm chi phí nhân sự livestream", "Tích hợp sản phẩm & voucher"] },
  { id: "shopee-mall", icon: "award", title: "Lên Shopee Mall", desc: "Tư vấn và hỗ trợ hoàn thiện hồ sơ, điều kiện thương hiệu để đăng ký gian hàng Shopee Mall – nâng cao uy tín, tăng tỷ lệ chuyển đổi và lòng tin của người mua.", points: ["Đánh giá điều kiện & tiêu chí Mall", "Chuẩn bị hồ sơ thương hiệu, giấy tờ", "Đăng ký và theo dõi tiến trình duyệt", "Tối ưu gian hàng sau khi lên Mall"] },
];

export const process = [
  { n: "01", title: "Tư vấn & chẩn đoán", desc: "Đánh giá hiện trạng shop, ngành hàng, đối thủ và mục tiêu doanh thu." },
  { n: "02", title: "Xây chiến lược", desc: "Lập kế hoạch vận hành, quảng cáo và livestream phù hợp ngân sách." },
  { n: "03", title: "Triển khai", desc: "Đội ngũ chuyên trách thực thi, tối ưu hằng ngày và báo cáo minh bạch." },
  { n: "04", title: "Mở rộng quy mô", desc: "Nhân rộng sản phẩm hiệu quả, mở thêm kênh và gia tăng lợi nhuận." },
];

export const reasons = [
  { icon: "target", title: "Chuyên sâu Shopee & TikTok", desc: "Tập trung 100% vào hệ sinh thái sàn TMĐT, am hiểu thuật toán và chính sách mới nhất." },
  { icon: "data", title: "Ra quyết định bằng dữ liệu", desc: "Mọi thay đổi dựa trên số liệu, có báo cáo rõ ràng để bạn theo dõi hiệu quả." },
  { icon: "bolt", title: "Ứng dụng AI & tự động hoá", desc: "Livestream AI và công cụ số giúp tăng tốc vận hành, giảm chi phí." },
  { icon: "users", title: "Đồng hành tận tâm", desc: "Chuyên viên phụ trách riêng, phản hồi nhanh trong giờ làm việc và khi có sự cố." },
];

// Chỉ hiển thị khi có đánh giá THẬT của khách hàng (đã được đồng ý). Để mảng rỗng thì section tự ẩn.
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const faqs = [
  { q: "HCOM GROUP hỗ trợ những sàn nào?", a: "Chúng tôi tập trung vào Shopee và TikTok Shop, bao gồm vận hành gian hàng, quảng cáo, xử lý vi phạm và livestream AI." },
  { q: "Tôi chưa có shop thì có sử dụng dịch vụ được không?", a: "Được. Chúng tôi hỗ trợ từ khâu thiết lập gian hàng, chọn ngành hàng, đăng sản phẩm đến vận hành khi shop đã đi vào hoạt động." },
  { q: "Livestream AI Shopee hoạt động như thế nào?", a: "Hệ thống phát sóng tự động theo kịch bản bán hàng đã thiết kế, có thể chạy nhiều khung giờ liên tục để duy trì lượt xem và đơn hàng." },
  { q: "Shop bị vi phạm hoặc khoá thì xử lý ra sao?", a: "Chúng tôi phân tích nguyên nhân, chuẩn bị hồ sơ khiếu nại theo quy định của sàn và tư vấn cách tránh lặp lại vi phạm." },
  { q: "Chi phí dịch vụ được tính thế nào?", a: "Tuỳ theo quy mô và hạng mục. Hãy liên hệ để nhận báo giá phù hợp, không phát sinh chi phí ẩn." },
];

// Bảng giá Livestream AI Shopee (đã gồm: giá chưa bao gồm 8% VAT)
const baseFeatures = [
  "Giờ Live ~ 700 giờ/tháng",
  "Người mẫu AI: tùy chọn theo yêu cầu Shop",
  "Thiết lập Background theo yêu cầu Shop",
  "Kịch bản Livestream chuẩn",
  "Hỗ trợ Whitelist AI với sàn",
  "Tự động ghim sản phẩm",
  "Trả lời comment tự động",
];
export const pricing = [
  { name: "Basic", tag: "Phù hợp với Shop mới", price: "3.000.000", videos: 20, features: baseFeatures, extras: [] as string[], popular: false },
  { name: "Standard", tag: "Nhiều Shop chọn nhất", price: "3.500.000", videos: 20, features: baseFeatures, extras: ["Video TVC thực tế sản phẩm trên Live"], popular: true },
  { name: "Pro", tag: "Shop chuyên nghiệp", price: "4.000.000", videos: 40, features: baseFeatures, extras: ["Video TVC thực tế sản phẩm trên Live", "Trả lời comment theo kịch bản riêng từng Shop"], popular: false },
  { name: "Premium", tag: "Doanh nghiệp, Brand lớn", price: "5.000.000", videos: 60, features: baseFeatures, extras: ["Video TVC thực tế sản phẩm trên Live", "Trả lời comment theo kịch bản riêng từng Shop"], popular: false },
];

export const problemSolution = [
  { pIcon: "wallet", problem: "Chi phí thuê nhân sự livestream và vận hành studio quá cao nhưng doanh thu không ổn định.", sIcon: "users", sTitle: "Người mẫu AI chuyên nghiệp", solution: "Hình ảnh sắc nét, kịch bản livestream chuẩn theo từng sản phẩm, có thể chèn video TVC của thương hiệu." },
  { pIcon: "moon", problem: "Bỏ lỡ lượng lớn khách hàng mua sắm vào khung giờ đêm khuya hoặc sáng sớm.", sIcon: "clock", sTitle: "Phát sóng liên tục trên Shopee Live", solution: "Đón trọn mọi khung giờ vàng và giờ thấp điểm mà không phát sinh thêm chi phí nhân sự. Không cần mật khẩu, hỗ trợ Whitelist." },
  { pIcon: "repeat", problem: "Kịch bản live lặp lại nhàm chán, thiếu sự tương tác giữ chân người xem.", sIcon: "chat", sTitle: "Tự động ghim sản phẩm & trả lời bình luận", solution: "Giữ chân người xem và thúc đẩy chốt đơn đúng thời điểm, kể cả khi không có nhân viên trực." },
];

export const comparison = [
  { icon: "shield", criteria: "Kết nối với Shopee", hcom: "API chính thức, không cần mật khẩu", other: "Tùy đơn vị cung cấp", otherNeutral: true },
  { icon: "clock", criteria: "Thời lượng live / ngày", hcom: "Duy trì hơn 23 giờ / ngày", other: "Chỉ khoảng 12–18 giờ / ngày" },
  { icon: "bolt", criteria: "Tổng giờ live / tháng", hcom: "~700 giờ (tối đa công suất)", other: "Thường chỉ đạt ~500 giờ" },
  { icon: "wifi", criteria: "Mất kết nối, giật lag", hcom: "Hệ thống tối ưu, hạn chế gián đoạn", other: "Thường xuyên bị mất luồng live" },
  { icon: "eye", criteria: "Mất hình còn tiếng", hcom: "Hình ảnh & âm thanh đồng bộ", other: "Dễ lỗi mất hình, chỉ còn tiếng" },
  { icon: "headset", criteria: "Vận hành & giám sát", hcom: "HCOM theo dõi & xử lý kỹ thuật 24/7", other: "Khách tự kiểm tra, tự canh live" },
];

export type Status = "ok" | "bad" | "warn";
export const formCols = [
  { name: "Livestream AI HCOM", sub: "Tự động ~24/7 • API chính thống", badge: "★ Tối ưu nhất", hcom: true },
  { name: "Auto live (phát lại)", sub: "Treo video cơ bản" },
  { name: "Người thật", sub: "Thuê mẫu & studio" },
];
export const formRows: { icon: string; criteria: string; cells: { s: Status; t: string }[] }[] = [
  { icon: "wallet", criteria: "Chi phí vận hành", cells: [{ s: "ok", t: "Hợp lý, tối ưu" }, { s: "ok", t: "Thấp" }, { s: "bad", t: "Rất cao" }] },
  { icon: "clock", criteria: "Thời gian live", cells: [{ s: "ok", t: "~24/7 (~700h/tháng)" }, { s: "ok", t: "24/7" }, { s: "bad", t: "2–3 giờ / ca" }] },
  { icon: "chat", criteria: "Tương tác bình luận", cells: [{ s: "ok", t: "Tự động phản hồi" }, { s: "bad", t: "Không có" }, { s: "ok", t: "Tốt" }] },
  { icon: "shield", criteria: "Tuân thủ chính sách sàn", cells: [{ s: "ok", t: "API chính thức + Whitelist" }, { s: "warn", t: "Có rủi ro bị quét" }, { s: "ok", t: "An toàn" }] },
];

export const steps = [
  { n: "01", icon: "wallet", title: "Chốt gói & thanh toán", desc: "Khách hàng chọn gói dịch vụ phù hợp (1 tháng hoặc combo 3–6 tháng), thanh toán và bắt đầu triển khai ngay.", flow: "Chọn gói ➜ Thanh toán ➜ Kích hoạt" },
  { n: "02", icon: "upload", title: "Cung cấp thông tin", desc: "Khách hàng điền form nhanh với 3 đầu mục cơ bản:", list: ["Link sản phẩm", "Logo shop", "Thông tin SP"], note: "(Phần còn lại HCOM xử lý 100%)" },
  { n: "03", icon: "checkcircle", title: "Duyệt demo Background & AI", desc: "HCOM GROUP dựng Background + Người mẫu AI và gửi video demo để khách hàng kiểm duyệt trực tiếp:", flow: "Chưa đúng ➜ Chỉnh\nĐúng ➜ Chốt" },
  { n: "04", icon: "live", title: "Hoàn thiện & lên live", desc: "Sau khi khách chốt mẫu, HCOM hoàn thiện trọn bộ video AI và phát Livestream AI trên Shopee qua API chính thức.", flow: "● Vận hành ~24/7 • Giám sát kỹ thuật", last: true },
];
