// Fetches the shared Google Photos album with ride and sport photos for screening.
//   node album.mjs                 thumbnails + contact sheets into photos/album/
//   node album.mjs --full=9,30     full-size copies of these numbers into photos/
// The album link is private: it comes from photos/album-url.txt or ENDURE_PHOTO_ALBUM,
// and photos/ is ignored by git. Numbers stay the same when photos are added later.
// A sheet holds 20 thumbnails, each with its number. Needs Chrome.
// Clips appear as a still frame; check the album before using one as a photo.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const PHOTOS = path.join(DIR, 'photos');
const ALBUM = path.join(PHOTOS, 'album');
const INDEX = path.join(ALBUM, 'album.json');
const urlFile = path.join(PHOTOS, 'album-url.txt');
const albumUrl = process.env.ENDURE_PHOTO_ALBUM || (fs.existsSync(urlFile) && fs.readFileSync(urlFile, 'utf8').trim());
if (!albumUrl) throw new Error(`No album link: put it into ${urlFile} or ENDURE_PHOTO_ALBUM`);

const get = async (url) => {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131 Safari/537.36' } });
  if (!res.ok) throw new Error(`${res.status} for ${new URL(url).host}`);
  return res;
};
const pad = (n) => String(n).padStart(3, '0');

fs.mkdirSync(path.join(ALBUM, 'thumbs'), { recursive: true });
const index = fs.existsSync(INDEX) ? JSON.parse(fs.readFileSync(INDEX, 'utf8')) : {};
const html = await (await get(albumUrl)).text();
const found = [...new Set(html.match(/https:\/\/lh3\.googleusercontent\.com\/pw\/[A-Za-z0-9_-]+/g) || [])];
if (!found.length) throw new Error('No photos found: is the album link still shared?');

let next = Math.max(0, ...Object.values(index)) + 1, added = 0;
for (const url of found) {
  if (index[url]) continue;
  index[url] = next++;
  added++;
}
for (const [url, n] of Object.entries(index)) {
  const file = path.join(ALBUM, 'thumbs', `${pad(n)}.jpg`);
  if (!fs.existsSync(file)) fs.writeFileSync(file, Buffer.from(await (await get(`${url}=w640-rj`)).arrayBuffer()));
}
fs.writeFileSync(INDEX, JSON.stringify(index, null, 2));

const full = process.argv.find((a) => a.startsWith('--full='));
if (full) {
  const byNumber = Object.fromEntries(Object.entries(index).map(([url, n]) => [n, url]));
  for (const n of full.split('=')[1].split(',').map(Number)) {
    if (!byNumber[n]) throw new Error(`No photo number ${n}`);
    const file = path.join(PHOTOS, `album-${pad(n)}.jpg`);
    fs.writeFileSync(file, Buffer.from(await (await get(`${byNumber[n]}=w2400-rj`)).arrayBuffer()));
    console.log(path.relative(DIR, file));
  }
}

for (const f of fs.readdirSync(ALBUM)) if (f.startsWith('sheet-')) fs.rmSync(path.join(ALBUM, f));
const numbers = Object.values(index).sort((x, y) => x - y);
const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ viewport: { width: 1640, height: 1320 } });
  for (let i = 0; i < numbers.length; i += 20) {
    const cells = numbers.slice(i, i + 20).map((n) => `<figure><img src="thumbs/${pad(n)}.jpg"><b>${n}</b></figure>`).join('');
    const file = path.join(ALBUM, 'sheet.html');
    fs.writeFileSync(file, `<style>body{margin:8px;background:#141414;display:grid;grid-template-columns:repeat(5,320px);gap:6px}figure{margin:0;width:320px;height:320px;position:relative}img{width:100%;height:100%;object-fit:contain}b{position:absolute;left:0;top:0;background:#FFE11A;font:600 20px monospace;padding:2px 8px}</style>${cells}`);
    await page.goto(pathToFileURL(file).href);
    await page.screenshot({ path: path.join(ALBUM, `sheet-${String(i / 20 + 1).padStart(2, '0')}.jpg`), type: 'jpeg', quality: 85 });
    fs.rmSync(file);
  }
} finally {
  await browser.close();
}
console.log(`${Object.keys(index).length} photos, ${added} new → ${path.relative(DIR, ALBUM)}`);
