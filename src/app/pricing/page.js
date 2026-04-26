"use client";
import React, { useEffect, useState, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { FaCheck, FaCrown } from 'react-icons/fa';
import { trackEvent } from '@/utils/analytics';


export default function PricingPage() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSubscribingId, setIsSubscribingId] = useState(null);
    const isProcessingRef = useRef(false);

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            if (window.Razorpay) {
                resolve(true);
                return;
            }
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    useEffect(() => {
        async function fetchPlans() {
            try {
                const res = await fetch('/api/plans');
                const data = await res.json();
                if (data.success) {
                    setPlans(data.plans);
                }
            } catch (error) {
                console.error("Failed to load plans:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchPlans();
    }, []);

    const handleSubscribeClick = async (plan) => {
        if (isProcessingRef.current || isSubscribingId) return;
        isProcessingRef.current = true;
        setIsSubscribingId(plan._id);

        trackEvent('plan_clicked', 'subscription_funnel', plan.name, {
            plan_id: plan._id,
            price: plan.price,
            duration_days: plan.durationDays
        });

        if (status === 'loading') return;
        if (status === 'unauthenticated' || !session) {
            router.push(`/login?callbackUrl=/pricing`);
            setIsSubscribingId(null);
            isProcessingRef.current = false;
            return;
        }

        try {
            // Step 1: Call create-order FIRST validate session securely
            const response = await fetch('/api/payment/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ planId: plan._id })
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                alert(data.error || 'Failed to create order');
                setIsSubscribingId(null);
                isProcessingRef.current = false;
                return;
            }

            // Load razorpay dynamically ONLY if order creation was successful!
            const isLoaded = await loadRazorpay();
            if (!isLoaded) {
                alert("Payment gateway failed to load. Please check your connection.");
                setIsSubscribingId(null);
                isProcessingRef.current = false;
                return;
            }

            // Step 2: Open Razorpay popup
            const options = {
                key: data.razorpayKeyId,
                amount: data.amount,
                currency: data.currency,
                name: process.env.NEXT_PUBLIC_RAZORPAY_BRAND_NAME,
                description: "Premium Subscription",
                order_id: data.orderId,
                handler: async function (response) {
                    try {
                        const verifyRes = await fetch('/api/payment/verify', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_signature: response.razorpay_signature,
                                planId: plan._id
                            })
                        });

                        const verifyData = await verifyRes.json();

                        if (verifyData.success) {
                            trackEvent('payment_success', 'subscription_funnel', plan.name, { value: plan.price, currency: 'INR' });
                            alert("Subscription successful!");
                            router.push('/dashboard/subscription');
                        } else {
                            setIsSubscribingId(null);
                            trackEvent('payment_failed', 'subscription_funnel', plan.name, { error: verifyData.error || "Verification Failed" });
                            alert(verifyData.error || "Payment verification failed");
                        }
                    } catch (error) {
                        console.error(error);
                        setIsSubscribingId(null);
                        isProcessingRef.current = false;
                        alert("An error occurred while verifying the payment");
                    }
                },
                prefill: {
                    name: session?.user?.name || "User",
                    email: session?.user?.email || ""
                },
                theme: {
                    color: "#0F766E" // teal-700
                },
                modal: {
                    ondismiss: function() {
                        setIsSubscribingId(null);
                        isProcessingRef.current = false;
                    }
                }
            };

            const rzp = new window.Razorpay(options);
            
            rzp.on('payment.failed', function (response) {
                setIsSubscribingId(null);
                isProcessingRef.current = false;
                trackEvent('payment_failed', 'subscription_funnel', plan.name, { error: response.error.description });
                alert(`Payment Failed: ${response.error.description}`);
            });

            trackEvent('payment_started', 'subscription_funnel', plan.name, { order_id: data.orderId });
            rzp.open();

        } catch (error) {
            console.error(error);
            setIsSubscribingId(null);
            isProcessingRef.current = false;
            alert("Checkout initialization failed. Please try again.");
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-16 px-4 pb-22 md:pb-0  sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight sm:text-5xl">Simple, transparent pricing</h1>
                <p className="text-xl text-gray-600">Unlock your true potential and access all premium content directly. No hidden fees.</p>
            </div>

            <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-3 md:grid-cols-2 justify-center items-stretch">
                {plans.length === 0 ? (
                    <div className="col-span-full text-center text-gray-400 font-bold">No active plans available right now.</div>
                ) : plans.map((plan, index) => {
                    // Logic for recommended/popular plan UX: Pick the second plan if there are multiple
                    const isRecommended = plans.length > 1 && index === 1; 

                    return (
                        <div key={plan._id} className={`relative bg-white rounded-3xl p-8 flex flex-col justify-between transition-transform duration-300 transform hover:scale-105 ${isRecommended ? 'border-2 border-teal-500 shadow-2xl shadow-teal-500/20' : 'border border-gray-200 shadow-lg'}`}>
                            {isRecommended && (
                                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-4">
                                    <span className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white text-xs font-black uppercase tracking-widest py-1.5 px-4 rounded-full shadow-lg flex items-center gap-1.5">
                                        <FaCrown /> Most Popular
                                    </span>
                                </div>
                            )}

                            <div>
                                <h3 className={`text-2xl font-black mb-2 ${isRecommended ? 'text-teal-600' : 'text-gray-900'}`}>{plan.name}</h3>
                                <p className="text-gray-500 text-sm mb-6 h-10">{plan.description}</p>
                                
                                <div className="flex items-baseline mb-6">
                                    <span className="text-5xl font-black text-gray-900">₹{plan.price}</span>
                                    <span className="text-gray-500 ml-2 font-medium">/ {plan.durationDays} Days</span>
                                </div>

                                {isRecommended && (
                                    <div className="mb-6 bg-teal-50 text-teal-700 text-sm font-bold px-3 py-1.5 rounded-lg inline-block border border-teal-100">
                                        Save instantly on extended access!
                                    </div>
                                )}

                                <ul className="space-y-4 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start">
                                            <div className="flex-shrink-0 w-5 h-5 rounded-full bg-teal-100 flex items-center justify-center mt-0.5">
                                                <FaCheck className="text-teal-600 text-[10px]" />
                                            </div>
                                            <span className="ml-3 text-gray-600 font-medium">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button 
                                onClick={() => handleSubscribeClick(plan)}
                                disabled={isSubscribingId !== null}
                                className={`w-full py-4 rounded-xl font-bold uppercase tracking-wider text-sm transition-all shadow-md ${isSubscribingId !== null ? 'opacity-70 cursor-not-allowed text-gray-700 bg-gray-200' : isRecommended ? 'bg-teal-600 text-white hover:bg-teal-700 shadow-teal-600/30 active:scale-95' : 'bg-gray-100 text-gray-900 hover:bg-gray-200 active:scale-95'}`}
                            >
                                {isSubscribingId === plan._id ? 'Processing...' : 'Subscribe Now'}
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
