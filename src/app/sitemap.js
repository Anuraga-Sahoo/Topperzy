import connectMongo from '@/lib/db';
import Quiz from '@/models/Quiz';

export default async function sitemap() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';

    // 1. Core static pages
    const routes = [
        '',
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
        priority: route === '' ? 1.0 : 0.8,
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

        return [...routes, ...quizRoutes];

    } catch (error) {
        console.error("Failed to generate sitemap successfully:", error);
        // Fallback gracefully so build doesn't crash
        return routes;
    }
}
