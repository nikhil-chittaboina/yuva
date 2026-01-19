import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    job_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
    },
    status: {
      type: String,
      enum: ['Applied', 'Preparing', 'Ignored', 'Shortlisted', 'Failed'],
      default: 'Applied',
      index: true,
    },
    notes: {
      type: String,
      default: '',
    },
    applied_date: {
      type: Date,
      default: Date.now,
    },
    exam_roll_number: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

// Unique constraint: one application per user per job
applicationSchema.index({ user_id: 1, job_id: 1 }, { unique: true });

export default mongoose.model('Application', applicationSchema);
