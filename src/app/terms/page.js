import Footer from '@/components/Footer';
import Link from 'next/link';
import { FaFileContract } from 'react-icons/fa';

export const metadata = {
  title: {
    default: "Terms and Conditions | Topperzy Platform Usage Policy",
    template: "%s | Topperzy"
  },

  description:
    "Read the official Terms and Conditions for using the Topperzy exam preparation platform, including policies on subscriptions, mock tests, student usage guidelines, and service rules.",

  keywords: [
    "Topperzy terms and conditions",
    "Topperzy usage policy",
    "Topperzy platform rules",
    "exam preparation platform terms",
    "mock test platform policy",
    "student platform legal terms India"
  ],

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/terms"
  },

  openGraph: {
    title: "Terms and Conditions | Topperzy Platform Policies",
    description:
      "Review the Terms and Conditions governing the use of Topperzy’s mock tests, PYQs, subscriptions, and student learning tools.",
    url: "https://topperzy.com/terms",
    siteName: "Topperzy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Terms and Conditions"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",
    title: "Topperzy Terms and Conditions",
    description:
      "Read the official usage policies and service terms for the Topperzy exam preparation platform.",
    images: ["/thumbnail.png"]
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },

  category: "education"
};

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20  md:pb-0 ">
            {/* Header Section */}
            <div className="bg-white py-16 border-b border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-64 h-64 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="w-16 h-16 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform -rotate-3">
                        <FaFileContract size={32} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                        Terms & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-500">Conditions</span>
                    </h1>
                    <p className="text-gray-500 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 prose prose-lg prose-teal max-w-none text-gray-600">
                    
                    <p className="lead text-xl text-gray-700 font-medium mb-8">
                        Welcome to Topperzy. These Terms and Conditions outline the rules and regulations for the use of the Topperzy Website and services. By accessing this website we assume you accept these terms and conditions.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">1. Acceptance of Terms</h2>
                    <p>
                        Do not continue to use Topperzy if you do not agree to take all of the terms and conditions stated on this page. By opening an account, participating in our mock tests, or purchasing a subscription, you are bound by these terms.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">2. User Accounts & Security</h2>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li>You must provide accurate, complete, and updated information when registering for an account.</li>
                        <li>You are responsible for safeguarding the password that you use to access Topperzy and for any activities or actions under your password.</li>
                        <li>You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</li>
                        <li>We reserve the right to suspend or terminate your account if any information provided proves to be inaccurate, not current, or incomplete.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">3. Intellectual Property Rights</h2>
                    <p>
                        Unless otherwise stated, Topperzy and/or its licensors own the intellectual property rights for all material on the platform. All intellectual property rights are reserved. You may access this from Topperzy for your own personal educational use subjected to restrictions set in these terms and conditions.
                    </p>
                    <p className="font-bold text-gray-800 mt-4 mb-2">You must not:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li>Republish material (including mock tests and PYQs) from Topperzy on competing platforms.</li>
                        <li>Sell, rent, or sub-license material from Topperzy.</li>
                        <li>Reproduce, duplicate or copy material from Topperzy for commercial purposes.</li>
                        <li>Automate the scraping or downloading of our question banks using bots or scripts.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">4. Subscriptions and Payments</h2>
                    <p>
                        Some features of Topperzy (such as Premium Mock Tests and Advanced Analytics) are billed on a subscription basis. You will be billed in advance on a recurring, periodic basis.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li>Payments are securely processed via verified third-party gateways (e.g., Razorpay, Stripe). Topperzy does not store your credit card information.</li>
                        <li>Refunds are subject to our discretionary Refund Policy and typically only granted in cases of technical failure or accidental dual-charges.</li>
                        <li>We reserve the right to modify subscription fees, but we will always notify you in advance of any price changes.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">5. Disclaimer and Limitation of Liability</h2>
                    <p>
                        Our platform provides mock tests and academic materials for preparation purposes. However, Topperzy does not guarantee success or specific scores in actual competitive examinations. The materials on Topperzy&apos;s website are provided on an &apos;as is&apos; basis. Topperzy makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property.
                    </p>
                    <p>
                        In no event shall Topperzy or its suppliers be liable for any consequential damages arising out of the use or inability to use the materials on Topperzy&apos;s website.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">6. Governing Law</h2>
                    <p>
                        These Terms shall be governed and construed in accordance with the laws of India, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
                    </p>

                     <div className="mt-12 p-6 bg-teal-50 rounded-xl border border-teal-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-1">Have concerns about these terms?</h4>
                            <p className="text-sm text-gray-600">Our legal and support team is here to help.</p>
                        </div>
                        <Link href="/contact" className="px-6 py-2 bg-teal-600 text-white font-bold rounded-lg hover:bg-teal-700 transition-colors whitespace-nowrap">
                            Contact Support
                        </Link>
                    </div>
                </div>
            </div>
            
            <Footer />
        </div>
    );
}
