const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const User = require('../models/User');
const Question = require('../models/Question');
const Note = require('../models/Note');

// @route   GET api/analytics/overview
// @desc    Get dashboard overview stats (Admin/Staff only)
router.get('/overview', [auth, role(['admin', 'staff'])], async (req, res) => {
  try {
    // 1. Most active students by points
    const topStudents = await User.find({ role: 'student' })
      .sort({ points: -1 })
      .limit(5)
      .select('name points badges');

    // 2. Total global counts
    const totalQuestions = await Question.countDocuments();
    const totalNotes = await Note.countDocuments();

    // 3. Most asked subjects (Aggregation)
    const subjectPopularity = await Question.aggregate([
      { $group: { _id: "$subject", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 3 }
    ]);

    res.json({
      leaderboard: topStudents,
      globalStats: {
        totalQuestions,
        totalNotes
      },
      trendingSubjects: subjectPopularity
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

module.exports = router;
