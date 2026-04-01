"use client";
import Link from "next/link";
import { FaUserPlus } from "react-icons/fa";
import { signIn, useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { trackEvent } from "@/utils/analytics";
import React from "react";

export default function RegisterPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [isHovered, setIsHovered] = useState(false);
    const [isSigningIn, setIsSigningIn] = useState(false);
    const isProcessingRef = React.useRef(false);

    useEffect(() => {
        if (status === "authenticated") {
            trackEvent("register_success", "auth_funnel", "Google Sign Up");
            router.replace("/dashboard");
        }
    }, [status, router]);

    return (
        <div className="flex min-h-screen items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-[#f8fafc]">
            {/* Premium Dynamic Background Elements */}
            <div className="absolute top-0 w-full h-full bg-gradient-to-br from-teal-50/50 to-emerald-50/50 -z-20"></div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    repeatType: "mirror",
                    delay: 0.2,
                }}
                className="hidden sm:block absolute top-[-10%] right-[-10%] w-[260px] h-[260px] md:w-[380px] md:h-[380px] lg:w-[500px] lg:h-[500px] bg-teal-200/30 rounded-full mix-blend-multiply filter blur-[80px] lg:blur-[100px] -z-10 animate-blob"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "mirror",
                    delay: 0.7,
                }}
                className="hidden sm:block absolute top-[20%] left-[-10%] w-[240px] h-[240px] md:w-[320px] md:h-[320px] lg:w-[400px] lg:h-[400px] bg-emerald-200/30 rounded-full mix-blend-multiply filter blur-[80px] lg:blur-[100px] -z-10 animate-blob animation-delay-2000"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    repeatType: "mirror",
                    delay: 1.2,
                }}
                className="hidden md:block absolute bottom-[-10%] right-[20%] w-[260px] h-[260px] md:w-[350px] md:h-[350px] lg:w-[450px] lg:h-[450px] bg-cyan-200/30 rounded-full mix-blend-multiply filter blur-[80px] lg:blur-[100px] -z-10 animate-blob animation-delay-4000"
            ></motion.div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-md bg-white/80 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl shadow-teal-900/10 border border-white p-6 sm:p-8 lg:p-10 relative z-10 overflow-hidden"
            >
                {/* Decorative Top Accent */}
                <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-teal-400 to-emerald-400"></div>

                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="mb-6 sm:mb-8 flex justify-center relative"
                >
                    <div className="absolute inset-0 bg-teal-400 blur-xl opacity-20 rounded-full animate-pulse"></div>
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-inner border border-white relative z-10 text-teal-600">
                        <FaUserPlus className="text-2xl sm:text-3xl" />
                    </div>
                </motion.div>

                <h1 className="text-2xl sm:text-3xl font-black text-center mb-8 sm:mb-10 text-gray-900 tracking-tight">
                    Create Account
                </h1>

                <motion.button
                    whileHover={!isSigningIn ? { scale: 1.02, y: -2 } : {}}
                    whileTap={!isSigningIn ? { scale: 0.98 } : {}}
                    onClick={() => {
                        if (isProcessingRef.current || isSigningIn) return;
                        isProcessingRef.current = true;
                        setIsSigningIn(true);
                        trackEvent(
                            "register_click",
                            "auth_funnel",
                            "Google Auth Clicked"
                        );
                        signIn("google", { callbackUrl: "/dashboard" });
                        setTimeout(() => {
                            isProcessingRef.current = false;
                            setIsSigningIn(false);
                        }, 8000);
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    disabled={isSigningIn}
                    className={`w-full relative group bg-white border border-gray-200 px-4 py-3 sm:py-4 rounded-xl sm:rounded-2xl transition-all shadow-sm overflow-hidden mb-6 sm:mb-8 text-sm sm:text-base ${
                        isSigningIn
                            ? "opacity-70 cursor-not-allowed"
                            : "hover:shadow-xl hover:border-teal-200"
                    }`}
                >
                    {/* Hover Glow Effect */}
                    <div
                        className={`absolute inset-0 bg-gradient-to-r from-teal-50 to-emerald-50 opacity-0 ${
                            !isSigningIn && "group-hover:opacity-100"
                        } transition-opacity duration-300`}
                    ></div>

                    <div className="relative z-10 flex items-center justify-center gap-3 sm:gap-4">
                        <div className="bg-white p-1.5 rounded-full shadow-sm">
                            <svg
                                className={`w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 ${
                                    isSigningIn ? "opacity-50 grayscale" : ""
                                }`}
                                viewBox="0 0 24 24"
                            >
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                        </div>

                        <span
                            className={`font-bold transition-colors ${
                                isSigningIn
                                    ? "text-teal-700"
                                    : "text-gray-700 group-hover:text-teal-800"
                            }`}
                        >
                            {isSigningIn
                                ? "Authenticating..."
                                : "Sign up with Google"}
                        </span>
                    </div>
                </motion.button>

                <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-gray-100 text-center">
                    <p className="text-xs sm:text-sm font-medium text-gray-500">
                        Already have an account?{" "}
                        <Link
                            href="/login"
                            className="text-teal-600 font-black hover:underline hover:text-teal-700 transition-colors inline-block hover:scale-105 transform active:scale-95"
                        >
                            Log in here
                        </Link>
                    </p>

                    <p className="mt-3 sm:mt-4 text-[9px] sm:text-[10px] uppercase tracking-wider font-bold text-gray-400">
                        By signing up, you agree to our Terms
                    </p>
                </div>
            </motion.div>
        </div>
    );
}