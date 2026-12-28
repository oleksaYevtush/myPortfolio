"use client";
import React, { useEffect, useRef, useState } from "react";
import NavLink from "./NavLink";
import MenuOverlay from "./MenuOverlay";

const navLinks = [
  {
    title: "<About/>",
    path: "#about",
  },
  {
    title: "<Projects/>",
    path: "#projects",
  },
  {
    title: "<Skill/>",
    path: "#skill",
  },
  {
    title: "<Contact/>",
    path: "#contact",
  },
];

const Navbar = () => {
  const [navbarOpen, setNavbarOpen] = useState(false);

  const toggle = useRef(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setNavbarOpen(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const handleKeyDown = (event) => {
    if (navbarOpen && event.key === "Escape") {
      setNavbarOpen(false);
      toggle.current.focus();
    }
  };

  return (
    <nav onKeyDown={handleKeyDown} className="sticky top-0 left-0 right-0 z-50 backdrop-blur-md bg-[#1a110b]/92 border-b border-amber-900/35 transition-all duration-300">
      <div className="container flex flex-wrap items-center justify-end md:justify-center px-4 sm:px-8 lg:px-12 py-3 mx-auto max-w-7xl border-b-2 border-[#f6c46c]/60">
        <div className="block mobile-menu md:hidden">
          {!navbarOpen ? (
            <button
              ref={toggle}
              aria-expanded={navbarOpen}
              onClick={() => setNavbarOpen(true)}
              aria-label="Open menu"
              className="flex items-center justify-center p-2 bg-[#2b1a11] border-2 border-[#7c4a2d] hover:border-[#f6c46c] shadow-[2px_2px_0px_#120b07] active:translate-y-[1px] rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c46c]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 16 16"
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="w-7 h-7">
                {/* Top pixel bar */}
                <rect x="2" y="3" width="12" height="2" fill="#ffdd8a" />
                <rect x="2" y="5" width="12" height="1" fill="#e07a3d" />
                {/* Middle pixel bar */}
                <rect x="2" y="7" width="12" height="2" fill="#ffdd8a" />
                <rect x="2" y="9" width="12" height="1" fill="#e07a3d" />
                {/* Bottom pixel bar */}
                <rect x="2" y="11" width="12" height="2" fill="#ffdd8a" />
                <rect x="2" y="13" width="12" height="1" fill="#e07a3d" />
              </svg>
            </button>
          ) : (
            <button
              ref={toggle}
              aria-expanded={navbarOpen}
              onClick={() => setNavbarOpen(false)}
              aria-label="Close menu"
              className="flex items-center justify-center p-2 bg-[#2b1a11] border-2 border-[#f6c46c] shadow-[2px_2px_0px_#120b07] active:translate-y-[1px] rounded-[4px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c46c]">
              <svg
                width="28"
                height="28"
                viewBox="0 0 16 16"
                shapeRendering="crispEdges"
                aria-hidden="true"
                className="w-7 h-7">
                {/* Pixel X icon */}
                <rect x="3" y="3" width="2" height="2" fill="#ffdd8a" />
                <rect x="11" y="3" width="2" height="2" fill="#ffdd8a" />
                <rect x="5" y="5" width="2" height="2" fill="#ffdd8a" />
                <rect x="9" y="5" width="2" height="2" fill="#ffdd8a" />
                <rect x="7" y="7" width="2" height="2" fill="#e07a3d" />
                <rect x="5" y="9" width="2" height="2" fill="#ffdd8a" />
                <rect x="9" y="9" width="2" height="2" fill="#ffdd8a" />
                <rect x="3" y="11" width="2" height="2" fill="#ffdd8a" />
                <rect x="11" y="11" width="2" height="2" fill="#ffdd8a" />
              </svg>
            </button>
          )}
        </div>
        <div className="hidden menu md:block md:w-auto" id="navbar">
          <ul className="flex p-0 mt-0 md:flex-row md:space-x-8 items-center">
            {navLinks.map((link, index) => (
              <li key={index}>
                <NavLink href={link.path} title={link.title} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {navbarOpen ? <MenuOverlay links={navLinks} closeMenu={() => setNavbarOpen(false)} /> : null}
    </nav>
  );
};

export default Navbar;
