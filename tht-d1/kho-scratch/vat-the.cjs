// Nhúng bản SVG vào mã JS để file:// không phải đọc bằng mạng.
const fs = require('node:fs');
const dir = 'do-hoa/pixar3d/vat-the/';
const objects = {};
for (const file of fs.readdirSync(dir).sort()) {
  const parts = file.match(/^(.+)-(\d+)\.svg$/);
  if (!parts) continue;
  const svg = fs.readFileSync(dir + file, 'utf8').trim();
  const [, w, h] = svg.match(/viewBox="0 0 (\d+) (\d+)"/);
  const obj = (objects['@' + parts[1]] ??= { w: +w, h: +h, poses: [] });
  if (+w !== obj.w || +h !== obj.h || +parts[2] !== obj.poses.length + 1) throw Error(file);
  obj.poses.push(svg);
}
const content = 'const objects = ' + JSON.stringify(objects, null, 2) + ';\n';
if (process.argv.includes('--check'))
  require('node:assert/strict').equal(fs.readFileSync(dir + 'index.js', 'utf8'), content);
else fs.writeFileSync(dir + 'index.js', content);
