const jwt = require('jsonwebtoken');
require('dotenv').config();

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization; 
  if (!authHeader) {
    return res.status(401).json({ message: "Token not found" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.SecKey, (err, data) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }
    req.user = data;
    next();
  });
}

module.exports = { verifyToken };
