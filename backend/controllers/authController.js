const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');
const { detectRole } = require('../utils/roleDetector');

// ─────────────────────────────────────────────
// Helper: Generate JWT token
// ─────────────────────────────────────────────
function generateToken(user) {
  const payload = {
    user: {
      id: user.id,
      role: user.role
    }
  };

  return new Promise((resolve, reject) => {
    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: '24h' },
      (err, token) => {
        if (err) reject(err);
        else resolve(token);
      }
    );
  });
}

// ─────────────────────────────────────────────
// POST /api/auth/signup
// Register a new user (role auto-detected from email)
//
// Input:  { name, email, password }
// Output: { token, user: { id, name, email, role } }
//
// Role detection:
//   email like 23td0684@svcet.ac.in → "student"
//   any other @svcet.ac.in email    → "staff"
// ─────────────────────────────────────────────
exports.signup = async (req, res) => {
  // 1. Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  try {
    // 2. Prevent duplicate email registration
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists with this email' });
    }

    // 3. Enforce SVCET domain
    if (!email.endsWith('@svcet.ac.in')) {
      return res.status(400).json({ msg: 'Registration allowed only for @svcet.ac.in domains' });
    }

    // 4. Auto-detect role from email format
    const role = detectRole(email);

    // 5. Hash password with bcrypt (12 salt rounds)
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 6. Create and save user
    user = new User({
      name,
      email,
      password: hashedPassword,
      role
    });
    await user.save();

    // 7. Generate JWT token
    const token = await generateToken(user);

    // 8. Return token + user details
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Signup Error:', err.message);
    res.status(500).send('Server Error');
  }
};

// ─────────────────────────────────────────────
// POST /api/auth/login
// Single login API for both students and staff
// Role is auto-detected from the email format
// ─────────────────────────────────────────────
exports.login = async (req, res) => {
  // 1. Validate input
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    // 2. Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 3. Check if account is banned
    if (user.isBanned) {
      return res.status(403).json({ msg: 'Account suspended. Contact administration.' });
    }

    // 4. Verify password with bcrypt
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 5. Detect role from email pattern (ensures role consistency)
    const detectedRole = detectRole(email);

    // If the stored role doesn't match the detected role, update it
    // This handles legacy accounts where role may have been set manually
    if (user.role !== detectedRole && user.role !== 'admin') {
      user.role = detectedRole;
      await user.save();
    }

    // 6. Generate JWT with userId and role
    const token = await generateToken(user);

    // 7. Return token and user details
    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Login Error:', err.message);
    res.status(500).send('Server Error');
  }
};
