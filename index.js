'use strict';

const express = require('express');
const app = express();

function parseFiniteNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
}

function parseNonNegativeNumber(value) {
  const num = parseFiniteNumber(value);
  return num !== null && num >= 0 ? num : null;
}

app.get('/math/circle/:r', (req, res) => {
  const r = parseNonNegativeNumber(req.params.r);
  if (r === null) {
    return res.status(400).json({ error: 'Invalid radius' });
  }
  const result = {
    area: (Math.PI * r * r).toFixed(2),
    circumference: (2 * Math.PI * r).toFixed(2),
  };
  res.json(result);
});

app.get('/math/rectangle/:width/:height', (req, res) => {
  const width = parseNonNegativeNumber(req.params.width);
  const height = parseNonNegativeNumber(req.params.height);
  if (width === null || height === null) {
    return res.status(400).json({ error: 'Invalid dimensions' });
  }
  const result = {
    area: width * height,
    perimeter: 2 * (width + height),
  };
  res.json(result);
});


app.get('/math/power/:base/:exponent', (req, res) => {
  const base = parseFiniteNumber(req.params.base);
  const exponent = parseFiniteNumber(req.params.exponent);
  const includeRoot = req.query.root === 'true';

  if (base === null || exponent === null || (includeRoot && base < 0)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const power = Math.pow(base, exponent);
  if (!Number.isFinite(power)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  const response = { result: power };
  if (includeRoot) {
    response.root = Math.sqrt(base);
  }
  res.json(response);
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});