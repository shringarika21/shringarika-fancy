import express from 'express';
import {
  createContactMessage,
  getContactMessages,
  updateContactStatus,
} from '../controllers/contactController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', createContactMessage);
router.get('/', protect, admin, getContactMessages);
router.put('/:id', protect, admin, updateContactStatus);

export default router;
