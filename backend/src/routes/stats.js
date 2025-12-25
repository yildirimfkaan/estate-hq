const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();
const DATA_PATH = path.join(__dirname, '../../data/items.json');

let cachedStats = null;
let lastMtime = null;

// GET /api/stats
router.get('/', async (req, res, next) => {
  try {
    const stat = await fs.stat(DATA_PATH);
    if (lastMtime && stat.mtime.getTime() === lastMtime.getTime() && cachedStats) {
      return res.json(cachedStats);
    }

    const raw = await fs.readFile(DATA_PATH);
    const items = JSON.parse(raw);
    // Intentional heavy CPU calculation
    cachedStats = {
      total: items.length,
      averagePrice: items.reduce((acc, cur) => acc + cur.price, 0) / items.length
    };
    lastMtime = stat.mtime;

    res.json(cachedStats);
  } catch (err) {
    next(err);
  }
});

module.exports = router;