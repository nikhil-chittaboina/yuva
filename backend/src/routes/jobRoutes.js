import express from 'express';
import {
  getJobs,
  getJobById,
  getJobStats,
  createJob,
  updateJob,
  deleteJob,
} from '../controllers/jobController.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getJobs);
router.get('/stats', getJobStats);
router.get('/:id', getJobById);

// Admin routes
router.post('/', authenticate, authorize(['admin']), createJob);
router.put('/:id', authenticate, authorize(['admin']), updateJob);
router.delete('/:id', authenticate, authorize(['admin']), deleteJob);

export default router;
