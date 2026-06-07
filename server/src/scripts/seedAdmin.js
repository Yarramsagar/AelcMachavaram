import User from '../models/User.js';

/**
 * Seed admin account on server startup if it doesn't exist.
 * Called automatically from server.js
 */
export default async function seedAdmin() {
  try {
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminName = process.env.ADMIN_NAME || 'AELC Admin';
    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminEmail || !adminPassword) {
      console.log('⚠️  ADMIN_EMAIL or ADMIN_PASSWORD not set. Skipping admin seeder.');
      return;
    }

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        existingAdmin.name = adminName;
        existingAdmin.password = adminPassword;
        await existingAdmin.save();
        console.log(`✅ Updated user ${adminEmail} to admin role`);
      } else {
        console.log(`✅ Admin account already exists: ${adminEmail}`);
      }
    } else {
      await User.create({
        name: adminName,
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log(`✅ Created admin account: ${adminEmail}`);
    }
  } catch (error) {
    console.error('❌ Error seeding admin:', error.message);
    // Don't exit - let server continue running
  }
}
