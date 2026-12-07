"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { FaArrowRight, FaCheckCircle } from "react-icons/fa";

const SLIDES_DATA = [
  {
    image:
      "https://res.cloudinary.com/dvu9vmcqd/image/upload/v1785861846/1_nvvh85.jpg",
    alt: "Al-Barbari Goat Farming Lahore - Healthy Barbari Goats",
    subheading: "Welcome To Al-Barbari Goat Farming",
    titlePrimary: "Pakistan's Trusted",
    titleSecondary: "Goat Farm",
    description:
      "Delivering live goats directly to your doorstep in Lahore. We specialize in healthy Bakras for Aqeeqah and Sadqah.",
    features: [] as string[],
  },
  {
    image:
      "https://res.cloudinary.com/dvu9vmcqd/image/upload/v1785861849/3_ncvziy.jpg",
    alt: "Premium Meat and Milk Goat Breeds at Al-Barbari Farm",
    subheading: "High Quality Breeds",
    titlePrimary: "Premium Meat",
    titleSecondary: "& Milk",
    description:
      "We provide premium goats suitable for both meat and milk production.",
    features: [
      "Healthy & disease-free breeds",
      "Best for meat quality and milk yield",
      "Available in Male & Female",
    ],
  },
  {
    image:
      "https://res.cloudinary.com/dvu9vmcqd/image/upload/v1785861893/2_zcwvuh.jpg",
    alt: "100% Certified and Vaccinated Livestock in Lahore",
    subheading: "100% Certified Livestock",
    titlePrimary: "Safe & Healthy",
    titleSecondary: "Goats",
    description:
      "Only fully vaccinated and medically examined goats are available at our farm. Your trust is our priority.",
    features: [] as string[],
  },
];

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === SLIDES_DATA.length - 1 ? 0 : prev + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] min-h-[650px] max-h-[900px] mt-20 flex items-center overflow-hidden font-sans pt-24 pb-20">
      {SLIDES_DATA.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transform-gpu will-change-[transform,opacity] transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${
            currentSlide === index
              ? "opacity-100 translate-x-0 scale-100 z-0"
              : "opacity-0 translate-x-12 scale-105 -z-10"
          }`}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            loading={index === 0 ? "eager" : "lazy"}
            sizes="100vw"
            quality={80}
            className="object-cover object-center"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-b md:bg-gradient-to-r from-[#050d08] via-[#0a1a0f]/80 to-transparent opacity-90 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />

      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-5 md:px-12 lg:px-24">
        <div className="max-w-[800px] flex flex-col">
          <div className="relative min-h-[420px] sm:min-h-[340px] md:min-h-[360px] w-full">
            {SLIDES_DATA.map((slide, index) => {
              const isActive = currentSlide === index;
              return (
                <div
                  key={index}
                  className={`absolute inset-0 transform-gpu will-change-[transform,opacity] transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                    isActive
                      ? "opacity-100 translate-y-0 pointer-events-auto z-20"
                      : "opacity-0 translate-y-8 pointer-events-none z-10"
                  }`}
                >
                  <div className="mb-4 md:mb-6 inline-flex flex-col">
                    <span className="text-white/90 text-sm md:text-[18px] font-bold tracking-[0.2em] uppercase drop-shadow-md">
                      {slide.subheading}
                    </span>
                    <div className="h-[3px] w-16 md:w-24 bg-[#ffc222] mt-3 rounded-full" />
                  </div>

                  {index === 0 ? (
                    <h1 className="text-white font-extrabold leading-[1.1] text-4xl sm:text-6xl md:text-[75px] tracking-tight mb-5 drop-shadow-lg">
                      {slide.titlePrimary} <br className="hidden sm:block" />
                      <span className="text-[#ffc222] font-serif italic pr-4">
                        {slide.titleSecondary}
                      </span>
                    </h1>
                  ) : (
                    <h2 className="text-white font-extrabold leading-[1.1] text-4xl sm:text-6xl md:text-[75px] tracking-tight mb-5 drop-shadow-lg">
                      {slide.titlePrimary} <br className="hidden sm:block" />
                      <span className="text-[#ffc222] font-serif italic pr-4">
                        {slide.titleSecondary}
                      </span>
                    </h2>
                  )}

                  <p className="text-gray-200 text-base md:text-lg max-w-[600px] mb-6 leading-relaxed drop-shadow-md font-medium">
                    {slide.description}
                  </p>

                  {slide.features.length > 0 && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-4 mt-2">
                      {slide.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center text-white/95 text-sm md:text-[15px] font-medium"
                        >
                          <FaCheckCircle className="text-[#ffc222] mr-3 shrink-0 text-lg shadow-sm" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 md:mt-10 relative z-30">
            <a
              href="https://api.whatsapp.com/send/?phone=923280425087&text=I+need+Bakra.&type=phone_number&app_absent=0"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 md:gap-6 bg-[#12823b] backdrop-blur-md border border-[#12823b] rounded-full pl-7 md:pl-9 pr-2 py-2 hover:bg-[#1a5a1f] hover:shadow-[0_8px_25px_rgba(18,130,59,0.4)] transition-all duration-150 ease-out w-fit transform-gpu"
            >
              <span className="text-white font-bold text-[15px] md:text-[17px] tracking-wide">
                Order Online Now
              </span>
              <div className="w-[40px] h-[40px] md:w-[50px] md:h-[50px] rounded-full bg-[#ffc222] flex items-center justify-center transition-transform duration-150 ease-out shrink-0">
                <FaArrowRight className="text-[#0a1a0f] text-sm md:text-lg transition-transform duration-150 ease-out group-hover:-translate-y-[4px] group-hover:translate-x-[4px] group-hover:-rotate-45" />
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 flex flex-col gap-3 md:gap-4 z-30">
        {SLIDES_DATA.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transform-gpu transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full ${
              currentSlide === idx
                ? "w-[8px] h-[32px] md:w-[10px] md:h-[40px] bg-[#ffc222] shadow-[0_0_12px_rgba(255,194,34,0.6)]"
                : "w-[8px] h-[8px] md:w-[10px] md:h-[10px] bg-white/40 hover:bg-white/90 hover:scale-110"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
