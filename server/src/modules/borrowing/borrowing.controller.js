import * as service from './borrowing.service.js';
import { sendSuccess, sendError } from '../../shared/utils/response.js';

export const getLoans = async (req, res) => {
  try {
    const result = await service.getLoans(req.params.view, req.user);
    return sendSuccess(res, 200, 'Lấy danh sách lượt mượn thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const getLoan = async (req, res) => {
  try {
    const result = await service.getLoan(req.params.id, req.user);
    return sendSuccess(res, 200, 'Lấy chi tiết lượt mượn thành công!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const createBorrowRequest = async (req, res) => {
  try {
    const result = await service.createBorrowRequest(req.body, req.user);
    return sendSuccess(res, 201, 'Đã gửi yêu cầu mượn!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const approveBorrowRequest = async (req, res) => {
  try {
    const result = await service.approveBorrowRequest(req.params.id, req.user);
    return sendSuccess(res, 200, 'Đã duyệt và giữ món cho người mượn!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const rejectBorrowRequest = async (req, res) => {
  try {
    const result = await service.rejectBorrowRequest(req.params.id, req.body, req.user);
    return sendSuccess(res, 200, 'Đã từ chối yêu cầu!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const cancelBorrowRequest = async (req, res) => {
  try {
    const result = await service.cancelBorrowRequest(req.params.id, req.user);
    return sendSuccess(res, 200, 'Đã hủy yêu cầu!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const handOverToy = async (req, res) => {
  try {
    const result = await service.handOverToy(req.params.id, req.user);
    return sendSuccess(res, 200, 'Đã xác nhận bàn giao!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const requestReturn = async (req, res) => {
  try {
    const result = await service.requestReturn(req.params.id, req.user);
    return sendSuccess(res, 200, 'Đã gửi yêu cầu trả đồ!', result);
  } catch (error) {
    return sendError(res, error);
  }
};

export const confirmReturn = async (req, res) => {
  try {
    const result = await service.confirmReturn(req.params.id, req.body, req.user);
    return sendSuccess(res, 200, 'Đã nhận lại đồ và hoàn tất lượt mượn!', result);
  } catch (error) {
    return sendError(res, error);
  }
};
