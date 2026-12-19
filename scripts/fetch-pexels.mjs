// Downloads curated Pexels + Wikimedia Commons images into public/img/ethnic/.
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('public/img/ethnic');
await mkdir(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// [filename, pexelsPhotoId]
const pexels = [
  // Sarees
  ['saree-kanchipuram', 29049336],
  ['saree-kanchipuram2', 37294263],
  ['saree-banarasi', 38890438],
  ['saree-softsilk', 35108811],
  ['saree-softsilk2', 35108853],
  ['saree-cotton', 31443507],
  ['saree-party', 13237385],
  ['saree-party2', 13162248],
  ['saree-contemporary', 41740773],
  ['saree-bridal', 39605909],
  ['saree-bridal2', 30458517],
  ['saree-bridal3', 30458538],
  ['saree-bridal4', 38289216],
  ['saree-bridal5', 37602134],
  ['saree-gold', 28054615],
  ['saree-festive', 32029494],
  // Churidars / salwar / kurtis
  ['anarkali', 1253366],
  ['churidar', 1149962],
  ['salwar-black', 28213789],
  ['salwar-olive', 25184952],
  ['salwar-embroidered', 25184999],
  ['salwar-navy', 20777172],
  ['salwar-floral', 20690539],
  ['kurti-blue', 19556879],
  ['kurti-pink', 14975739],
  ['kurti-ajrak', 28213745],
  ['kurti-red', 37523792],
  ['kurti-mumbai', 35445207],
  ['kurti-set', 20788501],
  // Lehenga / occasion
  ['lehenga-bridal', 29251325],
  ['lehenga-white', 28210864],
  ['lehenga-red', 34029707],
  ['lehenga-studio', 16803130],
  ['lehenga-red2', 34767007],
  // Men: ethnic
  ['kurta-brown', 17901285],
  ['kurta-yellow', 34423743],
  ['kurta-blue', 38412080],
  ['kurta-jaipur', 13222257],
  ['kurta-turban', 36342211],
  ['kurta-park', 28758558],
  ['kurta-set', 29138637],
  ['kurta-hyderabad', 30155209],
  ['nehru-jacket', 13624144],
  ['jodhpuri', 2060241],
  ['sherwani', 13624145],
  ['achkan', 3998093],
  ['veshti-tamil', 14935548],
  ['veshti-tamil2', 37645489],
  ['kanchipuram-man', 38472475],
  ['wedding-south', 33608791],
  ['wedding-south2', 33608796],
  ['wedding-couple', 30458557],
  ['wedding-couple2', 14311014],
  // Men: casual
  ['tee-blue', 16671612],
  ['tee-oversized', 37043496],
  ['tee-printed', 11541022],
  ['polo-yellow', 31438907],
  ['polo-blue', 7037634],
  ['polo-jammu', 9712821],
  ['shirt-black', 6381172],
  ['shirt-white', 13485923],
  ['shirt-floral', 12183273],
];

// [filename, commonsFileTitle]
const commons = [
  ['pavadai-1', 'Tamil girl in pavadai.jpg'],
  ['pavadai-2', 'Pattu Pavadai.jpg'],
  ['langa-voni', 'Langa Dhavani.jpg'],
  ['tamil-girls', 'Group of Tamil girls.jpg'],
];

const UA = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) ThreadAndFitDemo/1.0' };

let ok = 0, fail = 0;
for (const [name, id] of pexels) {
  const dest = path.join(OUT, `${name}.jpg`);
  try {
    const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000) });
    if (!res.ok) { fail++; console.log(`FAIL ${name} (${res.status})`); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 20000) { fail++; console.log(`FAIL ${name} small`); continue; }
    await writeFile(dest, buf);
    ok++; console.log(`OK   ${name}`);
  } catch (e) { fail++; console.log(`ERR  ${name}: ${e.message}`); }
  await sleep(250);
}

for (const [name, title] of commons) {
  const dest = path.join(OUT, `${name}.jpg`);
  try {
    const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(title)}?width=1400`;
    const res = await fetch(url, { headers: UA, signal: AbortSignal.timeout(25000), redirect: 'follow' });
    if (!res.ok) { fail++; console.log(`FAIL ${name} (${res.status})`); continue; }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 15000) { fail++; console.log(`FAIL ${name} small`); continue; }
    await writeFile(dest, buf);
    ok++; console.log(`OK   ${name}`);
  } catch (e) { fail++; console.log(`ERR  ${name}: ${e.message}`); }
  await sleep(400);
}
console.log(`\n${ok} downloaded, ${fail} failed`);
