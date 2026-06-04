# SPEC.md
> Source of truth. Agent KHÔNG được làm gì ngoài file này.
> Chỉ Leader được cập nhật file này — sau khi trao đổi với User.

## Tổng quan dự án
<!-- Leader điền sau khi trao đổi với User -->
- Tên: [tên dự án]
- Mô tả: [mô tả ngắn]
- Target users: [đối tượng người dùng]

## Design System
> Xem `CLAUDE.md` để biết màu sắc, typography và spacing mặc định.
> Leader ghi đè ở đây nếu dự án này dùng màu/font khác với chuẩn.

<!-- Leader điền nếu cần override — bỏ trống nếu dùng CLAUDE.md defaults -->
### Override màu sắc (chỉ điền nếu khác CLAUDE.md)
<!-- Ví dụ: Primary: #9B1B3A -->

### Override typography (chỉ điền nếu khác CLAUDE.md)
<!-- Ví dụ: Font: Be Vietnam Pro -->

## Danh sách Pages
<!-- Leader điền theo yêu cầu User -->
- [ ] Home
- [ ] About
- [ ] ...

## Danh sách Components
<!-- Leader điền — Coder CHỈ làm những component này -->
- [ ] Header
- [ ] Footer
- [ ] ...

## Database Schema
<!-- Leader điền — phải khớp với schema.sql -->
### Tables
- users: id, email, created_at
- ...

## Những gì KHÔNG làm
- KHÔNG thêm animation ngoài spec
- KHÔNG thêm third-party library ngoài danh sách
- KHÔNG thay đổi font hoặc màu sắc
- KHÔNG tạo page mới ngoài danh sách trên

## Lịch sử thay đổi SPEC
| Ngày | Thay đổi | Người yêu cầu |
|------|----------|---------------|
| ...  | ...      | ...           |
