const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const authController = require('../controllers/authController');

// ─────────────────────────────────────────────
// @route   POST /api/auth/signup
// @desc    Register a new user — only needs name, email, password
//          Role is auto-assigned from email pattern
// @access  Public
// ─────────────────────────────────────────────
router.post('/signup', [
  check('name', 'Name is required').not().isEmpty(),
  check('email', 'Please include a valid @svcet.ac.in email').isEmail().normalizeEmail(),
  check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
], authController.signup);

// ─────────────────────────────────────────────
// @route   POST /api/auth/login
// @desc    Single login API — detects student/staff from email format
// @access  Public
//
// Student emails: <2-digit year>td<4-digit number>@svcet.ac.in  →  role = "student"
// All other @svcet.ac.in emails                                  →  role = "staff"
// ─────────────────────────────────────────────
router.post('/login', [
  check('email', 'Please include a valid email').isEmail(),
  check('password', 'Password is required').exists()
], authController.login);

module.exports = router;
