const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Note = require('../models/Note');
const User = require('../models/User');
const Notification = require('../models/Notification');

// Multer Config
const storage = multer.diskStorage({
  destination: (req, file, cb) => { cb(null, 'uploads/'); },
  filename: (req, file, cb) => { cb(null, `note_${Date.now()}${path.extname(file.originalname)}`); }
});
const upload = multer({ storage });

// ─────────────────────────────────────────────
// PUBLIC (Authenticated) Routes
// ─────────────────────────────────────────────

// @route   GET api/notes/my-notes
// @access  Students only
router.get('/my-notes', [auth, role('student')], async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || !user.class) {
      return res.status(200).json([]);
    }

    const notes = await Note.find({ classId: user.class })
      .populate('uploadedBy', 'name');

    const processedNotes = notes.map(note => {
      const nObj = note.toObject();
      const ratingsArr = nObj.ratings || [];
      const sum = ratingsArr.reduce((acc, r) => acc + (r.rating || 0), 0);
      nObj.averageRating = ratingsArr.length > 0
        ? (sum / ratingsArr.length).toFixed(1)
        : 'No rating';
      return nObj;
    });

    res.json(processedNotes);
  } catch (err) {
    console.error('Notes Fetch Error:', err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST api/notes/rate/:id
// @access  Students only
router.post('/rate/:id', [auth, role('student')], async (req, res) => {
  const { rating } = req.body;
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: 'Note not found' });

    note.ratings = note.ratings.filter(r => r.student.toString() !== req.user.id);
    note.ratings.push({ student: req.user.id, rating: Number(rating) });
    await note.save();
    res.json({ msg: 'Rating submitted!' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// ─────────────────────────────────────────────
// PRIVILEGED Routes — Staff & Admin Only
// ─────────────────────────────────────────────

// @route   POST api/notes/upload
// @access  Staff, Admin ONLY
router.post('/upload',
  [auth, role(['staff', 'admin']), upload.single('noteFile')],
  async (req, res) => {
    try {
      const { title, subjectId, classId } = req.body;
      const newNote = new Note({
        title,
        fileUrl: `http://localhost:5000/uploads/${req.file.filename}`,
        subjectId,
        classId,
        uploadedBy: req.user.id,
        ratings: []
      });
      await newNote.save();

      // Notify students in the class
      const studentsInClass = await User.find({ class: classId, role: 'student' });
      if (studentsInClass.length > 0) {
        await Notification.insertMany(
          studentsInClass.map(s => ({
            user: s._id,
            message: `📄 New material uploaded: "${title}"`,
            type: 'Note'
          }))
        );
      }
      res.status(201).json(newNote);
    } catch (err) {
      console.error('Upload Error:', err.message);
      res.status(500).send('Server error');
    }
  }
);

// @route   DELETE api/notes/:id
// @access  Staff, Admin ONLY
router.delete('/:id', [auth, role(['staff', 'admin'])], async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ msg: 'Note not found' });
    await Note.findByIdAndDelete(req.params.id);
    res.json({ msg: 'Note removed' });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
