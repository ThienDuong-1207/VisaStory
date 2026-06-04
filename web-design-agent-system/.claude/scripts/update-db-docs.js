#!/usr/bin/env node
/**
 * Tự động cập nhật docs/database.md khi có migration file mới
 * Trigger bởi PostToolUse hook khi Write vào supabase/migrations/*.sql
 */

const fs = require('fs');
const path = require('path');

const migrationFile = process.argv[2];
if (!migrationFile || !migrationFile.includes('supabase/migrations/')) process.exit(0);

const now = new Date().toISOString().slice(0, 10);
const fileName = path.basename(migrationFile);

// Đọc nội dung migration để tóm tắt
function summarizeMigration(filePath) {
  if (!fs.existsSync(filePath)) return 'Nội dung chưa có';
  const sql = fs.readFileSync(filePath, 'utf8');

  const actions = [];
  if (sql.match(/CREATE TABLE/i))  actions.push('Tạo bảng: ' + (sql.match(/CREATE TABLE\s+(\w+)/i)?.[1] || ''));
  if (sql.match(/ALTER TABLE/i))   actions.push('Sửa bảng: ' + (sql.match(/ALTER TABLE\s+(\w+)/i)?.[1] || ''));
  if (sql.match(/DROP TABLE/i))    actions.push('Xóa bảng: ' + (sql.match(/DROP TABLE\s+(\w+)/i)?.[1] || ''));
  if (sql.match(/CREATE INDEX/i))  actions.push('Thêm index');
  if (sql.match(/CREATE POLICY/i)) actions.push('Thêm RLS policy');
  if (sql.match(/ALTER COLUMN/i))  actions.push('Sửa column');
  if (sql.match(/ADD COLUMN/i))    actions.push('Thêm column');

  return actions.length > 0 ? actions.join(', ') : 'Thay đổi SQL';
}

// Cập nhật docs/database.md
function updateDbDocs(filePath) {
  const dbDocPath = 'docs/database.md';
  const summary = summarizeMigration(filePath);

  const entry = `| ${now} | \`${fileName}\` | ${summary} | Chưa squash |\n`;

  if (!fs.existsSync('docs')) fs.mkdirSync('docs', { recursive: true });

  if (!fs.existsSync(dbDocPath)) {
    fs.writeFileSync(dbDocPath, `# Database — Migration Log\n\n## Migrations\n| Ngày | File | Thay đổi | Trạng thái |\n|------|------|---------|------------|\n${entry}`);
  } else {
    let content = fs.readFileSync(dbDocPath, 'utf8');
    if (!content.includes(fileName)) {
      content = content.replace(
        '|------|------|---------|------------|\n',
        `|------|------|---------|------------|\n${entry}`
      );
      fs.writeFileSync(dbDocPath, content);
    }
  }
  console.log(`✅ docs/database.md updated: ${fileName}`);
}

// Nhắc nhở RLS nếu có CREATE TABLE nhưng không có RLS
function checkRLS(filePath) {
  if (!fs.existsSync(filePath)) return;
  const sql = fs.readFileSync(filePath, 'utf8');

  if (sql.match(/CREATE TABLE/i) && !sql.match(/CREATE POLICY|ALTER TABLE.*ENABLE ROW LEVEL/i)) {
    console.warn(`⚠️  RLS WARNING: ${fileName} tạo bảng mới nhưng chưa có RLS policy. Cân nhắc thêm: ALTER TABLE <tên> ENABLE ROW LEVEL SECURITY;`);
  }
}

try {
  updateDbDocs(migrationFile);
  checkRLS(migrationFile);
} catch (err) {
  console.error('update-db-docs error:', err.message);
}
