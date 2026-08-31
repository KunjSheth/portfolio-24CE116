const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// In-memory array fallback for lab environments without active MongoDB service
let inMemoryUsers = [];

// Helper to check if Mongoose DB is connected
const isDbConnected = () => mongoose.connection.readyState === 1;

// @route   POST /api/auth/register
// @desc    Register a new user & return JWT token
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Please provide name, email, and password.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters long.' });
    }

    const cleanEmail = email.toLowerCase();
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_charusat_itue301';

    if (isDbConnected()) {
      const existingUser = await User.findOne({ email: cleanEmail });
      if (existingUser) {
        return res.status(400).json({ error: 'User with this email already exists.' });
      }

      const user = await User.create({
        name,
        email: cleanEmail,
        password: hashedPassword
      });

      const token = jwt.sign(
        { id: user._id, email: user.email, name: user.name },
        secret,
        { expiresIn: '1h' }
      );

      return res.status(201).json({
        message: 'User registered successfully',
        token,
        user: { id: user._id, name: user.name, email: user.email }
      });
    }

    // In-memory fallback
    const existingInMemory = inMemoryUsers.find(u => u.email === cleanEmail);
    if (existingInMemory) {
      return res.status(400).json({ error: 'User with this email already exists.' });
    }

    const newUser = {
      _id: Date.now().toString(),
      name,
      email: cleanEmail,
      password: hashedPassword,
      createdAt: new Date()
    };
    inMemoryUsers.push(newUser);

    const token = jwt.sign(
      { id: newUser._id, email: newUser.email, name: newUser.name },
      secret,
      { expiresIn: '1h' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email }
    });
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user & get JWT token
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Please enter both email and password.' });
    }

    const cleanEmail = email.toLowerCase();
    const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_charusat_itue301';

    if (isDbConnected()) {
      const user = await User.findOne({ email: cleanEmail });
      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password.' });
      }

      const token = jwt.sign(
        { id: user._id, email: user.email, name: user.name },
        secret,
        { expiresIn: '1h' }
      );

      return res.json({
        message: 'Logged in successfully',
        token,
        user: { id: user._id, name: user.name, email: user.email }
      });
    }

    // In-memory fallback
    const user = inMemoryUsers.find(u => u.email === cleanEmail);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, name: user.name },
      secret,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Logged in successfully',
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/auth/me
// @desc    Get logged in user profile (Practical 7 Supplementary)
router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    if (isDbConnected()) {
      const user = await User.findById(req.user.id).select('-password');
      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }
      return res.json({ user });
    }

    const user = inMemoryUsers.find(u => u._id === req.user.id);
    if (!user) {
      return res.json({ user: { _id: req.user.id, name: req.user.name, email: req.user.email } });
    }
    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
