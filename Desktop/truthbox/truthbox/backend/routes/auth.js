const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, password, bio, color } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Missing fields' });
    if (username.length < 3) return res.status(400).json({ message: 'Username too short' });
    if (password.length < 6) return res.status(400).json({ message: 'Password too short' });

    const exists = await User.findOne({ username: username.toLowerCase() });
    if (exists) return res.status(409).json({ message: 'Username taken' });

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const user = new User({
      username: username.toLowerCase(),
      passwordHash: hash,
      bio: bio || '',
      color: color || '#7c5cff'
    });
    await user.save();

    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, user: { username: user.username, bio: user.bio, color: user.color } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username: (username||'').toLowerCase() });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const ok = await require('bcryptjs').compare(password, user.passwordHash);
    if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    res.json({ token, user: { username: user.username, bio: user.bio, color: user.color } });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;