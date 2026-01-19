import express from 'express';
import {
  applyForJob,
  getMyApplications,
  updateApplicationStatus,
  deleteApplication,
} from '../controllers/applicationController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, applyForJob);
router.get('/', authenticate, getMyApplications);
router.put('/:application_id', authenticate, updateApplicationStatus);
router.delete('/:application_id', authenticate, deleteApplication);

export default router;
