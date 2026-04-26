"use client";
import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { useSession } from 'next-auth/react';
import MathRenderer from '@/components/MathRenderer';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import { FaCheckCircle, FaTimesCircle, FaMinusCircle, FaTrophy, FaRedo, FaHome, FaArrowRight, FaBookOpen } from 'react-icons/fa';
import { trackEvent } from '@/utils/analytics';

const ToggleExplanation = ({ explanation, explanationImageUrl }) => {
    const [show, setShow] = useState(false);
    if (!explanation && !explanationImageUrl) return null;
    return (
        <div className="mt-4 border-t border-gray-100 pt-3">
            <button 
                onClick={() => {
                    const newShow = !show;
                    setShow(newShow);
                    if (newShow) trackEvent('explanation_opened', 'result_engagement', 'User Read Explanation');
                }}
                className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1"
            >
                {show ? 'Hide Explanation' : 'Show Explanation'}
            </button>
            {show && (
                <div className="mt-2 p-3 bg-blue-50/50 rounded-lg text-sm text-gray-700">
                    {explanation && <MathRenderer text={explanation} />}
                    {explanationImageUrl && (
                        <div className="relative w-full max-w-lg h-48 mt-4 rounded-xl border border-gray-200 overflow-hidden bg-white">
                            <Image src={explanationImageUrl} alt="Explanation figure" fill className="object-contain" unoptimized />
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default function ResultPage() {
    const params = useParams();
    const router = useRouter();
    const { data: session, status } = useSession();
    
    // Unwrapping params in React 19 Next.js App Router
    const attemptId = params?.attemptId;

    const [resultData, setResultData] = useState(null);
    const [loading, setLoading] = useState(true);
    
    // UI State
    const [filter, setFilter] = useState('all'); // all, correct, wrong, skipped
    const [currentPage, setCurrentPage] = useState(1);
    const [solutionsMode, setSolutionsMode] = useState(false);
    
    const questionsPerPage = 10;

    useEffect(() => {
        if (status === 'loading') return;
        if (status === 'unauthenticated') {
            router.push('/login?callbackUrl=/result/' + attemptId);
            return;
        }

        async function loadResult() {
            try {
                let finalData = null;
                // Check if attemptId is a MongoDB ObjectId (24 hex characters)
                if (attemptId && attemptId.length === 24) {
                    const attRes = await fetch(`/api/attempts/${attemptId}`);
                    if (attRes.ok) {
                        const attData = await attRes.json();
                        const quizRes = await fetch(`/api/quizzes/${attData.quizId}`);
                        if (quizRes.ok) {
                            const quizData = await quizRes.json();
                            
                            const flatQuestions = [];
                            if (quizData.sections) {
                                quizData.sections.forEach(section => {
                                    section.questions.forEach(q => {
                                        flatQuestions.push({
                                            ...q,
                                            sectionName: section.name,
                                            sectionId: section._id || section.name
                                        });
                                    });
                                });
                            }

                            finalData = {
                                quizId: attData.quizId,
                                quizTitle: attData.quizTitle,
                                quizType: attData.quizType,
                                timestamp: attData.updatedAt,
                                timeTaken: attData.timeTaken || 0,
                                responses: attData.responses || {},
                                questions: flatQuestions,
                            };
                        }
                    }
                }
                
                // Fallback to localStorage if API fails or attemptId is a timestamp
                if (!finalData) {
                    const storedStr = localStorage.getItem('lastAttempt');
                    if (storedStr) {
                        finalData = JSON.parse(storedStr);
                    }
                }
                
                if (finalData) {
                    setResultData(finalData);
                }
            } catch (err) {
                console.error("Error loading result data:", err);
            } finally {
                setLoading(false);
            }
        }
        
        loadResult();
    }, [attemptId, status, router]);

    // Data Processing & Memoization
    const processedData = useMemo(() => {
        if (!resultData || !resultData.questions) return null;

        let totalScore = 0;
        let maxScore = 0;
        let correctCount = 0;
        let wrongCount = 0;
        let skippedCount = 0;
        const subjectStats = {};

        const enrichedQuestions = resultData.questions.map((q, idx) => {
            const selectedOptIdx = resultData.responses && resultData.responses[idx] !== undefined 
                ? Number(resultData.responses[idx]) 
                : null;
            
            const isAttempted = selectedOptIdx !== null && !isNaN(selectedOptIdx);
            const correctOptIdx = q.options?.findIndex(o => o.isCorrect);
            const isCorrect = isAttempted && selectedOptIdx === correctOptIdx;
            
            const qMarks = q.marks || 1;
            const qNegMarks = q.negativeMarks || 0;
            
            maxScore += qMarks;

            let status = 'skipped';
            if (isAttempted) {
                if (isCorrect) {
                    correctCount++;
                    totalScore += qMarks;
                    status = 'correct';
                } else {
                    wrongCount++;
                    totalScore -= qNegMarks;
                    status = 'wrong';
                }
            } else {
                skippedCount++;
            }

            // Subject-wise grouping
            const subj = q.sectionName || 'General';
            if (!subjectStats[subj]) {
                subjectStats[subj] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
            }
            subjectStats[subj].total += 1;
            subjectStats[subj][status] += 1;

            return {
                ...q,
                originalIndex: idx,
                selectedOptIdx,
                correctOptIdx,
                isAttempted,
                isCorrect,
                status
            };
        });

        const attemptedCount = correctCount + wrongCount;
        const accuracy = attemptedCount > 0 ? (correctCount / attemptedCount) * 100 : 0;
        
        // Find general marking rule
        const firstQObj = resultData.questions[0] || {};
        const generalMarks = firstQObj.marks || 1;
        const generalNeg = firstQObj.negativeMarks || 0;

        return {
            enrichedQuestions,
            metrics: {
                totalScore,
                maxScore,
                correctCount,
                wrongCount,
                skippedCount,
                attemptedCount,
                unattemptedCount: skippedCount,
                accuracy,
                timeTaken: resultData.timeTaken || 0
            },
            subjectStats,
            markingRule: {
                positive: generalMarks,
                negative: generalNeg
            }
        };
    }, [resultData]);

    // Derived states for UI
    const filteredQuestions = useMemo(() => {
        if (!processedData) return [];
        if (filter === 'all') return processedData.enrichedQuestions;
        return processedData.enrichedQuestions.filter(q => q.status === filter);
    }, [processedData, filter]);

    const paginatedQuestions = useMemo(() => {
        const start = (currentPage - 1) * questionsPerPage;
        return filteredQuestions.slice(start, start + questionsPerPage);
    }, [filteredQuestions, currentPage]);

    const totalPages = Math.ceil(filteredQuestions.length / questionsPerPage);

    // Helpers
    const formatTime = (seconds) => {
        if (!seconds) return 'N/A';
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}m ${s}s`;
    };

    const formatDate = (dateString) => {
        if (!dateString) return new Date().toLocaleDateString();
        return new Date(dateString).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    };

    if (loading) return (
        <div className="flex justify-center items-center min-h-[70vh]">
            <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
    );

    if (!processedData) return (
        <div className="flex justify-center items-center min-h-[70vh] flex-col text-center p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Result Found</h2>
            <p className="text-gray-500 mb-6">We couldn&apos;t find your test results. Please take the test again.</p>
            <Link href="/dashboard" className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition">Go to Dashboard</Link>
        </div>
    );

    const { metrics, subjectStats, markingRule } = processedData;

    const chartData = [
        { name: 'Correct', value: metrics.correctCount, color: '#22c55e' },
        { name: 'Wrong', value: metrics.wrongCount, color: '#ef4444' },
        { name: 'Skipped', value: metrics.skippedCount, color: '#94a3b8' }
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20 md:pb-0 ">
            {/* Metadata Header */}
            <div className="bg-white border-b border-gray-200 pt-8 pb-6 px-4">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                                {resultData.quizType || 'Practice'}
                            </span>
                            <span className="text-sm text-gray-500 font-medium">
                                Attempted: {formatDate(resultData.timestamp)}
                            </span>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">{resultData.quizTitle}</h1>
                    </div>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <div className="flex flex-col"><span className="text-xs text-gray-400 font-bold uppercase">Total Qs</span><span className="font-bold text-gray-800">{processedData.enrichedQuestions.length}</span></div>
                        <div className="w-px bg-gray-200"></div>
                        <div className="flex flex-col"><span className="text-xs text-gray-400 font-bold uppercase">Time</span><span className="font-bold text-gray-800">{formatTime(metrics.timeTaken)}</span></div>
                        <div className="w-px bg-gray-200"></div>
                        <div className="flex flex-col"><span className="text-xs text-gray-400 font-bold uppercase">Marking</span><span className="font-bold text-gray-800">+{markingRule.positive} / -{markingRule.negative}</span></div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 mt-8 space-y-8">
                
                {/* Result Summary Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center col-span-2 lg:col-span-1 border-b-4 border-b-blue-500">
                        <div className="text-3xl font-black text-blue-600 mb-1">{metrics.totalScore.toFixed(2)} <span className="text-lg text-gray-400 font-medium">/ {metrics.maxScore}</span></div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">Total Score</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center border-b-4 border-b-green-500">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{metrics.correctCount}</div>
                        <div className="text-xs text-green-600 uppercase tracking-wider font-bold">Correct</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center border-b-4 border-b-red-500">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{metrics.wrongCount}</div>
                        <div className="text-xs text-red-500 uppercase tracking-wider font-bold">Wrong</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center border-b-4 border-b-gray-400">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{metrics.skippedCount}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">Skipped</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{metrics.attemptedCount}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">Attempted</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center border-b-4 border-b-purple-500">
                        <div className="text-2xl font-bold text-gray-800 mb-1">{Math.round(metrics.accuracy)}%</div>
                        <div className="text-xs text-purple-600 uppercase tracking-wider font-bold">Accuracy</div>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex flex-col items-center justify-center">
                        <div className="text-lg font-bold text-gray-800 mb-1">{formatTime(metrics.timeTaken)}</div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider font-bold">Duration</div>
                    </div>
                </div>

                {/* Main Content Grid: Chart/Subject Stats & Actions */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Column: Analytics */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Performance Chart & Subject Stats side-by-side on large screens */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                            <div className="flex flex-col">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2"><FaTrophy className="text-yellow-500"/> Overall Performance</h3>
                                <div className="h-[250px] w-full relative">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={chartData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={90}
                                                paddingAngle={5}
                                                dataKey="value"
                                                stroke="none"
                                            >
                                                {chartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <RechartsTooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                            <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    {/* Center Text */}
                                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mt-[-36px]">
                                        <span className="text-xs text-gray-400 font-bold uppercase">Accuracy</span>
                                        <span className="text-2xl font-black text-gray-800">{Math.round(metrics.accuracy)}%</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="flex flex-col">
                                <h3 className="text-lg font-bold text-gray-800 mb-4">Subject Analysis</h3>
                                <div className="space-y-4 overflow-y-auto max-h-[250px] custom-scrollbar pr-2">
                                    {Object.entries(subjectStats).map(([subj, stats]) => {
                                        const subjAcc = stats.correct + stats.wrong > 0 
                                            ? Math.round((stats.correct / (stats.correct + stats.wrong)) * 100) 
                                            : 0;
                                        return (
                                            <div key={subj} className="bg-gray-50 rounded-lg p-3 border border-gray-100">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="font-bold text-sm text-gray-700 truncate mr-2">{subj}</span>
                                                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${subjAcc > 70 ? 'bg-green-100 text-green-700' : subjAcc > 40 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{subjAcc}% Acc.</span>
                                                </div>
                                                <div className="flex gap-2 text-xs">
                                                    <span className="text-green-600 font-medium">{stats.correct} Correct</span>
                                                    <span className="text-red-500 font-medium">{stats.wrong} Wrong</span>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Actions */}
                    <div className="space-y-4">
                        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Next Steps</h3>
                            <div className="space-y-3">
                                <Link href={`/test/${resultData.quizId}`} className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-sm">
                                    <FaRedo /> Retake Test
                                </Link>
                                <button 
                                    onClick={() => {
                                        const newMode = !solutionsMode;
                                        setSolutionsMode(newMode);
                                        if (newMode) trackEvent('solution_viewed', 'result_engagement', 'Solutions Mode Walkthrough Started');
                                        document.getElementById('review-section')?.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                    className="w-full flex items-center justify-center gap-2 bg-purple-50 text-purple-700 border border-purple-200 px-4 py-3 rounded-xl font-bold hover:bg-purple-100 transition shadow-sm"
                                >
                                    <FaBookOpen /> {solutionsMode ? 'Exit Solutions Mode' : 'Solutions Only Mode'}
                                </button>
                                <Link href="/dashboard" className="w-full flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-4 py-3 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm">
                                    <FaHome /> Go to Dashboard
                                </Link>
                                <Link href="/exams" className="w-full flex items-center justify-center gap-2 bg-white text-gray-700 border border-gray-200 px-4 py-3 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm">
                                    Start Next Test <FaArrowRight className="text-sm" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Question Review Section */}
                <div id="review-section" className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden scroll-mt-6">
                    {/* Toolbar */}
                    <div className="p-4 border-b border-gray-100 bg-gray-50/50 flex flex-col sm:flex-row justify-between items-center gap-4">
                        <h2 className="text-xl font-extrabold text-gray-900">
                            {solutionsMode ? 'Solutions Mode' : 'Question Review'}
                        </h2>
                        
                        {/* Filters */}
                        {!solutionsMode && (
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'all', label: `All (${processedData.enrichedQuestions.length})` },
                                    { id: 'correct', label: `Correct (${metrics.correctCount})`, color: 'green' },
                                    { id: 'wrong', label: `Wrong (${metrics.wrongCount})`, color: 'red' },
                                    { id: 'skipped', label: `Skipped (${metrics.skippedCount})`, color: 'gray' },
                                ].map(f => (
                                    <button
                                        key={f.id}
                                        onClick={() => { 
                                            setFilter(f.id); 
                                            setCurrentPage(1); 
                                            trackEvent('review_mode_opened', 'result_engagement', `Filter: ${f.id}`);
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
                                            filter === f.id 
                                            ? 'bg-gray-800 text-white shadow-md' 
                                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                                        }`}
                                    >
                                        {f.label}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Question List */}
                    <div className="p-6 space-y-8">
                        {paginatedQuestions.length === 0 ? (
                            <div className="text-center py-10 text-gray-500">No questions found for this filter.</div>
                        ) : (
                            paginatedQuestions.map((q) => {
                                const qNumber = q.originalIndex + 1;
                                
                                return (
                                    <div key={qNumber} className="border border-gray-200 rounded-xl p-5 relative bg-white transition-all hover:shadow-sm">
                                        
                                        {/* Status Badge */}
                                        {!solutionsMode && (
                                            <div className="absolute -top-3 left-4 flex gap-2">
                                                <span className="bg-gray-800 text-white text-xs font-bold px-2.5 py-1 rounded shadow-sm">
                                                    Q{qNumber}
                                                </span>
                                                {q.status === 'correct' && <span className="bg-green-100 text-green-700 border border-green-200 text-xs font-bold px-2.5 py-1 rounded shadow-sm flex items-center gap-1"><FaCheckCircle/> Correct</span>}
                                                {q.status === 'wrong' && <span className="bg-red-100 text-red-700 border border-red-200 text-xs font-bold px-2.5 py-1 rounded shadow-sm flex items-center gap-1"><FaTimesCircle/> Wrong</span>}
                                                {q.status === 'skipped' && <span className="bg-gray-100 text-gray-600 border border-gray-200 text-xs font-bold px-2.5 py-1 rounded shadow-sm flex items-center gap-1"><FaMinusCircle/> Skipped</span>}
                                            </div>
                                        )}
                                        {solutionsMode && (
                                            <div className="absolute -top-3 left-4 flex gap-2">
                                                <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded shadow-sm">
                                                    Q{qNumber}
                                                </span>
                                                {q.sectionName && <span className="bg-gray-100 text-gray-600 border border-gray-200 text-xs font-bold px-2.5 py-1 rounded shadow-sm">{q.sectionName}</span>}
                                            </div>
                                        )}

                                        <div className="mt-4 mb-5 text-gray-800 text-base md:text-lg">
                                            <MathRenderer text={q.text} />
                                            {q.imageUrl && (
                                                <div className="relative w-full max-w-lg h-48 mt-4 rounded-xl border border-gray-200 overflow-hidden bg-gray-50">
                                                    <Image src={q.imageUrl} alt="Question figure" fill className="object-contain" unoptimized />
                                                </div>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            {q.options && q.options.map((opt, optIdx) => {
                                                const isSelected = q.selectedOptIdx === optIdx;
                                                const isCorrect = opt.isCorrect;
                                                
                                                let optStyles = "border-gray-200 bg-white text-gray-700";
                                                
                                                if (!solutionsMode) {
                                                    if (isSelected && isCorrect) optStyles = "border-green-500 bg-green-50/50 text-green-800 ring-1 ring-green-500 font-medium";
                                                    else if (isSelected && !isCorrect) optStyles = "border-red-400 bg-red-50/50 text-red-800 ring-1 ring-red-400 font-medium";
                                                    else if (isCorrect) optStyles = "border-green-500 bg-green-50 border-dashed text-green-800";
                                                } else {
                                                    // Solutions Mode: highlight only correct answer, hide user selection
                                                    if (isCorrect) optStyles = "border-green-500 bg-green-50 text-green-800 ring-1 ring-green-500 font-medium";
                                                    else optStyles = "opacity-60 border-gray-200 bg-gray-50";
                                                }

                                                return (
                                                    <div key={optIdx} className={`p-4 rounded-xl border flex items-start gap-4 transition-colors ${optStyles}`}>
                                                        <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${isCorrect ? 'bg-green-500 text-white border-green-600' : (isSelected && !solutionsMode ? 'bg-red-500 text-white border-red-600' : 'bg-gray-100 text-gray-500 border-gray-300')}`}>
                                                            {String.fromCharCode(65 + optIdx)}
                                                        </div>
                                                        <div className="pt-1 w-full">
                                                            {opt.text && <MathRenderer text={opt.text} className="break-words" />}
                                                            {opt.imageUrl && (
                                                                <div className="relative h-24 w-48 mt-3 rounded border border-gray-100 bg-white overflow-hidden">
                                                                    <Image src={opt.imageUrl} alt="Option figure" fill className="object-contain" unoptimized />
                                                                </div>
                                                            )}
                                                            
                                                            {!solutionsMode && (
                                                                <div className="mt-1 flex gap-2">
                                                                    {isSelected && <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">(Your Answer)</span>}
                                                                    {isCorrect && !isSelected && q.isAttempted && <span className="text-[11px] font-bold text-green-600 uppercase tracking-wider">(Correct Answer)</span>}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                        
                                        {/* Solutions mode auto-shows explanation if it exists, otherwise use toggle */}
                                        {solutionsMode && (q.explanation || q.explanationImageUrl) ? (
                                            <div className="mt-6 p-4 bg-purple-50/50 rounded-xl border border-purple-100 text-sm">
                                                <div className="font-bold text-purple-800 mb-2 flex items-center gap-2"><FaBookOpen/> Detailed Explanation:</div>
                                                <div className="text-gray-700 ml-1">
                                                    {q.explanation && <MathRenderer text={q.explanation} />}
                                                    {q.explanationImageUrl && (
                                                        <div className="relative w-full max-w-lg h-48 mt-4 rounded-xl border border-gray-200 overflow-hidden bg-white">
                                                            <Image src={q.explanationImageUrl} alt="Explanation figure" fill className="object-contain" unoptimized />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        ) : (
                                            <ToggleExplanation explanation={q.explanation} explanationImageUrl={q.explanationImageUrl} />
                                        )}
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center sm:px-6">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="px-4 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 transition-colors shadow-sm text-sm"
                            >
                                Previous
                            </button>
                            <span className="text-sm text-gray-600 font-medium">
                                Page <span className="font-bold text-gray-900">{currentPage}</span> of <span className="font-bold text-gray-900">{totalPages}</span>
                            </span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="px-5 py-2 border border-gray-300 rounded-lg bg-white text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 transition-colors shadow-sm text-sm"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
