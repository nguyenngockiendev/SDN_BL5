import * as service from './categories.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const saveCategory = async (req, res) => {
  try {
    const result = await service.saveCategory(req.params.id || null, req.body);
    return sendSuccess(res, 200, 'Đã lưu danh mục!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const result = await service.deleteCategory(req.params.id);
    return sendSuccess(res, 200, 'Đã xóa danh mục!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const getCategories = async (req, res) => {
  try {
    const result = await service.getCategories(
      req.user?.role === 'admin' && req.query.all === 'true',
    );
    return sendSuccess(res, 200, 'Lấy danh mục thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
