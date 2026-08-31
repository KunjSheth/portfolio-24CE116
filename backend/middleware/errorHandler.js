// Practical 4 & 5: Global Error Handling Middleware
const errorHandler = (err, req, res, next) => {
  console.error('[Error Handler Output]:', err.message || err);

  // Mongoose Validation Error handling
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({ error: 'Validation Error', details: errors });
  }

  // Mongoose Cast Error (invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(404).json({ error: 'Resource not found. Invalid ID format.' });
  }

  // Duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate field value entered.' });
  }

  const statusCode = res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    error: err.message || 'Server Internal Error'
  });
};

module.exports = errorHandler;
