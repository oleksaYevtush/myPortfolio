import React from "react";

const ProjectTag = ({ name, onClick, isSelected }) => {
  const buttonStyles = isSelected
    ? "text-[#faf3e6] border-[#f6c46c] bg-[#3a2216]/75"
    : "text-[#d6c1ab] border-[#6e4228] hover:border-[#f6c46c]/70 hover:text-[#faf3e6]";
  return (
    <button
      aria-pressed={isSelected}
      className={`${buttonStyles} rounded-full border-2 px-5 py-2 text-base sm:text-lg cursor-pointer transition-colors duration-200 whitespace-nowrap shrink-0`}
      onClick={() => onClick(name)}>
      {name}
    </button>
  );
};

export default ProjectTag;
