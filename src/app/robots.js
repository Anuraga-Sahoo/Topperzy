export default function robots() {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';

    return {
        rules: [
            {
                userAgent: '*',
                allow: ['/', '/pricing', '/exams', '/test/', '/blog'],
                disallow: ['/dashboard/', '/api/', '/result/'],
            },
            {
                userAgent: 'Googlebot',
                allow: ['/', '/pricing', '/exams', '/test/', '/blog'],
                disallow: ['/dashboard/', '/api/', '/result/'],
            }
        ],
        sitemap: `${baseUrl}/sitemap.xml`,
        host: baseUrl
    };
}
