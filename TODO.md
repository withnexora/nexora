# Footer Modern Minimalist — Hoàn tất

## 1. Database và backend dữ liệu Footer

- [x] Mở rộng `supabase-unified.sql` bằng cấu hình Footer singleton, các cột/link có thứ tự, social, payment, shipping, newsletter, legal, BCT và backup snapshots; không tạo SQL file thứ hai.
- [x] Public chỉ đọc cấu hình Footer đã publish; operator có capability `siteSettings` mới được chỉnh sửa; subscriber không lộ ra public.
- [x] RPC save validate URL an toàn, href BCT HTTPS, màu sắc, độ dài/nội dung, tạo backup trước khi cập nhật.
- [x] RPC restore kiểm tra quyền và snapshot; newsletter insert chuẩn hóa email và chống trùng.
- [x] Seed mặc định đã áp dụng trên Supabase project `qdsqacpdoxsznyywdrgd`.

Bằng chứng runtime: `footer_configs=1`, `footer_columns=3`, `footer_links=10`, `footer_social_links=1`, `footer_payment_methods=3`, `footer_shipping_methods=2`, `footer_backup_snapshots=0` tại thời điểm xác minh. `footer_public_config()` trả đúng shape; sáu RPC Footer tồn tại. Foundation migration và các migration RPC/seed đã áp dụng thành công.

## 2. Footer storefront Modern Minimalist

- [x] Hiển thị logo, tên thương hiệu, mô tả, doanh nghiệp, địa chỉ, hotline và email.
- [x] Hiển thị cột Giới thiệu, Hỗ trợ khách hàng, Chính sách từ cấu hình động; hỗ trợ bật/tắt và thứ tự.
- [x] Hiển thị phương thức thanh toán/vận chuyển, mạng xã hội, newsletter, legal/copyright tự động theo năm.
- [x] Quản lý logo BCT: bật/tắt, logo, href xác thực HTTPS, target tab mới, alt text và preview link.
- [x] Có nút Back to Top, responsive desktop/tablet/mobile, focus state và reduced motion.
- [x] Frontend fallback an toàn nếu Footer schema chưa sẵn sàng; giữ tương thích footer credit/status cũ.
- [x] Newsletter gọi RPC và lưu subscriber thực tế với thông báo thành công/lỗi.

## 3. Command Deck `/admin/footer`

- [x] Mở `/admin/footer` trong Command Deck hiện tại, dùng view Footer chung và không tạo hệ thống admin riêng.
- [x] Bật/tắt Footer và từng nhóm; chỉnh logo, màu sắc, nội dung, liên hệ, social, payment, shipping, newsletter và legal.
- [x] Chỉnh column/link dạng cấu hình JSON, thứ tự và validation trước khi lưu.
- [x] Upload logo/BCT qua Supabase Storage hoặc nhập URL HTTPS; preview logo và href BCT trước lưu.
- [x] Live preview Desktop/Tablet/Mobile phản ánh dữ liệu form ngay.
- [x] Lưu thực tế qua RPC, backup trước lưu, xem snapshot và restore cấu hình có xác nhận.
- [x] Ẩn view với role không có `siteSettings`; operator không vượt RLS bằng client trực tiếp.

## 4. Route, regression và bàn giao

- [x] Route manifest JSON hợp lệ gồm `/`, `/admin/footer` và các HTML page nguồn; HTTP 200 JSON, không fallback HTML.
- [x] Bổ sung test Footer normalization/validation, route, visibility/toggle, dynamic links/reorder, BCT và newsletter integration.
- [x] Đã chạy đạt: `pnpm test -- --run`, `pnpm check`, `pnpm build`, `pnpm check:sql-layout`, `git diff --check`.
- [x] HTTP smoke test đạt HTTP 200 cho `/`, `/admin/footer`, `/admin.html`, `/manus-routes.json`, `/healthz`.
- [x] Kiểm tra URL thực tế: HTTPS và link nội bộ được chấp nhận, `javascript:` bị từ chối; Auth/catalog/cart/checkout và Admin About giữ nguyên qua regression suite hiện tại.
- [ ] Production owner cần nhập logo BCT thật, thông tin doanh nghiệp/liên hệ và SMTP/provider nếu muốn bật gửi newsletter qua email; các giá trị này không được hard-code.
- [ ] Sau khi owner nhập cấu hình production, nên smoke test một subscriber bằng email kiểm thử và kiểm tra quyền role operator trên môi trường production.

## Ghi chú migration

Chỉ duy trì và commit `supabase-unified.sql` làm SQL canonical. Database hiện đã áp dụng trên Supabase project `shopdatabase` (`qdsqacpdoxsznyywdrgd`, `ACTIVE_HEALTHY`); các migration runtime đã chạy idempotent để cập nhật function/seed mà không tạo SQL file rời.

## 5. Cập nhật khối chứng nhận cuối Footer và route quản trị

- [x] Thêm khối chứng nhận cuối Footer theo ảnh tham chiếu, gồm ba asset logo tách riêng và bố cục responsive.
- [x] Mỗi logo chứng nhận có `logo_url`, `href`, `alt_text`, `target_blank`, `is_visible` và `sort_order` chỉnh sửa được trong Admin JSON editor.
- [x] Thông tin doanh nghiệp mẫu được tự sinh tối giản, không sao chép toàn bộ dữ liệu trong ảnh; các trường đều chỉnh sửa được.
- [x] Chuyển điều hướng chính từ `/admin.html` và `/admin/footer` sang `/admin`; alias cũ vẫn trả Command Deck để không gãy bookmark.
- [x] Sửa Footer quick links và seed SQL để dùng `/admin`.
- [x] Asset chứng nhận: `client/public/media/footer/bct-da-dang-ky-1.png`, `bct-da-dang-ky-2.png`, `bct-fingerprint.png`.
- [x] Supabase RPC runtime cho phép asset nội bộ hợp lệ, vẫn bắt buộc href xác thực BCT dùng HTTPS và giữ lại payment/shipping khi save.
- [x] Smoke test HTTP 200 cho `/`, `/admin`, `/admin/`, `/admin/footer`, `/admin.html`, manifest, asset chứng nhận và `/healthz`.

## 6. Demo Mode cho logo mẫu và dữ liệu giả lập

- [x] Thêm `bct.demo_mode` trong `client/footer-config.js`, mặc định bật để các logo chứng nhận mẫu không bị hiểu là chứng nhận thật.
- [x] Khi Demo Mode bật, Footer hiển thị cảnh báo rõ: đây là website demo/kiểm thử, logo chứng nhận và mọi thông tin không có giá trị pháp lý hoặc giao dịch thực tế.
- [x] Cho phép chỉnh cảnh báo và liên hệ demo trong Admin Footer; có thể tắt trước khi dùng production.
- [x] Thêm regression test cho cấu hình, renderer và Admin toggle.
- [x] Đã đạt test, check, build, SQL layout, diff check và HTTP smoke tests.

## 7. Popup Demo Mode

- [x] Thêm popup cảnh báo Demo Mode cố định ở góc phải màn hình.
- [x] Hiển thị rõ website là bản demo/kiểm thử và dữ liệu không có giá trị pháp lý hoặc giao dịch.
- [x] Gắn liên kết email `demo@mail.protechvn.io.vn` qua `mailto:`.
- [x] Có nút đóng, responsive mobile và hỗ trợ `prefers-reduced-motion`.
- [x] Đã kiểm tra screenshot desktop/mobile, test suite, typecheck và production build.
