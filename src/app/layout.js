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
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.topperzy.com'),
  title: {
    default: "Topperzy - Master Your Exams",
    template: "%s | Topperzy"
  },
  description: "Advanced Mock tests, PYQs, and practice quizzes for NEET, JEE, and Government Exams.",
  openGraph: {
    title: "Topperzy - Premium Exam Preparation",
    description: "Access premium test series and comprehensive practice mock tests seamlessly.",
    url: 'https://www.topperzy.com',
    siteName: 'Topperzy',
    images: [
      {
        url: '/thumbnail.png',
        width: 1200,
        height: 630,
        alt: 'Topperzy Exam Platform Preview Image',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Topperzy - Master Your Exams',
    description: 'Advanced Mock tests, PYQs, and practice quizzes.',
    images: ['/thumbnail.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import AuthProvider from "@/components/AuthProvider";
import Footer from "@/components/Footer";

// ... imports

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans bg-gray-50 dark:bg-black`}
      >
        <AuthProvider>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <div className="flex flex-1 w-full max-w-[1920px] mx-auto">
              <Sidebar />
              <main className="flex-1 w-full">
                {children}
              </main>
            </div>
            {/* <Footer /> */}
          </div>
        </AuthProvider>
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}
