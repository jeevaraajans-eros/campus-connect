const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Attendance = require('../models/Attendance');
const StudentStats = require('../models/StudentStats');
const Notification = require('../models/Notification');
const User = require('../models/User');

// ─────────────────────────────────────────────
// PUBLIC (Authenticated) Routes
// ─────────────────────────────────────────────

// @route   GET api/attendance/report
// @access  Students only (reads own data)
router.get('/report', [auth, role('student')], async (req, res) => {
  try {
    const studentId = req.user.id;
    const stats = await StudentStats.find({ student: studentId });

    if (!stats || stats.length === 0) {
      return res.json({
        overall: { percentage: '0.0%', attended: 0, total: 0 },
        subjects: []
      });
    }

    let totalClasses = 0;
    let attendedClasses = 0;

    const subjects = stats.map(s => {
      totalClasses    += s.totalClasses;
      attendedClasses += s.attendedClasses;
      const pct = s.totalClasses > 0
        ? ((s.attendedClasses / s.totalClasses) * 100).toFixed(1) + '%'
        : '0.0%';
      return {
        subject:    s.subjectId,
        percentage: pct,
        attended:   s.attendedClasses,
        total:      s.totalClasses
      };
    });

    const overallPercentage = totalClasses > 0
      ? ((attendedClasses / totalClasses) * 100).toFixed(1) + '%'
      : '0.0%';

    res.json({
      overall: { percentage: overallPercentage, attended: attendedClasses, total: totalClasses },
      subjects
    });
  } catch (err) {
    console.error('Report Error:', err.message);
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// PRIVILEGED Routes — Staff & Admin Only
// ─────────────────────────────────────────────

// @route   POST api/attendance/mark
// @access  Staff, Admin ONLY — Students blocked
router.post('/mark', [auth, role(['staff', 'admin'])], async (req, res) => {
  const { studentId, subjectId, date, status } = req.body;

  if (!studentId || !subjectId || !date || !status) {
    return res.status(400).json({ msg: 'All fields (studentId, subjectId, date, status) are required' });
  }

  try {
    // Record raw attendance entry
    const attendance = new Attendance({ student: studentId, subjectId, date, status });
    await attendance.save();

    // Update rolling stats
    let stats = await StudentStats.findOne({ student: studentId, subjectId });
    if (!stats) {
      stats = new StudentStats({ student: studentId, subjectId });
    }
    stats.totalClasses += 1;
    if (status === 'Present') stats.attendedClasses += 1;
    await stats.save();

    // Notify the student
    await new Notification({
      user:    studentId,
      message: `📋 Attendance marked for ${subjectId}: ${status}`,
      type:    'Attendance'
    }).save();

    // Auto shortage warning if below 75%
    const allStats = await StudentStats.find({ student: studentId });
    let total = 0; let att = 0;
    allStats.forEach(s => { total += s.totalClasses; att += s.attendedClasses; });
    const overallPerc = total > 0 ? (att / total) * 100 : 0;

    if (overallPerc < 75) {
      await new Notification({
        user:    studentId,
        message: `⚠️ SHORTAGE WARNING: Your attendance is ${overallPerc.toFixed(1)}%. Contact your HOD immediately.`,
        type:    'Attendance'
      }).save();
    }

    res.json({ msg: 'Attendance recorded successfully', overall: overallPerc.toFixed(1) + '%' });
  } catch (err) {
    console.error('Mark Error:', err.message);
    res.status(500).send('Server Error');
  }
});

// @route   GET api/attendance/class/:classId
// @access  Staff, Admin ONLY — view all students in a class
router.get('/class/:classId', [auth, role(['staff', 'admin'])], async (req, res) => {
  try {
    const students = await User.find({ class: req.params.classId, role: 'student' }).select('name email');
    const report = await Promise.all(students.map(async s => {
      const stats = await StudentStats.find({ student: s._id });
      let total = 0; let att = 0;
      stats.forEach(r => { total += r.totalClasses; att += r.attendedClasses; });
      return {
        student: { id: s._id, name: s.name, email: s.email },
        overall: total > 0 ? ((att / total) * 100).toFixed(1) + '%' : '0.0%'
      };
    }));
    res.json(report);
  } catch (err) {
    res.status(500).send('Server Error');
  }
});

module.exports = router;
