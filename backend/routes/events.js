const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const Event = require('../models/Event');

// @route   POST api/events/create
// @desc    Create a new event (Staff/Admin only)
router.post('/create', [auth, role(['admin', 'staff'])], async (req, res) => {
  const { title, description, date, location, category } = req.body;
  try {
    const newEvent = new Event({
      title,
      description,
      date,
      location,
      category,
      organizer: req.user.id
    });
    await newEvent.save();
    res.json(newEvent);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/events
// @desc    Get all upcoming events
router.get('/', auth, async (req, res) => {
  try {
    const events = await Event.find()
      .populate('organizer', 'name')
      .sort({ date: 1 }); // Sort by soonest first
    res.json(events);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   POST api/events/register/:id
// @desc    Register a student for an event
router.post('/register/:id', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ msg: 'Event not found' });

    // Prevent duplicate registration
    if (event.registrations.includes(req.user.id)) {
      return res.status(400).json({ msg: 'You are already registered for this event' });
    }

    event.registrations.push(req.user.id);
    await event.save();

    res.json({ msg: 'Successfully registered for ' + event.title });
  } catch (err) {
    res.status(500).send('Server error');
  }
});

// @route   GET api/events/my-registrations
// @desc    Get events the logged-in student has registered for
router.get('/my-registrations', auth, async (req, res) => {
  try {
    const events = await Event.find({ registrations: req.user.id });
    res.json(events);
  } catch (err) {
    res.status(500).send('Server error');
  }
});

module.exports = router;
