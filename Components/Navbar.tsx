
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Rooms", href: "/rooms" },
  { label: "Facility", href: "/facilities" },
  { label: "Gallery", href: "/gallery" },
  { label: "Journal", href: "/journal" },
  { label: "About Us", href: "/about-us" },
  {label:"contact us",href:"/enquiry"}
];

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "/home";

  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const transparent = isHome && !pastHero && !menuOpen;

  useEffect(() => {
    if (!isHome) return;

    function handleScroll() {
      const next = document.getElementById("home-nav-start");

      setPastHero(
        next
          ? next.getBoundingClientRect().top <= 80
          : window.scrollY >= Math.max(0, window.innerHeight - 80)
      );
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("pageshow", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("pageshow", handleScroll);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    function handleResize() {
      if (desktop.matches) setMenuOpen(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    desktop.addEventListener("change", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      desktop.removeEventListener("change", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full text-white
        transition-[background-color] duration-500
        ${
          transparent
            ? "bg-transparent"
            : "bg-[#102018]/10 backdrop-blur-md"
        }`}
    >
      {/* Navbar Row */}
     <div className="mx-auto flex h-[90px] w-full max-w-[1900px] items-center justify-between px-6 sm:px-10 lg:px-[52px]">

  {/* LEFT — Logo */}
  <div className="flex min-w-0 flex-1 items-center">
  <Link href="/" className="shrink-0">
    <Image
      src="/image/HotelLogo.png"
      alt="The Beach Bay"
      width={70}
      height={70}
      priority
      className="h-auto w-[70px] object-contain"
    />
  </Link>
</div>

  {/* CENTER — Navigation */}
  <nav
    aria-label="Main navigation"
    className="hidden shrink-0 items-center justify-center gap-5 lg:flex xl:gap-8"
  >
    {navLinks.map((link) => (
      <Link
        key={link.href}
        href={link.href}
        className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:text-[#B49A65] xl:text-[12px]"
      >
        {link.label}
      </Link>
    ))}
  </nav>

  {/* RIGHT — Reserve */}
 <div className="hidden min-w-0 flex-1 items-center justify-end lg:flex "
  
 >
  <Link href="/enquiry/#enquiry-form">
    <span className="flex h-[40px] w-[153px] items-center justify-center bg-[#BFA16D]! text-[#102018]! font-sans text-[15px] font-medium tracking-[0.25em] transition-colors duration-300 hover:bg-[#D3B77E]!">
      RESERVE
    </span>
  </Link>
</div>

  {/* MOBILE — Menu */}
  <button
    type="button"
    aria-label={menuOpen ? "Close menu" : "Open menu"}
    aria-expanded={menuOpen}
    aria-controls="mobile-nav"
    onClick={() => setMenuOpen((prev) => !prev)}
    className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[5px] border border-white/40 text-white lg:hidden"
  >
    {menuOpen ? (
      <span className="text-2xl leading-none">×</span>
    ) : (
      <>
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
        <span className="h-0.5 w-5 bg-white" />
      </>
    )}
  </button>

</div>
      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#102018] px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-semibold uppercase tracking-[0.16em] text-white hover:text-[#B49A65]"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/reserve"
              onClick={() => setMenuOpen(false)}
              className="flex h-12 items-center justify-center bg-[#B49A65] text-xs font-semibold tracking-[0.18em] text-[#102018]"
            >
              RESERVE
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}