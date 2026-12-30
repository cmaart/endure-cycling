// Renders an Instagram carousel (1080 × 1350) from posts/<slug>.json + carousel.html.
//   node render.mjs vo2max-intervals              both languages
//   node render.mjs vo2max-intervals --lang=de    one language
//   node render.mjs vo2max-intervals --figures    the drawings alone, as WebP for the blog article
//                                                 (slides with `fig` → public/assets/blog/<slug>/<lang>/fig-<name>.webp)
// Writes out/<slug>/<lang>/01.jpg …, caption.txt, alt.txt and a contact sheet.
// Needs Chrome and ffmpeg; fonts come from the repository root (`npm install` there first).
// See docs/marketing/instagram.md.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '../../..');
const slug = process.argv.slice(2).find((a) => !a.startsWith('--'));
if (!slug) throw new Error('Usage: node render.mjs <slug> [--lang=de,en]');
const post = JSON.parse(fs.readFileSync(path.join(DIR, 'posts', `${slug}.json`), 'utf8'));
const langArg = process.argv.find((a) => a.startsWith('--lang='));
const langs = langArg ? langArg.split('=')[1].split(',') : ['en', 'de'].filter((l) => post[l]);

const TYPES = { '.html': 'text/html', '.json': 'application/json', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const base = '/' + path.relative(ROOT, DIR).split(path.sep).join('/');
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(ROOT, url), (err, data) => {
    res.writeHead(err ? 404 : 200, TYPES[path.extname(url)] ? { 'content-type': TYPES[path.extname(url)] } : {});
    res.end(data);
  });
}).listen(0, '127.0.0.1');

const browser = await chromium.launch({ channel: 'chrome' });
let failed = false;
try {
  for (const lang of langs) {
    const out = path.join(DIR, 'out', slug, lang);
    const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
    page.on('pageerror', (e) => { throw e; });
    await page.goto(`http://127.0.0.1:${server.address().port}${base}/carousel.html?post=${slug}&lang=${lang}`);
    await page.waitForFunction('window.ready');
    if (process.argv.includes('--figures')) {
      const sharp = createRequire(path.join(ROOT, 'package.json'))('sharp');
      const dir = path.join(ROOT, 'public/assets/blog', slug, lang);
      fs.mkdirSync(dir, { recursive: true });
      for (const name of await page.evaluate('window.figs')) {
        await page.evaluate((n) => window.showFig(n), name);
        const png = await page.locator('.fig.on').screenshot({ type: 'png' });
        const info = await sharp(png).webp({ quality: 90 }).toFile(path.join(dir, `fig-${name}.webp`));
        console.log(`${lang} fig-${name}.webp ${info.width} × ${info.height}`);
      }
      await page.close();
      continue;
    }
    fs.rmSync(out, { recursive: true, force: true });
    fs.mkdirSync(out, { recursive: true });
    const count = await page.evaluate('window.count');
    for (let i = 0; i < count; i++) {
      await page.evaluate((n) => window.show(n), i);
      if (await page.evaluate((n) => window.overflow(n), i)) {
        console.error(`${slug} ${lang} slide ${i + 1}: content runs past the frame`);
        failed = true;
      }
      await page.screenshot({ path: path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 95 });
    }
    await page.close();
    fs.writeFileSync(path.join(out, 'caption.txt'), post[lang].caption + '\n');
    fs.writeFileSync(path.join(out, 'alt.txt'), (post[lang].slides[0].alt || '') + '\n');
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, '%02d.jpg'),
      '-vf', `scale=540:675,tile=5x${Math.ceil(count / 5)}:padding=16:margin=16:color=0x1b1c20`, '-frames:v', '1', path.join(out, 'sheet.png')]);
    console.log(`${slug} ${lang}: ${count} slides → ${path.relative(ROOT, out)}`);
  }
} finally {
  await browser.close();
  server.close();
}
if (failed) process.exit(1);
