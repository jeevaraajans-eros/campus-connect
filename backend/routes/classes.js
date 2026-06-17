const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Class = require('../models/Class');
const User = require('../models/User');

// @route   POST api/classes/create
// @desc    Create a new class (Staff/Admin only)
router.post('/create', [auth, role(['admin', 'staff'])], async (req, res) => {
  const { name, department, year } = req.body;
  try {
    let newClass = new Class({
      name,
      department,
      year,
      staff: req.user.id
    });
    await newClass.save();
    res.json(newClass);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/classes/assign-students
// @desc    Assign students to a class (Staff only)
router.post('/assign-students', [auth, role('staff')], async (req, res) => {
  const { classId, studentIds } = req.body;
  try {
    const targetClass = await Class.findById(classId);
    if (!targetClass) return res.status(404).json({ msg: 'Class not found' });

    // Update the 'class' field in all selected users (One student -> One class)
    await User.updateMany(
      { _id: { $in: studentIds } },
      { $set: { class: classId } }
    );

    // Maintain the lookup array in the Class document
    await Class.findByIdAndUpdate(classId, { $addToSet: { students: { $each: studentIds } } });

    res.json({ msg: 'Students assigned successfully to ' + targetClass.name });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/classes/details/:id
// @desc    Get full class details
router.get('/details/:id', auth, async (req, res) => {
  try {
    const targetClass = await Class.findById(req.params.id)
      .populate('staff', 'name email')
      .populate('students', 'name email');
    res.json(targetClass);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
