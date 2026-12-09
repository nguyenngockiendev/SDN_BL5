import { Router } from 'express';
import * as controller from './categories.controller.js';
import { requireUser, requireAdmin } from '../../shared/middlewares/auth.middleware.js';
const router = Router();
router.get('/', controller.getCategories);
router.post('/', requireUser, requireAdmin, controller.saveCategory);
router.patch('/:id', requireUser, requireAdmin, controller.saveCategory);
router.delete('/:id', requireUser, requireAdmin, controller.deleteCategory);
export default router;
