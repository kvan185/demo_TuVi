export type NavGroup = {
  title: string;
  href: string;
  links: { label: string; href: string }[];
};

export type Post = {
  title: string;
  href: string;
  date: string;
  category: string;
  summary: string;
  paragraphs: string[];
};

export const navGroups: NavGroup[] = [
  {
    title: "Xem tử vi",
    href: "/xem-tu-vi",
    links: [
      { label: "Tử vi 2026", href: "/xem-tu-vi-nam-2026" },
      { label: "Tử vi hàng ngày", href: "/category/tu-vi-hang-ngay" },
      { label: "Tử vi theo năm", href: "/category/tu-vi-theo-nam" },
      { label: "Tử vi trọn đời", href: "/category/tu-vi-tron-doi-cho-nam-nu" },
      { label: "Tử vi 12 con giáp", href: "/category/tu-vi-12-con-giap-2026" },
      { label: "Lập lá số tử vi", href: "/lap-la-so-tu-vi" },
      { label: "Lập lá số tứ trụ", href: "/lap-la-so-bat-tu-tu-tru" },
      { label: "Cân xương tính số", href: "/can-xuong-doan-so" },
      { label: "Thống kê cân xương", href: "/thong-ke-can-xuong-doan-so" }
    ]
  },
  {
    title: "Lịch vạn niên",
    href: "/lich-van-nien",
    links: [
      { label: "Lịch âm hôm nay", href: "/lich-van-nien-hom-nay" },
      { label: "Lịch âm dương tháng", href: "/lich-van-nien-thang" },
      { label: "Lịch âm dương 2026", href: "/lich-van-nien-nam-2026" },
      { label: "Đổi ngày âm dương", href: "/doi-ngay-am-duong" }
    ]
  },
  {
    title: "Gieo quẻ",
    href: "/gieo-que-xam",
    links: [
      { label: "Quẻ xăm Tản Viên Sơn Thánh", href: "/gieo-que-xam-tan-vien-son-thanh" },
      { label: "Quẻ xăm Quỷ Cốc Tử", href: "/gieo-que-xam-quy-coc-tu" },
      { label: "Quẻ xăm Diệu Cát Tường", href: "/gieo-que-xam-dieu-cat-tuong" },
      { label: "Quẻ xăm Khổng Minh", href: "/gieo-que-xam-khong-minh" },
      { label: "Quẻ xăm Văn Vương", href: "/gieo-que-xam-van-vuong" },
      { label: "Quẻ xăm Trạng Lường", href: "/gieo-que-xam-trang-luong" },
      { label: "Quẻ xăm Tế Công", href: "/gieo-que-xam-te-cong" },
      { label: "Quẻ xăm Cửu Thiên Huyền Nữ", href: "/gieo-que-xam-cuu-thien-huyen-nu" },
      { label: "Quẻ xăm Tả Quân", href: "/gieo-que-xam-ta-quan" },
      { label: "Quẻ xăm Quan Thánh", href: "/gieo-que-xam-quan-thanh" },
      { label: "Quẻ xăm Ông Bổn", href: "/gieo-que-xam-ong-bon" },
      { label: "Quẻ xăm Quan Âm Kim Tiền", href: "/gieo-que-xam-quan-am-kim-tien" },
      { label: "Quẻ xăm Hoàng Đại Tiên", href: "/gieo-que-xam-hoang-dai-tien" },
      { label: "Quẻ xăm Bắc Đế", href: "/gieo-que-xam-bac-de" },
      { label: "Quẻ xăm Bà Chúa Xứ", href: "/gieo-que-xam-ba-chua-xu" },
      { label: "Quẻ xăm Quan Âm", href: "/gieo-que-xam-quan-am" },
      { label: "Quẻ kinh dịch", href: "/64-que-kinh-dich" },
      { label: "Mai hoa dịch số", href: "/gieo-que-mai-hoa-dich-so" }
    ]
  },
  {
    title: "Xem tuổi",
    href: "/xem-tuoi",
    links: [
      { label: "Xem tuổi xông đất", href: "/xem-tuoi-xong-dat" },
      { label: "Xem tuổi vợ chồng", href: "/xem-tuoi-vo-chong" },
      { label: "Xem tuổi sinh con", href: "/xem-tuoi-sinh-con" },
      { label: "Xem tuổi kết hôn", href: "/xem-tuoi-ket-hon" },
      { label: "Xem tuổi hợp nhau", href: "/xem-tuoi-hop-nhau" },
      { label: "Xem tuổi làm ăn", href: "/xem-tuoi-lam-an" },
      { label: "Xem tuổi làm nhà", href: "/xem-tuoi-lam-nha" }
    ]
  },
  {
    title: "Xem ngày",
    href: "/xem-ngay",
    links: [
      { label: "Xem ngày tốt xấu", href: "/xem-ngay-tot-xau" },
      { label: "Xem ngày kết hôn", href: "/xem-ngay-ket-hon" },
      { label: "Xem ngày động thổ", href: "/xem-ngay-dong-tho" },
      { label: "Xem ngày xuất hành", href: "/xem-ngay-xuat-hanh" },
      { label: "Xem ngày nhập trạch", href: "/xem-ngay-nhap-trach" },
      { label: "Xem ngày mua xe", href: "/xem-ngay-mua-xe" },
      { label: "Xem ngày an táng", href: "/xem-ngay-an-tang" }
    ]
  },
  {
    title: "Phong thủy",
    href: "/phong-thuy",
    links: [
      { label: "Thước lỗ ban", href: "/thuoc-lo-ban" },
      { label: "Xem hướng bàn thờ", href: "/xem-huong-ban-tho" },
      { label: "Xem hướng bếp nấu", href: "/xem-huong-bep-nau" },
      { label: "Xem hướng giường ngủ", href: "/xem-huong-giuong-ngu" },
      { label: "Xem hướng nhà", href: "/xem-huong-nha" }
    ]
  }
];

