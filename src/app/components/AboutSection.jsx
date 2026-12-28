"use client";
import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
  });

  const containerVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 1 } },
  };

  return (
    <section className="text-white py-8 sm:py-16" id="about">
      <div
        ref={ref}
        className={`grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center ${
          inView ? "opacity-100" : "opacity-0"
        } transition-opacity duration-700`}>
        <motion.div
          className="flex justify-center items-center order-2 md:order-1"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}>
          <div className="relative aspect-square w-full max-w-[15rem] sm:max-w-[18rem] lg:max-w-[22rem] rounded-2xl overflow-hidden border-4 border-[#7c4a2d] ring-2 ring-[#f6c46c]/30 shadow-xl shadow-black/50 bg-[#2a1911]">
            <Image
              className="object-contain p-2"
              src="/assets/aistudio/about-image_4dc37e9e.png"
              alt="About Oleksandra"
              fill
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 288px, 350px"
              loading="lazy"
            />
          </div>
        </motion.div>
        <motion.div
          className="flex flex-col text-center md:text-left order-1 md:order-2"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}>
          <h2 className="mb-3 md:mb-4 text-3xl sm:text-4xl md:text-3xl lg:text-5xl font-bold font-title text-transparent bg-clip-text bg-gradient-to-r from-[#ffdd8a] via-[#f6ad55] to-[#e07a3d]">
            About Me
          </h2>
          <p className="text-[#f3e6d8] text-base sm:text-lg md:text-[15px] lg:text-lg leading-relaxed font-title">
            I’m an ambitious frontend developer transitioning from medicine to IT, applying key skills like meticulous attention to detail, strong problem-solving capabilities, and rapid learning.
          </p>
          <p className="text-[#d6c1ab] text-sm sm:text-base md:text-sm lg:text-base mt-3 lg:mt-4 leading-relaxed font-title">
            I create clean, maintainable code with modern technologies like React, Next.js, and Tailwind CSS. I am enthusiastic about continuous growth and confident in becoming a valuable, proactive asset to your team and project&apos;s success.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
