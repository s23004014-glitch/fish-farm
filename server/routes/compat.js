import express from "express";
import { SPECIES } from "../data/fishCare";

const router = express.Router();

// GET / api compat/ spcecies -> list of fish the checker knows
router.get('/species', (req, res) => {
  res.json(SPECIES.map((s) => ({ key: s.key, name: s.name, minTank: s.minTank })));
});