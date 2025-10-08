const express = require('express');
const bcrypt = require('bcryptjs');
const PendingMember = require('../models/PendingMember');
const { generateRollNumber } = require('../utils/rollNumber');

const router = express.Router();

// POST /api/register
router.post('/', async (req, res) => {
  try {
    const { fullName, email, department, year, bio, profileImageUrl, password } = req.body;
    if (!fullName || !email || !department || !year || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const rollNo = await generateRollNumber('MCY');
    const passwordHash = await bcrypt.hash(password, 10);
    
    const pending = await PendingMember.create({
      fullName,
      email,
      department,
      year,
      bio,
      profileImageUrl,
      rollNo,
      passwordHash,
    });

    res.status(201).json({ message: 'Registration submitted', pending });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Email or roll number already exists' });
    }
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;


