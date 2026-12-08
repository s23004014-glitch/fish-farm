import React from 'react'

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
}