const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const requestLogger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Core Middleware Pipeline
app.use(cors()); // Practical 6: Enable CORS for frontend connection
app.use(express.json()); // Practical 4: Parse JSON body
app.use(requestLogger); // Practical 4: Global request logging

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Backend server is running smoothly',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/auth', authRoutes); // Practical 7: Authentication
app.use('/api/tasks', taskRoutes); // Practical 4-7: Task CRUD

// Practical 4 Supplementary: 404 handler for undefined routes
app.use((req, res, next) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.url} - Endpoint not found` });
});

// Practical 4 & 5: Global Error Handling Middleware (MUST BE LAST)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 Task Manager API Server running on port ${PORT}`);
  console.log(`🌐 API Endpoint: http://localhost:${PORT}/api/tasks`);
  console.log(`====================================================`);
});
