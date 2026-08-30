import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '@/models/User';

const MONGODB_URI = process.env.MONGODB_URI || '';

async function seed() {
  await mongoose.connect(MONGODB_URI);

  const existingAdmin = await User.findOne({ email: 'drugs@gmail.com' });

  if (existingAdmin) {
    console.log('Admin user already exists');
    await mongoose.disconnect();
    process.exit(0);
  }

  const hashedPassword = await bcrypt.hash('!@#$2002rimon', 10);

  const admin = await User.create({
    username: 'rimon',
    email: 'drugs@gmail.com',
    password: hashedPassword,
    role: 'admin',
  });

  console.log('Admin user created:', admin.email);
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed error:', error);
  process.exit(1);
});
