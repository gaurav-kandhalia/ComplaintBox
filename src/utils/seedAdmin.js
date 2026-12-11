const bcrypt = require('bcryptjs');
const adminRepository = require('../repositories/admin.repository');

const seedAdmin = async () => {
  try {
    const existingAdmin = await adminRepository.findByUsername('admin');
    if (existingAdmin) return;

    const hashedPassword = await bcrypt.hash('admin123', 10);
    await adminRepository.createAdmin({
      username: 'admin',
      password: hashedPassword,
    });
    console.log('Default admin seeded (username: admin)');
  } catch (error) {
    console.error('Failed to seed admin:', error.message);
  }
};

module.exports = seedAdmin;