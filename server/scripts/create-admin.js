import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import Users from '../src/models/Users.js';
import { connectDatabase } from '../src/config/db.config.js';

try {
  await connectDatabase();
  const email = (process.env.ADMIN_EMAIL || 'admin@example.test').trim().toLowerCase();
  let user = await Users.findOne({ email });
  if (user) {
    user.role = 'admin';
    user.status = 'active';
    await user.save();
    console.log('Đã cấp quyền Admin cho', email, '- giữ mật khẩu đang dùng.');
  } else {
    const password = process.env.ADMIN_PASSWORD || 'Admin123';
    await Users.create({
      fullName: 'Quản trị viên',
      email,
      password: await bcrypt.hash(password, 10),
      role: 'admin',
    });
    console.log('Đã tạo Admin:', email, '- dùng ADMIN_PASSWORD hoặc mật khẩu mẫu Admin123.');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
