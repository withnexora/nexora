# NEXORA Footer Modern Minimalist — Kế hoạch triển khai

## Phạm vi và quyết định

Nâng cấp Footer storefront của NEXORA và bổ sung Footer Management vào Command Deck dùng chung tại `/admin/footer`. Không tạo Admin app riêng, không thay đổi luồng catalog, auth, cart, checkout hoặc các CMS hiện có. Dữ liệu Footer public được đọc từ Supabase; thao tác lưu/khôi phục của operator dùng RPC có kiểm tra `siteSettings`, validation server-side và snapshot trước khi ghi.

## Thiết kế

- **Design movement:** Modern Minimalist / editorial commerce — xác suất 0.06.
- **Phương án tham khảo:** liquid-glass telemetry 0.03; utilitarian command console 0.02.
- **Core principles:** hierarchy rõ ràng, khoảng thở rộng, thông tin có thể quét nhanh, tương phản cao và kiểm soát được trên mobile.
- **Color philosophy:** nền graphite giữ đồng bộ storefront; cyan là tín hiệu tin cậy/CTA, violet dùng cho điểm nhấn cấu hình, màu semantic chỉ dùng cho trạng thái.
- **Layout paradigm:** Footer theo các dải ngang: brand/contact → columns → social/commerce rails → newsletter/legal; mobile xếp dọc theo ưu tiên.
- **Signature elements:** logo lockup có đường tín hiệu, các badge thanh toán/vận chuyển dạng pill, nút back-to-top nổi ở góc.
- **Interaction philosophy:** toggle và preview phản hồi ngay; link và CTA chỉ hiển thị khi bật; không có nút giả.
- **Animation:** hover nâng nhẹ, shimmer rất ngắn, focus ring rõ; tôn trọng `prefers-reduced-motion`.
- **Typography:** Space Grotesk cho heading/brand, DM Sans cho nội dung, JetBrains Mono cho nhãn telemetry.
- **Brand essence:** cửa hàng công nghệ tuyển chọn cho người mua cần thông tin rõ và mức giá đúng thời điểm; rõ ràng, chính xác, hiện đại.
- **Brand voice:** CTA ngắn, cụ thể, không phô trương. Ví dụ: “Nhận tín hiệu ưu đãi” và “Quay lại đầu trang”.
- **Wordmark:** tái sử dụng logo NEXORA hiện có, không thay logo nguồn.
- **Signature brand color:** `#38bdf8` cyan NEXORA.

## Kiến trúc triển khai

1. `client/footer-config.js`: schema mặc định, normalize/validate, safe URL và dữ liệu preview.
2. `supabase-unified.sql`: các bảng `footer_configs`, `footer_columns`, `footer_links`, `footer_social_links`, `footer_payment_methods`, `footer_shipping_methods`, `footer_newsletter_subscribers`, `footer_backup_snapshots`; RLS public-read/admin-write và RPC save/restore/subscribe.
3. `client/footer-renderer.js` và `client/footer.css`: render cùng một cấu hình cho storefront, fallback local an toàn, newsletter insert thực tế, BCT link/alt/target, copyright và back-to-top.
4. `client/index.html`/`client/app.js`/`client/style.css`: mount Footer động và giữ tương thích các id/footer credit hiện tại.
5. `client/admin.html`/`client/admin.js`/`client/admin.css`: thêm nav/view Footer, form cấu hình, collection editor, upload asset, live preview ba viewport, backup/restore; dùng `siteSettings` capability.
6. `server/_core/vite.ts`, `vite.config.ts`, `client/public/manus-routes.json`: deep link `/admin/footer` phục vụ đúng Command Deck và route manifest trả JSON hợp lệ.
7. Tests: normalization/validation, toggle/link order, BCT safety, newsletter duplicate, role gating, backup/restore và route/footer smoke checks.

## Ràng buộc dữ liệu và bảo mật

- Public chỉ nhận cấu hình đã publish và không nhận subscriber email, secret key hay credential thanh toán.
- URL public chỉ cho `https://`, đường dẫn nội bộ, `mailto:`/`tel:` theo ngữ cảnh; BCT yêu cầu HTTPS và alt text giới hạn độ dài.
- Link/column/item có thứ tự và giới hạn số lượng; màu phải là hex 6 ký tự; text có max length.
- Newsletter chuẩn hóa lowercase, kiểm tra email, chống trùng bằng unique index và không hiển thị danh sách subscriber cho public.
- RPC save tạo backup snapshot trước update; restore chỉ operator có `siteSettings`, snapshot thuộc project singleton và giữ audit metadata.
- Logo/BCT upload đi qua bucket hiện có với folder `branding` và RLS capability.
