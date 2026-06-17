import express from 'express';
import { updateUserProfile, updateUserPassword, deleteUserAccount } from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.put('/profile', updateUserProfile);
router.put('/password', updateUserPassword);
router.delete('/profile', deleteUserAccount);

export default router;
