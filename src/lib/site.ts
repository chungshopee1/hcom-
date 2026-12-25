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
  { id: "van-hanh", icon: "store", href: "/dich-vu-van-hanh-shopee", cta: "Xem bảng giá vận hành Shopee", title: "Vận hành Gian hàng Shopee & TikTok", desc: "Trọn gói từ thiết lập shop, đăng sản phẩm, tối ưu listing, chăm sóc khách đến đối soát – giúp bạn tập trung vào sản phẩm và nguồn hàng.", points: ["Setup & chuẩn hoá gian hàng", "Tối ưu SEO sản phẩm, hình ảnh", "Quản lý đơn hàng, chăm sóc khách", "Báo cáo hiệu quả hằng tuần"] },
  { id: "quang-cao", icon: "chart", href: "/quang-cao-shopee", cta: "Xem bảng giá care quảng cáo", title: "Tối ưu Quảng cáo", desc: "Chạy và tối ưu quảng cáo Shopee Ads, TikTok Shop Ads theo dữ liệu thật để giảm chi phí, tăng ROAS và đơn hàng ổn định.", points: ["Phân tích từ khoá & ngân sách", "Tối ưu ROAS / ACOS liên tục", "Thử nghiệm A/B nội dung", "Minh bạch số liệu theo ngày"] },
  { id: "vi-pham", icon: "shield", title: "Xử lý Vi phạm Shop", desc: "Hỗ trợ khiếu nại, gỡ cảnh báo, khôi phục sản phẩm và điểm phạt đúng quy định sàn – bảo vệ doanh thu và uy tín gian hàng.", points: ["Phân tích nguyên nhân vi phạm", "Soạn hồ sơ khiếu nại chuẩn sàn", "Khôi phục sản phẩm, gian hàng", "Tư vấn phòng ngừa rủi ro"] },
  { id: "livestream-ai", icon: "live", title: "Livestream AI Shopee", desc: "Giải pháp livestream bằng AI vận hành liên tục, giúp shop duy trì lượt xem, tương tác và chuyển đổi mà không phụ thuộc nhân sự.", points: ["Phát sóng ổn định nhiều khung giờ", "Kịch bản bán hàng tối ưu chuyển đổi", "Tiết kiệm chi phí nhân sự livestream", "Tích hợp sản phẩm & voucher"] },
  { id: "shopee-mall", icon: "award", title: "Lên Shopee Mall", desc: "Tư vấn và hỗ trợ hoàn thiện hồ sơ, điều kiện thương hiệu để đăng ký gian hàng Shopee Mall – nâng cao uy tín, tăng tỷ lệ chuyển đổi và lòng tin của người mua.", points: ["Đánh giá điều kiện & tiêu chí Mall", "Chuẩn bị hồ sơ thương hiệu, giấy tờ", "Đăng ký và theo dõi tiến trình duyệt", "Tối ưu gian hàng sau khi lên Mall"] },
  { id: "xay-shop", icon: "store", href: "/xay-dung-shop-shopee", cta: "Xem bảng giá xây shop", title: "Xây dựng Shop Shopee", desc: "Khởi tạo, thiết kế và tối ưu SEO gian hàng Shopee từ A–Z, kèm đào tạo vận hành 1:1 để bạn sẵn sàng bán hàng.", points: ["Tạo shop, đăng sản phẩm chuẩn SEO", "Thiết kế ảnh sản phẩm & banner trang trí", "Thiết lập marketing nội sàn, quảng cáo", "4 gói từ 2.500.000đ đến 10.000.000đ"] },
  { id: "tang-follow", icon: "users", href: "/dich-vu-tang-follow", cta: "Xem bảng giá", title: "Dịch vụ Tăng Follow Shopee", desc: "Giúp gian hàng xây dựng niềm tin ban đầu với lượng người theo dõi tốt hơn, hỗ trợ shop mới và shop cần nâng chỉ số tham gia chương trình của sàn.", points: ["Gói 1.000 follow: 80.000đ", "Gói 10.000 follow: 750.000đ", "Báo giá minh bạch, tư vấn qua Zalo", "Kết hợp tối ưu gian hàng để tăng chuyển đổi"] },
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

