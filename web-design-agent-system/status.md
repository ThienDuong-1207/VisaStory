# status.md
> Agent MỚI vào phải đọc file này ĐẦU TIÊN thay vì đọc toàn bộ lịch sử chat.
> Cập nhật sau MỖI BƯỚC hoàn thành — đây là bộ nhớ sống của dự án.

## Trạng thái hiện tại
**Task đang làm:** [TASK-XXX] Tên task
**Agent đang xử lý:** Coder / Reviewer / Leader
**Cập nhật lần cuối:** YYYY-MM-DD HH:MM

## Bối cảnh session này
<!-- Tóm tắt ngắn — agent mới đọc là hiểu ngay -->
Đang làm gì: ...
Đã làm xong: ...
Bước tiếp theo: ...

## Quyết định đã đưa ra
<!-- QUAN TRỌNG: ghi lại để tránh làm lại -->
| Ngày | Quyết định | Lý do |
|------|-----------|-------|
| ...  | Dùng shadcn/ui cho Button component | Nhất quán với design system |
| ...  | Không dùng React Query, dùng server components | Đơn giản hơn cho project này |

## Vấn đề đang gặp phải
<!-- Ghi khi bị block — đừng im lặng tự sửa -->
- [ ] [CHƯA GIẢI QUYẾT] Mô tả vấn đề → đang chờ Leader
- [x] [ĐÃ GIẢI QUYẾT] Vấn đề cũ → giải pháp: ...

## Files đã thay đổi trong session này
<!-- Để Reviewer biết cần check gì -->
- src/components/Header.tsx — thêm mobile menu
- src/app/page.tsx — cập nhật hero section
- supabase/migrations/20240601_add_users.sql — thêm bảng users

## KHÔNG làm trong session này
<!-- Leader ghi rõ để Coder không tự sáng tạo -->
- KHÔNG refactor code cũ
- KHÔNG thêm dark mode
- KHÔNG sửa database ngoài task được giao
