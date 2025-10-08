const express = require('express');
const Post = require('../models/Post');
const { auth } = require('../middleware/auth');

const router = express.Router();

// GET /api/posts
router.get('/', async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

// POST /api/posts (member)
router.post('/', auth(), async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Text required' });
    const post = await Post.create({
      text,
      authorRollNo: req.user.rollNo,
      authorName: req.user.name,
    });
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: 'Invalid post data' });
  }
});

// POST /api/posts/:id/comments (member)
router.post('/:id/comments', auth(), async (req, res) => {
  try {
    const { text } = req.body;
    if (!text) return res.status(400).json({ message: 'Text required' });
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Not found' });
    post.comments.push({ text, authorRollNo: req.user.rollNo, authorName: req.user.name });
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(400).json({ message: 'Invalid comment' });
  }
});

module.exports = router;


