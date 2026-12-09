"use client";

import { NAV_LINKS } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

const navLinkClassName =
  "text-lg font-bold text-white cursor-pointer pb-1.5 transition-all hover:text-gray-300";

const Navbar = () => {
  const menuButton = useRef<HTMLButtonElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-black">
      <nav aria-label="Main navigation" onKeyDown={(event) => {
        if (event.key === "Escape") { closeMenu(); menuButton.current?.focus(); }
      }} className="flexBetween max-container padding-container relative z-30 py-5">
        <Link href="/" aria-label="A C — Alexandru Cojescu home" className="pl-2 pt-[3px]">
          <span className="text-2xl md:text-3xl font-bold text-white">A C</span>
        </Link>

        <ul className="hidden h-full gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.key}>
              <Link href={link.href} className={navLinkClassName}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          ref={menuButton}
          className="lg:hidden p-2"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <Image
            src="/menu.svg"
            alt=""
            width={32}
            height={32}
            className="invert"
            aria-hidden
          />
        </button>

        {isMenuOpen && (
          <div id="mobile-navigation" className="lg:hidden absolute top-full left-0 w-full bg-black shadow-lg">
            <ul className="flex flex-col gap-4 p-6">
              {NAV_LINKS.map((link) => (
                <li key={link.key}>
                  <Link
                    href={link.href}
                    className={navLinkClassName}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </div>
  );
};

export default Navbar;
