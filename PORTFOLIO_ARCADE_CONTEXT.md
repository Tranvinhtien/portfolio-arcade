# PORTFOLIO_ARCADE_CONTEXT.md

Bộ nhớ ngữ cảnh chung cho các phiên làm việc tiếp theo trên dự án **portfolio-arcade**.

## 1. Mục tiêu & tính năng chính
- Website Portfolio cá nhân cho **Graphic Designer Trần Vĩnh Tiến (2024–2026)**, phong cách **Game Arcade** kết hợp trải nghiệm cuộn liền mạch kiểu **Behance**.
- Ngôn ngữ hiển thị: tiếng Việt kết hợp thuật ngữ thiết kế tiếng Anh.
- **Tính năng cốt lõi:**
  - **HUD cố định (Liquid Glass) & Minimap:** Player Tag `VT`, thanh `Level Progress Bar` (`useScroll` + `useSpring`), nút đổi nền khu trưng bày (`Nền: Trắng / Xanh`), `SFX: ON/OFF` (Web Audio 8-bit, lưu `localStorage`), `HR Quick View`, `CONTACT` (cuộn tới phần kết); thanh chấm dọc chuyển nhanh trên desktop.
  - **Hero Arcade tương tác:** ảnh bìa máy Arcade hòa nền xanh lục giác với 3 hotspot (`PORTFOLIO` mở modal *Player Stats • Patch Notes*, cụm nút Đỏ `PRESS START`, cụm nút Xanh `HR Quick View`) — có hiệu ứng parallax, không viền hộp vàng, lóe sáng khi hover.
  - **Intro Strip:** avatar tách nền chuẩn PDF (viền trắng), giới thiệu ngắn, 6 nút công cụ (`Ps`, `Pr`, `Ai`, `Id`, `Ae`, `AI` — có sóng nhấp nháy vàng gợi ý lần đầu, bấm vào hiện vai trò), 5 nút chọn nhanh Stage.
  - **5 Stage cuộn liền mạch (18 layout tách thành 65 sprite độc lập):** Stage 01 (In-house Education - Điểm 10+, Bản Việt, Danhlingo), Stage 02 (Education & Training - AAC, Semina, HT Ocean), Stage 03 (Healthcare - Ortho-K, Atropine, Ysmiles), Stage 04 (Multi-channel - Pickleball Bình An, MKT40.VN, Vườn Phố), Stage 05 + Bonus (FMCG, Beauty & Selected Commercial Works - NAS, Tamiqua, Jiaboo, poster thể thao). Toàn bộ ấn phẩm được tách nền riêng (`public/assets/sprites/` + `src/data/layoutSprites.js`) hiển thị trực tiếp trên `Nền: Xanh` mặc định (không cần shape trắng lót sau), đổ bóng studio mượt và phát sáng theo viền thật khi hover. Banner GIF động Full HD `1920×600` tràn ngang 100% có mask chuyển mờ 2 mép.
  - **Hotspot theo đa giác (`clip-path: polygon`) mở file gốc & album ghép:** bấm vào từng ấn phẩm/standee/flyer/voucher/album Facebook để mở **Fullscreen Clean Viewer** (`bg-black/95`, căn chính giữa màn hình, phím `←`/`→`/`Esc`, vuốt mobile).
  - **Interactive 3D Print Brochure Viewer linh hoạt:** mô phỏng gấp/mở 3D (`Atropine` gấp đôi 4 trang, `Ortho-K` gấp 4 zic-zac chữ W 8 trang) - hỗ trợ kéo chuột xoay 3D tự do 360°, thanh trượt độ mở cánh liên tục `0%–100%`, cuộn chuột Zoom `55%–300%`, chế độ kéo di chuyển (`✥ Di chuyển`), `↻ Lật mặt`, và `🔍 Đọc HD phẳng` kéo/zoom mượt. Có huy hiệu `3D` trong HR Quick View.
  - **Video Showcase:** tách riêng sau Stage 05, chia 2 brand (`LocknLock`: 6 video dọc `9:16`; `Vin`: 1 video ngang `16:9` — tổng ~34 MB MP4 720p), phát trong Fullscreen Video Player.
  - **HR Quick View:** lưới 4 cột đều khung (`aspect-[4/3]`, `object-contain`), lọc bằng `GlassTabs` (Tất cả, 01–05, Video), giữ nguyên vị trí cuộn khi đóng/mở viewer.
  - **Finale & Góp ý riêng:** `THANKS FOR WATCHING`, huy hiệu `100% ALL STAGES CLEARED`, 4 nút copy 1 chạm (SĐT/Zalo, Email, Facebook, Khu vực) kèm toast `✓ Đã copy!`, nút Behance & Lên đầu trang, và form **Góp ý riêng** gửi qua FormSubmit về `vinhtien364@gmail.com`.

