import fs from 'fs';
import path from 'path';

const htmlPath = path.resolve('src/app/layout/page/page.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const dir = path.dirname(htmlPath);
const srcs = [...html.matchAll(/src="([^"]+)"/g)].map((m) => m[1]);
console.log('unique srcs', [...new Set(srcs)]);
for (const src of [...new Set(srcs)]) {
  const resolved = path.resolve(dir, src);
  console.log(src, '->', resolved, 'exists:', fs.existsSync(resolved));
}
console.log('from public root:');
for (const src of [...new Set(srcs)]) {
  const name = path.basename(src);
  const p = path.resolve('public/images', name);
  console.log('/images/' + name, fs.existsSync(p));
}
