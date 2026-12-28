import { SPECIES } from '../data/fishCare.js';

const RANK = { peaceful: 0, semi: 1, aggressive: 2 };

// Find the care data for a fish name, for example "Blue Guppy" -> Guppy
export function findSpecies(name) {
  const n = String(name).toLowerCase();
  return SPECIES.find((s) => s.keywords.some((k) => n.includes(k))) || null;
}

// items = [{ name: 'Guppy', qty: 3 }], tankLitres = 100
export function checkCompatibility(items, tankLitres) {
  const issues = [];
  const add = (level, text) => issues.push({ level, text });

  // 1. Match every name to a species and join duplicates
  const merged = new Map();
  for (const it of items) {
    const sp = findSpecies(it.name);
    if (!sp) {
      add('orange', `We have no care data for "${it.name}", so it was not checked.`);
      continue;
    }
    const old = merged.get(sp.key);
    merged.set(sp.key, { sp, qty: (old ? old.qty : 0) + it.qty });
  }
  const list = [...merged.values()];
  if (list.length === 0) {
    return { level: 'orange', issues, litresNeeded: 0, species: [] };
  }

  // 2. Tank size
  const needed = list.reduce((sum, x) => sum + x.sp.litresPerFish * x.qty, 0);
  for (const { sp } of list) {
    if (tankLitres < sp.minTank) {
      add('red', `${sp.name} needs a tank of at least ${sp.minTank} L. Your tank is ${tankLitres} L.`);
    }
  }
  if (needed > tankLitres) {
    const level = needed > tankLitres * 1.3 ? 'red' : 'orange';
    add(level, `Too many fish for this tank: about ${needed} L is needed, your tank is ${tankLitres} L.`);
  }

  // 3. Water temperature and pH (only when there is more than one species)
  if (list.length > 1) {
    const tLow = Math.max(...list.map((x) => x.sp.temp[0]));
    const tHigh = Math.min(...list.map((x) => x.sp.temp[1]));
    const tw = tHigh - tLow;
    if (tw < 1) add('red', 'These fish need different water temperatures, so they cannot live together.');
    else if (tw < 3) add('orange', `The shared temperature range is narrow (${tLow}-${tHigh} °C). Keep it very stable.`);

    const pLow = Math.max(...list.map((x) => x.sp.ph[0]));
    const pHigh = Math.min(...list.map((x) => x.sp.ph[1]));
    const pw = pHigh - pLow;
    if (pw < 0.3) add('red', 'These fish need very different water pH (soft/acid vs hard/alkaline water).');
    else if (pw < 0.7) add('orange', `The shared pH range is narrow (${pLow.toFixed(1)}-${pHigh.toFixed(1)}).`);
  }

  // 4. Pair checks: behaviour, eating small fish, fin nipping
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i].sp;
      const b = list[j].sp;
      const ra = RANK[a.temperament];
      const rb = RANK[b.temperament];
      if ((ra === 2 && rb === 0) || (ra === 0 && rb === 2)) {
        const bully = ra === 2 ? a : b;
        const victim = ra === 2 ? b : a;
        add('red', `${bully.name} is aggressive and may attack ${victim.name}.`);
      } else if (Math.abs(ra - rb) === 1 && Math.max(ra, rb) >= 1) {
        const rough = ra > rb ? a : b;
        const calm = ra > rb ? b : a;
        add('orange', `${rough.name} can be pushy or territorial with ${calm.name}.`);
      }
      for (const [big, small] of [[a, b], [b, a]]) {
        if (big.eatsSmall && big.sizeCm >= small.sizeCm * 3) {
          add('red', `${big.name} may eat ${small.name} (it is much smaller).`);
        }
      }
      for (const [nip, fancy] of [[a, b], [b, a]]) {
        if (nip.nipper && fancy.longFin) {
          add('red', `${nip.name} nips the long fins of ${fancy.name}.`);
        }
      }
    }
  }

  // 5. Fish that live alone, and fish that need a group
  for (const { sp, qty } of list) {
    if (sp.keepAlone && qty > 1) add('red', `${sp.name} fight each other. Keep only one.`);
    else if (sp.keepAlone && list.length > 1) add('orange', `${sp.name} is best kept alone or with very calm fish.`);
    if (sp.school > 1 && qty < sp.school) add('orange', `${sp.name} feels safe in groups. Keep at least ${sp.school}.`);
  }

  // 6. Overall result
  const level = issues.some((x) => x.level === 'red') ? 'red' : issues.some((x) => x.level === 'orange') ? 'orange' : 'green';
  if (level === 'green') add('green', 'Good news: no problems found for this group in this tank.');
  issues.sort((x, y) => ['red', 'orange', 'green'].indexOf(x.level) - ['red', 'orange', 'green'].indexOf(y.level));
  return {
    level,
    issues,
    litresNeeded: needed,
    species: list.map((x) => ({ name: x.sp.name, qty: x.qty })),
  };
}