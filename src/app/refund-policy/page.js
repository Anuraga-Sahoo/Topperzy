import Footer from '@/components/Footer';
import Link from 'next/link';
import { FaShieldAlt, FaExclamationTriangle, FaEnvelope } from 'react-icons/fa';

export const metadata = {
  title: {
    default: "Refund Policy | Topperzy Subscription & Cancellation Terms",
    template: "%s | Topperzy"
  },

  description:
    "Read Topperzy’s refund and cancellation policy for premium subscriptions, mock tests, and digital exam preparation products. Learn about eligibility, timelines, and payment terms.",

  keywords: [
    "Topperzy refund policy",
    "Topperzy cancellation policy",
    "Topperzy subscription refund",
    "mock test refund policy India",
    "exam preparation subscription refund",
    "digital product refund policy education platform"
  ],

  metadataBase: new URL("https://topperzy.com"),

  alternates: {
    canonical: "/refund-policy"
  },

  openGraph: {
    title: "Refund Policy | Topperzy Subscription Terms",
    description:
      "Understand Topperzy’s refund eligibility, cancellation conditions, and policies for digital exam preparation subscriptions.",
    url: "https://topperzy.com/refund-policy",
    siteName: "Topperzy",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/thumbnail.png",
        width: 1200,
        height: 630,
        alt: "Topperzy Refund Policy"
      }
    ]
  },

  twitter: {
    card: "summary_large_image",
    title: "Topperzy Refund Policy",
    description:
      "Read the refund and cancellation terms for Topperzy premium exam preparation subscriptions.",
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

export default function RefundPolicyPage() {
    return (
        <>
        <div className="min-h-screen bg-gray-50 pb-22 md:pb-0 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-4xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-teal-100 text-teal-600 mb-6 shadow-sm">
                        <FaShieldAlt className="text-4xl" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">Refund Policy</h1>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto font-medium">
                        Please read our policy carefully before purchasing any premium subscriptions or digital products on Topperzy.
                    </p>
                </div>

                {/* Policy Content */}
                <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 overflow-hidden">
                    {/* Decorative Top Bar */}
                    <div className="h-2 w-full bg-gradient-to-r from-teal-400 to-emerald-500"></div>
                    
                    <div className="p-8 md:p-12 space-y-10 text-gray-700 leading-relaxed text-base md:text-lg">
                        
                        {/* Section 1: General Policy */}
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm">1</span>
                                General Policy
                            </h2>
                            <p className="mb-4">
                                At Topperzy, we are committed to providing high-quality digital educational resources, including premium mock tests, previous year papers, and performance analytics. 
                            </p>
                            <p>
                                Because our products and services are exclusively digital and access is granted immediately upon successful payment, we enforce a strict <strong>No Refund Policy</strong>.
                            </p>
                        </section>

                        {/* Section 2: No Refunds */}
                        <section className="bg-red-50/50 border border-red-100 rounded-2xl p-6 md:p-8">
                            <h2 className="text-xl font-bold text-red-800 mb-3 flex items-center gap-2">
                                <FaExclamationTriangle className="text-red-500" /> All Sales Are Final
                            </h2>
                            <p className="text-red-900/80 mb-0 font-medium tracking-wide">
                                Once a subscription or test package is purchased and activated on your account, the transaction is non-refundable and non-transferable under any circumstances. We do not offer prorated refunds for canceled subscriptions or unused time.
                            </p>
                        </section>

                        {/* Section 3: Exceptions & Technical Issues */}
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm">2</span>
                                Technical Issues & Payment Failures
                            </h2>
                            <ul className="list-disc pl-5 space-y-3 marker:text-teal-500">
                                <li><strong>Duplicate Payments:</strong> If you were accidentally charged twice for the same transaction due to a technical glitch, please contact us immediately. Upon verification, the duplicate charge will be reversed.</li>
                                <li><strong>Access Issues:</strong> If your payment is marked as successful but the premium content remains locked, do not purchase the plan again. Contact our support team to manually resolve the access issue.</li>
                                <li><strong>Failed Transactions:</strong> If money is deducted from your bank account but the transaction fails on our end, the amount is automatically refunded by your bank or the payment gateway (Razorpay) within 5-7 business days.</li>
                            </ul>
                        </section>

                        {/* Section 4: Cancellation */}
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                <span className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm">3</span>
                                Subscription Cancellation
                            </h2>
                            <p>
                                You may choose to stop using our services at any time. However, canceling an active premium subscription will not initiate a refund. You will continue to have access to the premium features until the end of your current billing cycle or purchased duration.
                            </p>
                        </section>

                        <hr className="border-gray-100" />

                        {/* Contact Section */}
                        <section className="bg-gray-50 rounded-2xl p-6 md:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center gap-6 justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900 mb-2">Need Assistance?</h2>
                                <p className="text-sm font-medium text-gray-500 mb-0">
                                    If you are experiencing payment or access issues, our support team is here to help.
                                </p>
                            </div>
                            <Link 
                                href="/contact" 
                                className="shrink-0 inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-md shadow-teal-600/20 active:scale-95"
                            >
                                <FaEnvelope /> Contact Support
                            </Link>
                        </section>

                    </div>
                    
                    <div className="bg-gray-50 border-t border-gray-100 p-6 text-center">
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </p>
                    </div>
                </div>

                {/* Back to Home CTA */}
                <div className="mt-12 text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-teal-600 font-bold transition-colors">
                        <span className="text-xl">←</span> Return to Homepage
                    </Link>
                </div>
            </div>
            <Footer/>
        </div>
        </>
    );
}
