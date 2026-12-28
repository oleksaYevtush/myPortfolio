"use client";
import React from "react";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { HangingPixelPlant, CozyCatCompanion, SteamingCoffeeCup } from "./CozyDecor";

const HeroSection = () => {
  const reducedMotion = useReducedMotion();
  return (
    <section className="py-6 sm:py-10 md:py-14 lg:py-16 relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          <h1 className="mb-4 min-h-[2lh] text-[clamp(1.875rem,7.5vw,3.75rem)] lg:text-[clamp(3.5rem,5.85vw,4.5rem)] font-bold text-[#faf3e6] leading-tight">
            <span className="text-transparent font-title bg-clip-text bg-gradient-to-r from-[#ffdd8a] via-[#f6ad55] to-[#e07a3d]">
              Hello, I&apos;m{" "}
            </span>
            <br />
            {reducedMotion ? (
              <span className="font-title text-[#f6c46c]">&gt;_Oleksandra</span>
            ) : <TypeAnimation
              sequence={[
                ">_Oleksandra",
                1000,
                ">_Frontend",
                1000,
                ">_Developer",
                1000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-title text-[#f6c46c]" />}
          </h1>
          <p className="text-[#e6d5c3] text-base sm:text-lg mb-6 max-w-xl font-title">
            Junior Frontend Developer transitioning into tech from healthcare, bringing a problem-solving mindset and a growing set of skills in React, JavaScript, and responsive design
          </p>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto justify-center lg:justify-start">
            <Link
              href="#certificate"
              className="z-10 inline-block px-1 py-1 text-[#faf3e6] transition-all duration-300 rounded-full bg-gradient-to-br from-[#e07a3d] to-[#f6c46c] hover:shadow-lg hover:shadow-amber-500/25">
              <span className="font-title block bg-[#1a110b] hover:bg-transparent hover:text-[#1a110b] rounded-full px-6 py-2.5 transition-colors duration-300 text-center font-medium">
                Certificates
              </span>
            </Link>
            <a
              href="/assets/aistudio/CV_Frontend_Yevtushenko_O_8ff90942.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="z-10 inline-block px-1 py-1 text-[#f3e6d8] rounded-full bg-gradient-to-br from-[#73a86b] to-[#f6c46c] hover:shadow-lg hover:shadow-orange-500/25">
              <span className="font-title block bg-[#1a110b] hover:bg-transparent hover:text-[#1a110b] rounded-full px-6 py-2.5 transition-colors duration-300 text-center font-medium">
                View CV
              </span>
            </a>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 lg:col-span-5 flex flex-col justify-center items-center gap-4">
          <HangingPixelPlant className="hidden sm:block absolute -top-8 right-2 lg:right-0 z-20" />
          <div className="relative aspect-square w-full max-w-[14rem] sm:max-w-[18rem] lg:max-w-sm rounded-full overflow-hidden p-1.5 bg-gradient-to-tr from-[#e07a3d] via-[#f6c46c] to-[#73a86b] shadow-2xl shadow-amber-950/60">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#1a110b] relative">
              <Image
                src="/assets/aistudio/Gemini_Generated_Image_ru72yjru72yjru72_e0a2f510.jpeg"
                alt="Oleksandra Yevtusenko - Frontend Developer"
                fill
                sizes="(max-width: 640px) 224px, (max-width: 1024px) 288px, 384px"
                className="object-cover object-center rounded-full"
                priority
              />
            </div>
          </div>
          <div className="flex flex-col min-[420px]:flex-row lg:max-xl:flex-col items-stretch justify-center gap-3">
            <CozyCatCompanion />
            <SteamingCoffeeCup />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
