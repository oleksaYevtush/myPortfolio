import React from "react";
import { CodeBracketIcon, EyeIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import Link from "next/link";

const ProjectCard = ({ imgUrl, title, description, gitUrl, previewUrl }) => {
  return (
    <div className="flex flex-col h-full rounded-2xl overflow-hidden border border-amber-800/40 bg-[#2b1a11]/85 hover:border-[#f6c46c]/60 transition-all duration-300 shadow-lg hover:shadow-amber-950/50 group">
      <div className="relative aspect-video w-full overflow-hidden">
        <Image
          src={imgUrl}
          alt=""
          fill
          sizes="(min-width: 1280px) 362px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {/* Desktop hover overlay */}
        <div className="overlay items-center justify-center absolute top-0 left-0 w-full h-full bg-[#1a110b]/85 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 hidden md:flex gap-4">
          {gitUrl && gitUrl !== "/" && (
            <Link
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="h-12 w-12 border-2 border-[#f6c46c] hover:border-[#faf3e6] rounded-full flex items-center justify-center transition-colors hover:scale-110">
              <CodeBracketIcon className="h-6 w-6 text-[#ffdd8a] hover:text-white" />
            </Link>
          )}
          {previewUrl && previewUrl !== "/" && (
            <Link
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo Preview"
              className="h-12 w-12 border-2 border-[#73a86b] hover:border-[#faf3e6] rounded-full flex items-center justify-center transition-colors hover:scale-110">
              <EyeIcon className="h-6 w-6 text-[#a4d49c] hover:text-white" />
            </Link>
          )}
        </div>
      </div>
      <div className="flex flex-col flex-1 justify-between p-4 xl:p-5 text-[#faf3e6]">
        <div>
          <h3 className="mb-2 text-lg sm:text-xl font-bold font-title text-[#faf3e6] text-center md:text-left">
            {title}
          </h3>
          <p className="text-[#d6c1ab] text-xs sm:text-sm font-title leading-relaxed text-center md:text-left">
            {description}
          </p>
        </div>
        {/* Direct links visible on all devices, especially touch/mobile */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 xl:gap-3 mt-4 pt-3 border-t border-amber-900/35">
          {gitUrl && gitUrl !== "/" && (
            <Link
              href={gitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-[#ffdd8a] hover:text-white px-3 py-1.5 rounded-full bg-[#3d2316]/80 hover:bg-[#542f1d] transition-colors">
              <CodeBracketIcon className="h-4 w-4" />
              <span>Code</span>
            </Link>
          )}
          {previewUrl && previewUrl !== "/" && (
            <Link
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs whitespace-nowrap text-[#a4d49c] hover:text-white px-3 py-1.5 rounded-full bg-[#243622]/70 hover:bg-[#324a2f] transition-colors">
              <EyeIcon className="h-4 w-4" />
              <span>Live Demo</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
