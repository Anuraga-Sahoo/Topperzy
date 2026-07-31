import Link from 'next/link';
import Image from 'next/image';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory';
import { seedBlogsIfNeeded } from '@/utils/seed';
import { renderMathInHtml } from '@/utils/math';
import { FaClock, FaUser, FaCalendarAlt, FaTag, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export const revalidate = 60; // Revalidate page cache every minute

export async function generateMetadata({ searchParams }) {
    const resolvedParams = await searchParams;
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';
    let title = "Topperzy Educational Blog & Exam Guides";
    let description = "Prepare smarter with Topperzy. Discover expert exam prep strategies, solved physics equations, mathematics shortcuts, and chemistry study guides.";
    let canonical = `${baseUrl}/blog`;

    if (resolvedParams.category) {
        await dbConnect();
        const cat = await BlogCategory.findOne({ slug: resolvedParams.category }).lean();
        if (cat) {
            title = `${cat.name} Exam Guides & Study Tips | Topperzy Blog`;
            description = `Access all premium blog posts and exam prep guides categorized under ${cat.name} to accelerate your NEET/JEE preparation.`;
            canonical = `${baseUrl}/blog?category=${resolvedParams.category}`;
        }
    }

    if (resolvedParams.tag) {
        title = `Posts tagged with "${resolvedParams.tag}" | Topperzy Blog`;
        description = `Browse Topperzy exam preparation posts, worksheets, and resources related to "${resolvedParams.tag}".`;
        canonical = `${baseUrl}/blog?tag=${encodeURIComponent(resolvedParams.tag)}`;
    }

    return {
        title,
        description,
        alternates: {
            canonical,
        },
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: "Topperzy",
            locale: "en_IN",
            type: "website",
            images: [
                {
                    url: `${baseUrl}/thumbnail.png`,
                    width: 1200,
                    height: 630,
                    alt: "Topperzy Blog",
                }
            ]
        }
    };
}

