import Footer from '@/components/Footer';
import Image from 'next/image';
import { FaGraduationCap, FaTrophy, FaUsers, FaLaptopCode } from 'react-icons/fa';

export const metadata = {
  title: {
    default: "About Topperzy | Smart Exam Preparation Platform for Students",
    template: "%s | Topperzy"
  },

  description:
    "Learn about Topperzy’s mission to help students succeed through smart practice tests, structured learning, performance analytics, and affordable exam preparation tools.",

  keywords: [
    "Topperzy",
    "about Topperzy",
    "online exam preparation",
    "practice test platform",
    "mock tests for students",
    "competitive exam preparation India",
    "student learning platform",
    "AI practice test platform",
    "study tools for students",
    "MCQ practice website"
  ],

  authors: [{ name: "Topperzy Team" }],
  creator: "Topperzy",
  publisher: "Topperzy",

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/about"
  },

  openGraph: {
    title: "About Topperzy | Smart Learning for Future Toppers",
    description:
      "Discover how Topperzy helps students prepare smarter with structured mock tests, analytics, and performance insights.",
    url: "https://topperzy.com/about",
    siteName: "Topperzy",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Exam Preparation Platform"
      }
    ],
    locale: "en_IN",
    type: "website"
  },

  twitter: {
    card: "summary_large_image",
    title: "About Topperzy | Smart Exam Preparation Platform",
    description:
      "Learn how Topperzy helps students crack exams with smart mock tests and performance analytics.",
    images: ["/thumbnail.png"]
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },

  category: "education"
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20 md:pb-0 ">

            {/* Hero Section started*/}
            <section className="relative bg-white pt-16 sm:pt-20 md:pt-24 pb-20 sm:pb-24 md:pb-32 overflow-hidden border-b border-gray-100">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>

                {/* Decorative Gradients */}
                <div className="hidden sm:block absolute top-0 right-1/4 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-20 animate-blob"></div>
                <div className="hidden sm:block absolute top-0 left-1/4 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-teal-300 rounded-full mix-blend-multiply filter blur-2xl md:blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mb-4 sm:mb-6 tracking-tight leading-tight">
                        Empowering{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                            Students
                        </span>{' '}
                        to Master Their Exams.
                    </h1>

                    <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed font-medium">
                        Topperzy is a premium exam preparation platform designed to help students across India prepare for competitive exams through high-quality mock tests and authentic previous year papers.
                    </p>
                </div>
            </section>

            {/* Features/Stats Section */}
            <section className="py-12 sm:py-16 md:py-20 bg-gray-50 -mt-10 sm:-mt-12 md:-mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100/50 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-md">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                                <FaGraduationCap className="text-2xl sm:text-3xl" />
                            </div>

                            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                                10k+
                            </h3>

                            <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
                                Students Prepared
                            </p>
                        </div>

                        <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100/50 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-md">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                                <FaLaptopCode className="text-2xl sm:text-3xl" />
                            </div>

                            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                                500+
                            </h3>

                            <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
                                Mock Tests
                            </p>
                        </div>

                        <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100/50 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-md">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                                <FaTrophy className="text-2xl sm:text-3xl" />
                            </div>

                            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                                95%
                            </h3>

                            <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
                                Success Rate
                            </p>
                        </div>

                        <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100/50 flex flex-col items-center text-center transform transition duration-300 hover:-translate-y-2 hover:shadow-md">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                                <FaUsers className="text-2xl sm:text-3xl" />
                            </div>

                            <h3 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                                24/7
                            </h3>

                            <p className="text-sm sm:text-base text-gray-500 font-medium font-sans">
                                Community Support
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Content */}
            <section className="py-14 sm:py-20 md:py-24 bg-white border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 prose prose-sm sm:prose-base md:prose-lg prose-blue text-gray-600">
                    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6 sm:mb-8 text-center">
                        Our Mission
                    </h2>

                    <p className="leading-relaxed text-base sm:text-lg mb-5 sm:mb-6">
                        We believe that high-quality education and exam preparation tools should be accessible, modern, and effective. The landscape of competitive exams like NEET and JEE is challenging, and students require platforms that match the rigor of their ambitions.
                    </p>

                    <p className="leading-relaxed text-base sm:text-lg mb-5 sm:mb-6">
                        At Topperzy, our core objective is simple: to replicate the exact exam environment for students from the comfort of their homes. By combining authentic previous year questions (PYQs) with meticulously crafted mock tests by subject-matter experts, we aim to eliminate exam anxiety entirely.
                    </p>

                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-10 sm:mt-12 mb-4 sm:mb-6">
                        Why Choose Us?
                    </h3>

                    <ul className="space-y-3 sm:space-y-4 font-medium text-sm sm:text-base">
                        <li className="flex items-start gap-3">
                            <span className="mt-1 w-2 h-2 bg-blue-500 rounded-full"></span>
                            Exact exam-like interface to build familiarity.
                        </li>

                        <li className="flex items-start gap-3">
                            <span className="mt-1 w-2 h-2 bg-teal-500 rounded-full"></span>
                            Detailed post-test analytics and solution breakdowns.
                        </li>

                        <li className="flex items-start gap-3">
                            <span className="mt-1 w-2 h-2 bg-purple-500 rounded-full"></span>
                            Comprehensive subject and chapter-wise organization.
                        </li>

                        <li className="flex items-start gap-3">
                            <span className="mt-1 w-2 h-2 bg-yellow-400 rounded-full"></span>
                            A rapidly growing platform built heavily on student feedback.
                        </li>
                    </ul>
                </div>
            </section>

            <Footer />
        </div>
    );
}