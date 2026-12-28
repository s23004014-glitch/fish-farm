import express from 'express';
import { SPECIES } from '../data/fishCare.js';
import { checkCompatibility } from '../utils/checkCompatibility.js';

const router = express.Router();

// GET /api/compat/species -> list of fish the checker knows
router.get('/species', (req, res) => {
  res.json(SPECIES.map((s) => ({ key: s.key, name: s.name, minTank: s.minTank })));
});

// POST /api/compat/check  body: { tankLitres: 100, items: [{ name: "Guppy", qty: 3 }] }
router.post('/check', (req, res) => {
  const { items, tankLitres } = req.body || {};

  const tank = Number(tankLitres);
  if (!Number.isFinite(tank) || tank < 5 || tank > 10000) {
    return res.status(400).json({ message: 'Tank size must be a number from 5 to 10000 litres.' });
  }
  if (!Array.isArray(items) || items.length < 1 || items.length > 10) {
    return res.status(400).json({ message: 'Choose 1 to 10 kinds of fish.' });
  }
  const clean = [];
  for (const it of items) {
    const name = typeof it?.name === 'string' ? it.name.trim().slice(0, 80) : '';
    const qty = Number(it?.qty);
    if (!name || !Number.isInteger(qty) || qty < 1 || qty > 100) {
      return res.status(400).json({ message: 'Each fish needs a name and a quantity from 1 to 100.' });
    }
    clean.push({ name, qty });
  }

  res.json(checkCompatibility(clean, tank));
});

export default router;