## 2. Tech stack & công cụ
- **Frontend:** React 19, Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`), JavaScript (`.jsx` / `.js`, alias `@/` trỏ về `src/`).
- **UI & Motion:** `motion` (`motion/react` — spring physics, `useScroll`/`useSpring`, `whileInView`, `AnimatePresence`, `<MotionConfig reducedMotion="user">`), **Liquid Glass UI** (`bilalgursen/liquid-glass` cài qua `shadcn@4.24.1` vào `src/components/liquid-glass/`, dùng `@ui-sdk/core` & `@ui-sdk/react` beta).
- **Fonts:** `Chakra Petch` (tiêu đề/HUD, 600/700) + `Inter` (nội dung, 500/600/700) qua Google Fonts.
- **Deploy:** Vercel (`vercel.json` cấu hình Vite SPA + cache 1 năm cho `/assets/`), repo GitHub `https://github.com/Tranvinhtien/portfolio-arcade.git`.
- **Ghi chú môi trường máy dev (Windows PowerShell 5.1):** PowerShell chặn script `.ps1`, nên chạy **`npm.cmd`** thay cho `npm`.

## 3. Cấu trúc thư mục & file quan trọng
```text
portfolio-arcade/
├── index.html                    # Title, meta OG, favicon.svg, Google Fonts, preload hero
├── vercel.json                   # Cấu hình deploy Vite SPA & cache immutable /assets/*
├── vite.config.js / jsconfig.json / components.json  # Alias @/ -> src/
├── ASSET_CHECKLIST.md            # Danh mục nguồn & quy ước tên ảnh
├── assets/                       # Nguồn PDF/PNG/GIF gốc (354 MB, đã ignore trong .gitignore)
├── public/
│   ├── favicon.svg               # Favicon VT vàng trên nền xanh
│   └── assets/ (~78 MB, 165+ file đã nén WebP/JPG/MP4, 0 link gãy)
│       ├── backgrounds/          # bg-blue.jpg (xanh lục giác), bg-white.png (lưới trắng)
│       ├── hero/                 # cover-arcade.jpg (cắt từ Cover), avatar.jpg (tách nền PDF)
│       ├── gifs/                 # stage-01..05.webp (animated, đúng thứ tự Mục lục)
│       ├── layouts/stage-01..05/ # 18 ảnh layout Behance (layout-NN.webp)
│       ├── originals/stage-01..05/ # Ảnh gốc & 11 album-*.webp ghép sẵn
│       ├── thumbs/               # Thumbnail nhẹ cho HR Quick View
│       ├── pages/                # menu.webp, thanks.webp, divider-stage-01..05.webp
│       ├── tools/                # Icon Ps, Pr, Ai, Id, Ae, gen.png (AI trắng)
│       └── videos/{locknlock,vin}/ # 7 MP4 nén 720p + poster .webp
└── src/
    ├── main.jsx / App.jsx        # MotionConfig, nền xanh cố định liền mạch, ShowcaseWhiteBg
    ├── index.css                 # Biến --ink/--line/--glass/--accent, .stage-num-outline, .gif-blend, reduced motion/transparency
    ├── data/portfolioData.js     # Nguồn dữ liệu duy nhất: profile, contact, tools, heroHotspots, stages, videoGroups, brochures
    ├── context/UiContext.jsx     # State chung: bg, sfx, hr, statsOpen, viewer, brochure, toast, scroll progress
    ├── hooks/useSfx.js           # Âm thanh 8-bit Web Audio API (click/open/close/swap/start)
    └── components/
        ├── Hud.jsx, Minimap.jsx, Hero.jsx, IntroStrip.jsx, PlayerStatsModal.jsx
        ├── Stage.jsx, LayoutImage.jsx, VideoShowcase.jsx, Finale.jsx, Toast.jsx, Icons.jsx
        ├── FullscreenViewer.jsx  # Viewer ảnh + trình phát video toàn màn hình
        ├── BrochureViewer.jsx    # Trình xem Brochure 3D tương tác (BiFold & Accordion4)
        ├── HrQuickView.jsx       # Chế độ xem nhanh cho HR + GlassTabs lọc ngành
        └── liquid-glass/         # Files gốc WebGL2 refraction (KHÔNG sửa trực tiếp)
```

