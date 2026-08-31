const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Task = require('../models/Task');

// In-memory array fallback for environments without active MongoDB service
let inMemoryTasks = [
  {
    _id: '1',
    title: 'Setup MongoDB Atlas Cloud Database Cluster',
    description: 'Configure database connection URI, environment variables, and schema models.',
    completed: true,
    priority: 'high',
    createdAt: new Date(Date.now() - 86400000 * 2)
  },
  {
    _id: '2',
    title: 'Implement JWT Authentication & Password Hashing',
    description: 'Secure Express API endpoints using bcryptjs encryption and Bearer tokens.',
    completed: true,
    priority: 'high',
    createdAt: new Date(Date.now() - 86400000)
  },
  {
    _id: '3',
    title: 'Design Glassmorphism UI & Analytics Dashboard',
    description: 'Build responsive React components, live task counters, and interactive modals.',
    completed: false,
    priority: 'medium',
    createdAt: new Date()
  }
];

// Helper to check if Mongoose DB is connected
const isDbConnected = () => mongoose.connection.readyState === 1;

// @route   GET /api/tasks
// @desc    Get all tasks with optional search & priority filter
router.get('/', async (req, res, next) => {
  try {
    const { search, priority } = req.query;

    if (isDbConnected()) {
      let query = {};
      if (search) {
        query.title = { $regex: search, $options: 'i' };
      }
      if (priority) {
        query.priority = priority;
      }
      const tasks = await Task.find(query).sort({ createdAt: -1 });
      return res.json(tasks);
    }

    // Fallback in-memory filter
    let filtered = [...inMemoryTasks];
    if (search) {
      filtered = filtered.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    }
    if (priority) {
      filtered = filtered.filter(t => t.priority === priority);
    }
    res.json(filtered);
  } catch (err) {
    next(err);
  }
});

// @route   GET /api/tasks/:id
// @desc    Get single task by ID (Practical 5 Supplementary)
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const task = await Task.findById(id);
      if (!task) {
        return res.status(404).json({ error: `Task with ID '${id}' not found.` });
      }
      return res.json(task);
    }

    const task = inMemoryTasks.find(t => t._id === id);
    if (!task) {
      return res.status(404).json({ error: `Task with ID '${id}' not found.` });
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// @route   POST /api/tasks
// @desc    Create a task (Practical 4 & 5)
router.post('/', async (req, res, next) => {
  try {
    const { title, description, priority, completed } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Validation Error: Title is required.' });
    }

    const newTaskData = {
      title: title.trim(),
      description: description || '',
      completed: Boolean(completed),
      priority: ['low', 'medium', 'high'].includes(priority) ? priority : 'medium',
      createdAt: new Date()
    };

    if (isDbConnected()) {
      const task = await Task.create(newTaskData);
      return res.status(201).json(task);
    }

    const task = { _id: Date.now().toString(), ...newTaskData };
    inMemoryTasks.unshift(task);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task (Practical 4 & 5)
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, completed, priority } = req.body;

    if (isDbConnected()) {
      const updatedTask = await Task.findByIdAndUpdate(
        id,
        { title, description, completed, priority },
        { new: true, runValidators: true }
      );
      if (!updatedTask) {
        return res.status(404).json({ error: 'Task not found' });
      }
      return res.json(updatedTask);
    }

    const index = inMemoryTasks.findIndex(t => t._id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    inMemoryTasks[index] = {
      ...inMemoryTasks[index],
      title: title !== undefined ? title : inMemoryTasks[index].title,
      description: description !== undefined ? description : inMemoryTasks[index].description,
      completed: completed !== undefined ? completed : inMemoryTasks[index].completed,
      priority: priority !== undefined ? priority : inMemoryTasks[index].priority
    };

    res.json(inMemoryTasks[index]);
  } catch (err) {
    next(err);
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task (Practical 4 & 5)
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (isDbConnected()) {
      const deletedTask = await Task.findByIdAndDelete(id);
      if (!deletedTask) {
        return res.status(404).json({ error: 'Task not found' });
      }
      return res.json({ message: 'Task deleted successfully', id });
    }

    const index = inMemoryTasks.findIndex(t => t._id === id);
    if (index === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    inMemoryTasks.splice(index, 1);
    res.json({ message: 'Task deleted successfully', id });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
