// Downloads curated Unsplash images for THREAD & FIT, verifying each candidate.
// Usage: node scripts/fetch-images.mjs
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('public/img');
const jobs = [];

const u = (id, w = 1000, h = 1250) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=78`;

// Each job: [filename, [candidate unsplash photo ids], width, height]
const slots = [
  // ---- products: men's suiting ----
  ['products/p01', ['photo-1611312449408-fcece27cdbb7', 'photo-1594938298603-c8148c4dae35', 'photo-1594938291221-94f18cbb5660'], 1000, 1250],
  ['products/p02', ['photo-1507679799987-c73779587ccf', 'photo-1617127365659-c47fa864d8bc', 'photo-1617137968427-85924c800a22'], 1000, 1250],
  ['products/p03', ['photo-1594938298603-c8148c4dae35', 'photo-1617137968427-85924c800a22', 'photo-1520975954732-35dd22299614'], 1000, 1250],
  ['products/p04', ['photo-1617127365659-c47fa864d8bc', 'photo-1611312449408-fcece27cdbb7', 'photo-1596755094514-f87e34085b2c'], 1000, 1250],
  ['products/p05', ['photo-1492562080023-ab3db95bfbce', 'photo-1488161628813-04466f872be2', 'photo-1519085360753-af0119f7cbe7'], 1000, 1250],
  ['products/p06', ['photo-1520975954732-35dd22299614', 'photo-1610652492500-ded49ceeb378', 'photo-1593030761757-71fae45fa0e7'], 1000, 1250],
  ['products/p07', ['photo-1606216794074-735e91aa2c92', 'photo-1519225421980-715cb0215aed', 'photo-1465495976277-4387d4b0b4c6'], 1000, 1250],
  ['products/p08', ['photo-1618244972963-dbee1a7edc95', 'photo-1593030761757-71fae45fa0e7', 'photo-1507679799987-c73779587ccf'], 1000, 1250],
  ['products/p09', ['photo-1610652492500-ded49ceeb378', 'photo-1584917865442-de89df76afd3', 'photo-1617127365659-c47fa864d8bc'], 1000, 1250],
  ['products/p10', ['photo-1488161628813-04466f872be2', 'photo-1492562080023-ab3db95bfbce', 'photo-1519085360753-af0119f7cbe7'], 1000, 1250],
  ['products/p11', ['photo-1588850561407-ed78c282e89b', 'photo-1602810318383-e386cc2a3ccf', 'photo-1523381210434-271e8be1f52b'], 1000, 1250],
  ['products/p12', ['photo-1603252109303-2751441dd157', 'photo-1602810318383-e386cc2a3ccf', 'photo-1621072156002-e2fccdc0b176'], 1000, 1250],
  ['products/p13', ['photo-1602810318383-e386cc2a3ccf', 'photo-1603252109303-2751441dd157', 'photo-1596755094514-f87e34085b2c'], 1000, 1250],
  ['products/p14', ['photo-1523381210434-271e8be1f52b', 'photo-1515886657613-9f3515b0c78f', 'photo-1610652492500-ded49ceeb378'], 1000, 1250],
  ['products/p15', ['photo-1596755094514-f87e34085b2c', 'photo-1617137968427-85924c800a22', 'photo-1594938298603-c8148c4dae35'], 1000, 1250],
  ['products/p16', ['photo-1593032465175-481ac7f401a0', 'photo-1520975954732-35dd22299614', 'photo-1618244972963-dbee1a7edc95'], 1000, 1250],
  ['products/p17', ['photo-1618244972963-dbee1a7edc95', 'photo-1593030761757-71fae45fa0e7', 'photo-1610652492500-ded49ceeb378'], 1000, 1250],
  ['products/p18', ['photo-1552374196-1ab2a1c593e8', 'photo-1503342217505-b0a15ec3261c', 'photo-1624378439575-d8705ad7ae80'], 1000, 1250],
  ['products/p19', ['photo-1620188467120-5042ed1eb368', 'photo-1517438476312-10d79d077da9', 'photo-1551488831-00ddcb6c6bd3'], 1000, 1250],
  ['products/p20', ['photo-1594633312681-425c7b97ccd1', 'photo-1520975954732-35dd22299614', 'photo-1593032465175-481ac7f401a0'], 1000, 1250],
  // ---- women's ----
  ['products/p21', ['photo-1485968579580-b6d095142e6e', 'photo-1487222477894-8943e31ef7b2', 'photo-1595777457583-95e059d581b8'], 1000, 1250],
  ['products/p22', ['photo-1487222477894-8943e31ef7b2', 'photo-1485968579580-b6d095142e6e', 'photo-1539109136881-3be0616acf4b'], 1000, 1250],
  ['products/p23', ['photo-1595777457583-95e059d581b8', 'photo-1591369822096-ffd140ec948f', 'photo-1515372039744-b8f02a3ae446'], 1000, 1250],
  ['products/p24', ['photo-1591369822096-ffd140ec948f', 'photo-1515372039744-b8f02a3ae446', 'photo-1509631179647-0177331693ae'], 1000, 1250],
  ['products/p25', ['photo-1509631179647-0177331693ae', 'photo-1496747611176-843222e1e57c', 'photo-1469334031218-e382a71b716b'], 1000, 1250],
  ['products/p26', ['photo-1496747611176-843222e1e57c', 'photo-1483985988355-763728e1935b', 'photo-1529139574466-a303027c1d8b'], 1000, 1250],
  ['products/p27', ['photo-1483985988355-763728e1935b', 'photo-1529139574466-a303027c1d8b', 'photo-1515372039744-b8f02a3ae446'], 1000, 1250],
  ['products/p28', ['photo-1529139574466-a303027c1d8b', 'photo-1490481651871-ab68de25d43d', 'photo-1469334031218-e382a71b716b'], 1000, 1250],
  ['products/p29', ['photo-1490481651871-ab68de25d43d', 'photo-1539109136881-3be0616acf4b', 'photo-1509631179647-0177331693ae'], 1000, 1250],
  ['products/p30', ['photo-1469334031218-e382a71b716b', 'photo-1495385794356-15371f348c31', 'photo-1487412720507-e7ab37603c6f'], 1000, 1250],
  ['products/p31', ['photo-1515372039744-b8f02a3ae446', 'photo-1544441893-675973e31985', 'photo-1566174053879-31528523f8ae'], 1000, 1250],
  ['products/p32', ['photo-1495385794356-15371f348c31', 'photo-1487412720507-e7ab37603c6f', 'photo-1524504388940-b1c1722653e1'], 1000, 1250],
  ['products/p33', ['photo-1544441893-675973e31985', 'photo-1566174053879-31528523f8ae', 'photo-1483985988355-763728e1935b'], 1000, 1250],
  ['products/p34', ['photo-1524504388940-b1c1722653e1', 'photo-1581044777550-4cfa60707c03', 'photo-1495385794356-15371f348c31'], 1000, 1250],
  // ---- editorial / sections ----
  ['editorial/craft2', ['photo-1583394838336-acd977736f90', 'photo-1558769132-cb1aea458c5e', 'photo-1620799140408-edc6dcb6d633'], 1400, 1050],
  ['editorial/craft3', ['photo-1620799140408-edc6dcb6d633', 'photo-1556905055-8f358a7a47b2', 'photo-1567401893414-76b7b1e5a7a5'], 1400, 1050],
  ['editorial/fabric', ['photo-1528459801416-a9e53bbf4e17', 'photo-1610701596007-11502861dcfa', 'photo-1567013127542-490d757e51fc'], 1400, 1050],
  ['editorial/fabric2', ['photo-1610701596007-11502861dcfa', 'photo-1567013127542-490d757e51fc', 'photo-1528459801416-a9e53bbf4e17'], 1400, 1050],
  ['editorial/atelier', ['photo-1441984904996-e0b6ba687e04', 'photo-1445205170230-053b83016050', 'photo-1524758631624-e2822e304c36'], 1400, 1000],
  ['editorial/atelier2', ['photo-1524758631624-e2822e304c36', 'photo-1497366216548-37526070297c', 'photo-1497366754035-f200968a6e72'], 1400, 1000],
  ['editorial/measure', ['photo-1620799140408-edc6dcb6d633', 'photo-1556905055-8f358a7a47b2', 'photo-1583394838336-acd977736f90'], 1400, 1050],
  ['editorial/consult', ['photo-1521017432531-fbd92d768814', 'photo-1497366216548-37526070297c', 'photo-1504384308090-c894fdcc538d'], 1400, 1000],
  ['editorial/wedding', ['photo-1519225421980-715cb0215aed', 'photo-1465495976277-4387d4b0b4c6', 'photo-1606800052052-a08af7148866'], 1400, 1000],
  ['editorial/women', ['photo-1483985988355-763728e1935b', 'photo-1490481651871-ab68de25d43d', 'photo-1529139574466-a303027c1d8b'], 1400, 1000],
  ['editorial/evening', ['photo-1515372039744-b8f02a3ae446', 'photo-1544441893-675973e31985', 'photo-1566174053879-31528523f8ae'], 1400, 1000],
  ['editorial/hero2', ['photo-1441984904996-e0b6ba687e04', 'photo-1445205170230-053b83016050', 'photo-1497366216548-37526070297c'], 2000, 1200],
  ['editorial/shirt2', ['photo-1603252109303-2751441dd157', 'photo-1602810318383-e386cc2a3ccf', 'photo-1523381210434-271e8be1f52b'], 1400, 1050],
  ['editorial/trousers2', ['photo-1620188467120-5042ed1eb368', 'photo-1517438476312-10d79d077da9', 'photo-1551488831-00ddcb6c6bd3'], 1400, 1050],
];

async function tryFetch(url, dest, tries = 2) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
      if (!res.ok) continue;
      const type = res.headers.get('content-type') || '';
      if (!type.startsWith('image')) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 8000) continue;
      await mkdir(path.dirname(dest), { recursive: true });
      await writeFile(dest, buf);
      return true;
    } catch {
      /* retry */
    }
  }
  return false;
}

let ok = 0, fail = 0;
for (const [name, candidates, w, h] of slots) {
  const dest = path.join(OUT, `${name}.webp`);
  let done = false;
  for (const id of candidates) {
    if (await tryFetch(u(id, w, h), dest)) { done = true; break; }
  }
  if (done) { ok++; console.log(`OK   ${name}`); }
  else { fail++; console.log(`FAIL ${name} <- ${candidates.join(', ')}`); }
}
console.log(`\n${ok} downloaded, ${fail} failed`);