## 4. Quy ước đang áp dụng
- **Không sửa file trong `src/components/liquid-glass/`:** chỉ tùy biến qua props, `className` và biến `--glass-tint`. Liquid Glass chỉ đặt trên lớp điều khiển nổi (HUD, tab lọc, nút Viewer/Brochure/CTA), không bọc lên nội dung dự án.
- **Một lớp nền xanh cố định duy nhất (`App.jsx`):** không dùng `clip-path` giữa 2 lớp nền nối tiếp nhau để tránh đường kẻ trắng 1px. Chế độ `Nền: Xanh` bo góc `rounded-3xl` cho layout thường và làm mờ 2 mép cho `stage-05-L4` (Jiaboo full màn).
- **Theme nền trắng:** không dùng `text-shadow` lên chữ, dùng `.stage-num-outline` (chữ trắng viền xanh dương) cho số `01–05` và `#0d47c8` cho nhãn nhỏ.
- **Hiệu năng & Accessibility:** mọi ảnh dưới Hero đều `loading="lazy" decoding="async"`; icon dùng SVG solid trong `Icons.jsx` (trừ logo phần mềm trong `public/assets/tools/`); tôn trọng `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast: more`.
- **Dữ liệu tập trung:** mọi chỉnh sửa nội dung, link, hotspot (`x, y, w, h, rotate, original, brochure, label`) thực hiện ở `src/data/portfolioData.js`.
- **Thứ tự Stage theo trang Mục lục PDF:** lưu ý GIF gốc trong `assets/GIF` đánh số lệch nên đã đổi tên đúng thứ tự ở `public/assets/gifs/stage-01..05.webp`.

## 5. Trạng thái hiện tại & việc còn lại
- **Đã hoàn tất & đồng bộ GitHub:** nhánh `main` đã đẩy khớp với `origin/main` tại commit **`c27bf0c`** (`Add spring animations, scroll parallax & AnimatePresence using motion (motion/react)`). Build production (`npm.cmd run build`) sạch lỗi.
- **Việc còn lại (chủ yếu thao tác phía người dùng / tùy chọn):**
  - Kiểm tra bản deploy trên **link Vercel chính thức** (desktop + điện thoại thật) và đổi tên miền phụ đẹp trong *Settings → Domains* nếu muốn.
  - **Kích hoạt Form Góp ý riêng (1 lần):** gửi thử 1 tin nhắn trên link Vercel chính thức → mở Gmail `vinhtien364@gmail.com` bấm **Activate Form** của FormSubmit.
  - Rà soát lại câu chữ mô tả Stage 02–05 và tên hiển thị video `VMCP Commercial` trong `src/data/portfolioData.js` nếu cần.
  - *(Tùy chọn)* Thêm nút tải CV PDF trực tiếp, bật Vercel Analytics, hoặc tách bundle JS (>500 kB warning do `liquid-glass` + `motion`).
