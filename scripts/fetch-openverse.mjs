// Fetches candidate Indian ethnic-fashion images from Openverse (CC-licensed, mostly Flickr).
// Downloads up to N candidates per slot into review/ for visual selection.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('review/ethnic');
await mkdir(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const jobs = [
  ['kanchipuram', 'kanchipuram silk saree', 4],
  ['banarasi', 'banarasi silk saree', 4],
  ['softsilk', 'soft silk saree', 4],
  ['cotton-saree', 'cotton saree', 4],
  ['party-saree', 'party wear saree', 4],
  ['bridal-saree', 'indian bridal saree', 4],
  ['madisar', 'madisar saree', 4],
  ['half-saree', 'half saree pavadai', 4],
  ['pavadai', 'pavadai davani', 4],
  ['anarkali-churidar', 'anarkali churidar', 4],
  ['churidar', 'churidar suit', 4],
  ['salwar', 'salwar suit', 4],
  ['punjabi', 'punjabi suit', 4],
  ['palazzo', 'palazzo suit', 4],
  ['kurti-cotton', 'cotton kurti', 4],
  ['kurti-anarkali', 'anarkali kurti', 4],
  ['kurti-designer', 'designer kurti', 4],
  ['lehenga', 'lehenga choli', 4],
  ['lehenga-bridal', 'bridal lehenga', 4],
  ['indowestern', 'indo western dress', 4],
  ['kurta', 'men kurta', 4],
  ['kurta-silk', 'silk kurta', 4],
  ['kurta-wedding', 'indian groom wedding kurta', 4],
  ['nehru', 'nehru jacket', 4],
  ['kurta-pyjama', 'kurta pyjama', 4],
  ['veshti', 'veshti dhoti', 4],
  ['white-veshti', 'white veshti', 4],
  ['dhoti', 'silk dhoti', 4],
  ['tee', 't-shirt fashion man', 4],
  ['polo', 'polo shirt man', 4],
  ['casual-shirt', 'casual shirt man', 4],
  ['printed-shirt', 'printed shirt man', 4],
  ['linen-shirt', 'linen shirt', 4],
  ['festive', 'indian festive dress', 4],
  ['south-bridal', 'south indian bride', 4],
  ['embroidery', 'indian embroidery', 4],
  ['zari', 'zari work saree', 4],
  ['fabric', 'indian textile silk', 4],
  ['tailor', 'indian tailor', 4],
];

const SKIP = /map|logo|poster|stamp|caricature|screenshot|drawing|painting|statue/i;

for (const [name, q, n] of jobs) {
  try {
    const url = `https://api.openverse.org/v1/images/?q=${encodeURIComponent(q)}&page_size=20&license_type=all`;
    const res = await fetch(url, { headers: { 'User-Agent': 'ThreadAndFitDemo/1.0' } });
    const data = await res.json();
    let saved = 0;
    for (const r of data.results || []) {
      if (saved >= n) break;
      if (SKIP.test(r.title || '')) continue;
      const imgUrl = r.url;
      if (!imgUrl || !/\.(jpe?g|png)/i.test(imgUrl)) continue;
      const ires = await fetch(imgUrl);
      if (!ires.ok) continue;
      const buf = Buffer.from(await ires.arrayBuffer());
      if (buf.length < 25000 || buf.length > 8_000_000) continue;
      const ext = imgUrl.match(/\.(jpe?g|png)/i)[1].toLowerCase().replace('jpeg', 'jpg');
      const dest = path.join(OUT, `${name}_${saved}.${ext}`);
      await writeFile(dest, buf);
      saved++;
      console.log(`OK ${name}_${saved} <- ${(r.title || '').slice(0, 55)}`);
    }
    if (!saved) console.log(`FAIL ${name}`);
  } catch (e) {
    console.log(`ERR ${name}: ${e.message}`);
  }
  await sleep(400);
}
console.log('done');
