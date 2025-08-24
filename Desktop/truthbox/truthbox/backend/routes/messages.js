const express = require('express');
const Message = require('../models/Message');
const User = require('../models/User');
const createRateLimiter = require('../middleware/rateLimit');
const { containsProfanity } = require('../utils/profanity');

const router = express.Router();

const sendLimiter = createRateLimiter({ windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60_000, max: Number(process.env.RATE_LIMIT_MAX) || 20 });

router.post('/send/:username', sendLimiter, async (req, res) => {
  try {
    const username = req.params.username.toLowerCase();
    const text = (req.body.text || '').trim();
    if (!text) return res.status(400).json({ message: 'Empty message' });
    if (text.length > 1000) return res.status(400).json({ message: 'Message too long' });

    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const flagged = containsProfanity(text);

    const msg = new Message({
      user: user._id,
      text,
      flagged,
      ip: req.ip || ''
    });
    await msg.save();

    res.json({ success: true, flagged });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

const auth = require('../middleware/auth');

router.get('/me', auth, async (req, res) => {
  try {
    const { sort = 'desc', page = 1, perPage = 50 } = req.query;
    const skip = (Math.max(1, page) - 1) * perPage;
    const sortOrder = sort === 'asc' ? 1 : -1;
    const messages = await Message.find({ user: req.user.id }).sort({ createdAt: sortOrder }).skip(skip).limit(Number(perPage));
    const total = await Message.countDocuments({ user: req.user.id });
    res.json({ messages, total });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }) }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const m = await Message.findById(req.params.id);
    if (!m) return res.status(404).json({ message: 'Message not found' });
    if (String(m.user) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
    await m.deleteOne();
    res.json({ success: true });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }) }
});

router.get('/analytics/me', auth, async (req, res) => {
  try {
    const total = await Message.countDocuments({ user: req.user.id });
    const todayStart = new Date(); todayStart.setHours(0,0,0,0);
    const today = await Message.countDocuments({ user: req.user.id, createdAt: { $gte: todayStart } });
    res.json({ total, today });
  } catch (err) { console.error(err); res.status(500).json({ message: 'Server error' }) }
});

module.exports = router;