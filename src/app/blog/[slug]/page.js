import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import dbConnect from '@/lib/db';
import Blog from '@/models/Blog';
import BlogCategory from '@/models/BlogCategory';
import { renderMathInHtml } from '@/utils/math';
import { FaClock, FaUser, FaCalendarAlt, FaTag, FaChevronLeft, FaFolder } from 'react-icons/fa';

export const revalidate = 60; // Revalidate cache every minute

export async function generateStaticParams() {
    await dbConnect();
    const posts = await Blog.find({ status: 'Published', isDeleted: false }).select('slug').lean();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }) {
    const resolvedParams = await params;
    const { slug } = resolvedParams;
    
    await dbConnect();
    const post = await Blog.findOne({ slug, status: 'Published', isDeleted: false }).lean();

    if (!post) {
        return {
            title: 'Post Not Found | Topperzy Blog',
            description: 'The requested blog post could not be found.',
        };
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';
    const title = post.seoTitle || post.title;
    const description = post.seoDescription || post.excerpt;
    const canonical = post.canonicalUrl || `${baseUrl}/blog/${post.slug}`;
    const keywords = post.keywords || '';

    return {
        title,
        description,
        keywords,
        alternates: {
            canonical,
        },
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: "Topperzy",
            type: 'article',
            publishedTime: post.publishedAt ? new Date(post.publishedAt).toISOString() : new Date().toISOString(),
            modifiedTime: post.updatedAt ? new Date(post.updatedAt).toISOString() : new Date().toISOString(),
            authors: [post.author || 'Topperzy Team'],
            images: [
                {
                    url: post.coverImage || `${baseUrl}/thumbnail.png`,
                    alt: post.title,
                }
            ],
            locale: 'en_IN',
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [post.coverImage || `${baseUrl}/thumbnail.png`],
        }
    };
}

