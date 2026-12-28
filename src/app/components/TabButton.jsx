import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const variants = {
  default: { width: 0 },
  active: { width: "calc(100% - 0.75rem)" },
};

const TabButton = ({ active, selectTab, children, icon }) => {
  const buttonClasses = active ? "text-[#faf3e6]" : "text-[#b89c82] hover:text-[#e8d7c5]";

  return (
    <button
      aria-pressed={active}
      onClick={selectTab}
      className="flex flex-col items-center px-1 min-[390px]:px-3 sm:px-4 py-2 group focus-visible:ring-2 focus-visible:ring-[#f6c46c]">
      <div className="flex items-center space-x-2">
        <span className={`text-base min-[360px]:text-lg sm:text-2xl lg:text-3xl font-semibold transition-colors duration-200 ${buttonClasses}`}>
          {children}
        </span>
        {icon && <Image src={icon} alt="" className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />}
      </div>
      <motion.div
        initial="default"
        animate={active ? "active" : "default"}
        variants={variants}
        transition={{ duration: 0.3 }}
        className="h-1 mt-2 bg-gradient-to-r from-[#e07a3d] to-[#f6c46c] rounded-full"
      />
    </button>
  );
};

export default TabButton;
