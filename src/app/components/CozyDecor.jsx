"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const FairyLights = () => {
  const bulbs = [
    { x: 4, y: 12, delay: 0 },
    { x: 11, y: 20, delay: 0.4 },
    { x: 18, y: 15, delay: 0.8 },
    { x: 25, y: 11, delay: 0.2 },
    { x: 33, y: 21, delay: 1.1 },
    { x: 41, y: 16, delay: 0.6 },
    { x: 49, y: 11, delay: 0.3 },
    { x: 57, y: 20, delay: 0.9 },
    { x: 65, y: 15, delay: 0.5 },
    { x: 73, y: 11, delay: 1.2 },
    { x: 81, y: 21, delay: 0.1 },
    { x: 89, y: 16, delay: 0.7 },
    { x: 96, y: 12, delay: 1.0 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden select-none -mt-1 mb-1">
      <div className="relative mx-auto max-w-7xl h-8 sm:h-10">
        <svg
          viewBox="0 0 100 28"
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible">
          <path
            d="M 0 6 Q 12.5 26 25 8 Q 37.5 26 50 8 Q 62.5 26 75 8 Q 87.5 26 100 6"
            fill="none"
            stroke="#5d3622"
            strokeWidth="0.45"
          />
        </svg>
        {bulbs.map((bulb, idx) => (
          <motion.span
            key={idx}
            style={{ left: `${bulb.x}%`, top: `${bulb.y}px` }}
            animate={{
              opacity: [0.65, 1, 0.7, 0.95, 0.65],
              scale: [0.95, 1.12, 0.98, 1.08, 0.95],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: bulb.delay,
              ease: "easeInOut",
            }}
            className="absolute -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-[2px] bg-[#ffdd8a] shadow-[0_0_12px_3px_rgba(246,196,108,0.65)] border border-[#e07a3d]/40"
          />
        ))}
      </div>
    </div>
  );
};

export const HangingPixelPlant = ({ className = "" }) => (
  <motion.div
    aria-hidden="true"
    animate={{ rotate: [-1.5, 1.5, -1.5] }}
    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    style={{ transformOrigin: "top center" }}
    className={`pointer-events-none select-none ${className}`}>
    <svg
      width="72"
      height="104"
      viewBox="0 0 18 26"
      shapeRendering="crispEdges"
      className="w-14 h-20 sm:w-16 sm:h-24 drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]">
      {/* Hanging cords */}
      <rect x="8" y="0" width="2" height="2" fill="#8b5a3c" />
      <rect x="7" y="2" width="1" height="2" fill="#a6724c" />
      <rect x="10" y="2" width="1" height="2" fill="#a6724c" />
      <rect x="6" y="4" width="1" height="3" fill="#a6724c" />
      <rect x="11" y="4" width="1" height="3" fill="#a6724c" />
      {/* Terracotta pot */}
      <rect x="5" y="7" width="8" height="2" fill="#c86b3c" />
      <rect x="6" y="9" width="6" height="3" fill="#a8522b" />
      <rect x="7" y="12" width="4" height="1" fill="#873e1f" />
      {/* Foliage crown */}
      <rect x="4" y="6" width="10" height="2" fill="#4f8249" />
      <rect x="6" y="4" width="6" height="2" fill="#73a86b" />
      <rect x="3" y="8" width="3" height="2" fill="#73a86b" />
      <rect x="12" y="8" width="3" height="2" fill="#5b9154" />
      {/* Trailing vines */}
      <rect x="3" y="10" width="2" height="3" fill="#5b9154" />
      <rect x="2" y="13" width="2" height="3" fill="#73a86b" />
      <rect x="3" y="16" width="2" height="2" fill="#4f8249" />
      <rect x="2" y="18" width="1" height="2" fill="#73a86b" />

      <rect x="8" y="11" width="2" height="3" fill="#73a86b" />
      <rect x="7" y="14" width="2" height="3" fill="#5b9154" />
      <rect x="8" y="17" width="2" height="3" fill="#73a86b" />
      <rect x="9" y="20" width="1" height="2" fill="#4f8249" />

      <rect x="13" y="10" width="2" height="3" fill="#4f8249" />
      <rect x="14" y="13" width="2" height="3" fill="#73a86b" />
      <rect x="13" y="16" width="2" height="3" fill="#5b9154" />
      <rect x="14" y="19" width="1" height="2" fill="#73a86b" />
    </svg>
  </motion.div>
);

