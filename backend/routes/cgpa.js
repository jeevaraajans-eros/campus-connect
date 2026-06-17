const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Result = require('../models/Result');

// @route   POST api/cgpa/add-result
// @desc    Add subject result (Staff only)
router.post('/add-result', [auth, role('staff')], async (req, res) => {
  const { studentId, subject, gradePoints, credits, semester } = req.body;
  try {
    const newResult = new Result({
      student: studentId,
      subject,
      gradePoints,
      credits,
      semester
    });
    await newResult.save();
    res.json(newResult);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/cgpa/my-performance
// @desc    Calculate GPA per semester and overall CGPA
router.get('/my-performance', auth, async (req, res) => {
  try {
    const results = await Result.find({ student: req.user.id });
    
    if (results.length === 0) {
      return res.json({ msg: 'No results found', gpaPerSemester: {}, cgpa: 0 });
    }

    const semesterData = {};
    let totalWeightedPointsGlobal = 0;
    let totalCreditsGlobal = 0;

    results.forEach(res => {
      const { semester, gradePoints, credits } = res;
      
      if (!semesterData[semester]) {
        semesterData[semester] = { weightedSum: 0, totalCredits: 0 };
      }

      const weightedPoints = gradePoints * credits;
      semesterData[semester].weightedSum += weightedPoints;
      semesterData[semester].totalCredits += credits;

      totalWeightedPointsGlobal += weightedPoints;
      totalCreditsGlobal += credits;
    });

    // Calculate GPA per Semester
    const gpaPerSemester = {};
    Object.keys(semesterData).forEach(sem => {
      const gpa = semesterData[sem].weightedSum / semesterData[sem].totalCredits;
      gpaPerSemester[sem] = gpa.toFixed(2);
    });

    // Calculate Overall CGPA
    const cgpa = totalWeightedPointsGlobal / totalCreditsGlobal;

    res.json({
      gpaPerSemester,
      cgpa: cgpa.toFixed(2),
      totalCredits: totalCreditsGlobal
    });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
