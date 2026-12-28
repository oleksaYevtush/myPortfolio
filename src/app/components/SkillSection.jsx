"use client";
import React, { useState } from "react";
import TabButton from "./TabButton";
import skillsIcon from "../../../public/skills-icon.png";
import experienceIcon  from "../../../public/experience-icon.png";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const TAB_DATA = [
  {
    title: "SKILLS",
    id: "skills",
    icon: skillsIcon,
    content: (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-8 max-w-3xl mx-auto">
        <div className="bg-[#2b1a11]/85 p-4 md:p-6 rounded-2xl border border-amber-800/40 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-semibold text-[#ffdd8a] mb-3 border-b border-amber-800/40 pb-2">Core & Styling</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-[#f3e6d8]">
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>HTML5 / CSS3</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>JavaScript (ES6+)</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>SASS / SCSS</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>Tailwind CSS</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>Bootstrap</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>Emotion / Styled</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>GSAP</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#f6c46c]">▹</span><span>Framer Motion</span></li>
          </ul>
        </div>
        <div className="bg-[#2b1a11]/85 p-4 md:p-6 rounded-2xl border border-amber-800/40 backdrop-blur-sm shadow-lg">
          <h3 className="text-lg font-semibold text-[#ffdd8a] mb-3 border-b border-amber-800/40 pb-2">Frameworks & Tools</h3>
          <ul className="grid grid-cols-2 gap-2 text-sm text-[#f3e6d8]">
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>React / Next.js</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>REST APIs</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>Node.js</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>Firebase</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>Git / GitHub</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>Vite / Webpack</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>i18next</span></li>
            <li className="flex items-center space-x-1.5"><span className="text-[#73a86b]">▹</span><span>Jira / Trello</span></li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "EXPERIENCE",
    id: "experience",
    icon: experienceIcon,
    content: (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <div className="bg-[#2b1a11]/85 p-5 rounded-2xl border border-amber-800/40 flex flex-col justify-between shadow-lg hover:border-[#f6c46c]/55 transition-all">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#f6c46c] font-semibold">since 2023</span>
            <h3 className="text-xl font-bold text-[#faf3e6] mt-1">Frontend Developer</h3>
            <p className="text-[#e07a3d] text-sm mb-1 font-medium">Baza Trainee Ukraine</p>
            <p className="text-xs text-[#d6c1ab] mb-4">Project: For Kyiv hospital</p>
          </div>
          <Link
            href="https://for-kyiv-hospital.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="block group overflow-hidden rounded-xl border border-amber-800/50">
            <Image
              src="/images/hospital_site.webp"
              alt="Kyiv hospital project"
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
              width={400}
              height={225}
              loading="lazy"
            />
          </Link>
        </div>
        <div className="bg-[#2b1a11]/85 p-5 rounded-2xl border border-amber-800/40 flex flex-col justify-between shadow-lg hover:border-[#f6c46c]/55 transition-all">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#f6c46c] font-semibold">since 2024</span>
            <h3 className="text-xl font-bold text-[#faf3e6] mt-1">Frontend Developer</h3>
            <p className="text-[#e07a3d] text-sm mb-1 font-medium">Baza Trainee Ukraine</p>
            <p className="text-xs text-[#d6c1ab] mb-4">Project: antiCorruption</p>
          </div>
          <Link
            href="https://anti-corruption.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="block group overflow-hidden rounded-xl border border-amber-800/50">
            <Image
              src="/images/anti-corruption.webp"
              alt="Anti-corruption project"
              className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-300"
              width={400}
              height={225}
              loading="lazy"
            />
          </Link>
        </div>
      </div>
    ),
  },
];

const SkillSection = () => {
  const [tab, setTab] = useState("skills");

  const handleTabChange = (id) => {
    setTab(id);
  };

  return (
    <section className="text-[#f3e6d8] py-8 sm:py-16" id="skill">
      <div className="flex flex-row justify-center gap-2 sm:gap-8 font-title mb-8">
        {TAB_DATA.map((t) => (
          <TabButton
            key={t.id}
            selectTab={() => handleTabChange(t.id)}
            active={tab === t.id}
            icon={t.icon}>
            {t.title}
          </TabButton>
        ))}
      </div>
      <div className="flex justify-center font-title flex-col">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}>
          {TAB_DATA.find((t) => t.id === tab).content}
        </motion.div>
      </div>
    </section>
  );
};


export default SkillSection;
