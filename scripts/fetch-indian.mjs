// Fetches Indian ethnic-fashion imagery from Wikimedia Commons (royalty-free).
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('public/img/ethnic');
await mkdir(OUT, { recursive: true });
const UA = { 'User-Agent': 'ThreadAndFitDemo/1.0 (contact: demo@example.com)', Accept: 'application/json' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const jobs = [
  ['saree-kanchipuram', 'Kanchipuram silk saree', 2],
  ['saree-kanchipuram2', 'Kanchipuram saree draped woman', 2],
  ['saree-banarasi', 'Banarasi silk saree', 2],
  ['saree-banarasi2', 'Banarasi saree woman', 2],
  ['saree-softsilk', 'soft silk saree', 2],
  ['saree-cotton', 'cotton saree', 2],
  ['saree-designer', 'party wear saree', 2],
  ['saree-bridal', 'bridal saree Indian', 2],
  ['saree-bridal2', 'Tamil bride saree', 2],
  ['saree-madisar', 'madisar saree', 2],
  ['half-saree', 'half saree', 2],
  ['pavadai', 'pavadai davani', 2],
  ['anarkali-churidar', 'anarkali churidar', 2],
  ['churidar', 'churidar suit', 2],
  ['salwar', 'salwar kameez', 2],
  ['punjabi-suit', 'punjabi suit', 2],
  ['palazzo', 'palazzo suit', 2],
  ['kurti-cotton', 'cotton kurti', 2],
  ['kurti-anarkali', 'anarkali kurti', 2],
  ['kurti-designer', 'designer kurti', 2],
  ['kurti-office', 'kurti', 2],
  ['lehenga', 'lehenga choli', 2],
  ['lehenga2', 'bridal lehenga', 2],
  ['indowestern', 'indo western dress', 2],
  ['kurta', 'kurta', 2],
  ['kurta-silk', 'silk kurta', 2],
  ['kurta-wedding', 'wedding kurta groom', 2],
  ['nehru', 'nehru jacket', 2],
  ['kurta-pyjama', 'kurta pyjama', 2],
  ['veshti', 'veshti', 2],
  ['veshti-shirt', 'dhoti shirt', 2],
  ['dhoti', 'dhoti', 2],
  ['tee', 't-shirt', 2],
  ['polo', 'polo shirt', 2],
  ['casual-shirt', 'casual shirt man', 2],
  ['printed-shirt', 'printed shirt', 2],
  ['linen-shirt', 'linen shirt', 2],
  ['festive-women', 'Indian woman traditional dress', 2],
  ['bridal-couple', 'Indian wedding', 2],
  ['embroidery', 'embroidery fabric', 2],
  ['zari', 'zari work', 2],
  ['fabric-saree', 'saree textile', 2],
  ['tailor-india', 'tailor sewing machine', 2],
];

const BAD = /statue|painting|poster|stamp|coin|banknote|logo|map|diagram|medal|trophy|\bbook\b|coat of arms|mural|sculpture/i;

async function api(params, tries = 4) {
  const url = `https://commons.wikimedia.org/w/api.php?${new URLSearchParams({ ...params, format: 'json', origin: '*' })}`;
  for (let i = 0; i < tries; i++) {
    const res = await fetch(url, { headers: UA });
    if (res.ok) return res.json();
    await sleep(1500 * (i + 1));
  }
  return null;
}

async function search(term, limit = 12) {
  const data = await api({
    action: 'query', generator: 'search', gsrsearch: term, gsrnamespace: '6',
    gsrlimit: String(limit), prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '1400',
  });
  if (!data?.query?.pages) return [];
  return Object.values(data.query.pages)
    .filter((p) => p.imageinfo?.[0])
    .map((p) => ({ title: p.title, info: p.imageinfo[0] }))
    .filter(({ title, info }) =>
      ['image/jpeg', 'image/png', 'image/webp'].includes(info.mime) &&
      info.width >= 700 && info.height >= 700 &&
      !BAD.test(title)
    );
}

let ok = 0, fail = 0;
for (const [name, term, picks] of jobs) {
  try {
    const results = await search(term);
    let saved = 0;
    for (const r of results) {
      if (saved >= picks) break;
      const thumb = r.info.thumburl || r.info.url;
      const dest = path.join(OUT, `${name}${saved ? saved + 1 : ''}.jpg`);
      const res = await fetch(thumb, { headers: UA });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 15000) continue;
      await writeFile(dest, buf);
      saved++; ok++;
      console.log(`OK   ${name}${saved > 1 ? saved : ''}  <-  ${r.title.slice(0, 70)}`);
    }
    if (!saved) { fail++; console.log(`FAIL ${name}  <-  ${term}`); }
  } catch (e) {
    fail++; console.log(`ERR  ${name}: ${e.message}`);
  }
  await sleep(1200);
}
console.log(`\n${ok} images saved, ${fail} slots failed`);
