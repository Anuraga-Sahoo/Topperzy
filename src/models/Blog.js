import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
    title: {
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
    },
    excerpt: {
        type: String,
        required: true,
        trim: true,
    },
    content: {
        type: String,
        required: true,
    },
    coverImage: {
        type: String,
        default: '',
    },
    coverImagePublicId: {
        type: String,
        default: '',
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BlogCategory',
        required: true,
    },
    tags: {
        type: [String],
        default: [],
    },
    status: {
        type: String,
        enum: ['Draft', 'Published'],
        default: 'Draft',
        index: true,
    },
    featured: {
        type: Boolean,
        default: false,
        index: true,
    },
    seoTitle: {
        type: String,
        default: '',
    },
    seoDescription: {
        type: String,
        default: '',
    },
    keywords: {
        type: String,
        default: '',
    },
    canonicalUrl: {
        type: String,
        default: '',
    },
    readingTime: {
        type: String,
        default: '2 min read',
    },
    wordCount: {
        type: Number,
        default: 0,
    },
    publishedAt: {
        type: Date,
        default: Date.now,
        index: true,
    },
    author: {
        type: String,
        default: 'Topperzy Team',
    },
    views: {
        type: Number,
        default: 0,
    },
    isDeleted: {
        type: Boolean,
        default: false,
        index: true,
    }
}, { 
    timestamps: true 
});

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);
