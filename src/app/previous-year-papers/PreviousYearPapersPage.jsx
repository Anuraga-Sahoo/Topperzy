"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBookOpen, FaClock, FaArrowRight, FaArrowLeft, FaFolderOpen, FaFileAlt, FaSearch, FaCheckCircle, FaListOl, FaAward, FaLock, FaCrown } from 'react-icons/fa';
import { useSession } from 'next-auth/react';
import OfferBannerSlider from '@/components/OfferBannerSlider';

export default function PreviousYearPapersPage() {
    const router = useRouter();
    const [exams, setExams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [viewMode, setViewMode] = useState("gallery"); // 'gallery' (all exams) or 'papers' (specific exam papers)
    const [activeExam, setActiveExam] = useState(null);
    const [loadingPapers, setLoadingPapers] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
    const { data: session } = useSession();
    const [hasActiveSub, setHasActiveSub] = useState(false);
    const [showPremiumModal, setShowPremiumModal] = useState(false);
    const [targetTestId, setTargetTestId] = useState(null);
    const [navigatingTestId, setNavigatingTestId] = useState(null);
    const isProcessingRef = React.useRef(false);

    // Fetch subscription securely for UI locks
    useEffect(() => {
        if (session) {
            fetch('/api/user/subscription')
                .then(res => res.json())
                .then(data => {
                    setHasActiveSub(data.hasSubscription && data.subscription?.status !== 'expired');
                })
                .catch(console.error);
        }
    }, [session]);

    // Debounce search query
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearchQuery(searchQuery);
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [searchQuery]);

    useEffect(() => {
        async function fetchPYQExams() {
            try {
                const res = await fetch('/api/pyq');
                if (res.ok) {
                    const data = await res.json();
                    setExams(data);
                }
            } catch (error) {
                console.error("Failed to fetch PYQ exams:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchPYQExams();
    }, []);

    // Extract categories
    const categories = ["All", ...new Set(exams.map(e => e.category || "General").filter(Boolean))];

    const filteredExams = exams.filter(e => {
        const matchesCategory = selectedCategory === "All" || (e.category || "General") === selectedCategory;
        const matchesSearch = (e.name || "").toLowerCase().includes((debouncedSearchQuery || "").toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleExamClick = async (exam) => {
        // Set basic info mainly for title while loading
        setActiveExam(exam);
        setViewMode("papers");
        setLoadingPapers(true);

        try {
            // Fetch fresh details with populated papers
            console.log("Frontend: Fetching details for", exam._id);
            const res = await fetch(`/api/pyq/${exam._id}`);
            if (res.ok) {
                const fullExamData = await res.json();
                console.log("Frontend: Received Data:", fullExamData);
                setActiveExam(fullExamData);
            }
        } catch (error) {
            console.error("Failed to load papers:", error);
        } finally {
            setLoadingPapers(false);
        }
    };

    const handleBackToGallery = () => {
        setActiveExam(null);
        setViewMode("gallery");
    };

    const handlePaperClick = (paper) => {
        if (isProcessingRef.current || navigatingTestId) return;
        isProcessingRef.current = true;
        const isPremium = paper.premium || paper.isFree === false;
        if (isPremium && !hasActiveSub) {
            setTargetTestId(paper._id);
            setShowPremiumModal(true);
            isProcessingRef.current = false;
        } else {
            setNavigatingTestId(paper._id || paper);
            router.push(`/test/${paper._id}`);
            // No reset needed since it unmounts
        }
    };

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-teal-200 rounded-full animate-ping absolute opacity-50"></div>
                <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin relative z-10"></div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#f8fafc] relative overflow-hidden pb-20 md:pb-0 ">
            <OfferBannerSlider/>
            {/* Premium Header Background */}
            <div className="absolute top-0 w-full h-[400px] bg-gradient-to-b from-amber-50/80 to-transparent -z-10"></div>
            <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-amber-300/20 rounded-full blur-[120px] -z-10 animate-pulse"></div>

            <div className="container mx-auto p-6 md:p-10 max-w-7xl pt-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mb-4 md:mb-6 lg:mb-8">

  {/* Icon */}
  <div className="
    w-10 h-10
    sm:w-12 sm:h-12
    md:w-14 md:h-14
    bg-gradient-to-br from-teal-400 to-emerald-500
    rounded-xl sm:rounded-2xl
    flex items-center justify-center
    text-white
    text-lg sm:text-xl md:text-2xl
    shadow-lg shadow-emerald-500/30
    border border-teal-300
  ">
    <FaFileAlt />
  </div>

  {/* Text Section */}
  <div>

    {/* Title */}
    <h1 className="
      text-2xl
      sm:text-3xl
      md:text-4xl
      lg:text-5xl
      font-black
      text-gray-900
      tracking-tight
      leading-tight
    ">
      Previous Year Papers
    </h1>

    {/* Subtitle */}
    <p className="
      text-sm
      sm:text-base
      md:text-lg
      text-gray-500
      font-medium
      max-w-xl
    ">
      Access past papers to understand exam patterns and boost your preparation.
    </p>

  </div>

</div>
                </motion.div>

                <div className="flex flex-col lg:flex-row gap-8 min-h-[500px]">

                    {/* Category Navigation */}
                    <AnimatePresence mode="wait">
                        {viewMode === "gallery" && (
                            <motion.aside
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, width: 0, overflow: 'hidden' }}
                                className="w-full lg:w-64 flex-shrink-0"
                            >
                                <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white shadow-xl shadow-teal-900/5 p-4 lg:p-5 lg:sticky top-24">
                                    <h2 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3 lg:mb-4 px-2 hidden lg:block">Categories</h2>
                                    <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible space-x-2 lg:space-x-0 lg:space-y-1.5 pb-2 lg:pb-0 custom-scrollbar">
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                className={`flex-shrink-0 lg:w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-between whitespace-nowrap lg:whitespace-normal ${selectedCategory === cat
                                                    ? 'bg-gradient-to-r from-teal-50 to-emerald-50 text-teal-700 lg:border-l-4 lg:border-b-0 border-b-4 border-teal-500 shadow-sm'
                                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                                    }`}
                                            >
                                                <span>{cat}</span>
                                                {selectedCategory === cat && <FaCheckCircle className="text-teal-500 hidden lg:block" />}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.aside>
                        )}
                    </AnimatePresence>

                    {/* Main Content */}
                    <div className="flex-1">
                        <AnimatePresence mode="wait">
                            {viewMode === "gallery" ? (
                                <motion.div
                                    key="gallery"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                >
                                    {/* Search Bar */}
                                    <div className="mb-8 relative group">
                                        <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-teal-500 transition-colors" />
                                        <input
                                            type="text"
                                            placeholder="Search past exams..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-white focus:outline-none focus:ring-4 focus:ring-teal-500/20 bg-white/90 backdrop-blur-md shadow-lg shadow-teal-900/5 transition-all text-gray-700 font-medium placeholder-gray-400"
                                        />
                                    </div>

                                    <motion.div
                                        variants={{
                                            hidden: { opacity: 0 },
                                            visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
                                        }}
                                        initial="hidden"
                                        animate="visible"
                                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                    >
                                        {filteredExams.length > 0 ? (
                                            filteredExams.map((exam, i) => (
                                                <motion.div
                                                    key={exam._id}
                                                    variants={{
                                                        hidden: { opacity: 0, y: 20 },
                                                        visible: { opacity: 1, y: 0 }
                                                    }}
                                                    whileHover={{ y: -6, scale: 1.02 }}
                                                    onClick={() => handleExamClick(exam)}
                                                    className="bg-white/90 backdrop-blur-md rounded-3xl border border-white hover:border-teal-100 p-6 shadow-xl shadow-teal-900/5 hover:shadow-2xl hover:shadow-teal-900/10 transition-all cursor-pointer group relative overflow-hidden"
                                                >
                                                    <div className="absolute top-0 right-0 w-24 h-24 bg-teal-100/50 rounded-full blur-2xl -translate-y-8 translate-x-8 group-hover:bg-teal-200/50 transition-colors"></div>

                                                    <div className="flex items-center gap-4 mb-6 relative z-10">
                                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white border border-teal-100 flex items-center justify-center font-black text-2xl group-hover:scale-110 shadow-sm transition-transform">
                                                            {exam.name[0]}
                                                        </div>
                                                        <div>
                                                            <h3 className="font-extrabold text-lg text-gray-900 group-hover:text-emerald-600 transition-colors leading-tight">{exam.name}</h3>
                                                            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mt-1">{exam.previousYearExamsIds?.length || 0} Papers</p>
                                                        </div>
                                                    </div>
                                                    <div className="flex justify-between items-center text-sm font-bold text-emerald-700 bg-emerald-50/50 px-4 py-2 rounded-xl group-hover:bg-emerald-50 transition-colors">
                                                        <span>View Papers</span>
                                                        <span className="group-hover:translate-x-1 transition-transform"><FaArrowRight /></span>
                                                    </div>
                                                </motion.div>
                                            ))
                                        ) : (
                                            <div className="col-span-full text-center py-16 bg-white/50 backdrop-blur-sm rounded-3xl border border-dashed border-gray-200">
                                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                                    <FaSearch size={24} />
                                                </div>
                                                <p className="text-gray-500 font-medium">No exams found matching your search.</p>
                                            </div>
                                        )}
                                    </motion.div>
                                </motion.div>
                            ) : (
                                // Papers View
                                <motion.div
                                    key="papers"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="w-full"
                                >
                                    <button
                                        onClick={handleBackToGallery}
                                        className="mb-6 flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-amber-600 transition-colors px-4 py-2 bg-white rounded-xl shadow-sm border border-gray-100 w-max"
                                    >
                                        <FaArrowLeft /> Back to Exams
                                    </button>

                                    <div className="bg-white/90 backdrop-blur-md rounded-3xl border border-white shadow-xl shadow-amber-900/5 p-8 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

                                        <div className="flex items-center gap-5 mb-10 pb-8 border-b border-gray-50 relative z-10">
                                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-teal-400 to-emerald-500 text-white flex items-center justify-center font-black text-4xl shadow-lg border-2 border-white">
                                                {activeExam.name[0]}
                                            </div>
                                            <div>
                                                <h2 className="text-3xl font-black text-gray-900 tracking-tight">{activeExam.name}</h2>
                                                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-1">Previous Year Question Papers</p>
                                            </div>
                                        </div>

                                        {loadingPapers ? (
                                            <div className="text-center py-20 flex flex-col items-center justify-center">
                                                <div className="relative mb-4">
                                                    <div className="w-12 h-12 border-4 border-teal-200 rounded-full animate-ping absolute opacity-50"></div>
                                                    <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin relative z-10"></div>
                                                </div>
                                                <p className="text-teal-700 font-bold">Loading Past Papers...</p>
                                            </div>
                                        ) : activeExam.previousYearExamsIds && activeExam.previousYearExamsIds.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                                                {[...activeExam.previousYearExamsIds].sort((a, b) => {
                                                    const aIsPremium = a.premium || a.isFree === false;
                                                    const bIsPremium = b.premium || b.isFree === false;
                                                    if (aIsPremium === bIsPremium) return 0;
                                                    return aIsPremium ? 1 : -1;
                                                }).map((paper, idx) => {
                                                    let totalQuestions = 0;
                                                    let fullMarks = 0;
                                                    if (paper.sections && paper.sections.length > 0) {
                                                        paper.sections.forEach(sec => {
                                                            if (sec.questions) {
                                                                totalQuestions += sec.questions.length;
                                                                sec.questions.forEach(q => {
                                                                    fullMarks += (q.marks || 1);
                                                                });
                                                            }
                                                        });
                                                    }

                                                    return (
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: idx * 0.05 }}
                                                        key={paper._id || paper}
                                                        className="border border-gray-100 rounded-2xl p-6 hover:border-teal-300 hover:shadow-lg transition-all group bg-gradient-to-b from-white to-gray-50/50 relative overflow-hidden flex flex-col h-full"
                                                    >
                                                        {/* Ticket stub dash */}
                                                        <div className="absolute -left-2 top-1/2 w-4 h-4 bg-[#f8fafc] rounded-full border-r border-gray-100 -translate-y-1/2"></div>
                                                        <div className="absolute -right-2 top-1/2 w-4 h-4 bg-[#f8fafc] rounded-full border-l border-gray-100 -translate-y-1/2"></div>

                                                        <div className="flex flex-row flex-wrap items-center gap-2 mb-4 w-full">
                                                            <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100 flex items-center gap-1">
                                                                {paper.year || "Past Paper"}
                                                            </span>
                                                            <span className="text-[10px] md:text-xs font-bold px-2 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100 flex items-center gap-1">
                                                                <FaClock className="text-teal-400" /> {paper.timerMinutes || 60} min
                                                            </span>
                                                            {totalQuestions > 0 && (
                                                                <span className="text-[10px] md:text-xs font-bold px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100 flex items-center gap-1">
                                                                    <FaListOl className="text-blue-400" /> {totalQuestions} Qs
                                                                </span>
                                                            )}
                                                            {fullMarks > 0 && (
                                                                <span className="text-[10px] md:text-xs font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center gap-1">
                                                                    <FaAward className="text-emerald-400" /> {fullMarks} Marks
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h3 className="font-extrabold text-xl mb-6 text-gray-900 line-clamp-2 leading-tight flex items-center gap-2">
                                                            {(paper.premium || paper.isFree === false) && !hasActiveSub && (
                                                                <FaLock className="text-yellow-500 shadow-sm" title="Premium Content" />
                                                            )}
                                                            {paper.title || paper.name}
                                                        </h3>
                                                        <button
                                                            onClick={() => handlePaperClick(paper)}
                                                            disabled={navigatingTestId !== null}
                                                            className={`w-full py-3.5 rounded-xl text-white font-black text-sm transition-all shadow-md flex items-center justify-center gap-2 ${
                                                                navigatingTestId === (paper._id || paper) 
                                                                ? 'opacity-70 cursor-wait bg-gray-400 shadow-none' 
                                                                : (paper.premium || paper.isFree === false) && !hasActiveSub 
                                                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-orange-500/20' 
                                                                : 'bg-gradient-to-r from-teal-600 to-emerald-500 hover:from-teal-500 hover:to-emerald-400 shadow-teal-500/20 hover:shadow-lg hover:-translate-y-0.5'
                                                            }`}
                                                        >
                                                            {navigatingTestId === (paper._id || paper) ? 'Opening...' : (paper.premium || paper.isFree === false) && !hasActiveSub ? 'Unlock Premium' : 'Start Challenge'} 
                                                            {navigatingTestId !== (paper._id || paper) && <FaArrowRight />}
                                                        </button>
                                                    </motion.div>
                                                )})}
                                            </div>
                                        ) : (
                                            <div className="text-center py-20 bg-gray-50/50 rounded-2xl border-2 border-dashed border-gray-100 relative z-10">
                                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300 shadow-sm">
                                                    <FaFolderOpen size={32} />
                                                </div>
                                                <h3 className="text-xl font-black text-gray-800 mb-2">No papers available</h3>
                                                <p className="text-gray-500 font-medium">This exam doesn&apos;t have any past papers added yet.</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Premium Block Modal */}
            <AnimatePresence>
                {showPremiumModal && (
                    <motion.div 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm"
                        onClick={() => setShowPremiumModal(false)}
                    >
                        <motion.div 
                            initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            
                            <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-white text-3xl shadow-lg shadow-orange-500/30 mb-6 mx-auto">
                                <FaCrown />
                            </div>
                            
                            <h3 className="text-2xl font-black text-center text-gray-900 mb-3">Premium Content</h3>
                            <p className="text-center text-gray-500 font-medium mb-8">
                                You are trying to access premium content. Please upgrade your subscription to unlock this quiz and get access to all advanced features.
                            </p>
                            
                            <div className="flex flex-col gap-3">
                                <button
                                    onClick={() => router.push('/pricing')}
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-black text-sm transition-all shadow-md shadow-orange-500/20 hover:shadow-lg hover:-translate-y-0.5"
                                >
                                    View Subscription Plans
                                </button>
                                <button
                                    onClick={() => setShowPremiumModal(false)}
                                    className="w-full py-4 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 font-bold text-sm transition-colors border border-gray-200"
                                >
                                    Cancel
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}
