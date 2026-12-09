import bcrypt from 'bcryptjs';
import Users from '../../models/Users.js';

function getUserInformation(user) {
  return {
    _id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    status: user.status,
  };
}

export const registerUser = async (data) => {
  const email = data.email.trim().toLowerCase();
  const existingUser = await Users.findOne({ email });
  if (existingUser) throw { status: 409, message: 'Email này đã được đăng ký!' };

  const password = await bcrypt.hash(data.password, 10);
  const user = await Users.create({ fullName: data.fullName.trim(), email, password });
  return getUserInformation(user);
};

export const loginUser = async (data) => {
  const email = data.email.trim().toLowerCase();
  const user = await Users.findOne({ email }).select('+password');
  if (!user || !(await bcrypt.compare(data.password, user.password))) {
    throw { status: 401, message: 'Email hoặc mật khẩu không chính xác!' };
  }
  if (user.status === 'inactive') {
    throw { status: 403, message: 'Tài khoản của bạn đã bị khóa!' };
  }
  return getUserInformation(user);
};
