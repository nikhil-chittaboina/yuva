import mongoose from 'mongoose';

const favoriteSchema = new mongoose.Schema(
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
  },
  { timestamps: true }
);

// Unique constraint: one favorite per user per job
favoriteSchema.index({ user_id: 1, job_id: 1 }, { unique: true });

export default mongoose.model('Favorite', favoriteSchema);