export const CozyCatCompanion = () => {
  const [purring, setPurring] = useState(false);

  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const handlePet = () => {
    clearTimeout(timer.current);
    setPurring(true);
    timer.current = setTimeout(() => setPurring(false), 2400);
  };

  return (
    <button
      type="button"
      onClick={handlePet}
      aria-label="Pet the sleeping ginger cat"
      title="Pet the cat"
      className="group relative inline-flex items-center justify-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#2a1911]/85 border border-amber-700/40 hover:border-[#f6c46c]/70 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c46c] cursor-pointer">
      <AnimatePresence>
        {purring ? (
          <motion.span
            key="purr"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: -14 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute -top-3 right-3 text-xs font-title text-[#ffdd8a] pointer-events-none">
            Purr ♥
          </motion.span>
        ) : (
          <motion.span
            key="zzz"
            animate={{ opacity: [0.4, 0.9, 0.4], y: [0, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-2.5 right-3 text-[11px] font-title text-[#d6c1ab] pointer-events-none">
            Zzz
          </motion.span>
        )}
      </AnimatePresence>
      <svg
        width="44"
        height="28"
        viewBox="0 0 22 14"
        shapeRendering="crispEdges"
        className="w-11 h-7 shrink-0 group-hover:scale-105 transition-transform">
        {/* Ginger sleeping cat body */}
        <rect x="4" y="4" width="12" height="7" fill="#e07a3d" />
        <rect x="6" y="3" width="8" height="2" fill="#e07a3d" />
        {/* Warm stripes */}
        <rect x="8" y="3" width="2" height="2" fill="#b85622" />
        <rect x="12" y="4" width="2" height="2" fill="#b85622" />
        {/* Ears */}
        <rect x="4" y="2" width="2" height="2" fill="#e07a3d" />
        <rect x="8" y="2" width="2" height="2" fill="#e07a3d" />
        {/* White paws & belly */}
        <rect x="5" y="9" width="9" height="2" fill="#faf3e6" />
        <rect x="4" y="6" width="5" height="3" fill="#faf3e6" />
        {/* Closed peaceful eyes */}
        <rect x="5" y="6" width="1" height="1" fill="#3a2012" />
        <rect x="7" y="6" width="1" height="1" fill="#3a2012" />
        {/* Tiny pink nose */}
        <rect x="6" y="7" width="1" height="1" fill="#e89282" />
        {/* Curled tail */}
        <rect x="16" y="7" width="3" height="2" fill="#e07a3d" />
        <rect x="17" y="9" width="3" height="2" fill="#faf3e6" />
      </svg>
      <span className="text-xs font-title text-[#d6c1ab] group-hover:text-[#faf3e6] transition-colors whitespace-nowrap">
        {purring ? "Happy coder cat" : "Cozy desk buddy"}
      </span>
    </button>
  );
};

export const SteamingCoffeeCup = () => {
  const [steamBoost, setSteamBoost] = useState(false);

  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSip = () => {
    clearTimeout(timer.current);
    setSteamBoost(true);
    timer.current = setTimeout(() => setSteamBoost(false), 1200);
  };

  return (
    <button
      type="button"
      onClick={handleSip}
      aria-label="Fresh coffee steam"
      title="Warm coffee"
      className="group inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-[#2a1911]/85 border border-amber-700/40 hover:border-[#f6c46c]/70 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c46c] cursor-pointer">
      <div className="relative w-7 h-7 flex items-end justify-center">
        <motion.svg
          width="28"
          height="28"
          viewBox="0 0 14 14"
          shapeRendering="crispEdges"
          className="w-7 h-7">
          {/* Animated steam */}
          <motion.g
            animate={{
              y: steamBoost ? [-1, -4, -1] : [0, -2, 0],
              opacity: steamBoost ? [0.6, 1, 0.6] : [0.35, 0.8, 0.35],
            }}
            transition={{ duration: steamBoost ? 0.6 : 2.2, repeat: Infinity, ease: "easeInOut" }}>
            <rect x="4" y="1" width="1" height="2" fill="#faf3e6" />
            <rect x="7" y="0" width="1" height="3" fill="#ffdd8a" />
            <rect x="5" y="3" width="1" height="1" fill="#d6c1ab" />
          </motion.g>
          {/* Coffee liquid top */}
          <rect x="3" y="5" width="6" height="1" fill="#4f2916" />
          {/* Cream mug */}
          <rect x="2" y="6" width="8" height="5" fill="#faf3e6" />
          <rect x="3" y="11" width="6" height="1" fill="#e2d1bc" />
          {/* Handle */}
          <rect x="10" y="7" width="2" height="1" fill="#faf3e6" />
          <rect x="11" y="8" width="1" height="2" fill="#faf3e6" />
          <rect x="10" y="10" width="2" height="1" fill="#e2d1bc" />
          {/* Wooden coaster */}
          <rect x="2" y="12" width="8" height="1" fill="#8b4d2b" />
        </motion.svg>
      </div>
      <span className="text-xs font-title text-[#d6c1ab] group-hover:text-[#faf3e6] transition-colors whitespace-nowrap">
        {steamBoost ? "Fresh brew!" : "Coffee & Code"}
      </span>
    </button>
  );
};

export const WoodenShelfDivider = () => (
  <div aria-hidden="true" className="my-4 sm:my-6 flex items-center justify-center gap-4 select-none">
    <div className="h-[2px] flex-1 bg-gradient-to-r from-transparent via-[#7c4a2d]/70 to-[#a6633c]/80" />
    <svg
      width="32"
      height="20"
      viewBox="0 0 16 10"
      shapeRendering="crispEdges"
      className="w-8 h-5 shrink-0 opacity-90">
      {/* Tiny shelf succulent */}
      <rect x="6" y="2" width="4" height="2" fill="#73a86b" />
      <rect x="5" y="3" width="1" height="2" fill="#5b9154" />
      <rect x="10" y="3" width="1" height="2" fill="#5b9154" />
      <rect x="6" y="4" width="4" height="3" fill="#c86b3c" />
      <rect x="2" y="7" width="12" height="2" fill="#7c4a2d" />
      <rect x="3" y="9" width="2" height="1" fill="#5d3622" />
      <rect x="11" y="9" width="2" height="1" fill="#5d3622" />
    </svg>
    <div className="h-[2px] flex-1 bg-gradient-to-l from-transparent via-[#7c4a2d]/70 to-[#a6633c]/80" />
  </div>
);
