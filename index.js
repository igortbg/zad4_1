'use strict';

const express = require('express');
const app = express();

function parseNonNegativeNumber(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    return null;
  }
  const num = Number(value);
  return Number.isFinite(num) && num >= 0 ? num : null;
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


//TODO3


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});