export const categories = [
  { label: "Tử vi 2026", href: "/category/tu-vi-2026" },
  { label: "Tử vi 2025", href: "/category/tu-vi-2025" },
  { label: "Tử vi hàng ngày", href: "/category/tu-vi-hang-ngay" },
  { label: "Tử vi theo năm", href: "/category/tu-vi-theo-nam" },
  { label: "Tử vi trọn đời", href: "/category/tu-vi-tron-doi-cho-nam-nu" },
  { label: "Tử vi 12 con giáp 2026", href: "/category/tu-vi-12-con-giap-2026" },
  { label: "Tử vi 12 con giáp 2025", href: "/category/tu-vi-12-con-giap-2025" },
  { label: "Văn khấn", href: "/category/van-khan" },
  { label: "Con số may mắn hôm nay", href: "/category/con-so-may-man" },
  { label: "Thần số học", href: "/than-so-hoc" },
  { label: "Xem tướng", href: "/xem-tuong" },
  { label: "Hệ thống sao trong tử vi", href: "/category/he-thong-sao-trong-tu-vi" },
  { label: "12 cung hoàng đạo", href: "/category/12-cung-hoang-dao" },
  { label: "Mệnh", href: "/category/menh" },
  { label: "Tin bài tài trợ", href: "/category/tin-bai-tai-tro" }
];

export const staticRoutes = [
  "/",
  "/xem-tu-vi",
  "/lap-la-so-tu-vi",
  "/lap-la-so-bat-tu-tu-tru",
  "/can-xuong-doan-so",
  "/thong-ke-can-xuong-doan-so",
  "/lich-van-nien",
  "/lich-van-nien-hom-nay",
  "/lich-van-nien-thang",
  "/lich-van-nien-nam",
  "/lich-van-nien-nam-2026",
  "/doi-ngay-am-duong",
  "/xem-ngay",
  "/xem-ngay-tot-xau",
  "/xem-ngay-ket-hon",
  "/xem-ngay-dong-tho",
  "/xem-ngay-xuat-hanh",
  "/xem-ngay-nhap-trach",
  "/xem-ngay-mua-xe",
  "/xem-ngay-an-tang",
  "/xem-tuoi",
  "/xem-tuoi-xong-dat",
  "/xem-tuoi-vo-chong",
  "/xem-tuoi-sinh-con",
  "/xem-tuoi-ket-hon",
  "/xem-tuoi-hop-nhau",
  "/xem-tuoi-lam-an",
  "/xem-tuoi-lam-nha",
  "/phong-thuy",
  "/thuoc-lo-ban",
  "/xem-huong-ban-tho",
  "/xem-huong-bep-nau",
  "/xem-huong-giuong-ngu",
  "/xem-huong-nha",
  "/thu-vien-tu-vi",
  "/tu-vi-co-hoc",
  "/van-khan",
  "/than-so-hoc",
  "/xem-tuong",
  "/lien-he-quang-cao",
  "/privacy",
  "/term-and-conditions"
];