export default async function BlogArchivePage({ searchParams }) {
    // Await searchParams in Next.js 15+ Server Components
    const resolvedParams = await searchParams;
    
    // Connect to database and seed sample posts if empty
    await dbConnect();
    await seedBlogsIfNeeded();

    const currentPage = resolvedParams.page ? parseInt(resolvedParams.page, 10) : 1;
    const categorySlug = resolvedParams.category || '';
    const tagFilter = resolvedParams.tag || '';
    
    const limit = 6;
    const skip = (currentPage - 1) * limit;

    // Build DB Query
    const query = { status: 'Published', isDeleted: false };
    
    let activeCategory = null;
    if (categorySlug) {
        activeCategory = await BlogCategory.findOne({ slug: categorySlug }).lean();
        if (activeCategory) {
            query.category = activeCategory._id;
        }
    }
    
    if (tagFilter) {
        query.tags = tagFilter;
    }

    // Fetch total count for pagination
    const totalBlogs = await Blog.countDocuments(query);
    const totalPages = Math.ceil(totalBlogs / limit);

    // Fetch blogs and categories
    const allCategories = await BlogCategory.find().lean();
    
    const blogs = await Blog.find(query)
        .sort({ featured: -1, publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('category')
        .lean();

    // Helper to format date
    const formatDate = (date) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    // Find featured blog for visual highlight (only show highlight banner on page 1 of active category/all)
    const featuredBlog = currentPage === 1 ? blogs.find(b => b.featured) : null;
    const standardBlogs = featuredBlog ? blogs.filter(b => b._id.toString() !== featuredBlog._id.toString()) : blogs;

    // Helper to build filter URL
    const getFilterUrl = (params) => {
        const queryParams = new URLSearchParams();
        if (params.category || (params.category !== null && categorySlug)) {
            queryParams.set('category', params.category === null ? '' : (params.category || categorySlug));
        }
        if (params.tag || (params.tag !== null && tagFilter)) {
            queryParams.set('tag', params.tag === null ? '' : (params.tag || tagFilter));
        }
        if (params.page) {
            queryParams.set('page', params.page);
        }
        
        // Remove empty keys
        const keysForRemoval = [];
        queryParams.forEach((value, key) => {
            if (!value) keysForRemoval.push(key);
        });
        keysForRemoval.forEach(key => queryParams.delete(key));

        const queryString = queryParams.toString();
        return `/blog${queryString ? `?${queryString}` : ''}`;
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans relative pb-20 selection:bg-teal-200 selection:text-teal-900">
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-20"></div>
            <div className="absolute top-0 w-full h-80 bg-gradient-to-b from-teal-50/80 to-transparent -z-10"></div>
            
            <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-300/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>
            <div className="fixed top-[40%] left-[60%] w-[300px] h-[300px] bg-emerald-200/20 rounded-full blur-[90px] -z-10 animate-pulse" style={{ animationDelay: '4s' }}></div>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
                {/* --- 1. HERO HEADER --- */}
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-none mb-4">
                        Topperzy <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">Educational Blog</span>
                    </h1>
                    <p className="text-lg text-gray-600 font-medium">
                        Boost your rank with expert exam strategies, quick formula guides, and deep-dive lessons curated by premium educators.
                    </p>
                </div>

                {/* --- 2. CATEGORY PILLS & FILTERS --- */}
                <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-gray-200/60 pb-6">
                    <div className="flex flex-wrap gap-2 items-center">
                        <Link
                            href="/blog"
                            className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                                !categorySlug && !tagFilter
                                    ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/20"
                                    : "bg-white border border-gray-200 text-gray-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/50"
                            }`}
                        >
                            All Posts
                        </Link>
                        {allCategories.map((cat) => {
                            const isSelected = categorySlug === cat.slug;
                            return (
                                <Link
                                    key={cat._id.toString()}
                                    href={getFilterUrl({ category: cat.slug, tag: null, page: 1 })}
                                    className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                                        isSelected
                                            ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/20"
                                            : "bg-white border border-gray-200 text-gray-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/50"
                                    }`}
                                >
                                    {cat.name}
                                </Link>
                            );
                        })}
                    </div>

                    {/* Active Filter Clear Tags */}
                    {(categorySlug || tagFilter) && (
                        <div className="flex items-center gap-2">
                            {tagFilter && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg border border-teal-100">
                                    <FaTag className="text-[10px]" /> Tag: {tagFilter}
                                    <Link href={getFilterUrl({ tag: null, page: 1 })} className="hover:text-red-500 ml-1 text-sm font-black">&times;</Link>
                                </span>
                            )}
                            <Link
                                href="/blog"
                                className="text-xs font-bold text-gray-500 hover:text-teal-600 transition"
                            >
                                Clear filters
                            </Link>
                        </div>
                    )}
                </div>

                {/* --- 3. FEATURED ARTICLE HERO --- */}
                {featuredBlog && (
                    <div className="mb-14 group">
                        <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white hover:border-teal-100 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 relative transition-all duration-500 hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1">
                            {/* Glow accent */}
                            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-teal-500 to-emerald-500"></div>

                            {/* Cover Image Container */}
                            <div className="lg:col-span-7 relative h-64 sm:h-96 lg:h-full min-h-[300px] overflow-hidden">
                                <Image
                                    src={featuredBlog.coverImage}
                                    alt={featuredBlog.title}
                                    fill
                                    priority
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 1024px) 100vw, 60vw"
                                />
                                <div className="absolute top-4 left-6 bg-gradient-to-r from-teal-600 to-emerald-500 text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                                    {featuredBlog.category?.name || "Featured"}
                                </div>
                            </div>

                            {/* Details Container */}
                            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between pl-8 lg:pl-10">
                                <div>
                                    <div className="flex flex-wrap gap-4 items-center text-xs text-gray-400 font-bold mb-4">
                                        <span className="flex items-center gap-1.5"><FaCalendarAlt /> {formatDate(featuredBlog.publishedAt)}</span>
                                        <span className="flex items-center gap-1.5"><FaClock /> {featuredBlog.readingTime}</span>
                                    </div>

                                    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 leading-tight group-hover:text-teal-600 transition-colors">
                                        <Link href={`/blog/${featuredBlog.slug}`}>
                                            <span dangerouslySetInnerHTML={{ __html: renderMathInHtml(featuredBlog.title) }} />
                                        </Link>
                                    </h2>

                                    <p className="text-gray-600 text-sm sm:text-base font-medium mb-6 line-clamp-4 leading-relaxed">
                                        {featuredBlog.excerpt}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-6 flex-wrap gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-700 font-black text-xs">
                                            {featuredBlog.author?.[0] || 'T'}
                                        </div>
                                        <span className="text-sm font-bold text-gray-800">{featuredBlog.author || 'Topperzy Team'}</span>
                                    </div>

                                    <Link
                                        href={`/blog/${featuredBlog.slug}`}
                                        className="inline-flex items-center gap-2 text-sm font-extrabold text-teal-600 hover:text-emerald-600 transition-colors"
                                    >
                                        Read Article <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- 4. BLOG POST GRID --- */}
                {standardBlogs.length > 0 ? (
                    <div>
                        {featuredBlog && <h3 className="text-xl font-black text-gray-900 mb-6">Latest Articles</h3>}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {standardBlogs.map((blog) => (
                                <article
                                    key={blog._id.toString()}
                                    className="bg-white/90 backdrop-blur-md rounded-3xl border border-white hover:border-teal-100 shadow-lg overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1.5"
                                >
                                    {/* Cover image */}
                                    <div className="relative h-48 sm:h-56 overflow-hidden">
                                        <Image
                                            src={blog.coverImage}
                                            alt={blog.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                        <div className="absolute top-4 left-4 bg-teal-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-full">
                                            {blog.category?.name || "Resource"}
                                        </div>
                                    </div>

                                    {/* Info details */}
                                    <div className="p-6 flex flex-col flex-1 justify-between">
                                        <div>
                                            <div className="flex gap-4 items-center text-[11px] text-gray-400 font-bold mb-3">
                                                <span className="flex items-center gap-1"><FaCalendarAlt /> {formatDate(blog.publishedAt)}</span>
                                                <span className="flex items-center gap-1"><FaClock /> {blog.readingTime}</span>
                                            </div>

                                            <h4 className="text-lg sm:text-xl font-black text-gray-900 mb-3 line-clamp-2 leading-snug group-hover:text-teal-600 transition-colors">
                                                <Link href={`/blog/${blog.slug}`}>
                                                    <span dangerouslySetInnerHTML={{ __html: renderMathInHtml(blog.title) }} />
                                                </Link>
                                            </h4>

                                            <p className="text-gray-500 text-xs sm:text-sm font-semibold mb-5 line-clamp-2 leading-relaxed">
                                                {blog.excerpt}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                                            <div className="flex items-center gap-2">
                                                <div className="w-6 h-6 rounded-full bg-teal-50 flex items-center justify-center text-teal-700 font-black text-[10px]">
                                                    {blog.author?.[0] || 'T'}
                                                </div>
                                                <span className="text-xs font-bold text-gray-700">{blog.author || 'Topperzy Team'}</span>
                                            </div>

                                            <Link
                                                href={`/blog/${blog.slug}`}
                                                className="text-xs font-extrabold text-teal-600 hover:text-emerald-600 flex items-center gap-1 transition-colors"
                                            >
                                                Read <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="bg-white/90 backdrop-blur-md rounded-3xl p-12 text-center border border-white shadow-xl">
                        <p className="text-lg text-gray-500 font-bold mb-4">No articles found matching the filters.</p>
                        <Link href="/blog" className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-500 text-white rounded-full text-sm font-bold shadow-md hover:shadow-lg transition">
                            Back to Blog Home
                        </Link>
                    </div>
                )}

                {/* --- 5. PAGINATION CONTROLS --- */}
                {totalPages > 1 && (
                    <div className="mt-16 flex justify-center items-center gap-4">
                        {currentPage > 1 ? (
                            <Link
                                href={getFilterUrl({ page: currentPage - 1 })}
                                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/30 transition shadow-sm"
                            >
                                <FaChevronLeft /> Previous
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 border border-gray-200 text-gray-400 rounded-xl text-sm font-bold cursor-not-allowed shadow-none"
                            >
                                <FaChevronLeft /> Previous
                            </button>
                        )}

                        <span className="text-sm font-extrabold text-gray-600">
                            Page {currentPage} of {totalPages}
                        </span>

                        {currentPage < totalPages ? (
                            <Link
                                href={getFilterUrl({ page: currentPage + 1 })}
                                className="flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-bold hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/30 transition shadow-sm"
                            >
                                Next <FaChevronRight />
                            </Link>
                        ) : (
                            <button
                                disabled
                                className="flex items-center gap-2 px-5 py-2.5 bg-gray-100 border border-gray-200 text-gray-400 rounded-xl text-sm font-bold cursor-not-allowed shadow-none"
                            >
                                Next <FaChevronRight />
                            </button>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}
