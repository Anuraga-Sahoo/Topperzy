import mongoose from 'mongoose';

// Flexible schema designed to embed any question type
const BookmarkSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    testId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    testType: {
        type: String,
        required: true
    },
    questionId: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['bookmark', 'mistake'], 
        required: true
    },
    // We store the full snapshot of the question data to avoid heavy JOINs later
    questionData: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

// Compound index to ensure a user doesn't bookmark the same question twice
BookmarkSchema.index({ userId: 1, questionId: 1, testId: 1 }, { unique: true });

if (mongoose.models.Bookmark) {
    delete mongoose.models.Bookmark;
}

export default mongoose.model('Bookmark', BookmarkSchema);
