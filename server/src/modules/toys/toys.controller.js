import * as service from './toys.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const getToys = async (req, res) => {
  try {
    const result = await service.getToys(req.query);
    return sendSuccess(res, 200, 'Lấy danh sách đồ chơi thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const getMyToys = async (req, res) => {
  try {
    const result = await service.getMyToys(req.user);
    return sendSuccess(res, 200, 'Lấy đồ chơi của bạn thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const getToy = async (req, res) => {
  try {
    const result = await service.getToy(req.params.id, req.user);
    return sendSuccess(res, 200, 'Lấy chi tiết đồ chơi thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const saveToy = async (req, res) => {
  try {
    const result = await service.saveToy(req.params.id || null, req.body, req.user);
    return sendSuccess(res, 200, 'Đã lưu bài đăng, vui lòng chờ Admin duyệt!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const setToyVisibility = async (req, res) => {
  try {
    const result = await service.setToyVisibility(req.params.id, req.body, req.user);
    return sendSuccess(res, 200, 'Đã cập nhật trạng thái hiển thị!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const deleteToy = async (req, res) => {
  try {
    const result = await service.deleteToy(req.params.id, req.user);
    return sendSuccess(res, 200, 'Đã xóa đồ chơi!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const getModerationToys = async (req, res) => {
  try {
    const result = await service.getModerationToys(req.query);
    return sendSuccess(res, 200, 'Lấy bài đăng thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const reviewToy = async (req, res) => {
  try {
    const result = await service.reviewToy(req.params.id, req.body, req.user);
    return sendSuccess(res, 200, 'Đã xử lý bài đăng!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