// ===== Dịch vụ tăng follow (trang /dich-vu-tang-follow) =====
export const followPlans = [
  { qty: "1.000", price: "80.000", unit: "80đ", note: "Phù hợp để bắt đầu và thử nghiệm", highlight: false },
  { qty: "10.000", price: "750.000", unit: "75đ", note: "Tiết kiệm 50.000đ so với mua lẻ 10 gói 1.000", highlight: true },
];
export const followBenefits = [
  { icon: "users", title: "Tăng độ tin cậy ban đầu", desc: "Gian hàng có lượng người theo dõi tốt tạo ấn tượng đáng tin hơn với người mua lần đầu." },
  { icon: "chart", title: "Hỗ trợ chuyển đổi", desc: "Kết hợp với nội dung, ưu đãi và quảng cáo để cải thiện tỷ lệ chuyển đổi đơn hàng." },
  { icon: "target", title: "Phù hợp shop mới", desc: "Dành cho shop mới mở, hoặc shop cần nâng chỉ số để tham gia các chương trình của sàn." },
];
export const followSteps = [
  { n: "01", title: "Chọn gói & gửi thông tin", desc: "Chọn số lượng phù hợp và gửi link gian hàng cần tăng follow." },
  { n: "02", title: "Xác nhận & thanh toán", desc: "HCOM xác nhận đơn, báo thời gian triển khai và hướng dẫn thanh toán." },
  { n: "03", title: "Triển khai", desc: "Đội ngũ thực hiện theo đúng gói đã chọn và cập nhật tiến độ cho bạn." },
  { n: "04", title: "Nghiệm thu & hỗ trợ", desc: "Bàn giao kết quả, giải đáp thắc mắc và tư vấn bước tối ưu gian hàng tiếp theo." },
];
export const followNotes = [
  "Kết quả tăng trưởng không đồng nghĩa với cam kết doanh thu; doanh số còn phụ thuộc sản phẩm, giá, hình ảnh và dịch vụ của shop.",
  "Chính sách của sàn có thể thay đổi; HCOM sẽ tư vấn cách triển khai phù hợp tại thời điểm thực hiện.",
  "Vui lòng cung cấp thông tin gian hàng chính xác để việc triển khai diễn ra đúng yêu cầu.",
];
export const followFaqs = [
  { q: "Báo giá dịch vụ tăng follow như thế nào?", a: "Hiện có hai gói: 1.000 follow giá 80.000đ và 10.000 follow giá 750.000đ. Bạn cần số lượng khác, hãy liên hệ để được báo giá riêng." },
  { q: "Tăng follow có giúp tăng doanh thu ngay không?", a: "Follow giúp gian hàng trông đáng tin hơn, nhưng doanh thu phụ thuộc nhiều yếu tố như sản phẩm, giá bán, hình ảnh, quảng cáo và chăm sóc khách. HCOM có thể tư vấn kết hợp các giải pháp này." },
  { q: "Shop mới có nên tăng follow không?", a: "Shop mới thường cần xây dựng niềm tin ban đầu. Bạn nên kết hợp tăng follow với tối ưu gian hàng và sản phẩm để đạt hiệu quả tốt hơn." },
  { q: "HCOM có hỗ trợ xử lý vi phạm shop không?", a: "Có. HCOM cung cấp dịch vụ xử lý vi phạm shop, bạn có thể xem thêm trong mục Dịch vụ hoặc liên hệ để được tư vấn." },
  { q: "Thời gian thực hiện là bao lâu?", a: "Thời gian phụ thuộc số lượng và tình trạng gian hàng. Chuyên viên sẽ báo thời gian dự kiến khi xác nhận đơn." },
];

