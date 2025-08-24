const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    res.json(user);
  } catch (err) { res.status(500).json({ message: 'Server error' }) }
});

router.put('/me', auth, async (req, res) => {
  try {
    const { bio, color } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (bio !== undefined) user.bio = bio;
    if (color !== undefined) user.color = color;
    await user.save();
    res.json({ username: user.username, bio: user.bio, color: user.color });
  } catch (err) { res.status(500).json({ message: 'Server error' }) }
});

router.get('/:username', async (req, res) => {
  try {
    const u = await User.findOne({ username: req.params.username.toLowerCase() }).select('username bio color createdAt');
    if (!u) return res.status(404).json({ message: 'User not found' });
    res.json(u);
  } catch (err) { res.status(500).json({ message: 'Server error' }) }
});

module.exports = router;