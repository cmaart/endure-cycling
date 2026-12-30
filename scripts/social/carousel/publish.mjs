// Publishes a rendered carousel to Instagram through the Graph API.
//   node publish.mjs vo2max-intervals --lang=de --stage     copy the slides to public/social/ (then commit and push)
//   node publish.mjs vo2max-intervals --lang=de             dry run: checks the token, the account and the image URLs
//   node publish.mjs vo2max-intervals --lang=de --publish   posts it
// Instagram fetches the images itself, so they need public URLs: public/social/<slug>/<lang>/ on the website
// (or --base-url=https://…). The folder can be deleted again once the post is live.
// Access: IG_USER_ID and IG_ACCESS_TOKEN from the environment or from ~/.config/endure/instagram.env
// (token with instagram_basic and instagram_content_publish). See docs/marketing/instagram.md.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(DIR, '../../..');
const args = process.argv.slice(2);
const opt = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=').slice(1).join('=');
const slug = args.find((a) => !a.startsWith('--'));
const lang = opt('lang');
if (!slug || !lang) throw new Error('Usage: node publish.mjs <slug> --lang=de|en [--stage | --publish] [--base-url=…]');

const out = path.join(DIR, 'out', slug, lang);
const slides = fs.readdirSync(out).filter((f) => /^\d+\.jpg$/.test(f)).sort();
if (slides.length < 2 || slides.length > 20) throw new Error(`A carousel has 2 to 20 slides, found ${slides.length} in ${out}`);
const caption = fs.readFileSync(path.join(out, 'caption.txt'), 'utf8').trim();
const alt = fs.readFileSync(path.join(out, 'alt.txt'), 'utf8').trim();

if (args.includes('--stage')) {
  const dest = path.join(ROOT, 'public', 'social', slug, lang);
  fs.mkdirSync(dest, { recursive: true });
  for (const f of slides) fs.copyFileSync(path.join(out, f), path.join(dest, f));
  console.log(`${slides.length} slides → ${path.relative(ROOT, dest)}. Commit and push, wait for the deploy, then run the dry run.`);
  process.exit(0);
}

const envFile = path.join(os.homedir(), '.config', 'endure', 'instagram.env');
const env = { ...process.env };
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
const { IG_USER_ID, IG_ACCESS_TOKEN } = env;
if (!IG_USER_ID || !IG_ACCESS_TOKEN) throw new Error(`IG_USER_ID and IG_ACCESS_TOKEN are missing (environment or ${envFile})`);
const GRAPH = `https://graph.facebook.com/${env.IG_GRAPH_VERSION || 'v25.0'}`;

// The token travels in a header, never in a URL, so it cannot end up in an error message or a log.
const graph = async (method, pathname, params = {}) => {
  const url = new URL(`${GRAPH}/${pathname}`);
  const init = { method, headers: { authorization: `Bearer ${IG_ACCESS_TOKEN}` } };
  if (method === 'GET') for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  else init.body = new URLSearchParams(params);
  const res = await fetch(url, init);
  const data = await res.json();
  if (data.error) throw new Error(`${method} ${pathname}: ${data.error.message} (code ${data.error.code}${data.error.error_subcode ? `/${data.error.error_subcode}` : ''})`);
  return data;
};

const account = await graph('GET', IG_USER_ID, { fields: 'username' });
const limit = await graph('GET', `${IG_USER_ID}/content_publishing_limit`, { fields: 'quota_usage,config' });
console.log(`Account @${account.username}, ${slides.length} slides, ${lang}, caption ${caption.length} characters`);
console.log(`Posts in the last 24 h: ${limit.data?.[0]?.quota_usage ?? '?'} of ${limit.data?.[0]?.config?.quota_total ?? '?'}`);
const base = (opt('base-url') || 'https://www.endure-cycling.com/social').replace(/\/$/, '');
const urls = slides.map((f) => `${base}/${slug}/${lang}/${f}`);
for (const [i, url] of urls.entries()) {
  const res = await fetch(url, { method: 'HEAD' });
  const local = fs.statSync(path.join(out, slides[i])).size;
  if (!res.ok || !/^image\/jpeg/.test(res.headers.get('content-type') || '')) throw new Error(`Not reachable as a JPEG: ${url} (${res.status}). Stage, push and wait for the deploy first.`);
  if (Number(res.headers.get('content-length')) !== local) throw new Error(`${url} is not the slide that was rendered last (size differs). Stage and push again.`);
}

if (!args.includes('--publish')) {
  console.log('Dry run: everything is in place. Add --publish to post it.');
  process.exit(0);
}

const children = [];
for (const [i, url] of urls.entries()) {
  const item = await graph('POST', `${IG_USER_ID}/media`, { image_url: url, is_carousel_item: 'true', ...(i === 0 && alt ? { alt_text: alt } : {}) });
  children.push(item.id);
}
const container = await graph('POST', `${IG_USER_ID}/media`, { media_type: 'CAROUSEL', children: children.join(','), caption });
for (let tries = 0; ; tries++) {
  const { status_code } = await graph('GET', container.id, { fields: 'status_code' });
  if (status_code === 'FINISHED') break;
  if (status_code === 'ERROR' || status_code === 'EXPIRED' || tries > 30) throw new Error(`Container ${container.id} is ${status_code}`);
  await new Promise((r) => setTimeout(r, 2000));
}
const media = await graph('POST', `${IG_USER_ID}/media_publish`, { creation_id: container.id });
const { permalink } = await graph('GET', media.id, { fields: 'permalink' });
console.log(`Published: ${permalink}`);