// ===== Dịch vụ vận hành Shopee (trang /dich-vu-van-hanh-shopee) =====
export const opsPrice = { fixed: "20.000.000", vat: "1.600.000", total: "21.600.000", months: 3, revenueRate: "2,5%" };
export const opsPains = [
  "Thiếu nhân sự chuyên môn sâu về sàn thương mại điện tử.",
  "Chi phí quảng cáo cao nhưng đơn hàng không tương xứng.",
  "Gian hàng chưa chuyên nghiệp, tỷ lệ chuyển đổi thấp.",
  "Bị phạt điểm, hạn chế shop do vi phạm chính sách mà chưa rõ nguyên nhân.",
];
export const opsGains = [
  { icon: "users", title: "Đội ngũ chuyên trách", desc: "Chuyên viên vận hành phụ trách riêng gian hàng của bạn." },
  { icon: "chart", title: "Tối ưu chi phí", desc: "Giảm áp lực nhân sự nội bộ, kiểm soát ngân sách quảng cáo theo dữ liệu." },
  { icon: "target", title: "Quy trình rõ ràng", desc: "Vận hành theo các hạng mục chuẩn, báo cáo định kỳ minh bạch." },
];
export const opsFor = [
  { icon: "store", title: "Shop mới", desc: "Cần xây nền tảng gian hàng chuẩn ngay từ đầu." },
  { icon: "chart", title: "Shop cần tăng trưởng", desc: "Đang bán nhưng doanh thu chững lại, cần tối ưu để bứt phá." },
  { icon: "award", title: "Thương hiệu / Mall", desc: "Muốn chuyên nghiệp hoá hình ảnh và vận hành Shopee Mall." },
];
export const opsModules = [
  ["Nghiên cứu thị trường", "Phân tích từ khoá, đối thủ và định hướng sản phẩm."],
  ["Thiết lập gian hàng", "Cấu hình shop, vận chuyển, thanh toán và rà soát sức khoẻ gian hàng."],
  ["Hình ảnh & trang trí shop", "Banner, ảnh bìa, khung ảnh và giao diện theo mùa."],
  ["Nội dung & SEO sản phẩm", "Tối ưu tiêu đề, mô tả và từ khoá để tăng hiển thị tự nhiên."],
  ["Chiến lược giá & khuyến mãi", "Thiết lập giá, phễu sản phẩm và biên độ giảm giá hợp lý."],
  ["Công cụ marketing Shopee", "Voucher, combo, mua kèm, Flash Sale của shop."],
  ["Tối ưu quảng cáo", "Thiết lập và tối ưu Shopee Ads, theo dõi ROAS/ACOS thường xuyên."],
  ["Chương trình & campaign sàn", "Đăng ký các đợt sale lớn, chuẩn bị tồn kho và nội dung."],
  ["Chăm sóc khách hàng", "Kịch bản tư vấn, xử lý khiếu nại và chăm sóc sau bán."],
  ["Kéo traffic ngoài sàn", "Kết hợp mạng xã hội, KOC/KOL để mở rộng tệp khách."],
  ["Vận hành & xử lý đơn", "Quy trình đơn hàng, tồn kho, đối soát và xử lý hoàn/hủy."],
  ["Báo cáo & chiến lược", "Báo cáo tuần/tháng, đề xuất cải tiến và kế hoạch mở rộng."],
] as const;
export const opsRules = [
  ["Căn cứ số liệu Shopee", "Đối soát theo báo cáo Phân tích bán hàng và dữ liệu đơn hàng trên Shopee."],
  ["Không tính đơn hủy, hoàn/trả", "Đơn bị hủy hoặc hoàn/trả không được tính vào doanh số tính phí."],
  ["Không trừ lặp", "Khoản nào Shopee đã loại khỏi doanh số nguồn thì không bị khấu trừ thêm."],
  ["Tính riêng từng tháng", "Không cộng dồn doanh thu giữa các tháng để tính tỷ lệ phí."],
] as const;
export const opsFaqs = [
  { q: "Dịch vụ vận hành Shopee gồm những hạng mục nào?", a: "Gồm 12 hạng mục từ nghiên cứu thị trường, thiết lập và trang trí gian hàng, tối ưu sản phẩm, quảng cáo, chăm sóc khách đến báo cáo định kỳ. Chi tiết xem ở phần trên." },
  { q: "Giá dịch vụ được tính như thế nào?", a: "Phí cố định 20.000.000đ cho hợp đồng 3 tháng (cộng VAT 8% = 21.600.000đ), cộng phí doanh thu 2,5% trên doanh số tính phí mỗi tháng (áp dụng cho Shop mới, theo thỏa thuận hai bên)." },
  { q: "Giá đã bao gồm ngân sách quảng cáo chưa?", a: "Chưa. Ngân sách quảng cáo và các chi phí booking được tính riêng." },
  { q: "Shop đang giảm doanh thu có nhận không?", a: "Có thể. HCOM sẽ rà soát tình trạng gian hàng và tư vấn hướng xử lý trước khi hai bên thống nhất triển khai." },
  { q: "Tôi có cần tự quản lý toàn bộ shop không?", a: "Không. Đội ngũ HCOM phụ trách vận hành; bạn tập trung vào sản phẩm, nguồn hàng và cung cấp thông tin cần thiết." },
];

