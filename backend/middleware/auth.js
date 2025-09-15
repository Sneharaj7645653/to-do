const jwt = require('jsonwebtoken');

const JWT_SECRET='your_jwt_secret_key_here'; 

const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'Access denied. No token provided.' });

  const token = authHeader.split(' ')[1]; 
  if(!token) return res.status(401).json({ message: 'Access denied. Invalid token.' });

  try 
  
  {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded; 



    next();
  } catch (err) {
    return res.status(400).json({ message: 'Invalid token' });
  }
};

module.exports = verifyToken;