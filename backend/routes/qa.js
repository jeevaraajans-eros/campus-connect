const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Question = require('../models/Question');
const Answer = require('../models/Answer');
const User = require('../models/User');
const Notification = require('../models/Notification');

// @route   POST api/qa/question
// @desc    Ask a question (+5 points + Badge tracking)
router.post('/question', auth, async (req, res) => {
  const { title, content, isAnonymous } = req.body;
  try {
    const newQuestion = new Question({ title, content, isAnonymous, user: req.user.id });
    await newQuestion.save();

    // 1. Award points
    // 2. Increment Questions Count & Check for "Curious Mind"
    const user = await User.findById(req.user.id);
    user.points += 5;
    user.questionsCount += 1;
    
    if (user.questionsCount === 10 && !user.badges.includes('Curious Mind')) {
      user.badges.push('Curious Mind');
      // NOTIFY THE ACHIEVEMENT
      await new Notification({
        user: user._id,
        message: '🏆 New Badge Earned: Curious Mind (10 Questions!)',
        type: 'System'
      }).save();
    }
    await user.save();

    res.json(newQuestion);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/qa/answer
// @desc    Post an answer (+10 points + Badge tracking)
router.post('/answer', auth, async (req, res) => {
  const { questionId, content, isAnonymous } = req.body;
  try {
    const isVerified = (req.user.role === 'staff' || req.user.role === 'admin');
    const newAnswer = new Answer({ question: questionId, content, isAnonymous, user: req.user.id, isStaff: isVerified });
    await newAnswer.save();

    const question = await Question.findByIdAndUpdate(questionId, { $push: { answers: newAnswer._id } });

    // 1. Award points
    // 2. Increment Answers Count & Check for "Helper"
    const user = await User.findById(req.user.id);
    user.points += 10;
    user.answersCount += 1;
    
    if (user.answersCount === 20 && !user.badges.includes('Helper')) {
      user.badges.push('Helper');
      // NOTIFY THE ACHIEVEMENT
      await new Notification({
        user: user._id,
        message: '🏆 New Badge Earned: Helper (20 Answers!)',
        type: 'System'
      }).save();
    }
    await user.save();

    // Notify question author...
    if (question.user.toString() !== req.user.id) {
       await new Notification({
         user: question.user,
         message: `Your question "${question.title}" has a new answer!`,
         type: 'Q&A'
       }).save();
    }

    res.json(newAnswer);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/qa/my-badges
// @desc    Get current user's badges and progress
router.get('/my-badges', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('badges questionsCount answersCount points');
    res.json({
      earned: user.badges,
      stats: {
        questions: user.questionsCount,
        answers: user.answersCount,
        nextMilestone: user.questionsCount < 10 ? 'Curious Mind (10 Qs)' : user.answersCount < 20 ? 'Helper (20 As)' : 'Maxed Out!'
      }
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/qa/search
// @desc    Search questions by keyword
router.get('/search', auth, async (req, res) => {
  const { keyword } = req.query;
  try {
    const questions = await Question.find({
      $or: [
        { title: { $regex: keyword, $options: 'i' } },
        { content: { $regex: keyword, $options: 'i' } }
      ]
    }).populate('user', 'name role points');
    
    res.json(questions);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
