# CLAUDE.md
> Đọc file này TRƯỚC KHI làm bất cứ điều gì. Đây là luật tối cao.

## Tech Stack
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS — dùng class có sẵn, KHÔNG tự thêm custom CSS
- Language: TypeScript strict mode
- Database: Supabase (PostgreSQL)
- Package manager: pnpm (KHÔNG dùng npm hoặc yarn)
- Deploy: Vercel

## Cấu trúc thư mục
```
src/
  app/          ← pages (App Router)
  components/   ← UI components
  lib/          ← utilities, supabase client
  types/        ← TypeScript types
supabase/
  migrations/   ← SQL migration files (KHÔNG sửa file cũ)
  schema.sql    ← baseline schema (KHÔNG BAO GIỜ sửa trực tiếp)
  seed.sql      ← data mẫu, cron, storage
docs/
  database.md   ← log mọi thay đổi DB
```

## Lệnh quan trọng
```bash
pnpm dev              # chạy local
pnpm build            # build production
pnpm lint             # kiểm tra lint
supabase db push      # push migration lên remote
supabase migration squash  # gộp migrations
```

## Luật bất biến — KHÔNG được vi phạm
1. **KHÔNG tự thêm code ngoài task** — chỉ làm đúng những gì trong tasks.md
2. **KHÔNG sửa schema.sql trực tiếp** — luôn tạo migration file MỚI
3. **KHÔNG tự chọn màu sắc** — dùng đúng màu trong SPEC.md
4. **KHÔNG tự tạo component mới** nếu chưa có trong SPEC
5. **LUÔN đọc status.md trước** khi bắt đầu task mới
6. **LUÔN cập nhật tasks.md** sau khi hoàn thành mỗi bước
7. **Prefer "Luôn làm X"** thay vì "Không làm Y" khi viết rule

## Khi gặp lỗi
- Thử tối đa 2 lần → ghi vào status.md phần "Vấn đề"
- KHÔNG tự sửa theo hướng khác mà chưa báo Leader
