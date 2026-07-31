import mongoose from 'mongoose';

const BlogCategorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        index: true,
        trim: true,
    }
}, { 
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual populate for blogs in this category
BlogCategorySchema.virtual('blogs', {
    ref: 'Blog',
    localField: '_id',
    foreignField: 'category'
});

export default mongoose.models.BlogCategory || mongoose.model('BlogCategory', BlogCategorySchema);
