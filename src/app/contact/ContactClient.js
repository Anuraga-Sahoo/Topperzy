'use client';
import Footer from '@/components/Footer';
import { useState } from 'react';
import {
    FaEnvelope,
    FaMapMarkerAlt,
    FaPhone,
    FaPaperPlane,
    FaFacebook,
    FaTwitter,
    FaYoutube,
    FaInstagram
} from 'react-icons/fa';
import Link from "next/link";

export default function ContactClient() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
        _botcheck: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMsg('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong');
            }

            setSubmitted(true);
            setFormData({
                name: '',
                email: '',
                subject: '',
                message: '',
                _botcheck: ''
            });
        } catch (error) {
            setErrorMsg(error.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col pb-20 md:pb-0 ">
            {/* Header Section */}
            <div className="bg-white py-10 sm:py-14 md:py-16 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight leading-tight"> We&apos;d Love to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">
                            Hear From You
                        </span>
                    </h1>

                    <p className="max-w-xl mx-auto text-base sm:text-lg text-gray-500 font-medium">
                        Whether you have a question about our mock tests, need
                        technical support, or just want to say hello, our team is
                        ready to answer all your questions.
                    </p>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 md:py-16 w-full relative">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10 lg:gap-8">
                    {/* Contact Information */}
                    <div className="lg:col-span-1 space-y-6 sm:space-y-8">
                        <div className="bg-white p-6 sm:p-8 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-blue-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>

                            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6">
                                Contact Information
                            </h3>

                            <div className="space-y-5 sm:space-y-6">
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="mt-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                                        <FaMapMarkerAlt size={16} />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">
                                            Our Location
                                        </h4>

                                        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                            Karnataka
                                            <br />
                                            Bangalore , 560037
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="mt-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
                                        <FaPhone size={16} />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">
                                            Phone Number
                                        </h4>

                                        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                            +91 9853273137
                                            <br />
                                            Mon-Fri, 9am - 6pm
                                        </p>
                                    </div>
                                </div>

                                {/* <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="mt-1 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                                        <FaEnvelope size={16} />
                                    </div>

                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">
                                            Email Address
                                        </h4>

                                        <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
                                            support@ekitab.com
                                            <br />
                                            info@ekitab.com
                                        </p>
                                    </div>
                                </div> */}
                            </div>

                            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-4">
                                    Follow Us
                                </h4>

                                <div className="flex flex-wrap gap-3 sm:gap-4">
                                    {/* <Link className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-colors">
                                        <FaFacebook size={16} />
                                    </Link> */}

                                    {/* <Link className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-blue-50 hover:text-blue-400 transition-colors">
                                        <FaTwitter size={16} />
                                    </Link> */}

                                    <Link href='https://www.youtube.com/@topperzy' className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-blue-50 hover:text-blue-800 transition-colors">
                                        <FaYoutube size={16} />
                                    </Link>

                                    <Link href='https://www.instagram.com/topperzy/' className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-pink-50 hover:text-pink-600 transition-colors">
                                        <FaInstagram size={16} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl sm:rounded-2xl shadow-sm border border-gray-100">
                            {submitted ? (
                                <div className="h-full flex flex-col items-center justify-center text-center py-12 sm:py-16 animate-in fade-in zoom-in duration-500">
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-5 sm:mb-6">
                                        <FaPaperPlane size={26} />
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                                        Message Sent!
                                    </h3>

                                    <p className="text-sm sm:text-base text-gray-500 mb-6 sm:mb-8 max-w-md mx-auto">
                                        Thank you for reaching out to us. We
                                        have received your message and our
                                        support team will get back to you within
                                        24 hours.
                                    </p>

                                    <button
                                        onClick={() => setSubmitted(false)}
                                        className="text-blue-600 font-bold hover:text-blue-800 transition-colors"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-5 sm:space-y-6"
                                >
                                    {errorMsg && (
                                        <div className="bg-red-50 text-red-600 border border-red-200 px-4 py-3 rounded-xl text-sm font-medium">
                                            {errorMsg}
                                        </div>
                                    )}

                                    <input
                                        type="checkbox"
                                        name="_botcheck"
                                        onChange={handleChange}
                                        className="hidden"
                                        style={{ display: 'none' }}
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs sm:text-sm font-bold text-gray-700">
                                                Full Name
                                            </label>

                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg sm:rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm sm:text-base"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-xs sm:text-sm font-bold text-gray-700">
                                                Email Address
                                            </label>

                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                                className="w-full px-4 py-3 rounded-lg sm:rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm sm:text-base"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs sm:text-sm font-bold text-gray-700">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg sm:rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all text-sm sm:text-base"
                                            placeholder="How can we help you?"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs sm:text-sm font-bold text-gray-700">
                                            Message
                                        </label>

                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={6}
                                            className="w-full px-4 py-3 rounded-lg sm:rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none text-sm sm:text-base"
                                            placeholder="Write your message here..."
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 sm:py-4 rounded-lg sm:rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0 text-sm sm:text-base"
                                    >
                                        {isSubmitting ? (
                                            'Sending...'
                                        ) : (
                                            <>
                                                Send Message{' '}
                                                <FaPaperPlane
                                                    size={14}
                                                    className="ml-1"
                                                />
                                            </>
                                        )}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}