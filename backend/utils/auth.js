const jwt = require('jsonwebtoken');

// 生成JWT token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, 'secret_key', { expiresIn: '7d' });
};

// 验证JWT token
const verifyToken = (token) => {
  try {
    return jwt.verify(token, 'secret_key');
  } catch (error) {
    return null;
  }
};

// 认证中间件
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }
  
  const decoded = verifyToken(token);
  
  if (!decoded) {
    return res.status(401).json({ message: 'Access denied. Invalid token.' });
  }
  
  req.user = { id: decoded.id };
  next();
};

module.exports = {
  generateToken,
  verifyToken,
  authMiddleware
};