export const posts: Post[] = [
  {
    title: "Con số may mắn hôm nay 11/6/2026: Vận may bùng nổ, rước lộc vào nhà",
    href: "/con-so-may-man-hom-nay-11-6-2026-a3256",
    date: "10/06/2026",
    category: "Con số may mắn hôm nay",
    summary: "Khám phá danh sách số đẹp giúp chiêu tài lộc, gia tăng vận khí và mang lại thành công cho 12 con giáp.",
    paragraphs: [
      "Mỗi con giáp có một trường khí riêng trong ngày, vì vậy các con số gợi ý thường được trình bày theo tuổi để người đọc dễ tra cứu.",
      "Khi sử dụng, nên xem đây là nội dung tham khảo giải trí và kết hợp với kế hoạch thực tế trong công việc, tài chính, tình cảm."
    ]
  },
  {
    title: "Tử vi 12 con giáp ngày 11/6/2026: Tam hợp trợ mệnh, vận trình bứt phá",
    href: "/tu-vi-12-con-giap-ngay-11-6-2026-a3249",
    date: "10/06/2026",
    category: "Tử vi hàng ngày",
    summary: "Nắm bắt vận cát hung về sự nghiệp, tài lộc và tình cảm trong ngày mới.",
    paragraphs: [
      "Ngày mới nhấn mạnh khả năng chủ động nắm bắt cơ hội. Người đọc có thể xem nhanh các điểm sáng, điểm cần tránh và lời khuyên tổng quát.",
      "Các luận giải được chia theo nhóm sự nghiệp, tài lộc, tình cảm và sức khỏe để thuận tiện khi theo dõi."
    ]
  },
  {
    title: "Tử vi tuổi Canh Tý 2020 nữ mạng năm 2026 đầy đủ và chi tiết",
    href: "/tu-vi-tuoi-canh-ty-2020-nu-mang-nam-2026-a3247",
    date: "08/06/2026",
    category: "Tử vi 2026",
    summary: "Luận giải vận trình học tập, sức khỏe, gia đạo và những điểm cần lưu tâm trong năm.",
    paragraphs: [
      "Năm 2026 là giai đoạn cần chú ý nếp sinh hoạt, môi trường học tập và sự đồng hành của gia đình.",
      "Phần luận giải tập trung vào nhịp phát triển, tính cách nổi bật và cách nuôi dưỡng sự tự tin cho trẻ."
    ]
  },
  {
    title: "Tử vi tuổi Mậu Tý 2008 nam mạng năm 2026 đầy đủ và chi tiết",
    href: "/tu-vi-tuoi-mau-ty-2008-nam-mang-nam-2026-a3244",
    date: "08/06/2026",
    category: "Tử vi 2026",
    summary: "Dự báo vận hạn, học hành, quan hệ và cách chủ động giữ nhịp tích cực.",
    paragraphs: [
      "Đây là năm phù hợp để củng cố định hướng học tập, rèn tính kỷ luật và cân bằng giữa mục tiêu cá nhân với quan hệ gia đình.",
      "Các lưu ý về sao hạn, vận niên và phong thủy được trình bày theo hướng tham khảo dễ áp dụng."
    ]
  },
  {
    title: "Lịch âm hôm nay 10/6/2026: Ngày Ất Mão, tháng Quý Tỵ",
    href: "/xem-ngay-10-6-2026",
    date: "10/06/2026",
    category: "Lịch vạn niên",
    summary: "Tra cứu ngày âm dương, giờ hoàng đạo, việc nên làm và việc nên tránh trong ngày.",
    paragraphs: [
      "Ngày Ất Mão có các khung giờ tốt để tham khảo khi sắp xếp công việc quan trọng.",
      "Thông tin lịch nên được dùng cùng bối cảnh cá nhân, địa phương và nhu cầu thực tế."
    ]
  },
  {
    title: "Xem tuổi xông đất 2026: Chọn người hợp tuổi mở đầu năm mới",
    href: "/xem-tuoi-xong-dat-2026-a3201",
    date: "02/06/2026",
    category: "Xem tuổi",
    summary: "Gợi ý cách chọn tuổi xông đất theo can chi, ngũ hành và sự hòa hợp với gia chủ.",
    paragraphs: [
      "Tuổi xông đất thường được xem theo thiên can, địa chi, ngũ hành và trạng thái vận khí đầu năm.",
      "Một lựa chọn tốt nên hài hòa cả yếu tố phong tục, quan hệ gia đình và sự thoải mái của hai bên."
    ]
  }
];

