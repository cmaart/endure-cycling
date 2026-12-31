// Renders the ad to MP4 (or PNG stills) from ad.html + copy.json.
//   node render.mjs                                   all languages, both formats
//   node render.mjs --lang=de --format=9x16           one version
//   node render.mjs --stills=1.5,5,11                 PNG stills at these seconds
//   node render.mjs --audio=mix.wav                   use a finished mix instead of music.py
// Needs Chrome, ffmpeg and Python (numpy, scipy) on the machine; see docs/marketing/instagram.md.
import { chromium } from 'playwright-core';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '../../..');
const CACHE = path.join(DIR, '.cache');
const OUT = path.join(DIR, 'out');
// The ride clip is shared with coach-short; a copy in this folder wins.
const FOOTAGE = [DIR, path.join(DIR, '../coach-short')].map((d) => path.join(d, 'footage/ride-drone.mp4')).find((f) => fs.existsSync(f)) ?? path.join(DIR, 'footage/ride-drone.mp4');
const DURATION = 18.5, FPS = 30, PAGES = 4;
const FORMATS = { '9x16': 1920, '4x5': 1350 };
const COPY = JSON.parse(fs.readFileSync(path.join(DIR, 'copy.json'), 'utf8'));

const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.split('=')[1].split(',') : fallback;
};
const langs = arg('lang', Object.keys(COPY));
const formats = arg('format', Object.keys(FORMATS));
const stills = arg('stills', null);
const audio = arg('audio', null)?.[0]; // a finished mix (WAV) instead of the soundtrack from music.py
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });

const frames = path.join(CACHE, 'footage');
if (!fs.existsSync(frames)) {
  if (!fs.existsSync(FOOTAGE)) throw new Error(`Footage missing: ${FOOTAGE}`);
  fs.mkdirSync(frames, { recursive: true });
  ffmpeg('-i', FOOTAGE, '-vf', 'fps=30,scale=-2:1920', '-q:v', '3', path.join(frames, '%04d.jpg'));
}
fs.mkdirSync(OUT, { recursive: true });
const wav = audio ?? path.join(CACHE, 'music.wav');
if (!stills && !audio) execFileSync('python', [path.join(DIR, 'music.py'), wav], { stdio: 'inherit' });

const TYPES = { '.svg': 'image/svg+xml', '.html': 'text/html', '.jpg': 'image/jpeg', '.png': 'image/png' };
const base = '/' + path.relative(ROOT, DIR).split(path.sep).join('/');
const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  fs.readFile(path.join(ROOT, url), (err, data) => {
    res.writeHead(err ? 404 : 200, TYPES[path.extname(url)] ? { 'content-type': TYPES[path.extname(url)] } : {});
    res.end(data);
  });
}).listen(0, '127.0.0.1');

const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const lang of langs) for (const format of formats) {
    const open = async () => {
      const page = await browser.newPage({ viewport: { width: 1080, height: FORMATS[format] } });
      page.on('pageerror', (e) => { throw e; });
      await page.addInitScript((copy) => { window.COPY = copy; }, COPY[lang]);
      await page.goto(`http://127.0.0.1:${server.address().port}${base}/ad.html`);
      await page.waitForFunction('window.ready');
      return page;
    };
    const name = `endure-ride-short-${lang}-${format}`;
    if (stills) {
      const page = await open();
      for (const t of stills) {
        await page.evaluate((s) => window.render(s), Number(t));
        await page.screenshot({ path: path.join(OUT, `${name}-${t}s.png`) });
      }
      await page.close();
      continue;
    }
    const dir = path.join(CACHE, name);
    fs.mkdirSync(dir, { recursive: true });
    const total = Math.round(DURATION * FPS);
    const pages = await Promise.all(Array.from({ length: PAGES }, open));
    let next = 0;
    await Promise.all(pages.map(async (page) => {
      while (next < total) {
        const i = next++;
        await page.evaluate((s) => window.render(s), i / FPS);
        await page.screenshot({ path: path.join(dir, `${String(i).padStart(4, '0')}.jpg`), type: 'jpeg', quality: 96 });
      }
      await page.close();
    }));
    ffmpeg('-framerate', String(FPS), '-i', path.join(dir, '%04d.jpg'), '-i', wav,
      '-af', audio ? 'aresample=48000' : 'loudnorm=I=-15:TP=-1.5,aresample=48000', // a finished mix keeps its level
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-profile:v', 'high',
      '-c:a', 'aac', '-b:a', '192k', '-t', String(DURATION), '-movflags', '+faststart',
      path.join(OUT, `${name}.mp4`));
    console.log(`${name}.mp4`);
  }
} finally {
  await browser.close();
  server.close();
}