// ===== Dịch vụ xây dựng shop Shopee (trang /xay-dung-shop-shopee) =====
const shopCommon = ["Tạo shop – thiết lập gian hàng mới", "Thiết lập chương trình Marketing nội sàn", "Thiết kế bộ ảnh sản phẩm (1 ảnh bìa + 3 ảnh phụ)", "Tặng checklist bán hàng chuyên sâu", "Hỗ trợ đồng hành trong quá trình bán hàng", "Hướng dẫn vận hành TMĐT 1:1 (Online/Offline)", "Cài đặt & tối ưu quảng cáo tăng tiếp cận, chuyển đổi"];
const mk = (products: number, banners: number, follow: string) => [
  shopCommon[0], shopCommon[1], `Đăng ${products} sản phẩm chuẩn SEO`, shopCommon[2], `Thiết kế ${banners} banner trang trí shop`, shopCommon[3],
  `Tăng ${follow} lượt theo dõi cho shop`, shopCommon[4], shopCommon[5], shopCommon[6],
];
export const shopPlans = [
  { name: "Gói 1 – Khởi động", price: "2.500.000", days: "7–10 ngày", fit: "Phù hợp cho shop mới hoặc muốn tối ưu cơ bản.", features: mk(20, 2, "1.000"), highlight: false },
  { name: "Gói 2 – Cơ bản", price: "4.000.000", days: "10–12 ngày", fit: "Phù hợp cho shop đang bán nhưng cần tối ưu vận hành & chi phí.", features: mk(45, 4, "3.000"), highlight: true },
  { name: "Gói 3 – Tăng trưởng", price: "6.800.000", days: "12–15 ngày", fit: "Phù hợp cho shop muốn tăng đơn, mở rộng doanh thu.", features: mk(65, 4, "5.000"), highlight: false },
  { name: "Gói 4 – Bứt phá", price: "10.000.000", days: "15–20 ngày", fit: "Phù hợp cho doanh nghiệp cần vận hành chuyên nghiệp từ A–Z.", features: mk(90, 5, "7.000"), highlight: false },
];
export const shopPains = [
  { icon: "chart", title: "Không chuẩn SEO, thiếu lượt xem", desc: "Sản phẩm đăng chưa chuẩn SEO nên khó hiển thị ở kết quả tìm kiếm, shop vắng khách tự nhiên." },
  { icon: "store", title: "Giao diện sơ sài, tỷ lệ thoát cao", desc: "Hình ảnh, banner thiếu chuyên nghiệp và nhận diện thương hiệu khiến khách rời shop nhanh." },
  { icon: "target", title: "Tốn tiền quảng cáo nhưng chưa ra đơn", desc: "Thiết lập quảng cáo và marketing nội sàn chưa đúng làm chi phí cao mà đơn hàng thấp." },
  { icon: "warn", title: "Tốn thời gian tự mày mò", desc: "Tự tìm hiểu chính sách, đăng từng sản phẩm dễ sai sót và có nguy cơ vi phạm quy định sàn." },
];
export const shopGains = [
  { icon: "chart", title: "Chuẩn SEO sàn", desc: "Nghiên cứu từ khoá, tối ưu tiêu đề, mô tả và thuộc tính sản phẩm." },
  { icon: "award", title: "Thiết kế đồng bộ", desc: "Banner, ảnh bìa, ảnh sản phẩm đồng nhất nhận diện thương hiệu." },
  { icon: "users", title: "Đào tạo 1:1", desc: "Hướng dẫn vận hành bài bản để bạn tự tin quản lý gian hàng." },
  { icon: "shield", title: "Đúng chính sách sàn", desc: "Thiết lập theo quy định, hạn chế rủi ro vi phạm ngay từ đầu." },
];
export const shopSteps = [
  { n: "01", title: "Tiếp nhận & phân tích", desc: "Nghiên cứu đối thủ và từ khoá ngách của ngành hàng." },
  { n: "02", title: "Thiết lập cơ bản", desc: "Tạo tài khoản shop, đăng ký thông tin và định danh thương hiệu." },
  { n: "03", title: "Đăng sản phẩm chuẩn SEO", desc: "Tối ưu tên, mô tả, hashtag và thuộc tính sản phẩm." },
  { n: "04", title: "Trang trí gian hàng", desc: "Thiết kế banner, ảnh bìa và ảnh phụ cho sản phẩm." },
  { n: "05", title: "Cài đặt marketing", desc: "Thiết lập mã giảm giá và chương trình khuyến mãi nội sàn." },
  { n: "06", title: "Bàn giao & đào tạo", desc: "Bàn giao quyền quản trị, hướng dẫn vận hành 1:1." },
];
export const shopFor = [
  { icon: "bolt", title: "Start-up", desc: "Người mới kinh doanh, cần tạo gian hàng và vận hành ban đầu bài bản." },
  { icon: "store", title: "Chủ shop offline", desc: "Muốn mở rộng kênh bán online để tiếp cận nhiều khách hàng trên Shopee." },
  { icon: "chart", title: "Shop kém hiệu quả", desc: "Gian hàng vắng khách, chuyển đổi thấp, hình ảnh chưa chuyên nghiệp." },
  { icon: "users", title: "Doanh nghiệp bận rộn", desc: "Cần đơn vị setup trọn gói rồi bàn giao để vận hành." },
];
export const shopFaqs = [
  { q: "Thời gian hoàn thiện gian hàng là bao lâu?", a: "Tuỳ gói: Gói 1 khoảng 7–10 ngày, Gói 2 10–12 ngày, Gói 3 12–15 ngày, Gói 4 15–20 ngày, tính từ khi HCOM nhận đủ thông tin sản phẩm và hình ảnh." },
  { q: "Tôi cần chuẩn bị gì trước khi xây shop?", a: "Thông tin doanh nghiệp/cá nhân, danh sách sản phẩm, hình ảnh hoặc video sản phẩm, logo và định hướng thương hiệu nếu có." },
  { q: "Giá gói đã gồm ngân sách quảng cáo chưa?", a: "Giá gói gồm thiết lập và tối ưu cài đặt quảng cáo theo mô tả gói. Ngân sách chạy quảng cáo do shop chi trả riêng." },
  { q: "Giá đã bao gồm VAT chưa?", a: "Vui lòng liên hệ để HCOM xác nhận chi tiết về hoá đơn và VAT cho từng gói." },
  { q: "Sau khi bàn giao có được hỗ trợ không?", a: "HCOM hướng dẫn vận hành 1:1 và hỗ trợ giải đáp trong quá trình bán hàng theo phạm vi gói đã chọn." },
];

