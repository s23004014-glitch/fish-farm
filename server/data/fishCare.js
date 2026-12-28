// Care data for common ornamental fish.
// These are general guide values (not exact science). Add or change rows as you like.
// temp = water temperature in °C [min, max]    ph = [min, max]
// temperament: "peaceful" | "semi" | "aggressive"
// school = smallest group size the fish feels safe in
// litresPerFish = tank water each adult fish needs, minTank = smallest tank in litres
export const SPECIES = [
  { key: 'guppy', name: 'Guppy', keywords: ['guppy'], sizeCm: 5, litresPerFish: 4, minTank: 40, temp: [22, 28], ph: [6.8, 7.8], temperament: 'peaceful', school: 3, longFin: true },
  { key: 'molly', name: 'Molly', keywords: ['molly'], sizeCm: 10, litresPerFish: 12, minTank: 80, temp: [22, 28], ph: [7.5, 8.5], temperament: 'peaceful', school: 3 },
  { key: 'platy', name: 'Platy', keywords: ['platy'], sizeCm: 6, litresPerFish: 6, minTank: 40, temp: [20, 26], ph: [7.0, 8.2], temperament: 'peaceful', school: 3 },
  { key: 'swordtail', name: 'Swordtail', keywords: ['swordtail', 'sword tail'], sizeCm: 12, litresPerFish: 12, minTank: 80, temp: [22, 28], ph: [7.0, 8.4], temperament: 'semi', school: 3 },
  { key: 'neon', name: 'Neon Tetra', keywords: ['neon'], sizeCm: 3.5, litresPerFish: 3, minTank: 40, temp: [20, 26], ph: [5.0, 7.0], temperament: 'peaceful', school: 6 },
  { key: 'rasbora', name: 'Harlequin Rasbora', keywords: ['rasbora'], sizeCm: 4, litresPerFish: 4, minTank: 40, temp: [22, 27], ph: [5.5, 7.5], temperament: 'peaceful', school: 6 },
  { key: 'danio', name: 'Zebra Danio', keywords: ['danio', 'zebra'], sizeCm: 5, litresPerFish: 4, minTank: 40, temp: [18, 25], ph: [6.5, 7.5], temperament: 'peaceful', school: 6 },
  { key: 'cherrybarb', name: 'Cherry Barb', keywords: ['cherry'], sizeCm: 5, litresPerFish: 5, minTank: 60, temp: [23, 27], ph: [6.0, 7.5], temperament: 'peaceful', school: 5 },
  { key: 'tigerbarb', name: 'Tiger Barb', keywords: ['tiger'], sizeCm: 6, litresPerFish: 6, minTank: 80, temp: [22, 26], ph: [6.0, 7.5], temperament: 'semi', school: 6, nipper: true },
  { key: 'cory', name: 'Corydoras', keywords: ['cory'], sizeCm: 6, litresPerFish: 8, minTank: 60, temp: [22, 26], ph: [6.0, 7.5], temperament: 'peaceful', school: 4 },
  { key: 'betta', name: 'Betta', keywords: ['betta', 'fighter'], sizeCm: 6, litresPerFish: 10, minTank: 20, temp: [24, 30], ph: [6.0, 7.5], temperament: 'semi', school: 1, longFin: true, keepAlone: true },
  { key: 'gourami', name: 'Gourami', keywords: ['gourami'], sizeCm: 8, litresPerFish: 15, minTank: 60, temp: [22, 28], ph: [6.0, 7.5], temperament: 'semi', school: 1 },
  { key: 'angel', name: 'Angelfish', keywords: ['angel'], sizeCm: 15, litresPerFish: 30, minTank: 150, temp: [24, 28], ph: [6.0, 7.5], temperament: 'semi', school: 1, eatsSmall: true, longFin: true },
  { key: 'discus', name: 'Discus', keywords: ['discus'], sizeCm: 15, litresPerFish: 50, minTank: 250, temp: [28, 31], ph: [5.5, 7.0], temperament: 'peaceful', school: 5 },
  { key: 'rainbow', name: 'Rainbowfish', keywords: ['rainbow'], sizeCm: 10, litresPerFish: 15, minTank: 120, temp: [22, 27], ph: [7.0, 8.0], temperament: 'peaceful', school: 5 },
  { key: 'goldfish', name: 'Goldfish', keywords: ['goldfish', 'gold fish'], sizeCm: 20, litresPerFish: 40, minTank: 150, temp: [15, 24], ph: [6.5, 7.5], temperament: 'peaceful', school: 1 },
  { key: 'koi', name: 'Koi', keywords: ['koi'], sizeCm: 60, litresPerFish: 500, minTank: 1000, temp: [10, 24], ph: [7.0, 8.0], temperament: 'peaceful', school: 1 },
  { key: 'oscar', name: 'Oscar', keywords: ['oscar'], sizeCm: 30, litresPerFish: 100, minTank: 400, temp: [22, 28], ph: [6.0, 8.0], temperament: 'aggressive', school: 1, eatsSmall: true },
  { key: 'cichlid', name: 'African Cichlid', keywords: ['cichlid', 'mbuna'], sizeCm: 12, litresPerFish: 25, minTank: 200, temp: [24, 27], ph: [7.8, 8.6], temperament: 'aggressive', school: 1, eatsSmall: true },
  { key: 'pleco', name: 'Plecostomus', keywords: ['pleco', 'sucker'], sizeCm: 30, litresPerFish: 100, minTank: 300, temp: [22, 28], ph: [6.5, 7.5], temperament: 'peaceful', school: 1 },
  { key: 'arowana', name: 'Arowana', keywords: ['arowana', 'arawana'], sizeCm: 80, litresPerFish: 400, minTank: 1500, temp: [24, 30], ph: [6.0, 7.5], temperament: 'aggressive', school: 1, eatsSmall: true, keepAlone: true },
];