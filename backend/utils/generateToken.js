const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  const payload = {
    id: user._id,
    role: user.role,
    email: user.email,
  };

  const secret = process.env.JWT_SECRET || 'change-this-secret';

  return jwt.sign(payload, secret, {
    expiresIn: '7d',
  });
};

module.exports = generateToken;

