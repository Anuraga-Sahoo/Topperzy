'use client';

import { useState, useTransition, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FaTag } from 'react-icons/fa';

export default function CategoryPills({ categories, activeCategorySlug, tagFilter }) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    // Optimistic UI state for selected category slug
    const [optimisticSlug, setOptimisticSlug] = useState(activeCategorySlug);

    // Sync optimisticSlug with actual server state when router completes navigation
    useEffect(() => {
        setOptimisticSlug(activeCategorySlug);
    }, [activeCategorySlug]);

    const handleCategoryClick = (slug) => {
        if (isPending) return;
        setOptimisticSlug(slug);

        startTransition(() => {
            const params = new URLSearchParams(searchParams.toString());
            if (slug) {
                params.set('category', slug);
            } else {
                params.delete('category');
            }
            // Reset page to 1 when changing categories
            params.set('page', '1');
            // Reset tag filter when selecting a category (matching existing behavior)
            params.delete('tag');

            const queryString = params.toString();
            router.push(`/blog${queryString ? `?${queryString}` : ''}`);
        });
    };

    const handleAllPostsClick = () => {
        if (isPending) return;
        setOptimisticSlug('');

        startTransition(() => {
            router.push('/blog');
        });
    };

    const handleClearTag = () => {
        if (isPending) return;
        startTransition(() => {
            const params = new URLSearchParams(searchParams.toString());
            params.delete('tag');
            params.set('page', '1');

            const queryString = params.toString();
            router.push(`/blog${queryString ? `?${queryString}` : ''}`);
        });
    };

    const isAllPostsActive = !optimisticSlug && !tagFilter;

    return (
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between border-b border-gray-200/60 pb-6">
            {/* Scrollable Pills Container */}
            <div 
                className={`flex overflow-x-auto pb-3 pt-1 -mx-4 px-4 scrollbar-none lg:overflow-visible lg:flex-wrap lg:mx-0 lg:px-0 lg:pb-0 gap-2.5 items-center w-full lg:w-auto transition-opacity duration-300 ${
                    isPending ? 'opacity-85 pointer-events-none' : ''
                }`}
            >
                {/* All Posts Pill */}
                <button
                    onClick={handleAllPostsClick}
                    disabled={isPending}
                    className={`flex-shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center justify-center cursor-pointer focus:outline-none ${
                        isAllPostsActive
                            ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/20"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-5/50"
                    }`}
                >
                    {isPending && optimisticSlug === '' && (
                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    )}
                    All Posts
                </button>

                {/* Individual Category Pills */}
                {categories.map((cat) => {
                    const isSelected = optimisticSlug === cat.slug;
                    const isLoadingThis = isPending && optimisticSlug === cat.slug;

                    return (
                        <button
                            key={cat._id}
                            onClick={() => handleCategoryClick(cat.slug)}
                            disabled={isPending}
                            className={`flex-shrink-0 whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-300 flex items-center justify-center cursor-pointer focus:outline-none ${
                                isSelected
                                    ? "bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md shadow-teal-500/20"
                                    : "bg-white border border-gray-200 text-gray-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-5/50"
                            }`}
                        >
                            {isLoadingThis && (
                                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            )}
                            {cat.name}
                        </button>
                    );
                })}
            </div>

            {/* Active Filter Clear Tags */}
            {(activeCategorySlug || tagFilter) && (
                <div className={`flex items-center gap-2 flex-shrink-0 transition-opacity duration-300 ${
                    isPending ? 'opacity-50 pointer-events-none' : ''
                }`}>
                    {tagFilter && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-bold rounded-lg border border-teal-100">
                            <FaTag className="text-[10px]" /> Tag: {tagFilter}
                            <button 
                                onClick={handleClearTag}
                                disabled={isPending}
                                className="hover:text-red-500 ml-1 text-sm font-black cursor-pointer focus:outline-none"
                                aria-label="Clear tag filter"
                            >
                                &times;
                            </button>
                        </span>
                    )}
                    <button
                        onClick={handleAllPostsClick}
                        disabled={isPending}
                        className="text-xs font-bold text-gray-500 hover:text-teal-600 transition cursor-pointer focus:outline-none"
                    >
                        Clear filters
                    </button>
                </div>
            )}
        </div>
    );
}
