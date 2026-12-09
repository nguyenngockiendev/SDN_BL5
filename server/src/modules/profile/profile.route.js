import { Router } from 'express';
import * as controller from './profile.controller.js';
import { requireUser } from '../../shared/middlewares/auth.middleware.js';
const router = Router();
router.use(requireUser);
router.get('/', controller.getProfile);
router.patch('/', controller.updateProfile);
router.post('/password', controller.changePassword);
export default router;
