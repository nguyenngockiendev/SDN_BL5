import * as service from './profile.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const getProfile = async (req, res) => {
  try {
    const result = await service.getProfile(req.user);
    return sendSuccess(res, 200, 'Lấy hồ sơ thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const updateProfile = async (req, res) => {
  try {
    const result = await service.updateProfile(req.body, req.user);
    return sendSuccess(res, 200, 'Đã cập nhật hồ sơ!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const changePassword = async (req, res) => {
  try {
    const result = await service.changePassword(req.body, req.user);
    return sendSuccess(res, 200, 'Đã đổi mật khẩu!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
