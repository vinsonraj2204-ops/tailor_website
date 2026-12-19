// Fetches candidate Indian ethnic-fashion images from Wikimedia Commons CATEGORIES.
// Downloads up to N candidates per category into review/ethnic2/ for visual selection.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('review/ethnic2');
await mkdir(OUT, { recursive: true });
const UA = { 'User-Agent': 'ThreadAndFitDemo/1.0 (demo contact)', Accept: 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const cats = [
  ['saree', 'Category:Sarees', 8],
  ['saree-drape', 'Category:Saree draping', 6],
  ['silk-saree', 'Category:Silk sarees', 6],
  ['banarasi', 'Category:Banarasi sarees', 6],
  ['kanchipuram', 'Category:Kanchipuram sarees', 6],
  ['bride', 'Category:Indian brides', 8],
  ['bride2', 'Category:Indian wedding', 8],
  ['lehenga', 'Category:Lehenga cholis', 6],
  ['salwar', 'Category:Salwar kameez', 8],
  ['churidar', 'Category:Churidars', 6],
  ['kurti', 'Category:Kurtis', 6],
  ['kurta', 'Category:Kurtas', 8],
  ['kurta-pyjama', 'Category:Kurta pyjamas', 6],
  ['dhoti', 'Category:Dhotis', 8],
  ['veshti', 'Category:Veshti', 6],
  ['nehru', 'Category:Nehru jackets', 6],
  ['indian-men', 'Category:Indian men', 8],
  ['indian-women', 'Category:Indian women', 8],
  ['madurai', 'Category:Madurai', 6],
  ['chennai', 'Category:Chennai', 6],
  ['tiruchchirappalli', 'Category:Tiruchchirappalli', 6],
  ['textile', 'Category:Textiles of India', 8],
  ['zari', 'Category:Zari', 6],
  ['embroidery-india', 'Category:Indian embroidery', 6],
  ['tailor', 'Category:Tailors', 6],
];

const BAD = /statue|painting|poster|stamp|coin|banknote|logo|map|diagram|medal|trophy|\bbook\b|coat of arms|mural|sculpture|screenshot|sign\b/i;

async function api(params, tries = 5) {
  const url = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ ...params, format: 'json', origin: '*' })}`;
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res.json();
    const t = await res.text().catch(() => '');
    if (t.includes('maxlag')) { await sleep(3000); continue; }
    await sleep(1200 * (i + 1));
  }
  return null;
}

let total = 0;
for (const [name, cat, n] of cats) {
  try {
    const data = await api({
      action: 'query', generator: 'categorymembers', gcmtitle: cat, gcmtype: 'file',
      gcmlimit: '40', prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '1400',
    });
    const pages = data?.query?.pages ? Object.values(data.query.pages) : [];
    let saved = 0;
    for (const p of pages) {
      if (saved >= n) break;
      const info = p.imageinfo?.[0];
      if (!info) continue;
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
      if (info.width < 700 || info.height < 600) continue;
      if (BAD.test(p.title)) continue;
      const thumb = info.thumburl || info.url;
      const res = await fetch(thumb, { headers: UA });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 20000 || buf.length > 10_000_000) continue;
      const ext = (thumb.match(/\.(jpe?g|png|webp)/i)?.[1] || 'jpg').toLowerCase().replace('jpeg', 'jpg');
      const dest = path.join(OUT, `${name}_${saved}.${ext === 'webp' ? 'jpg' : ext}`);
      await writeFile(dest, buf);
      saved++; total++;
      console.log(`OK ${name}_${saved} <- ${p.title.slice(0, 60)}`);
      await sleep(200);
    }
    if (!saved) console.log(`FAIL ${name} (${cat})`);
  } catch (e) {
    console.log(`ERR ${name}: ${e.message}`);
  }
  await sleep(800);
}
console.log(`\ntotal: ${total}`);
