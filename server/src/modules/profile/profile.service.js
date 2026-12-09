import bcrypt from 'bcryptjs';
import Users from '../../models/Users.js';
import { requiredText, optionalText } from '../../shared/utils/validation.js';

export const getProfile = (user) => Users.findById(user._id).lean();

export const updateProfile = async (data, user) => {
  user.fullName = requiredText(data.fullName, 'họ và tên');
  user.phone = optionalText(data.phone);
  user.contactDetails = optionalText(data.contactDetails);
  await user.save();
  return getProfile(user);
};

export const changePassword = async (data, user) => {
  if (typeof data.newPassword !== 'string' || data.newPassword.length < 6)
    throw { status: 400, message: 'Mật khẩu mới cần ít nhất 6 ký tự!' };
  if (typeof data.currentPassword !== 'string')
    throw { status: 400, message: 'Nhập mật khẩu hiện tại!' };
  const account = await Users.findById(user._id).select('+password');
  if (!(await bcrypt.compare(data.currentPassword, account.password)))
    throw { status: 400, message: 'Mật khẩu hiện tại không đúng!' };
  account.password = await bcrypt.hash(data.newPassword, 10);
  await account.save();
  return null;
};
