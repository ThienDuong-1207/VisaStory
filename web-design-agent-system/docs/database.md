# Database — Migration Log

## Cách dùng
- File này tự động cập nhật khi có migration file mới (qua PostToolUse hook)
- Cũng cập nhật thủ công khi squash xong

## Trạng thái schema hiện tại
- Baseline: `supabase/schema.sql`
- Lần squash gần nhất: chưa squash
- Số migration files: 0

## Migrations
| Ngày | File | Thay đổi | Trạng thái |
|------|------|---------|------------|
| ...  | Chưa có migration | - | - |

## Cách squash (xóa migration cũ, giữ 1 file gốc)
```bash
# 1. Squash tất cả migrations thành 1
supabase migration squash --linked

# 2. Kiểm tra schema.sql đã được cập nhật chưa
cat supabase/schema.sql

# 3. Test restore từ đầu
supabase db reset --local

# 4. Nếu OK → commit
git add supabase/
git commit -m "chore: squash migrations"
```

## Lưu ý quan trọng
- `schema.sql` = DDL only (CREATE TABLE, ALTER TABLE...)
- `seed.sql` = DML (INSERT data, cron jobs, storage buckets)
- Sau squash, kiểm tra `seed.sql` còn đủ không
