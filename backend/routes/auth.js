const router = require('express').Router();
const User = require('../models/user');
const bcrypt = require('bcryptjs');

// Sign Up
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body; // Make sure this matches your model

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash the password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new user
    const user = new User({
      name,
      email,
      password: hashedPassword
    });

    await user.save();

    console.log('User created:', user);
    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error('Error creating user:', error); // <-- log the actual error
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;