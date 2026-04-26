import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from '@next/third-parties/google';
import "./globals.css";
import "katex/dist/katex.min.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_BASE_URL || "https://www.topperzy.com"
  ),

  applicationName: "Topperzy",

  title: {
    default: "Topperzy – NEET, JEE & Government Exam Mock Tests Platform",
    template: "%s | Topperzy",
  },

  description:
    "Prepare smarter with Topperzy. Practice NEET, JEE & Government exam mock tests, PYQs, chapter-wise quizzes, performance analytics, and real exam-level test series.",

  keywords: [
    "Topperzy",
    "NEET mock tests",
    "JEE mock tests",
    "Government exam preparation",
    "online test series India",
    "previous year questions NEET",
    "previous year questions JEE",
    "chapter wise quizzes",
    "competitive exam practice platform",
    "mock test platform India"
  ],

  authors: [{ name: "Topperzy Team" }],
  creator: "Topperzy",
  publisher: "Topperzy",

  alternates: {
    canonical: "https://www.topperzy.com",
  },

  referrer: "origin-when-cross-origin",

  openGraph: {
    title: "Topperzy – Premium Mock Tests for NEET, JEE & Govt Exams",
    description:
      "Access real exam-level mock tests, PYQs, smart analytics & chapter-wise practice designed for NEET, JEE & Government exams.",
    url: "https://www.topperzy.com",
    siteName: "Topperzy",
    locale: "en_IN",
    type: "website",

    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Online Mock Test Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Topperzy – Master Your Exams with Smart Practice",
    description:
      "Practice NEET, JEE & Government exam mock tests with analytics and PYQs.",
    creator: "@topperzy",
    images: ["/thumbnail.png"],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "education",

  verification: {
    google: "google-site-verification-code",
  },
};

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AuthProvider from "@/components/AuthProvider";
import FOMO from "@/components/FOMO";
// import Fomo from "@/components/FOMO";


// ... imports

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-gray-50 dark:bg-black `}
      >
        <AuthProvider>
          {/*pb-20  md:pb-0 bg-[#f8fafc] */}
          <div className="flex flex-col min-h-screen "> 
           <FOMO/>
            <Navbar />
            <div className="flex flex-1 w-full max-w-[1920px] mx-auto">
              <Sidebar />
              <main className="flex-1 w-full">
                {children}
              </main>
            </div>
          </div>
        </AuthProvider>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
