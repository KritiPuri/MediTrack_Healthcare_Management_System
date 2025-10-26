const express = require('express');
const User = require('../models/User');
const Doctor = require('../models/Doctor');
const Admin = require('../models/Admin'); // Add this line
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/', async (req, res) => {
  const { email, password, role } = req.body;

  console.log('Login attempt - Email:', email, 'Role:', role);

  try {
    let user;
    if (role === 'doctor') {
      user = await Doctor.findOne({ email });
      console.log('Doctor found:', user ? 'Yes' : 'No');
    } else if (role === 'admin') {
      user = await Admin.findOne({ email });
      console.log('Admin found:', user ? 'Yes' : 'No');
      if (user) {
        console.log('Admin details - Email:', user.email, 'Role:', user.role);
      }
    } else {
      user = await User.findOne({ email, role });
      console.log('User found:', user ? 'Yes' : 'No');
    }
    
    if (!user) {
      console.log('User not found for role:', role);
      return res.status(400).send({ error: 'Invalid email or role' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log('Password mismatch');
      return res.status(400).send({ error: 'Invalid password' });
    }

    console.log('Login successful for user:', user.email);
    const token = jwt.sign({ id: user._id, role: user.role }, 'your_jwt_secret', { expiresIn: '24h' });
    res.send({ token, role: user.role });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).send({ error: 'Server error' });
  }
});

module.exports = router;