// ===== Care quảng cáo Shopee (trang /quang-cao-shopee) =====
export const adsPlans = [
  { name: "Care 01 tháng", months: 1, price: "3.000.000", sub: "Phù hợp để dùng thử dịch vụ", save: "", highlight: false },
  { name: "Combo 03 tháng", months: 3, price: "7.500.000", sub: "Chỉ 2.500.000đ/tháng", save: "Tiết kiệm 1.500.000đ", highlight: true },
  { name: "Combo 06 tháng", months: 6, price: "14.000.000", sub: "Chỉ khoảng 2.330.000đ/tháng", save: "Tiết kiệm 4.000.000đ", highlight: false },
];
export const adsWork = [
  { icon: "target", title: "Theo dõi & điều chỉnh quảng cáo", items: ["Theo dõi tình trạng các chiến dịch quảng cáo.", "Theo dõi và điều chỉnh ngân sách hằng ngày theo thực tế.", "Kiểm tra việc phân bổ ngân sách giữa các chiến dịch, sản phẩm.", "Phát hiện chiến dịch tiêu ngân sách kém hiệu quả để xử lý kịp thời."] },
  { icon: "data", title: "Theo dõi chỉ số quan trọng", items: ["Phân tích các chỉ số then chốt:", "Lượt xem, CTR, CPC, CPM", "Thêm vào giỏ, Chi phí quảng cáo", "ROAS, Doanh số Ads, AOV"] },
  { icon: "chart", title: "Báo cáo hiệu quả", items: ["Tổng hợp tình hình quảng cáo định kỳ.", "Theo dõi biến động chi phí và doanh số.", "Đánh giá hiệu quả theo từng chiến dịch, sản phẩm.", "Nêu các vấn đề cần lưu ý và điểm cần cải thiện."] },
  { icon: "bolt", title: "Đề xuất tối ưu", items: ["Điều chỉnh ngân sách theo hướng tối ưu lợi nhuận.", "Điều chỉnh chiến dịch và sản phẩm chạy quảng cáo.", "Ưu tiên sản phẩm có tiềm năng chuyển đổi.", "Gợi ý cải thiện hình ảnh, nội dung sản phẩm khi cần."] },
];
export const adsSteps = [
  { n: "01", title: "Kiểm tra", desc: "Xem tổng quan tài khoản quảng cáo và tình trạng các chiến dịch." },
  { n: "02", title: "Theo dõi", desc: "Theo dõi ngân sách, chi phí và các chỉ số quảng cáo theo ngày." },
  { n: "03", title: "Phân tích", desc: "Phân tích dữ liệu, xác định sản phẩm hoặc chiến dịch cần điều chỉnh." },
  { n: "04", title: "Tối ưu", desc: "Điều chỉnh ngân sách và thiết lập phù hợp với dữ liệu thực tế." },
  { n: "05", title: "Báo cáo", desc: "Tổng hợp hiệu quả và các vấn đề cần lưu ý trong quá trình chạy." },
  { n: "06", title: "Đề xuất", desc: "Đưa ra hướng cải thiện cho quảng cáo, sản phẩm và gian hàng." },
];
export const adsGains = ["Kiểm soát ngân sách tốt hơn.", "Hạn chế việc chạy quảng cáo thiếu theo dõi.", "Nắm được các chỉ số quan trọng của quảng cáo.", "Phát hiện vấn đề và cơ hội tối ưu nhanh hơn.", "Có thêm góc nhìn dữ liệu để điều chỉnh sản phẩm và gian hàng."];
export const adsNotes = [
  "Phí dịch vụ không bao gồm ngân sách chạy quảng cáo Shopee.",
  "Hiệu quả quảng cáo phụ thuộc nhiều yếu tố: sản phẩm, giá bán, biên lợi nhuận, hình ảnh, nội dung, đánh giá, nhu cầu thị trường, ngân sách và dữ liệu tài khoản.",
  "Dịch vụ tập trung vào theo dõi, phân tích, tối ưu và đề xuất; không cam kết doanh số hoặc ROAS cố định nếu không có thỏa thuận riêng bằng văn bản.",
  "Các hạng mục ngoài phạm vi Care quảng cáo sẽ được trao đổi và báo giá riêng.",
];

