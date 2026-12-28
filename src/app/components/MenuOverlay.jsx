import React from "react";
import NavLink from "./NavLink";

const MenuOverlay = ({ links, closeMenu }) => {
  return (
    <div className="absolute inset-x-0 top-full max-h-[calc(100dvh-75px)] overflow-y-auto md:hidden bg-[#1a110b]/95 backdrop-blur-lg border-b border-amber-900/35 px-6 py-6 transition-all duration-300">
      <ul className="flex flex-col space-y-4 items-center">
        {links.map((link, index) => (
          <li key={index} onClick={closeMenu} className="w-full text-center">
            <NavLink href={link.path} title={link.title} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MenuOverlay;
