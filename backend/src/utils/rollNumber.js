const Counter = require('../models/Counter');

async function generateRollNumber(prefix = 'MCY') {
  const counter = await Counter.findOneAndUpdate(
    { key: 'roll' },
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );
  return `${prefix}${counter.seq}`;
}

module.exports = { generateRollNumber };


