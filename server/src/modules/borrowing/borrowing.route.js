import { Router } from 'express';
import * as controller from './borrowing.controller.js';
import { requireUser } from '../../shared/middlewares/auth.middleware.js';
const router = Router();
router.use(requireUser);
router.get(
  '/list/:view',
  (req, res, next) => {
    if (!['borrowing', 'requests', 'lending', 'history'].includes(req.params.view))
      return res.status(400).json({ success: false, message: 'Loại danh sách không hợp lệ!' });
    next();
  },
  controller.getLoans,
);
router.get('/:id', controller.getLoan);
router.post('/', controller.createBorrowRequest);
router.post('/:id/approve', controller.approveBorrowRequest);
router.post('/:id/reject', controller.rejectBorrowRequest);
router.post('/:id/cancel', controller.cancelBorrowRequest);
router.post('/:id/handover', controller.handOverToy);
router.post('/:id/return-request', controller.requestReturn);
router.post('/:id/confirm-return', controller.confirmReturn);
export default router;
