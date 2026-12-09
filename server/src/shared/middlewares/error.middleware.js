import { sendError } from '../utils/response.js';

export const notFoundMiddleware = (req, res) => {
  return sendError(res, { status: 404, message: `Không tìm thấy đường dẫn ${req.originalUrl}` });
};

export const errorMiddleware = (error, req, res, next) => {
  return sendError(res, error);
};
