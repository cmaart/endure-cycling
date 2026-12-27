/**
 * Cuts the slices of the app screenshots that the homepage showcase
 * (src/components/AppShowcase.astro) shows at readable size, and the card of
 * today's session that the hero shows (src/components/Hero.astro).
 *
 * Source: public/assets/app/<lang>/*.webp (the full phone screenshots), for
 * the hero card public/assets/coach/<lang>/week-planner.webp.
 * Output: public/assets/showcase/<lang>/<name>.webp
 *
 * Run after the screenshots change: node scripts/showcase/crop.cjs
 * Each crop is [left, top, width, height] in source pixels. The values assume
 * the current screenshot layout, so look at the output after every run.
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..', '..');
const crops = [
  // Photo band: the ride screen down to the interval card, and the workout chart.
  { name: 'ride-top', source: 'ride_screen', box: [0, 205, 900, 1045] },
  { name: 'ride-chart', source: 'ride_screen', box: [0, 1235, 900, 460] },
  // Tiles
  { name: 'activity', source: 'activity_detail', box: [0, 270, 1080, 820] },
  { name: 'vo2max', source: 'vo2max_detail', box: [0, 250, 1080, 1240] },
  { name: 'ftp', source: 'ftp_detail', box: [0, 110, 720, 815] },
  { name: 'kpis', source: 'kpi_dashboard', box: [0, 120, 1080, 810] },
  // Hero: today's entry in the calendar, cut along the card's own border, corners
  // transparent. The card sits one row lower in the English screenshot.
  { name: 'today-card', dir: 'coach', source: 'week-planner', box: { de: [10, 693, 700, 255], en: [10, 694, 700, 255] }, radius: 44 },
];

(async () => {
  for (const lang of ['en', 'de']) {
    const outDir = path.join(root, 'public', 'assets', 'showcase', lang);
    fs.mkdirSync(outDir, { recursive: true });
    for (const { name, dir = 'app', source, box, radius } of crops) {
      const [left, top, width, height] = Array.isArray(box) ? box : box[lang];
      let slice = sharp(path.join(root, 'public', 'assets', dir, lang, `${source}.webp`))
        .extract({ left, top, width, height });
      if (radius) {
        const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="${radius}" ry="${radius}"/></svg>`);
        slice = sharp(await slice.png().toBuffer()).composite([{ input: mask, blend: 'dest-in' }]);
      }
      await slice.webp({ quality: 90 }).toFile(path.join(outDir, `${name}.webp`));
    }
  }
  console.log(`Wrote ${crops.length} slices per language to public/assets/showcase/`);
})();
