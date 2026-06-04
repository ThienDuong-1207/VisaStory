#!/usr/bin/env node
/**
 * Auto update status.md sau khi code thay đổi.
 * Trigger bởi PostToolUse hook trong settings.json.
 */

const fs = require('fs');

const changedFile = process.argv[2];
if (!changedFile) process.exit(0);

const now = new Date().toISOString().slice(0, 16).replace('T', ' ');

// Thêm file vào danh sách "Files đã thay đổi" trong status.md
function updateStatus(filePath) {
  const statusPath = 'status.md';
  if (!fs.existsSync(statusPath)) return;

  let content = fs.readFileSync(statusPath, 'utf8');
  const fileEntry = `- ${filePath} — cập nhật lúc ${now}`;

  if (content.includes('## Files đã thay đổi trong session này') && !content.includes(filePath)) {
    content = content.replace(
      '## Files đã thay đổi trong session này',
      `## Files đã thay đổi trong session này\n${fileEntry}`
    );
    fs.writeFileSync(statusPath, content);
    console.log(`✅ status.md updated: ${filePath}`);
  }
}

try {
  updateStatus(changedFile);
} catch (err) {
  console.error('update-docs error:', err.message);
}
