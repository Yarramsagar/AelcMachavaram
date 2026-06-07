import 'dotenv/config';
import connectDatabase from '../config/db.js';
import User from '../models/User.js';

const [name, email, password] = process.argv.slice(2);

if (!name || !email || !password) {
  console.error('Usage: node src/scripts/createAdmin.js "Admin Name" admin@example.com password123');
  process.exit(1);
}

await connectDatabase();

const existing = await User.findOne({ email });
if (existing) {
  existing.name = name;
  existing.role = 'admin';
  existing.password = password;
  await existing.save();
  console.log(`Updated admin account: ${email}`);
} else {
  await User.create({ name, email, password, role: 'admin' });
  console.log(`Created admin account: ${email}`);
}

process.exit(0);
