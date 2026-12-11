// Markdown notlarını web/data.js içine toplar. Kullanım: node build.mjs
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const read = (path) => readFileSync(join(root, path), 'utf8');
const list = (dir) =>
  readdirSync(join(root, dir))
    .filter((name) => name.endsWith('.md') && !name.startsWith('_'))
    .sort()
    .map((name) => `${dir}/${name}`);

const paths = ['INDEX.md', 'SOZLUK.md', 'ZIHIN-HARITASI.md', 'KARTLAR.md', 'CALISMA-PROTOKOLU.md', ...list('konular'), ...list('gunluk')];
const data = {
  builtAt: new Date().toISOString(),
  files: Object.fromEntries(paths.map((p) => [p, read(p)])),
};

writeFileSync(join(root, 'web/data.js'), `window.NOTES = ${JSON.stringify(data)};\n`);
console.log(`web/data.js güncellendi: ${list('konular').length} konu, ${list('gunluk').length} günlük.`);
