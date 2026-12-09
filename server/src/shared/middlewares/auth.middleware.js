import mongoose from 'mongoose';
import Users from '../../models/Users.js';
import { sendError } from '../utils/response.js';

// Bài tập dùng userId từ frontend để nhận diện người thao tác.
export const loadUser = async (req, res, next) => {
  try {
    const userId = req.get('x-user-id');
    req.user =
      userId && mongoose.isObjectIdOrHexString(userId) ? await Users.findById(userId) : null;
    next();
  } catch (error) {
    return sendError(res, error);
  }
};

export const requireUser = (req, res, next) => {
  if (!req.user) return sendError(res, { status: 401, message: 'Vui lòng đăng nhập để tiếp tục!' });
  if (req.user.status !== 'active')
    return sendError(res, { status: 403, message: 'Tài khoản của bạn đã bị khóa!' });
  next();
};

export const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin')
    return sendError(res, { status: 403, message: 'Chỉ Admin được thực hiện thao tác này!' });
  next();
};
