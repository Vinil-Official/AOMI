"use client";

import { label } from "motion/react-client";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Rooms", href: "/rooms" },
   {label:"Facility", href:"facilities"},
   {label:"Gallery",href:"/gallery"},
  { label: "Journal", href: "/journal" },
  { label: "about us", href: "/about-us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
<header className="fixed top-0 left-0 z-50 w-full bg-[#102018]/80 backdrop-blur-md text-[#f3f5ee]">
      <div className="mx-auto flex h-[80px] max-w-[1900px] items-center justify-between gap-8 px-6 sm:px-10 lg:px-[72px]">
        
        <Link href="/" className="shrink-0" onClick={() => setMenuOpen(false)}>
          <span className="block font-serif text-[18px] font-normal leading-[0.95] tracking-[0.16em]">
            AOMI
          </span>
          <span className="mt-[9px] block text-[7px] font-semibold tracking-[0.32em] text-[#aebbb1]">
            URBAN TEA HOUSE
          </span>
        </Link>

        
        <nav aria-label="Main navigation" className="hidden items-center gap-[22px] lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[12px] font-semibold tracking-[0.02em] text-[#d1d8d2] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reserve"
            className="ml-2 flex h-[30px] min-w-[118px] items-center justify-center rounded-[8px] border border-[#91a294] text-[10px] font-semibold tracking-[0.12em] transition-colors hover:bg-[#eef3e9] hover:text-[#14251e]"
          >
            RESERVE
          </Link>
        </nav>

        
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-lg border border-[#75867b] lg:hidden"
        >
          {menuOpen ? (
            <span aria-hidden="true" className="text-2xl leading-none">×</span>
          ) : (
            <>
              <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
              <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
              <span aria-hidden="true" className="h-0.5 w-5 bg-current" />
            </>
          )}
        </button>
      </div>

     
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className="border-t border-[#425047] px-6 py-5 lg:hidden"
      >
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-base font-medium text-[#c2cdc1] hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reserve"
            onClick={() => setMenuOpen(false)}
            className="rounded-xl border border-[#91a294] px-6 py-3 text-center font-semibold tracking-[0.12em] hover:bg-[#eef3e9] hover:text-[#14251e]"
          >
            RESERVE
          </Link>
        </div>
      </nav>
    </header>
  );
}
