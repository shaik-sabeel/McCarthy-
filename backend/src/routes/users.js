const express = require('express');
const Member = require('../models/Member');
const { auth } = require('../middleware/auth');

const router = express.Router();

// GET /api/users/:rollNo
router.get('/:rollNo', async (req, res) => {
  const member = await Member.findOne({ rollNo: req.params.rollNo });
  if (!member) return res.status(404).json({ message: 'Not found' });
  res.json(member);
});

// PUT /api/users/:rollNo (owner or admin)
router.put('/:rollNo', auth(), async (req, res) => {
  const isOwner = req.user.rollNo === req.params.rollNo;
  if (!isOwner && !req.user.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  const updates = (({ fullName, department, year, bio, profileImageUrl }) => ({ fullName, department, year, bio, profileImageUrl }))(req.body);
  const member = await Member.findOneAndUpdate({ rollNo: req.params.rollNo }, updates, { new: true });
  if (!member) return res.status(404).json({ message: 'Not found' });
  res.json(member);
});

module.exports = router;


