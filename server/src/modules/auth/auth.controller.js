import { registerUser, loginUser } from './auth.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const register = async (req, res) => {
  try {
    const data = {
      fullName: req.body.fullName,
      email: req.body.email,
      password: req.body.password,
    };
    const result = await registerUser(data);
    return sendSuccess(res, 201, 'Đăng ký thành công! Bạn có thể đăng nhập.', { user: result });
  } catch (error) {
    return sendError(res, error);
  }
};

export const login = async (req, res) => {
  try {
    const data = { email: req.body.email, password: req.body.password };
    const result = await loginUser(data);
    return sendSuccess(res, 200, 'Đăng nhập thành công!', { user: result });
  } catch (error) {
    return sendError(res, error);
  }
};
