import Footer from '@/components/Footer';
import Link from 'next/link';
import { FaShieldAlt } from 'react-icons/fa';

export const metadata = {
  title: {
    default: "Privacy Policy | Topperzy Data Protection & Student Privacy",
    template: "%s | Topperzy"
  },

  description:
    "Read Topperzy’s Privacy Policy to understand how we collect, use, and protect student data, account information, and exam preparation activity securely on our platform.",

  keywords: [
    "Topperzy privacy policy",
    "student data protection policy",
    "Topperzy data usage policy",
    "exam preparation platform privacy policy",
    "mock test platform privacy India",
    "education platform data security policy"
  ],

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/privacy"
  },

  openGraph: {
    title: "Privacy Policy | Topperzy Student Data Protection",
    description:
      "Learn how Topperzy protects student data, manages account information, and ensures privacy across its exam preparation platform.",
    url: "https://topperzy.com/privacy",
    siteName: "Topperzy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Privacy Policy"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",
    title: "Topperzy Privacy Policy",
    description:
      "Understand how Topperzy secures student information and protects privacy across its learning platform.",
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

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20 md:pb-0 ">
            {/* Header Section */}
            <div className="bg-white py-16 border-b border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50"></div>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 transform rotate-3">
                        <FaShieldAlt size={32} />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
                        Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Policy</span>
                    </h1>
                    <p className="text-gray-500 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
                </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-gray-100 prose prose-lg prose-blue max-w-none text-gray-600">
                    
                    <p className="lead text-xl text-gray-700 font-medium mb-8">
                        At Topperzy, we take your privacy seriously. This Privacy Policy outlines the types of personal information we receive and collect when you use our platform, as well as some of the steps we take to safeguard information.
                    </p>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">1. Information We Collect</h2>
                    <p>We collect information to provide better services to all our users. The information Topperzy collects, and how that information is used, depends on how you use our services.</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li><strong>Account Information:</strong> When you create a Topperzy account, you provide us with personal information that includes your name and a password. You can also choose to add a phone number or payment information to your account.</li>
                        <li><strong>Usage Data:</strong> We collect info about your mock test attempts, scores, and time spent on questions to provide you with detailed analytics and personalized recommendations.</li>
                        <li><strong>Device Information:</strong> We may collect device-specific information (such as your hardware model, operating system version, and unique device identifiers).</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">2. How We Use Information</h2>
                    <p>We use the information we collect from all our services for the following purposes:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li><strong>Provide our services:</strong> We use your information to deliver our services, like processing the terms you search for in order to return relevant previous year papers.</li>
                        <li><strong>Maintain & improve our services:</strong> We also use your information to ensure our services are working as intended, such as tracking outages or troubleshooting issues that you report to us.</li>
                        <li><strong>Communicate with you:</strong> We use information we collect, like your email address, to interact with you directly. For example, we may send you notifications about upcoming exams or changes to our platform.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">3. Information Security</h2>
                    <p>We work hard to protect Topperzy and our users from unauthorized access to or unauthorized alteration, disclosure or destruction of information we hold. In particular:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li>We use encryption (like TLS/SSL) to keep your data private while in transit.</li>
                        <li>We review our information collection, storage, and processing practices, including physical security measures, to prevent unauthorized access to our systems.</li>
                        <li>We restrict access to personal information to Topperzy employees and contractors who need that information in order to process it.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">4. Sharing Your Information</h2>
                    <p>We do not share your personal information with companies, organizations, or individuals outside of Topperzy except in the following cases:</p>
                    <ul className="list-disc pl-6 space-y-2 mb-6">
                        <li><strong>With your consent:</strong> We&apos;ll share personal information outside of Topperzy when we have your consent.</li>
                        <li><strong>For external processing:</strong> We provide personal information to our affiliates or other trusted businesses or persons to process it for us, based on our instructions and in compliance with our Privacy Policy and any other appropriate confidentiality and security measures.</li>
                        <li><strong>For legal reasons:</strong> We will share personal information if we have a good-faith belief that access, use, preservation, or disclosure of the information is reasonably necessary to meet any applicable law, regulation, legal process, or enforceable governmental request.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4 border-b pb-2">5. Changes to This Policy</h2>
                    <p>We change this Privacy Policy from time to time. We will not reduce your rights under this Privacy Policy without your explicit consent. We always indicate the date the last changes were published, and we offer access to archived versions for your review.</p>

                    <div className="mt-12 p-6 bg-blue-50 rounded-xl border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <h4 className="font-bold text-gray-900 mb-1">Questions about our privacy policy?</h4>
                            <p className="text-sm text-gray-600">Reach out to our support team for clarification.</p>
                        </div>
                        <Link href="/contact" className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap">
                            Contact Us
                        </Link>
                    </div>

                </div>
            </div>
            
            <Footer />
        </div>
    );
}
