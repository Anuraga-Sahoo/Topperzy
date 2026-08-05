import connectMongo from '@/lib/db';
import Quiz from '@/models/Quiz';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory';

export default async function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';

    // 1. Core static pages
    const routes = [
        '',
        '/blog',
        '/pricing',
        '/exams',
        '/mock-tests',
        '/previous-year-papers',
        '/login',
        '/register',
        '/contact',
        '/about',
        '/refund-policy',
        '/terms',
        '/privacy',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: route === '' ? 1.0 : route === '/blog' ? 0.9 : 0.8,
    }));

    // 2. Dynamic content generation
    try {
        await connectMongo();

        // Fetch all published/active tests to link directly from search results
        const quizzes = await Quiz.find({ status: 'Published' }).select('_id updatedAt').lean();

        const quizRoutes = quizzes.map((quiz) => ({
            url: `${baseUrl}/test/${quiz._id}`,
            lastModified: quiz.updatedAt || new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        }));

        // Fetch all categories for sitemap
        const categories = await BlogCategory.find().select('slug').lean();
        const categoryRoutes = categories.map((cat) => ({
            url: `${baseUrl}/blog?category=${cat.slug}`,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 0.8,
        }));

        // Fetch all published, active blogs for sitemap
        const blogs = await Blog.find({ status: 'Published', isDeleted: false }).select('slug updatedAt').lean();
        const blogRoutes = blogs.map((blog) => ({
            url: `${baseUrl}/blog/${blog.slug}`,
            lastModified: blog.updatedAt || new Date(),
            changeFrequency: 'weekly',
            priority: 0.8,
        }));

        return [...routes, ...quizRoutes, ...categoryRoutes, ...blogRoutes];

    } catch (error) {
        console.error("Failed to generate sitemap successfully:", error);
        // Fallback gracefully so build doesn't crash
        return routes;
    }
}
