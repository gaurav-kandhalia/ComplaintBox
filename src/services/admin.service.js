const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const adminRepository = require('../repositories/admin.repository');

const loginAdmin = async (username, password) => {
  const admin = await adminRepository.findByUsername(username);
  if (!admin) {
    const error = new Error('Invalid username or password');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await bcrypt.compare(password, admin.password);
  if (!isMatch) {
    const error = new Error('Invalid username or password');
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: admin._id, username: admin.username },
    process.env.JWT_SECRET || 'fallback_secret_key',
    { expiresIn: '1d' }
  );

  return {
    token,
    admin: {
      id: admin._id,
      username: admin.username,
    },
  };
};

module.exports = {
  loginAdmin,
};