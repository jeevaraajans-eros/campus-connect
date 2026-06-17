const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Question = require('../models/Question');
const User = require('../models/User');

// @route   GET api/admin/users
// @desc    Get all users (Admin/Staff)
router.get('/users', [auth, role(['admin', 'staff'])], async (req, res) => {
  try {
    // If staff, might want to just show students, but let's show all for now or filter on UI
    const users = await User.find({}).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   PUT api/admin/ban/:userId
// @desc    Ban or Unban a user (Admin only)
router.put('/ban/:userId', [auth, role('admin')], async (req, res) => {
  const { status } = req.body;
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ msg: 'User not found' });
    if (user.role === 'admin') return res.status(403).json({ msg: 'Cannot suspend another admin' });

    user.isBanned = status;
    await user.save();
    res.json({ msg: `User ${status ? 'Suspended' : 'Reinstated'} successfully` });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/admin/question/:id
// @desc    Delete inappropriate question (Admin only)
router.delete('/question/:id', [auth, role('admin')], async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);
    if (!question) return res.status(404).json({ msg: 'Question not found' });
    await Question.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Question removed by Admin' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
