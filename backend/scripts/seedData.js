const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Class = require('../models/Class');
const StudentStats = require('../models/StudentStats');
const Note = require('../models/Note');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB for precise seeding...");

    await User.deleteMany({});
    await Class.deleteMany({});
    await Note.deleteMany({});
    await StudentStats.deleteMany({});

    // 1. Create a Global Class (Matching your REQUIRED fields)
    const portalClass = new Class({ 
      name: 'Computer Science Department', 
      section: 'A',
      department: 'CSE', // Added required field
      year: 3           // Added required field
    });
    await portalClass.save();

    // 2. Create Sample Accounts (Password: password123)
    const salt = await bcrypt.genSalt(10);
    const pwd = await bcrypt.hash('password123', salt);

    // ADMIN
    await new User({ name: 'Admin User', email: 'admin@svcet.ac.in', password: pwd, role: 'admin' }).save();
    
    // STAFF
    const prof = new User({ name: 'Prof. Richard Feynman', email: 'feynman@svcet.ac.in', password: pwd, role: 'staff' });
    await prof.save();

    // STUDENT
    const student = new User({ 
      name: 'Testing Student', 
      email: 'jeeva@svcet.ac.in', 
      password: pwd, 
      role: 'student',
      class: portalClass._id
    });
    await student.save();

    console.log("✅ ROLE-BASED SEEDING COMPLETE!");
    console.log("Logins (pwd: password123): admin@svcet.ac.in, feynman@svcet.ac.in, jeeva@svcet.ac.in");
    process.exit();
  } catch (err) {
    console.error("Seeding Error:", err.message);
    process.exit(1);
  }
};

seed();
