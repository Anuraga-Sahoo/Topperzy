"use client";

import { useEffect, useState } from "react";
import { Crown} from "lucide-react";
import Link from "next/link";


const messages = [
    "Limited Launch Offer — Save 50% Today 🚀",
  "Unlock Premium Mock Tests with Analytics",
  "Get All Chapter-wise Practice + PYQs Access",
  "Boost Rank Faster with Smart Performance Insights"
];

export default function TopperzyProBanner() {

  const [index, setIndex] = useState(0);

  useEffect(() => {

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 2000);

    return () => clearInterval(interval);

  }, []);

  return (

    <div className="w-full px-3 sm:px-5 lg:px-8 mt-3">

      <div className="
        relative
        flex
        flex-col
        sm:flex-row
        items-center
        justify-between
        gap-4
        rounded-2xl
        border
        border-amber-300/40
        bg-gradient-to-r
        from-amber-50
        via-orange-50
        to-yellow-50
        shadow-md
        hover:shadow-lg
        transition
        px-4
        sm:px-6
        lg:px-8
        py-4
        overflow-hidden
      ">

        {/* LEFT BRAND */}
        <div className="flex items-center gap-2 font-black text-lg sm:text-xl">

          <span className="text-gray-900">
            Topperzy
          </span>

          <span className="
            flex
            items-center
            gap-1
            text-amber-600
          ">
            Pro
            <Crown size={18} />
          </span>

        </div>


        {/* ROTATING TEXT */}
        <div className="
          text-sm
          sm:text-base
          md:text-lg
          font-semibold
          text-gray-700
          text-center
          transition-all
          duration-500
          animate-fadeSlide
        ">

          {messages[index]}

        </div>


        {/* CTA BUTTON */}
        <Link href="/pricing"
          className="
            whitespace-nowrap
            flex
            items-center
            gap-2
            bg-gradient-to-r
            from-amber-600
            to-orange-500
            hover:from-amber-500
            hover:to-orange-400
            text-white
            font-semibold
            px-5
            py-2.5
            rounded-full
            shadow-md
            hover:shadow-lg
            transition
          "
        >

          <Crown size={16} />

          Become Pro

        </Link>

      </div>

    </div>

  );

}