"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FaCrown,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowLeft,
  FaClock,
} from "react-icons/fa";

export default function SubscriptionPanel() {
  const router = useRouter();
  const [subData, setSubData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubscription() {
      try {
        const res = await fetch("/api/user/subscription");
        const data = await res.json();
        setSubData(data);
      } catch (error) {
        console.error("Failed to fetch subscription", error);
      } finally {
        setLoading(false);
      }
    }

    fetchSubscription();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="w-14 h-14 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const { hasSubscription, subscription } = subData || {};

  // if (hasSubscription && subscription?.status === "expired") {
  //   router.push("/pricing");
  //   return null;
  // }

  // progress calculation (visual only)
  let progress = 0;

  if (subscription) {
    const total =
      new Date(subscription.endDate) -
      new Date(subscription.startDate);

    const used =
      new Date() - new Date(subscription.startDate);

    progress = Math.min((used / total) * 100, 100);
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-8 pb-22 md:pb-0 ">

      {/* Back button */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 bg-white hover:bg-teal-50 border border-teal-100 px-5 py-2.5 rounded-xl shadow-sm transition mb-6"
      >
        <FaArrowLeft />
        Back to Dashboard
      </Link>

      {/* Page title */}
      <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mb-6">
        Manage Subscription
      </h1>

      {/* Main card */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">

        {!hasSubscription ? (
          <div className="text-center py-16 px-6">

            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center shadow-inner">
              <FaExclamationCircle className="text-4xl text-gray-300" />
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-gray-800 mb-3">
              No Active Subscription
            </h2>

            <p className="text-gray-500 max-w-md mx-auto mb-8 text-sm sm:text-base">
              Unlock unlimited mock tests, analytics insights and previous
              year paper solutions with a premium plan.
            </p>

            <Link
              href="/pricing"
              className="inline-block bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-3 rounded-xl shadow-md transition"
            >
              View Plans
            </Link>

          </div>
        ) : (
          <>
            {/* Gradient header */}
            <div className="bg-gradient-to-r from-teal-600 to-emerald-500 text-white px-6 sm:px-10 py-8">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                <div>
                  <p className="uppercase text-xs tracking-widest opacity-80">
                    Current Plan
                  </p>

                  <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-3 mt-1">
                    <FaCrown />
                    {subscription.planName}
                  </h2>
                </div>

                <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-xl backdrop-blur-sm text-sm font-semibold">
                  <FaCheckCircle />
                  Active Plan
                </div>

              </div>

              {/* Progress bar */}
              <div className="mt-6">

                <div className="flex justify-between text-xs mb-2 opacity-90">
                  <span>Subscription Usage</span>
                  <span>{subscription.remainingDays} days remaining</span>
                </div>

                <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">

                  <div
                    className="h-full bg-white rounded-full transition-all duration-700"
                    style={{ width: `${progress}%` }}
                  />

                </div>

              </div>

            </div>

            {/* Info grid */}
            <div className="p-6 sm:p-10">

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">

                {/* Start date */}
                <div className="bg-gray-50 rounded-2xl p-5 border">

                  <p className="text-xs uppercase font-bold text-gray-500 mb-1">
                    Start Date
                  </p>

                  <p className="text-lg font-black text-gray-900">
                    {new Date(
                      subscription.startDate
                    ).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>

                </div>

                {/* End date */}
                <div className="bg-gray-50 rounded-2xl p-5 border">

                  <p className="text-xs uppercase font-bold text-gray-500 mb-1">
                    End Date
                  </p>

                  <p className="text-lg font-black text-gray-900">
                    {new Date(
                      subscription.endDate
                    ).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>

                </div>

                {/* Remaining days */}
                <div className="rounded-2xl p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 shadow-inner">

                  <p className="text-xs uppercase font-bold text-blue-600 mb-1">
                    Remaining Time
                  </p>

                  <p className="text-3xl font-black text-blue-800 flex items-center gap-2">
                    <FaClock />
                    {subscription.remainingDays}
                    <span className="text-base font-semibold">
                      Days
                    </span>
                  </p>

                </div>

              </div>

              {/* CTA section */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t pt-6">

                <p className="text-gray-500 text-sm">
                  Need more time? Extend your subscription anytime.
                </p>

                <Link
                  href="/pricing"
                  className="bg-white text-teal-700 border border-teal-200 hover:bg-teal-50 font-semibold px-8 py-3 rounded-xl shadow-sm transition"
                >
                  Upgrade / Extend Plan
                </Link>

              </div>

            </div>
          </>
        )}
      </div>
    </div>
  );
}