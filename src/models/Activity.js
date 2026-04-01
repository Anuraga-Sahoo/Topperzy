import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  date: {
    type: String, // format: "YYYY-MM-DD"
    required: true,
  },
  activityScore: {
    type: Number,
    required: true,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

// Create a compound unique index to ensure only 1 doc per user per day
activitySchema.index({ userId: 1, date: 1 }, { unique: true });

// TTL index to automatically delete records older than 365 days (31,536,000 seconds)
activitySchema.index({ createdAt: 1 }, { expireAfterSeconds: 31536000 });

const Activity = mongoose.models.Activity || mongoose.model('Activity', activitySchema);
export default Activity;