export default async function BlogPostPage({ params }) {
    const resolvedParams = await params;
    const { slug } = resolvedParams;

    await dbConnect();
    
    // Find post by slug
    const post = await Blog.findOne({ slug, status: 'Published', isDeleted: false })
        .populate('category')
        .lean();

    if (!post) {
        notFound();
    }

    // Fetch up to 3 related posts sharing the same category, excluding current post
    const relatedPosts = await Blog.find({
        category: post.category?._id,
        _id: { $ne: post._id },
        status: 'Published',
        isDeleted: false
    })
    .limit(3)
    .populate('category')
    .lean();

    // Helper to format date
    const formatDate = (date) => {
        if (!date) return '';
        const d = new Date(date);
        return d.toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    // Pre-render KaTeX math expressions in the post title and body content
    const renderedTitle = renderMathInHtml(post.title);
    const renderedContent = renderMathInHtml(post.content);

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com';

    // JSON-LD Structured Data Schema Block
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        image: post.coverImage || `${baseUrl}/thumbnail.png`,
        datePublished: post.publishedAt ? new Date(post.publishedAt).toISOString() : new Date().toISOString(),
        dateModified: post.updatedAt ? new Date(post.updatedAt).toISOString() : new Date().toISOString(),
        author: {
            '@type': 'Person',
            name: post.author || 'Topperzy Team',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Topperzy',
            logo: {
                '@type': 'ImageObject',
                url: `${baseUrl}/thumbnail.png`,
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `${baseUrl}/blog/${post.slug}`,
        },
    };

    return (
        <div className="min-h-screen bg-[#f8fafc] font-sans relative pb-24 selection:bg-teal-200 selection:text-teal-900">
            {/* JSON-LD Script tag */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            {/* Ambient Background Glows */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] -z-20"></div>
            <div className="absolute top-0 w-full h-96 bg-gradient-to-b from-teal-50/80 to-transparent -z-10"></div>
            
            <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-teal-300/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-300/20 rounded-full blur-[120px] -z-10 animate-pulse" style={{ animationDelay: '2s' }}></div>

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10">
                {/* --- 1. BREADCRUMBS --- */}
                <nav className="flex items-center gap-2 text-xs sm:text-sm font-bold text-gray-500 mb-8 flex-wrap">
                    <Link href="/" className="hover:text-teal-600 transition">Home</Link>
                    <span>/</span>
                    <Link href="/blog" className="hover:text-teal-600 transition">Blog</Link>
                    {post.category && (
                        <>
                            <span>/</span>
                            <Link href={`/blog?category=${post.category.slug}`} className="hover:text-teal-600 transition flex items-center gap-1">
                                <FaFolder className="text-[10px]" /> {post.category.name}
                            </Link>
                        </>
                    )}
                    <span>/</span>
                    <span className="text-gray-800 truncate max-w-[200px] sm:max-w-xs">{post.title}</span>
                </nav>

                {/* --- 2. BACK TO BLOG --- */}
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-teal-600 hover:text-emerald-600 transition mb-6"
                >
                    <FaChevronLeft className="text-[10px]" /> Back to all articles
                </Link>

                {/* --- 3. ARTICLE HEADER --- */}
                <header className="mb-8">
                    {post.category && (
                        <Link
                            href={`/blog?category=${post.category.slug}`}
                            className="inline-block bg-teal-50 text-teal-700 text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-teal-100 shadow-sm mb-4 transition hover:bg-teal-100"
                        >
                            {post.category.name}
                        </Link>
                    )}

                    <h1
                        className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-6"
                        dangerouslySetInnerHTML={{ __html: renderedTitle }}
                    />

                    {/* Author & Reading Stats */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 border-y border-gray-200/60 py-4 text-xs sm:text-sm text-gray-500 font-bold">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center text-teal-700 font-black text-xs">
                                {post.author?.[0] || 'T'}
                            </div>
                            <span className="text-gray-800">{post.author || 'Topperzy Team'}</span>
                        </div>

                        <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>

                        <span className="flex items-center gap-1.5"><FaCalendarAlt /> {formatDate(post.publishedAt)}</span>
                        <span className="flex items-center gap-1.5"><FaClock /> {post.readingTime}</span>
                    </div>
                </header>

                {/* --- 4. FEATURED COVER IMAGE --- */}
                {post.coverImage && (
                    <div className="relative w-full h-[250px] sm:h-[400px] lg:h-[480px] rounded-3xl overflow-hidden shadow-2xl border border-white mb-10">
                        <Image
                            src={post.coverImage}
                            alt={post.title}
                            fill
                            priority
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 1000px"
                        />
                    </div>
                )}

                {/* --- 5. ARTICLE BODY (Rich Text with KaTeX formulas) --- */}
                <article className="bg-white/90 backdrop-blur-md rounded-3xl border border-white shadow-xl p-6 sm:p-10 mb-12">
                    <div
                        className="prose-content max-w-none"
                        dangerouslySetInnerHTML={{ __html: renderedContent }}
                    />
                </article>

                {/* --- 6. TAG CLOUD --- */}
                {post.tags && post.tags.length > 0 && (
                    <div className="border-b border-gray-200/60 pb-8 mb-12 flex flex-wrap gap-2 items-center">
                        <span className="text-sm font-bold text-gray-500 flex items-center gap-1.5 mr-2">
                            <FaTag className="text-xs" /> Tags:
                        </span>
                        {post.tags.map((tag, idx) => (
                            <Link
                                key={idx}
                                href={`/blog?tag=${encodeURIComponent(tag)}`}
                                className="px-4 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-bold rounded-full hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50/30 shadow-sm transition"
                            >
                                {tag}
                            </Link>
                        ))}
                    </div>
                )}

                {/* --- 7. RELATED POSTS SECTION --- */}
                {relatedPosts.length > 0 && (
                    <div>
                        <h3 className="text-2xl font-black text-gray-900 mb-6">
                            Related Articles you might like
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedPosts.map((related) => (
                                <Link
                                    key={related._id.toString()}
                                    href={`/blog/${related.slug}`}
                                    className="bg-white/90 backdrop-blur-md rounded-2xl border border-white hover:border-teal-100 shadow-md p-5 flex flex-col group transition hover:-translate-y-1 hover:shadow-lg"
                                >
                                    {related.coverImage && (
                                        <div className="relative w-full h-32 rounded-xl overflow-hidden mb-4">
                                            <Image
                                                src={related.coverImage}
                                                alt={related.title}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 100vw, 300px"
                                            />
                                        </div>
                                    )}

                                    <h4 className="font-extrabold text-gray-900 text-base group-hover:text-teal-600 line-clamp-2 leading-snug mb-2 transition">
                                        <span dangerouslySetInnerHTML={{ __html: renderMathInHtml(related.title) }} />
                                    </h4>

                                    <p className="text-gray-500 text-xs line-clamp-2 font-medium leading-relaxed mb-4">
                                        {related.excerpt}
                                    </p>

                                    <span className="text-xs font-black text-teal-600 mt-auto">
                                        Read post →
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
