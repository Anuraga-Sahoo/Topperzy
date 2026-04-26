"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function FOMO() {
  const [timeLeft, setTimeLeft] = useState(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const storedEndTime = localStorage.getItem("offerEndTime");

    let endTime;

    if (storedEndTime) {
      endTime = parseInt(storedEndTime);
    } else {
      endTime = Date.now() + 24 * 60 * 60 * 1000;
      localStorage.setItem("offerEndTime", endTime);
    }

    const timer = setInterval(() => {
      const difference = endTime - Date.now();

      if (difference <= 0) {
        clearInterval(timer);
        setVisible(false);
        localStorage.removeItem("offerEndTime");
      } else {
        const hours = Math.floor(difference / (1000 * 60 * 60));
        const minutes = Math.floor(
          (difference % (1000 * 60 * 60)) / (1000 * 60)
        );
        const seconds = Math.floor(
          (difference % (1000 * 60)) / 1000
        );

        setTimeLeft({
          hours,
          minutes,
          seconds,
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!visible || !timeLeft) return null;

  return (
    <motion.div
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full sticky top-0 z-[999] bg-gradient-to-r from-teal-600 to-emerald-500 text-white shadow-md"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 px-4 py-2 text-center sm:text-left">

        {/* Offer Text */}
        <div className="text-xs sm:text-sm md:text-base font-semibold tracking-wide flex flex-wrap items-center justify-center sm:justify-start gap-2">

          🚀 Launch Offer: Get 50% OFF

          {/* Timer */}
          <span className="bg-white text-teal-700 px-3 py-1 rounded-full font-bold text-xs sm:text-sm shadow">
            {timeLeft.hours}h : {timeLeft.minutes}m : {timeLeft.seconds}s
          </span>

        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">

          <Link
            href="/pricing"
            className="bg-white text-teal-700 font-bold px-4 py-1.5 rounded-full text-xs sm:text-sm hover:bg-teal-50 transition shadow"
          >
            Claim Offer →
          </Link>

          <button
            onClick={() => {
              localStorage.setItem("launchOfferClosed", "true");
              setVisible(false);
            }}
            className="text-white/80 hover:text-white text-sm"
          >
            ✕
          </button>

        </div>
      </div>
    </motion.div>
  );
}