// ===== Mục Giải pháp (menu + trang /giai-phap) =====
export const solutions = [
  { href: "/tong-hop-dich-vu", icon: "shield", title: "Tổng hợp dịch vụ", desc: "Toàn bộ 29 hạng mục dịch vụ của HCOM GROUP: mở khóa sản phẩm, kháng tố, lên Mall, quảng cáo, Livestream…", price: "29 hạng mục dịch vụ" },
  { href: "/livestream-ai", icon: "live", title: "Livestream AI Shopee", desc: "Phát sóng liên tục bằng người mẫu AI, tự động ghim sản phẩm và trả lời bình luận.", price: "Từ 3.000.000đ/tháng" },
  { href: "/dich-vu-tang-follow", icon: "users", title: "Tăng Follow Shopee", desc: "Xây dựng niềm tin ban đầu cho gian hàng với lượng người theo dõi tốt hơn.", price: "Từ 80.000đ" },
  { href: "/dich-vu-van-hanh-shopee", icon: "store", title: "Vận Hành Shopee", desc: "Đội ngũ chuyên trách vận hành gian hàng trọn gói, báo cáo minh bạch.", price: "Từ 20.000.000đ / 3 tháng" },
  { href: "/xay-dung-shop-shopee", icon: "award", title: "Xây Dựng Shopee", desc: "Tạo shop, đăng sản phẩm chuẩn SEO, thiết kế banner và đào tạo vận hành 1:1.", price: "Từ 2.500.000đ" },
  { href: "/quang-cao-shopee", icon: "chart", title: "Care Quảng Cáo", desc: "Theo dõi hằng ngày, phân tích chỉ số, báo cáo và đề xuất tối ưu quảng cáo.", price: "Từ 3.000.000đ/tháng" },
];