export const forumThreads = [
  {
    title: "Xem đại vận và tiểu vận năm 2021, năm 2021 có nên làm ăn và cưới vợ không?",
    href: "/xem-dai-van-va-tieu-van-nam-2021-nam-2021-co-nen-lam-an-va-cuoi-vo-khong-lam-an--t394"
  },
  {
    title: "Mong các thầy hữu duyên xem giúp con đường công danh và tình duyên",
    href: "/mong-cac-thay-huu-duyen-xem-giup-em-ve-tinh-duyen-va-cong-viec-a-da-34-noi-b-t315"
  },
  {
    title: "Con muốn hỏi về đường công danh sự nghiệp và xuất ngoại",
    href: "/da-con-xin-nho-cac-thay-xem-giup-con-duong-cong-danh-su-nghiep-va-xuat-ngoai-boi-t438"
  }
];

export const pageSummaries: Record<string, string> = {
  "/xem-tu-vi": "Tổng hợp các tiện ích xem tử vi, luận giải theo năm, trọn đời, 12 con giáp, lá số tử vi và tứ trụ.",
  "/lich-van-nien": "Tra cứu lịch âm dương, giờ hoàng đạo, ngày tốt xấu và chuyển đổi ngày âm lịch - dương lịch.",
  "/gieo-que-xam": "Khu vực gieo quẻ, xin xăm và tham khảo các hệ quẻ dân gian phổ biến.",
  "/xem-tuoi": "Các công cụ xem tuổi hợp nhau, kết hôn, làm ăn, sinh con, làm nhà và xông đất.",
  "/xem-ngay": "Chọn ngày tốt theo mục đích như kết hôn, động thổ, nhập trạch, xuất hành, mua xe và an táng.",
  "/phong-thuy": "Tra cứu phong thủy nhà ở, hướng bàn thờ, hướng bếp, hướng giường ngủ và thước lỗ ban.",
  "/thu-vien-tu-vi": "Thư viện bài viết về tử vi cổ học, phong thủy, văn khấn, thần số học và cung hoàng đạo.",
  "/than-so-hoc": "Thông tin tham khảo về thần số học, ý nghĩa ngày sinh và các chỉ số cá nhân.",
  "/xem-tuong": "Tổng hợp nội dung xem tướng, nhân tướng học và các dấu hiệu thường gặp.",
  "/lien-he-quang-cao": "Thông tin liên hệ đặt banner, booking truyền thông và hỗ trợ quảng cáo trên TuVi.vn.",
  "/privacy": "Chính sách quyền riêng tư dành cho người dùng.",
  "/term-and-conditions": "Điều khoản và điều kiện sử dụng website."
};

export function prettifySlug(slug: string) {
  return slug
    .replace(/-a\d+$/, "")
    .replace(/-t\d+$/, "")
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
