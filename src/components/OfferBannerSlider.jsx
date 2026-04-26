"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function OfferBannerSlider() {
  const slides = [
    {
      id: 1,
      image: "/offers/offer1.png",
      link: "/pricing",
    },
    {
      id: 2,
      image: "/offers/offer2.png",
      link: "/mock-tests",
    },
    {
      id: 3,
      image: "/offers/offer3.png",
      link: "/exams",
    },
  ];

  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === slides.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  // Next slide
  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  // Previous slide
  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  return (
    <div className="relative w-full mt-3.5 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* Slider container */}
      <div className="relative overflow-hidden rounded-2xl shadow-lg">

        {slides.map((slide, index) => (
          <Link
            key={slide.id}
            href={slide.link}
            className={`absolute w-full h-full transition-opacity duration-700 ${
              index === current
                ? "opacity-100 relative"
                : "opacity-0"
            }`}
          >
            <div className="relative w-full h-[100px] sm:h-[180px] md:h-[240px] lg:h-[200px]">

              <Image
                src={slide.image}
                alt="Topperzy Offer Banner"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 100vw, (max-width: 1024px) 100vw, 1280px"
                className="object-contain sm:object-cover rounded-2xl "
              />

            </div>
          </Link>
        ))}

        {/* Left arrow */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md rounded-full p-2 transition"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Right arrow */}
        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-md rounded-full p-2 transition"
        >
          <ChevronRight size={20} />
        </button>

      </div>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`cursor-pointer w-2.5 h-2.5 rounded-full ${
              current === index
                ? "bg-teal-600"
                : "bg-gray-300"
            }`}
          />
        ))}
      </div>

    </div>
  );
}