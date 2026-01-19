import express from 'express';
import {
  addFavorite,
  getMyFavorites,
  removeFavorite,
} from '../controllers/favoriteController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, addFavorite);
router.get('/', authenticate, getMyFavorites);
router.delete('/:job_id', authenticate, removeFavorite);

export default router;
