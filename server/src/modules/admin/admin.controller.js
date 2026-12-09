import * as service from './admin.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const getUsers = async (req, res) => {
  try {
    const result = await service.getUsers(req.query);
    return sendSuccess(res, 200, 'Lấy danh sách tài khoản thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const setUserStatus = async (req, res) => {
  try {
    const result = await service.setUserStatus(req.params.id, req.body, req.user);
    return sendSuccess(res, 200, 'Đã cập nhật trạng thái tài khoản!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