// ===== Mục Tính phí sàn (menu + trang /tinh-phi-san) =====
export const feeTools = [
  { href: "/tinh-phi-shopee", icon: "wallet", title: "Phí Sàn Shopee", desc: "Tính phí cố định, phí thanh toán, Voucher Xtra theo ngành hàng (Shop thường & Mall) để ra giá bán và lợi nhuận.", price: "Theo biểu phí chính thức của Shopee" },
  { href: "/tinh-phi-tiktok-shop", icon: "wallet", title: "Phí Sàn TikTok", desc: "Tính hoa hồng nền tảng theo ngành hàng, phí giao dịch, Affiliate, Ads để ra giá bán và lợi nhuận.", price: "Theo biểu phí chính thức của TikTok Shop" },
];

// ===== Tổng hợp dịch vụ (trang /tong-hop-dich-vu) – theo "Bảng thông tin dịch vụ HCOM GROUP" =====
export const serviceGroups: { id: string; icon: string; title: string; items: { n: number; t: string; href?: string }[] }[] = [
  { id: "mo-khoa-san-pham", icon: "shield", title: "Mở khóa sản phẩm", items: [
    { n: 1, t: "Mở khóa sản phẩm sở hữu trí tuệ" },
    { n: 2, t: "Mở khóa sản phẩm Hàng giả Nhái" },
    { n: 3, t: "Mở khóa sản phẩm do nhãn hàng tố cáo" },
    { n: 4, t: "Mở khóa sản phẩm thiếu giấy công bố hoặc khóa 5 số 409" },
    { n: 5, t: "Mở khóa sản phẩm do lỗi hình ảnh chưa bán quyền thương hiệu" },
    { n: 6, t: "Mở khóa sản phẩm thiết bị y tế chưa chứng từ" },
    { n: 7, t: "Mở khóa sản phẩm bị xóa lỗi tăng giảm giá khuyến mãi" },
    { n: 11, t: "Mở sản phẩm bị xóa lỗi hàng giả nhái" },
  ] },
  { id: "khang-to-van-chuyen", icon: "clock", title: "Kháng tố lỗi giao hàng", items: [
    { n: 8, t: "Kháng tố Shopee lỗi giao trễ" },
    { n: 9, t: "Kháng tố Shopee lỗi giao Không Thành Công" },
    { n: 10, t: "Kháng tố lỗi giao hỏa tốc" },
  ] },
  { id: "khang-go-tag", icon: "award", title: "Kháng gỡ tag Mall – Shop Yêu thích", items: [
    { n: 12, t: "Kháng gỡ tag Mall – Shop Yêu thích lỗi giao hàng trễ" },
    { n: 13, t: "Kháng gỡ tag Mall – Shop Yêu thích lỗi tỷ lệ chat" },
    { n: 14, t: "Kháng gỡ tag Mall + Shop Yêu thích lỗi Giao Hàng Nhanh" },
    { n: 15, t: "Kháng gỡ tag Mall + Shop Yêu thích lỗi Giao Không Thành Công" },
    { n: 16, t: "Kháng gỡ tag Mall khi shop bị trên 3 tỷ lệ hủy lỗi" },
  ] },
  { id: "khang-don-tra-hang", icon: "repeat", title: "Kháng đơn trả hàng", items: [
    { n: 23, t: "Kháng đơn trả hàng giả nhái shop Thường" },
    { n: 24, t: "Kháng đơn trả hàng lỗi gửi hàng rỗng" },
    { n: 25, t: "Kháng đơn trả nhái Shop Mall" },
  ] },
  { id: "mall-phap-nhan", icon: "store", title: "Lên Mall & pháp nhân", items: [
    { n: 17, t: "Thay đổi pháp nhân TikTok, Shopee" },
    { n: 18, t: "Lên TikTok Mall" },
    { n: 19, t: "Lên Shopee Mall" },
  ] },
  { id: "xu-ly-phat", icon: "warn", title: "Xử lý vi phạm, phạt & khóa live", items: [
    { n: 20, t: "Mở khóa live Shopee bị khóa vĩnh viễn" },
    { n: 26, t: "Xử lý Shopee Mall phạt 10 triệu về 0 đồng. Mở khóa sản phẩm xóa." },
  ] },
  { id: "quang-cao-traffic", icon: "chart", title: "Quảng cáo & tăng truy cập", items: [
    { n: 21, t: "Hỗ trợ quảng cáo Shopee giá theo tháng", href: "/quang-cao-shopee" },
    { n: 22, t: "Tăng lượng truy cập – đẩy gian hàng" },
  ] },
  { id: "livestream", icon: "live", title: "Livestream", items: [
    { n: 27, t: "Livestream Auto Shopee" },
    { n: 28, t: "Livestream AI Shopee", href: "/livestream-ai" },
    { n: 29, t: "Livestream Auto TikTok" },
  ] },
];
export const serviceTrust = [
  { t: "Uy tín", d: "Bảo mật thông tin" },
  { t: "Nhanh chóng", d: "Xử lý nhanh – Hiệu quả" },
  { t: "Hỗ trợ 24/7", d: "Đồng hành cùng shop" },
  { t: "Hiệu quả", d: "Giải pháp tối ưu – bền vững" },
];

