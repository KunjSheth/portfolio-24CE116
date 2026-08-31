const jwt = require('jsonwebtoken');

// Practical 7: JWT Authentication Middleware
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization denied. No token provided or invalid format.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const secret = process.env.JWT_SECRET || 'super_secret_jwt_key_charusat_itue301';
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // { id: userId, email: userEmail, name: userName }
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Token verification failed. Token is invalid or expired.' });
  }
};

module.exports = authMiddleware;
