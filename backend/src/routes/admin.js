const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const PendingMember = require('../models/PendingMember');
const Member = require('../models/Member');
const { auth } = require('../middleware/auth');

const router = express.Router();

// POST /api/admin/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const admin = await Member.findOne({ email, isAdmin: true });
    if (!admin || !admin.passwordHash) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign(
      { id: admin._id.toString(), rollNo: admin.rollNo, isAdmin: true, name: admin.fullName },
      process.env.JWT_SECRET || 'dev_secret',
      { expiresIn: '7d' }
    );
    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/admin/pending
router.get('/pending', auth(true), async (req, res) => {
  const items = await PendingMember.find().sort({ createdAt: 1 });
  res.json(items);
});

// POST /api/admin/approve/:id
router.post('/approve/:id', auth(true), async (req, res) => {
  try {
    const pending = await PendingMember.findById(req.params.id);
    if (!pending) return res.status(404).json({ message: 'Not found' });
    const member = await Member.create({
      fullName: pending.fullName,
      email: pending.email,
      department: pending.department,
      year: pending.year,
      bio: pending.bio,
      profileImageUrl: pending.profileImageUrl,
      rollNo: pending.rollNo,
      passwordHash: pending.passwordHash,
      isAdmin: false,
    });
    await pending.deleteOne();
    res.json({ message: 'Approved', member });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/admin/reject/:id
router.post('/reject/:id', auth(true), async (req, res) => {
  try {
    const pending = await PendingMember.findById(req.params.id);
    if (!pending) return res.status(404).json({ message: 'Not found' });
    await pending.deleteOne();
    res.json({ message: 'Rejected' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/admin/members
router.get('/members', auth(true), async (req, res) => {
  const members = await Member.find().sort({ createdAt: -1 });
  res.json(members);
});

module.exports = router;