// ===== Video Live AI của khách hàng (trang /livestream-ai) =====
// Một khung phát chung, hết video này tự chuyển sang video kế tiếp theo thứ tự dưới đây.
// Thêm video: chép file MP4 (H.264) và ảnh bìa JPG vào public/videos/ rồi thêm một dòng.
export const liveVideos: { title: string; video: string; poster?: string }[] = [
  { title: "Video 1", video: "/videos/video-1.mp4", poster: "/videos/video-1.jpg" },
  { title: "Video 2", video: "/videos/video-2.mp4", poster: "/videos/video-2.jpg" },
  { title: "Video 3", video: "/videos/video-3.mp4", poster: "/videos/video-3.jpg" },
  { title: "Video 4", video: "/videos/video-4.mp4", poster: "/videos/video-4.jpg" },
  { title: "Video 5", video: "/videos/video-5.mp4", poster: "/videos/video-5.jpg" },
  { title: "Video 6", video: "/videos/video-6.mp4", poster: "/videos/video-6.jpg" },
];

// ===== Đối tác (trang chủ) =====
// Thêm đối tác: chép logo vào public/partners/ rồi thêm một dòng.
export const partners: { name: string; logo: string }[] = [
  { name: "Elmich", logo: "/partners/elmich.webp" },
  { name: "Inochi HN", logo: "/partners/inochi.webp" },
  { name: "Age 20's", logo: "/partners/age20-s.webp" },
  { name: "Dasique", logo: "/partners/dasique.webp" },
  { name: "Datago", logo: "/partners/datago.webp" },
  { name: "Labeau", logo: "/partners/labeau.webp" },
  { name: "Lesmée", logo: "/partners/lesmee.webp" },
  { name: "Chargee", logo: "/partners/chargee.webp" },
  { name: "Cozy Nest", logo: "/partners/cozy-nest.webp" },
  { name: "Thế Giới Đồ Nhựa", logo: "/partners/the-gioi-do-nhua.webp" },
  { name: "ShiShang", logo: "/partners/shishang.webp" },
  { name: "Mood Boutique", logo: "/partners/mood-boutique.webp" },
  { name: "Mevi", logo: "/partners/mevi.webp" },
  { name: "MinhNgocXShop", logo: "/partners/minhngocxshop.webp" },
  { name: "Nayu Beauty Skincare", logo: "/partners/nayu-beauty-skincare.webp" },
  { name: "Whey Sinh Viên", logo: "/partners/wheysinhvien.webp" },
];
