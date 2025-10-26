const express = require('express');
const User = require('../models/User');

const router = express.Router();

router.post('/', async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;

  console.log('Received data:', req.body);

  // Backend validation
  if (!firstName || !lastName || !email || !password) {
    return res.status(400).send({ error: 'All fields are required' });
  }

  if (password.length < 6) {
    return res.status(400).send({ error: 'Password must be at least 6 characters long' });
  }

  try {
    const user = new User({ firstName, lastName, email, password, role });
    await user.save();
    res.status(201).send({ message: 'User registered successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).send({ error: 'Email already exists' });
    }
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).send({ error: messages.join(', ') });
    }
    res.status(400).send({ error: error.message });
  }
});

module.exports = router;
