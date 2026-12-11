const Admin = require('../../databases/models/admin.model');

const findByUsername = async (username) => {
  return await Admin.findOne({ username });
};

const createAdmin = async (adminData) => {
  const admin = new Admin(adminData);
  return await admin.save();
};

module.exports = {
  findByUsername,
  createAdmin,
};