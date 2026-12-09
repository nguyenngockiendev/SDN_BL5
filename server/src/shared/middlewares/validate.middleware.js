import { sendError } from '../utils/response.js';

export const validate = (validator) => (req, res, next) => {
  const message = validator(req.body);
  if (message) return sendError(res, { status: 400, message });
  next();
};
