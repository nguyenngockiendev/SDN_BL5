import mongoose from 'mongoose';

export async function connectDatabase() {
  if (!process.env.MONGODB_URI) {
    throw new Error('Vui lòng điền MONGODB_URI trong server/.env');
  }
  await mongoose.connect(process.env.MONGODB_URI, {
    dbName: process.env.MONGODB_DB_NAME || 'toy_sharing',
  });
  console.log('[DB] Kết nối MongoDB thành công');
}
