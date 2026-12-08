import React from 'react'

const RANK = { peaceful: 0, semi: 1, aggressive: 2 };

// Find the care data for a fish name, for example "Blue Guppy" -> Guppy
export function findSpecies(name) {
    const n = String(name).toLowerCase();
    return SPECIES.find((s) => s.keywords.some((k) => n.includes(k))) || null;

}

const checkCompatibility = () => {
  return (
    <div>checkCompatibility</div>
  )
}

export default checkCompatibility