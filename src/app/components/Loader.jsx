"use client";
import React from "react";
import { motion } from "framer-motion";

const Loader = () => {
  return (
    <motion.div
      initial={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center w-screen h-screen overflow-hidden touch-none bg-[#1a110b]">
      {/* Warm ambient fairy-light halo behind the sleeping cat */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [0.96, 1.06, 0.96] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-64 h-64 rounded-full bg-amber-500/15 blur-3xl pointer-events-none"
      />

      <div className="relative flex flex-col items-center">
        {/* Floating pixel Zzz and purr heart indicators */}
        <div className="relative w-52 sm:w-64 h-10 pointer-events-none select-none">
          <motion.span
            animate={{
              opacity: [0, 1, 0],
              y: [8, -8, -16],
              x: [0, 4, 8],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0 }}
            className="absolute left-12 bottom-0 font-title text-sm sm:text-base text-[#ffdd8a] tracking-wider">
            z
          </motion.span>
          <motion.span
            animate={{
              opacity: [0, 1, 0],
              y: [10, -10, -20],
              x: [0, 5, 10],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut", delay: 0.7 }}
            className="absolute left-16 bottom-1 font-title text-base sm:text-lg text-[#f6c46c] tracking-wider">
            Z
          </motion.span>
          <motion.span
            animate={{
              opacity: [0, 1, 0],
              y: [6, -12, -22],
              scale: [0.9, 1.1, 0.95],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut", delay: 0.35 }}
            className="absolute right-10 bottom-0 font-title text-xs sm:text-sm text-[#e07a3d] flex items-center gap-1">
            <span>purr</span>
            <span className="text-[#ffdd8a]">♥</span>
          </motion.span>
        </div>

        {/* Pixel-art sleeping & breathing ginger cat */}
        <div className="relative flex items-center justify-center">
          {/* Left purr sound ripple */}
          <motion.svg
            width="16"
            height="24"
            viewBox="0 0 6 10"
            shapeRendering="crispEdges"
            aria-hidden="true"
            animate={{ opacity: [0.15, 0.85, 0.15], x: [0, -2, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
            className="w-3.5 h-6 mr-1 opacity-75">
            <rect x="4" y="2" width="1" height="1" fill="#ffdd8a" />
            <rect x="3" y="3" width="1" height="4" fill="#ffdd8a" />
            <rect x="4" y="7" width="1" height="1" fill="#ffdd8a" />
            <rect x="1" y="3" width="1" height="4" fill="#e07a3d" />
          </motion.svg>

          <svg
            width="192"
            height="120"
            viewBox="0 0 32 20"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Sleeping and purring pixel ginger cat"
            className="w-44 h-28 sm:w-56 sm:h-36 drop-shadow-[0_10px_20px_rgba(0,0,0,0.55)]">
            {/* Cozy wooden surface / desk mat */}
            <rect x="2" y="16" width="28" height="2" fill="#5d3622" />
            <rect x="3" y="16" width="26" height="1" fill="#7c4a2d" />
            <rect x="4" y="15" width="24" height="1" fill="#3d2316" />

            {/* Breathing torso & back (expands and rises gently) */}
            <motion.g
              style={{ transformOrigin: "18px 15px" }}
              animate={{
                scaleY: [1, 1.075, 1],
                y: [0, -0.55, 0],
                x: [0, 0.12, -0.12, 0],
              }}
              transition={{
                scaleY: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 0.32, repeat: Infinity, ease: "linear" },
              }}>
              {/* Warm sunlit top edge */}
              <rect x="14" y="6" width="9" height="1" fill="#f6ad55" />
              {/* Main curled ginger back */}
              <rect x="13" y="7" width="11" height="6" fill="#e07a3d" />
              <rect x="12" y="8" width="13" height="5" fill="#e07a3d" />
              {/* Darker tabby stripes */}
              <rect x="16" y="7" width="2" height="3" fill="#b85622" />
              <rect x="17" y="10" width="1" height="1" fill="#b85622" />
              <rect x="20" y="7" width="2" height="3" fill="#b85622" />
              <rect x="21" y="10" width="1" height="1" fill="#b85622" />
              <rect x="23" y="8" width="1" height="3" fill="#b85622" />
              {/* Cream belly/flank */}
              <rect x="13" y="13" width="10" height="2" fill="#faf3e6" />
              <rect x="14" y="14" width="8" height="1" fill="#e6d5c3" />
            </motion.g>

            {/* Curled tail with gentle purr sway */}
            <motion.g
              style={{ transformOrigin: "24px 13px" }}
              animate={{
                y: [0, -0.35, 0],
                rotate: [0, 1.8, 0],
              }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.2,
              }}>
              <rect x="24" y="10" width="2" height="3" fill="#e07a3d" />
              <rect x="25" y="11" width="3" height="3" fill="#e07a3d" />
              <rect x="24" y="13" width="4" height="2" fill="#b85622" />
              <rect x="21" y="14" width="4" height="1" fill="#faf3e6" />
              <rect x="22" y="13" width="3" height="1" fill="#faf3e6" />
            </motion.g>

            {/* Sleeping head (subtle breathing bob & purr tremor) */}
            <motion.g
              animate={{
                y: [0, -0.25, 0],
                x: [0, 0.08, -0.08, 0],
              }}
              transition={{
                y: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 0.32, repeat: Infinity, ease: "linear" },
              }}>
              {/* Ears */}
              <rect x="5" y="5" width="2" height="2" fill="#e07a3d" />
              <rect x="6" y="6" width="1" height="1" fill="#e89282" />
              <rect x="11" y="5" width="2" height="2" fill="#e07a3d" />
              <rect x="11" y="6" width="1" height="1" fill="#e89282" />
              {/* Crown & ginger forehead */}
              <rect x="6" y="7" width="7" height="3" fill="#e07a3d" />
              <rect x="5" y="8" width="9" height="3" fill="#e07a3d" />
              {/* Forehead tabby markings */}
              <rect x="8" y="7" width="1" height="2" fill="#b85622" />
              <rect x="10" y="7" width="1" height="2" fill="#b85622" />
              {/* Cream cheeks & muzzle */}
              <rect x="6" y="10" width="7" height="4" fill="#faf3e6" />
              <rect x="5" y="11" width="9" height="2" fill="#faf3e6" />
              {/* Peaceful closed eyes */}
              <rect x="6" y="10" width="2" height="1" fill="#3a2012" />
              <rect x="10" y="10" width="2" height="1" fill="#3a2012" />
              {/* Tiny pink nose & rosy cheeks */}
              <rect x="9" y="11" width="1" height="1" fill="#e89282" />
              <rect x="6" y="12" width="1" height="1" fill="#f2a89b" />
              <rect x="12" y="12" width="1" height="1" fill="#f2a89b" />
              {/* Tucked front paws */}
              <rect x="5" y="14" width="7" height="1" fill="#faf3e6" />
              <rect x="6" y="14" width="1" height="1" fill="#e6d5c3" />
              <rect x="10" y="14" width="1" height="1" fill="#e6d5c3" />
            </motion.g>
          </svg>

          {/* Right purr sound ripple */}
          <motion.svg
            width="16"
            height="24"
            viewBox="0 0 6 10"
            shapeRendering="crispEdges"
            aria-hidden="true"
            animate={{ opacity: [0.15, 0.85, 0.15], x: [0, 2, 0] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            className="w-3.5 h-6 ml-1 opacity-75">
            <rect x="1" y="2" width="1" height="1" fill="#ffdd8a" />
            <rect x="2" y="3" width="1" height="4" fill="#ffdd8a" />
            <rect x="1" y="7" width="1" height="1" fill="#ffdd8a" />
            <rect x="4" y="3" width="1" height="4" fill="#e07a3d" />
          </motion.svg>
        </div>
      </div>

      <motion.span
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: [0.55, 1, 0.55], y: 0 }}
        transition={{
          opacity: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 0.5, ease: "easeOut" },
        }}
        className="pt-4 text-base sm:text-xl text-[#faf3e6] font-title tracking-wider text-center px-4">
        Вітаю | Hello | Cześć | Guten tag
      </motion.span>
    </motion.div>
  );
};

export default Loader;
