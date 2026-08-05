import Link from 'next/link';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone, FaYoutube } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white pt-16 pb-8 border-t border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-4">
                            <span className="text-2xl font-black bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                                Topperzy
                            </span>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            Empowering students across India with premium mock tests, previous year papers, and comprehensive exam preparation tools. Master your exams today.
                        </p>
                        <div className="flex gap-4">
                            
                            {/* <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaTwitter size={20} /></a> */}
                            <Link href="https://www.youtube.com/@topperzy" target="_blank" rel="noopener noreferrer" aria-label="Visit Topperzy YouTube channel" className="text-gray-400 hover:text-white transition-colors" >
                                <FaYoutube size={20} />
                            </Link>

                            <Link href="https://www.instagram.com/topperzy/" target="_blank" rel="noopener noreferrer" aria-label="Visit Topperzy Instagram page" className="text-gray-400 hover:text-white transition-colors">
                                <FaInstagram size={20} />
                            </Link>
                            {/* <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaLinkedin size={20} /></a> */}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-gray-100">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link href="/dashboard" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Dashboard</Link></li>
                            <li><Link href="/mock-tests" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Mock Tests</Link></li>
                            <li><Link href="/previous-year-papers" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Previous Year Papers</Link></li>
                            <li><Link href="/exams" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Practice Test</Link></li>
                            <li><Link href="/pricing" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Explore Pricing</Link></li>
                            <li><Link href="/blog" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Blogs</Link></li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-gray-100">Company</h3>
                        <ul className="space-y-3">
                            <li><Link href="/about" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Contact Us</Link></li>
                            <li><Link href="/terms" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Terms of Service</Link></li>
                            <li><Link href="/privacy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/refund-policy" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Refund Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-bold mb-4 text-gray-100">Contact</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <FaMapMarkerAlt className="mt-1 flex-shrink-0 text-blue-400" />
                                <span>Munnekolala, Marathahalli,<br />Karnataka, India 560037</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <FaPhone className="flex-shrink-0 text-blue-400" />
                                <span>+91 9853273137</span>
                            </li>
                            {/* <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <FaEnvelope className="flex-shrink-0 text-blue-400" />
                                <span>support@topperzy.com</span>
                            </li> */}
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-500 text-sm">
                        &copy; {new Date().getFullYear()} Topperzy Education. All rights reserved.
                    </p>
                    <p className="text-gray-500 text-sm">
                        Designed for success.
                    </p>
                </div>
            </div>
        </footer>
    );
}
