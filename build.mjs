// Сборка: берёт код из src/, склеивает в один файл JS и один CSS,
// кладёт всё в dist/ и пишет service worker со списком файлов для работы без интернета.
// Запуск: npm run build   (или npm run dev — собрать и открыть на http://localhost:5173)
import * as esbuild from 'esbuild';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';

const OUT = 'dist';
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// 1. Код приложения
const result = await esbuild.build({
  entryPoints: { app: 'src/main.jsx' },
  bundle: true,
  minify: true,
  jsx: 'automatic',
  entryNames: '[name]-[hash]',
  outdir: OUT,
  metafile: true,
  target: ['safari16', 'chrome110'],
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
});
const outs = Object.keys(result.metafile.outputs).map((f) => path.basename(f));
const js = outs.find((f) => f.endsWith('.js'));
const css = outs.find((f) => f.endsWith('.css'));

// 2. Статичные файлы (иконки, манифест)
fs.cpSync('public', OUT, { recursive: true });

// 3. Версия = отпечаток всех файлов: поменялся код — поменялась версия
const hash = createHash('sha256');
for (const f of [js, css]) hash.update(fs.readFileSync(path.join(OUT, f)));
const version = hash.digest('hex').slice(0, 10);

// 4. index.html с подставленными именами файлов
const html = fs.readFileSync('index.html', 'utf8')
  .replace('%CSS%', `./${css}`)
  .replace('%JS%', `./${js}`)
  .replace('%VERSION%', version);
fs.writeFileSync(path.join(OUT, 'index.html'), html);

// 5. Service worker: список всего, что надо сохранить на телефоне
const files = ['./', './index.html', `./${js}`, `./${css}`, './manifest.webmanifest',
  ...fs.readdirSync(path.join(OUT, 'icons')).map((f) => `./icons/${f}`)];
const sw = fs.readFileSync('src/sw.js', 'utf8')
  .replace('__VERSION__', version)
  .replace('__FILES__', JSON.stringify(files));
fs.writeFileSync(path.join(OUT, 'sw.js'), sw);

console.log(`Собрано: версия ${version}, ${files.length} файлов для офлайна`);

// Локальный просмотр
if (process.argv.includes('--serve')) {
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
    '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.svg': 'image/svg+xml' };
  http.createServer((req, res) => {
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p.endsWith('/')) p += 'index.html';
    const f = path.join(OUT, p);
    if (!f.startsWith(path.resolve(OUT)) && !f.startsWith(OUT)) { res.writeHead(403); return res.end(); }
    fs.readFile(f, (err, data) => {
      if (err) { res.writeHead(404); return res.end('not found'); }
      res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
      res.end(data);
    });
  }).listen(5173, () => console.log('Открой http://localhost:5173'));
}
