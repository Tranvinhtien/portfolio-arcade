// ============================================================================
// Dữ liệu Portfolio - chỉnh nội dung & tọa độ hotspot tại đây.
//
// Hotspot: { x, y, w, h, original, label? }
//   x, y, w, h  = vị trí & kích thước theo % của ảnh layout (gốc trên-trái)
//   original    = chỉ số ảnh trong mảng `originals` của CHÍNH layout đó
//   Mở trang với ?debug=1 để thấy khung hotspot khi tinh chỉnh.
// Layout không có hotspot → bấm vào ảnh sẽ mở chính trang layout.
// ============================================================================

export const profile = {
  name: 'Trần Vĩnh Tiến',
  tag: 'VT | TRAN VINH TIEN - PORTFOLIO 2024–2026',
  role: 'Graphic Designer',
  intro:
    'Sở hữu gần 2 năm kinh nghiệm thực chiến tại cả môi trường Agency đa ngành và doanh nghiệp In-house, tôi là một Graphic Designer luôn đặt tư duy thẩm mỹ song hành cùng hiệu quả thương mại. Thế mạnh của tôi nằm ở khả năng triển khai đồng bộ hệ thống hình ảnh chiến dịch - từ nền tảng Digital đến các ấn phẩm In ấn - Sự kiện với tiêu chuẩn kỹ thuật khắt khe - và chủ động ứng dụng AI cùng quy trình tự động hóa để tối ưu tốc độ sản xuất mà vẫn đảm bảo độ chỉn chu cho từng điểm chạm thương hiệu.',
  stats: [
    { value: '~2 Năm', label: 'Agency & In-house' },
    { value: '5 Ngành', label: 'Giáo dục · Y khoa · Thể thao · FMCG · Beauty' },
    { value: 'AI + Adobe', label: 'Quy trình tối ưu sản xuất' },
  ],
  patchNotes: [
    { version: 'v2026', text: 'In-house Education - Điểm 10+ / Bản Việt: hệ thống nhận diện chiến dịch, Digital Ecosystem & Print/Event.' },
    { version: 'v2025', text: 'Agency đa ngành - Y khoa, Nha khoa, Thể thao, FMCG, Beauty: social, cover, ấn phẩm & key visual.' },
    { version: 'v2024', text: 'Quy trình AI - ứng dụng AI và tự động hóa để tối ưu tốc độ sản xuất hình ảnh.' },
  ],
}

export const contact = {
  phone: '0377445059',
  email: 'vinhtien364@gmail.com',
  facebook: 'vinhtien2004',
  area: 'Phường An Nhơn, TP.HCM',
  behance: 'https://www.behance.net/gallery/245386483/PORTFOLIO-2024-2026',
}

export const tools = [
  { key: 'Ps', name: 'Photoshop', icon: '/assets/tools/ps.png', role: 'Retouch, photo-manipulation, key visual & mockup.' },
  { key: 'Pr', name: 'Premiere Pro', icon: '/assets/tools/pr.png', role: 'Dựng video ngắn, hậu kỳ sự kiện & sản phẩm.' },
  { key: 'Ai', name: 'Illustrator', icon: '/assets/tools/ai.png', role: 'Vector, logo, icon và ấn phẩm in chuẩn kỹ thuật.' },
  { key: 'Id', name: 'InDesign', icon: '/assets/tools/id.png', role: 'Brochure, folder, ấn phẩm nhiều trang.' },
  { key: 'Ae', name: 'After Effects', icon: '/assets/tools/ae.png', role: 'Motion graphics cơ bản, GIF & animation.' },
  { key: 'AI', name: 'AI-Assisted', icon: '/assets/tools/gen.png', role: 'Mở rộng bối cảnh, retouch, nâng cấp chất lượng tài nguyên.' },
]

export const assets = {
  backgrounds: {
    blue: '/assets/backgrounds/bg-blue.jpg',
    white: '/assets/backgrounds/bg-white.png',
  },
  hero: {
    cover: '/assets/hero/cover-arcade.jpg',
    avatar: '/assets/hero/avatar.jpg',
  },
  pages: {
    menu: '/assets/pages/menu.webp',
    thanks: '/assets/pages/thanks.webp',
  },
}

// Hotspot trên ảnh bìa Hero (% theo ảnh bìa)
export const heroHotspots = {
  stats: { left: 19, top: 35, width: 62, height: 29 },
  start: { left: 34, top: 77, width: 16, height: 13 },
  hr: { left: 54.5, top: 77, width: 15, height: 13 },
}

export const stages = [
  {
    id: 1,
    slug: "stage-01",
    number: "01",
    title: "In-house Education Project",
    short: "In-house",
    brands: [
      "Điểm 10+",
      "Bản Việt Education",
      "Danhlingo"
    ],
    subtitle: "Digital Ecosystem & Print/Event",
    description: "2026 - In-house Graphic Designer. Concept, Visual Rollout & Pre-press cho hệ thống nhận diện chiến dịch tuyển sinh và sự kiện đào tạo.",
    problem: "Xây dựng ngôn ngữ thị giác đồng nhất cho các hoạt động tuyển sinh, khóa học và sự kiện ngoại khóa, vừa giữ được sự chuẩn mực giáo dục vừa mang nét hiện đại.",
    solution: "Phát triển hệ thống lưới bố cục linh hoạt và bảng màu nhận diện xuyên suốt từ mạng xã hội sang ấn phẩm in ấn khổ lớn tại sự kiện thực tế.",
    divider: "/assets/pages/divider-stage-01.webp",
    gif: "/assets/gifs/stage-01.webp",
    layouts: [
      {
        id: "stage-01-L1",
        pdfPage: 4,
        image: "/assets/layouts/stage-01/layout-01.webp",
        width: 2400,
        height: 1350,
        campaignIntro: {
          badge: "/assets/layouts/stage-01/campaign-badge.webp",
          badgeWidth: 1790,
          badgeHeight: 331,
          roleTitle: "2026 - In-house Graphic Designer",
          roleSub: "Concept, Visual Rollout & Pre-press",
          problem: "Xây dựng ngôn ngữ thị giác đồng nhất cho các hoạt động tuyển sinh, khóa học và sự kiện ngoại khóa, vừa giữ được sự chuẩn mực giáo dục vừa mang nét hiện đại.",
          solution: "Phát triển hệ thống lưới bố cục linh hoạt và bảng màu nhận diện xuyên suốt từ mạng xã hội sang ấn phẩm in ấn khổ lớn tại sự kiện thực tế."
        },
        hotspots: [
          { x: 49.5, y: 48.2, w: 23, h: 40.2, original: 0, label: "Khai giảng rộn ràng (Bộ 3 ảnh)" },
          { x: 73.6, y: 48.2, w: 23, h: 40.2, original: 1, label: "Tuyển sinh tháng 11 (Bộ 4 ảnh)" }
        ],
        originals: [
          { src: "/assets/originals/stage-01/album-01.webp", width: 1827, height: 1827 },
          { src: "/assets/originals/stage-01/album-02.webp", width: 1827, height: 1827 }
        ]
      },
      {
        id: "stage-01-L2",
        pdfPage: 5,
        image: "/assets/layouts/stage-01/layout-02.webp",
        width: 2400,
        height: 1350,
        heading: { text: "DIGITAL ECOSYSTEM", x: 6.87, y: 11.94, darkColor: "#ffffff", lightColor: "#25306c" },
        hotspots: [
          { x: 4.4, y: 30, w: 22.7, h: 50, original: 0 },
          { x: 27.3, y: 30, w: 22.7, h: 50, original: 1 },
          { x: 50.2, y: 30, w: 22.7, h: 50, original: 2 },
          { x: 73.2, y: 30, w: 22.7, h: 50, original: 3 }
        ],
        originals: [
          { src: "/assets/originals/stage-01/02-01.webp", width: 819, height: 1024 },
          { src: "/assets/originals/stage-01/02-02.webp", width: 819, height: 1024 },
          { src: "/assets/originals/stage-01/02-03.webp", width: 819, height: 1024 },
          { src: "/assets/originals/stage-01/02-04.webp", width: 819, height: 1024 }
        ],
        gifs: [
          { src: "/assets/gifs/digital-ecosystem/01-2k12-thi-9-len-10.webp", label: "2K12 Thi 9 lên 10 (GIF)" },
          { src: "/assets/gifs/digital-ecosystem/02-ctkm-t1-goute.webp", label: "CTKM T1 - Goute (GIF)" },
          { src: "/assets/gifs/digital-ecosystem/03-he-ban-tru.webp", label: "Hè bán trú (GIF)" },
          { src: "/assets/gifs/digital-ecosystem/04-hoc-online.webp", label: "Học online (GIF)" }
        ]
      },
      {
        id: "stage-01-L3",
        pdfPage: 6,
        image: "/assets/layouts/stage-01/layout-03.webp",
        width: 2400,
        height: 1350,
        heading: { text: "PRINT & EVENT", x: 6.89, y: 8.2 },
        hotspots: [
          { x: 9, y: 37.5, w: 34.5, h: 55.5, original: 0, label: "Tờ rơi tuyển dụng Job Fair 2026 (2 mặt)" },
          { x: 42, y: 8.5, w: 27.5, h: 83, original: 1, label: "Backdrop Job Fair 2026 - ĐH Sài Gòn" },
          { x: 70, y: 12.5, w: 20.5, h: 84, original: 2, label: "Standee Job Fair 2026 - Bản Việt" }
        ],
        originals: [
          { src: "/assets/originals/stage-01/03-01.webp", width: 1196, height: 1131 },
          { src: "/assets/originals/stage-01/03-02.webp", width: 1075, height: 1622 },
          { src: "/assets/originals/stage-01/03-03.webp", width: 745, height: 1648 }
        ]
      },
      {
        id: "stage-01-L4",
        pdfPage: 7,
        image: "/assets/layouts/stage-01/layout-04.webp",
        width: 2400,
        height: 1350,
        hotspots: [
          { x: 9.5, y: 14.5, w: 20.5, h: 81.5, original: 0, label: "Standee Lễ Khai Trương Cơ Sở 11" },
          { x: 29, y: 5.5, w: 40.5, h: 85.5, original: 1, label: "Backdrop Lễ Khai Trương Cơ Sở 11 Điểm 10+" },
          { x: 66, y: 11.5, w: 31, h: 55.5, original: 2, label: "Tờ rơi Ưu đãi Khai Trương Tháng 8/2026" },
          { x: 64.8, y: 69, w: 27.5, h: 26.5, original: 3, label: "Voucher Check-in 100K Điểm 10+" }
        ],
        originals: [
          { src: "/assets/originals/stage-01/04-01.webp", width: 723, height: 1599 },
          { src: "/assets/originals/stage-01/04-02.webp", width: 1524, height: 1667 },
          { src: "/assets/originals/stage-01/04-03.webp", width: 1103, height: 1086 },
          { src: "/assets/originals/stage-01/04-04.webp", width: 923, height: 511 }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "stage-02",
    number: "02",
    title: "Education & Training Campaigns",
    short: "Education",
    brands: [
      "AAC Education",
      "Semina Academy",
      "HT Ocean Group"
    ],
    subtitle: "Social Post, Key Visual & Print Collateral",
    description: "Bộ social post, cover và ấn phẩm tuyển sinh cho các đơn vị giáo dục - đào tạo, tối ưu độ nhận diện thương hiệu và tỷ lệ chuyển đổi trên Facebook/Instagram.",
    divider: "/assets/pages/divider-stage-02.webp",
    gif: "/assets/gifs/stage-02.webp",
    layouts: [
      {
        id: "stage-02-L1",
        pdfPage: 9,
        image: "/assets/layouts/stage-02/layout-01.webp",
        width: 2400,
        height: 1350,
        heading: { text: "SOCIAL POST EDUCATION", x: 4.29, y: 8.33, darkColor: "#ffffff", lightColor: "#25306c" },
        hotspots: [
          { x: 4.5, y: 23, w: 43.2, h: 66.5, original: 0, label: "AAC 0% Lãi suất (Bộ 5 ảnh)" },
          { x: 52.5, y: 23, w: 43.2, h: 66.5, original: 1, label: "Đội ngũ giáo viên AAC (Bộ 5 ảnh)" }
        ],
        originals: [
          { src: "/assets/originals/stage-02/album-01.webp", width: 2042, height: 1699 },
          { src: "/assets/originals/stage-02/album-02.webp", width: 2042, height: 1699 }
        ]
      },
      {
        id: "stage-02-L2",
        pdfPage: 10,
        image: "/assets/layouts/stage-02/layout-02.webp",
        width: 2400,
        height: 1350,
        heading: { text: "IELTS & LEARNING CAMPAIGNS", right: 3.5, y: 6.5 },
        hotspots: [
          { x: 4.5, y: 9.5, w: 45, h: 48, original: 0 },
          { x: 6, y: 60, w: 19.5, h: 35, original: 2 },
          { x: 30, y: 50.5, w: 19, h: 35, original: 3 },
          { x: 51.5, y: 25, w: 15.5, h: 60, original: 4 },
          { x: 66, y: 40, w: 14, h: 34, original: 5 },
          { x: 80.5, y: 42, w: 16.5, h: 33, original: 1 }
        ],
        originals: [
          { src: "/assets/originals/stage-02/02-01.webp", width: 2000, height: 740 },
          { src: "/assets/originals/stage-02/02-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-02/02-03.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-02/02-04.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-02/02-05.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-02/02-06.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-02-L3",
        pdfPage: 11,
        image: "/assets/layouts/stage-02/layout-03.webp",
        width: 2400,
        height: 1350,
        heading: { text: "ADMISSIONS / PRINT COLLATERAL", x: 3.78, y: 8.2 },
        hotspots: [
          { x: 22.5, y: 19.5, w: 16.5, h: 77, original: 0, label: "Standee Tư vấn Visa Du học & Du lịch - HT Ocean" },
          { x: 41.2, y: 22.5, w: 17.6, h: 71.5, original: 1, label: "Standee Tuyển sinh Nghiệp vụ Hàng không - HT Ocean" },
          { x: 61, y: 20.5, w: 17, h: 75.5, original: 2, label: "Standee Học sớm Đi làm sớm ĐH TUK Hàn Quốc - HT Ocean" }
        ],
        originals: [
          { src: "/assets/originals/stage-02/03-01.webp", width: 710, height: 1894 },
          { src: "/assets/originals/stage-02/03-02.webp", width: 753, height: 1722 },
          { src: "/assets/originals/stage-02/03-03.webp", width: 745, height: 1838 }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "stage-03",
    number: "03",
    title: "Healthcare & Medical Collateral",
    short: "Healthcare",
    brands: [
      "Bệnh viện Mắt Sài Gòn",
      "Y Khoa Sài Gòn",
      "Nha khoa Ysmiles"
    ],
    subtitle: "Ortho-K, Atropine & Dental Social Series",
    description: "Ấn phẩm thông tin y khoa (Ortho-K, Atropine) rõ ràng, dễ hiểu cùng chuỗi social nha khoa giữ nhận diện tươi mới, đáng tin cậy.",
    divider: "/assets/pages/divider-stage-03.webp",
    gif: "/assets/gifs/stage-03.webp",
    layouts: [
      {
        id: "stage-03-L1",
        pdfPage: 13,
        image: "/assets/layouts/stage-03/layout-01.webp",
        width: 2400,
        height: 1350,
        heading: { text: "MEDICAL INFORMATION DESIGN", x: 4.41, y: 8.33, darkColor: "#bef264", lightColor: "#5e9f3f" },
        hotspots: [
          { x: 47, y: 19, w: 15, h: 33, original: 0, brochure: "atropine", label: "Brochure Atropine 3D" },
          { x: 58, y: 52, w: 33, h: 43, original: 0, brochure: "atropine", label: "Brochure Atropine 3D" },
          { x: 66, y: 4.5, w: 31, h: 41.5, original: 1, brochure: "atropine", label: "Brochure Atropine 3D" },
          { x: 6, y: 31, w: 36, h: 30, original: 2, brochure: "orthok", label: "Brochure Ortho-K 3D" },
          { x: 6, y: 65, w: 44, h: 30, original: 3, brochure: "orthok", label: "Brochure Ortho-K 3D" }
        ],
        originals: [
          { src: "/assets/originals/stage-03/01-01.webp", width: 2000, height: 1318 },
          { src: "/assets/originals/stage-03/01-02.webp", width: 2000, height: 1318 },
          { src: "/assets/originals/stage-03/01-03.webp", width: 2000, height: 656 },
          { src: "/assets/originals/stage-03/01-04.webp", width: 2000, height: 656 }
        ]
      },
      {
        id: "stage-03-L2",
        pdfPage: 14,
        image: "/assets/layouts/stage-03/layout-02.webp",
        width: 2400,
        height: 1350,
        heading: { text: "DENTAL SOCIAL SERIES", x: 7.03, y: 12.0, darkColor: "#7dd3fc", lightColor: "#1b9aaa" },
        hotspots: [
          { x: 6.5, y: 34, w: 26.5, h: 48.5, original: 0 },
          { x: 38, y: 36, w: 26.5, h: 46, original: 1 },
          { x: 69, y: 34, w: 26.5, h: 48.5, original: 2 }
        ],
        originals: [
          { src: "/assets/originals/stage-03/02-01.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-03/02-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-03/02-03.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-03-L3",
        pdfPage: 15,
        image: "/assets/layouts/stage-03/layout-03.webp",
        width: 2400,
        height: 1350,
        hotspots: [
          { x: 6, y: 13.5, w: 41.5, h: 74, original: 0, label: "Ysmiles Back to School (Bộ 4 ảnh)" },
          { x: 52.5, y: 13.5, w: 41.5, h: 74, original: 1, label: "Ysmiles Công nghệ chuẩn Châu Âu (Bộ 4 ảnh)" }
        ],
        originals: [
          { src: "/assets/originals/stage-03/album-01.webp", width: 2042, height: 2042 },
          { src: "/assets/originals/stage-03/album-02.webp", width: 2042, height: 2042 }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: "stage-04",
    number: "04",
    title: "Multi-channel Brand Campaigns",
    short: "Multi-channel",
    brands: [
      "Pickleball Bình An",
      "MKT40.VN",
      "Vườn Phố Restaurant"
    ],
    subtitle: "Fanpage Cover, Performance Ads & Seasonal",
    description: "Hệ thống hình ảnh đồng bộ đa kênh: cover fanpage, post quảng cáo hiệu suất và chiến dịch theo mùa cho nhiều ngành hàng.",
    divider: "/assets/pages/divider-stage-04.webp",
    gif: "/assets/gifs/stage-04.webp",
    layouts: [
      {
        id: "stage-04-L1",
        pdfPage: 17,
        image: "/assets/layouts/stage-04/layout-01.webp",
        width: 2400,
        height: 1350,
        heading: { text: "SPORT & COMMUNITY", x: 4.27, y: 6.55, darkColor: "#7dd3fc", lightColor: "#2b72b8" },
        hotspots: [
          { x: 57, y: 7, w: 40, h: 38, original: 0 },
          { x: 5, y: 49, w: 20.5, h: 38, original: 1 },
          { x: 29.3, y: 51, w: 20.5, h: 35, original: 2 },
          { x: 53, y: 50, w: 20.5, h: 35, original: 3 }
        ],
        originals: [
          { src: "/assets/originals/stage-04/01-01.webp", width: 2000, height: 740 },
          { src: "/assets/originals/stage-04/01-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-04/01-03.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-04/01-04.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-04-L2",
        pdfPage: 18,
        image: "/assets/layouts/stage-04/layout-02.webp",
        width: 2400,
        height: 1350,
        heading: { text: "SEASONAL & PERFORMANCE ADS", x: 6.29, y: 10.04, darkColor: "#7dd3fc", lightColor: "#3a84c5" },
        hotspots: [
          { x: 6, y: 29, w: 26, h: 45, original: 0 },
          { x: 37.5, y: 32, w: 25, h: 46, original: 1 },
          { x: 68, y: 29, w: 26, h: 46, original: 2 }
        ],
        originals: [
          { src: "/assets/originals/stage-04/02-01.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-04/02-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-04/02-03.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-04-L3",
        pdfPage: 19,
        image: "/assets/layouts/stage-04/layout-03.webp",
        width: 2400,
        height: 1350,
        hotspots: [
          { x: 3, y: 32, w: 47, h: 50, original: 0 },
          { x: 10, y: 70, w: 6.5, h: 11, original: 1 },
          { x: 52.5, y: 12, w: 43, h: 37, original: 2 },
          { x: 54, y: 50, w: 43, h: 38, original: 3 }
        ],
        originals: [
          { src: "/assets/originals/stage-04/03-01.webp", width: 2000, height: 744 },
          { src: "/assets/originals/stage-04/03-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-04/03-03.webp", width: 2000, height: 740 },
          { src: "/assets/originals/stage-04/03-04.webp", width: 2000, height: 740 }
        ]
      }
    ]
  },
  {
    id: 5,
    slug: "stage-05",
    number: "05",
    title: "FMCG, Beauty & Motion/Video",
    short: "FMCG & Beauty",
    brands: [
      "NAS Cosmetics",
      "Tamiqua",
      "Jiaboo"
    ],
    subtitle: "FMCG, Beauty & Selected Commercial Works",
    description: "Visual sản phẩm cho ngành FMCG, mỹ phẩm và mẹ & bé - từ post quảng cáo, cover fanpage đến cụm poster thương mại tuyển chọn.",
    bonus: {
      layout: 4,
      label: "BONUS STAGE",
      title: "Selected Commercial Works",
      note: "Poster thể thao & motion/video"
    },
    divider: "/assets/pages/divider-stage-05.webp",
    gif: "/assets/gifs/stage-05.webp",
    layouts: [
      {
        id: "stage-05-L1",
        pdfPage: 21,
        image: "/assets/layouts/stage-05/layout-01.webp",
        width: 2400,
        height: 1350,
        heading: { text: "BEAUTY / PRODUCT CAMPAIGNS", x: 5.12, y: 8.12, darkColor: "#fbcfe8", lightColor: "#df6b7d" },
        hotspots: [
          { x: 12.5, y: 32, w: 23.5, h: 43, original: 0 },
          { x: 40.5, y: 31, w: 24, h: 43, original: 1 },
          { x: 69, y: 32, w: 23, h: 45, original: 2 }
        ],
        originals: [
          { src: "/assets/originals/stage-05/01-01.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/01-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/01-03.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-05-L2",
        pdfPage: 22,
        image: "/assets/layouts/stage-05/layout-02.webp",
        width: 2400,
        height: 1350,
        hotspots: [
          { x: 14, y: 12, w: 30, h: 78, original: 0, label: "Bộ 4 NAS - Từng bước chăm sóc đúng chất" },
          { x: 44.2, y: 7.5, w: 45.6, h: 81.5, original: 1, label: "NAS Flash Sale (Bộ 4 ảnh)" }
        ],
        originals: [
          { src: "/assets/originals/stage-05/02-00-bo4-nas.webp", width: 2000, height: 1500 },
          { src: "/assets/originals/stage-05/album-nas.webp", width: 2048, height: 2048 }
        ]
      },
      {
        id: "stage-05-L3",
        pdfPage: 23,
        image: "/assets/layouts/stage-05/layout-03.webp",
        width: 2261,
        height: 2400,
        heading: { text: "PERSONAL & BABY CARE", right: 5.5, y: 4.5 },
        hotspots: [
          { x: 7, y: 4, w: 36, h: 35, original: 0, label: "Tamiqua Combo Phái Mạnh (Bộ 3 ảnh)" },
          { x: 53.5, y: 10, w: 40, h: 39, original: 1 },
          { x: 19, y: 58, w: 62, h: 27, original: 2 }
        ],
        originals: [
          { src: "/assets/originals/stage-05/album-tamiqua.webp", width: 2048, height: 2048 },
          { src: "/assets/originals/stage-05/03-04.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/03-05.webp", width: 2000, height: 740 }
        ]
      },
      {
        id: "stage-05-L4",
        pdfPage: 24,
        image: "/assets/layouts/stage-05/layout-04.webp",
        width: 1746,
        height: 2400,
        hotspots: [
          { x: 3, y: 20, w: 29, h: 23, rotate: -24, original: 9 },
          { x: 30, y: 6, w: 30, h: 24, rotate: -24, original: 3 },
          { x: 67, y: 15, w: 30, h: 24, rotate: -24, original: 2 },
          { x: 0, y: 44, w: 17, h: 22, rotate: -24, original: 6 },
          { x: 18, y: 45, w: 30, h: 24, rotate: -24, original: 4, label: "Chọn đúng trợ thủ (Bộ 4 ảnh)" },
          { x: 45, y: 33, w: 30, h: 24, rotate: -24, original: 5, label: "Cảm ơn mẹ (Bộ 4 ảnh)" },
          { x: 61, y: 56, w: 30, h: 24, rotate: -24, original: 7, label: "Tạm biệt bình sữa (Bộ 3 ảnh)" },
          { x: 84, y: 42, w: 16, h: 23, rotate: -24, original: 8 },
          { x: 2, y: 71, w: 29, h: 23, rotate: -24, original: 1 },
          { x: 35, y: 70, w: 30, h: 24, rotate: -24, original: 0 }
        ],
        originals: [
          { src: "/assets/originals/stage-05/04-01.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/04-02.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/04-03.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/04-04.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/album-jiaboo-01.webp", width: 2048, height: 2048 },
          { src: "/assets/originals/stage-05/album-jiaboo-02.webp", width: 2042, height: 2042 },
          { src: "/assets/originals/stage-05/04-13.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/album-jiaboo-03.webp", width: 2048, height: 2048 },
          { src: "/assets/originals/stage-05/04-18.webp", width: 2000, height: 2000 },
          { src: "/assets/originals/stage-05/04-19.webp", width: 2000, height: 2000 }
        ]
      },
      {
        id: "stage-05-L5",
        pdfPage: 25,
        image: "/assets/layouts/stage-05/layout-05.webp",
        width: 2400,
        height: 1350,
        hotspots: [
          { x: 6.5, y: 16.5, w: 27.5, h: 69, original: 0, label: "Bruno Fernandes" },
          { x: 36.2, y: 16.5, w: 27.5, h: 69, original: 1, label: "Kobbie Mainoo" },
          { x: 66, y: 16.5, w: 27.5, h: 69, original: 2, label: "Matheus Cunha" }
        ],
        originals: [
          { src: "/assets/originals/stage-05/05-01.webp", width: 1414, height: 2000 },
          { src: "/assets/originals/stage-05/05-02.webp", width: 1414, height: 2000 },
          { src: "/assets/originals/stage-05/05-03.webp", width: 1414, height: 2000 }
        ]
      }
    ]
  }
]

export const videoGroups = [
  {
    id: 'locknlock',
    brand: 'LocknLock',
    subtitle: 'Product Videos & Social Reels (6 video tiêu biểu)',
    items: [
      { id: 'lnl-1', title: 'Bàn ủi LocknLock ENI362', src: '/assets/videos/locknlock/01-ban-ui.mp4', poster: '/assets/videos/locknlock/01-ban-ui.webp' },
      { id: 'lnl-2', title: 'Nồi cơm điện EJR346BLK & EJR384IVY', src: '/assets/videos/locknlock/02-noi-com-dien.mp4', poster: '/assets/videos/locknlock/02-noi-com-dien.webp' },
      { id: 'lnl-3', title: 'Máy pha cà phê LocknLock EJC636', src: '/assets/videos/locknlock/03-may-pha-ca-phe.mp4', poster: '/assets/videos/locknlock/03-may-pha-ca-phe.webp' },
      { id: 'lnl-4', title: 'Nồi chiên không dầu Jumbo EJF357 / EJF296', src: '/assets/videos/locknlock/04-noi-chien-khong-dau.mp4', poster: '/assets/videos/locknlock/04-noi-chien-khong-dau.webp' },
      { id: 'lnl-5', title: 'Nồi & chảo chống dính Square-IH', src: '/assets/videos/locknlock/05-noi-chao-square-ih.mp4', poster: '/assets/videos/locknlock/05-noi-chao-square-ih.webp' },
      { id: 'lnl-6', title: 'Hộp cơm giữ nhiệt LHC8052S01', src: '/assets/videos/locknlock/06-hop-com-giu-nhiet.mp4', poster: '/assets/videos/locknlock/06-hop-com-giu-nhiet.webp' },
    ],
  },
  {
    id: 'vin',
    brand: 'Vin',
    subtitle: 'Motion & Commercial Video',
    items: [
      { id: 'vin-1', title: 'VMCP Commercial', src: '/assets/videos/vin/01-vmcp.mp4', poster: '/assets/videos/vin/01-vmcp.webp' },
    ],
  },
]

export const brochures = {
  atropine: {
    id: 'atropine',
    short: 'Atropine',
    title: 'Brochure Atropine - Gấp đôi (4 trang)',
    type: 'bifold',
    aspect: 2000 / 1318,
    outside: '/assets/originals/stage-03/01-02.webp',
    inside: '/assets/originals/stage-03/01-01.webp',
  },
  orthok: {
    id: 'orthok',
    short: 'Ortho-K',
    title: 'Brochure Ortho-K - Gấp 4 zic-zac (8 trang)',
    type: 'accordion4',
    aspect: 2000 / 656,
    outside: '/assets/originals/stage-03/01-03.webp',
    inside: '/assets/originals/stage-03/01-04.webp',
  },
}

export const thumbOf = (src) => src.replace('/assets/', '/assets/thumbs/')

export default { profile, contact, tools, assets, heroHotspots, stages, videoGroups, brochures }
