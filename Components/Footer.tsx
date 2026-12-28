"use client";

import Link from "next/link";
import { useState } from "react";
import footerBg from "../Resourse_Base/Footer-Bg.webp"

const pages = [
  { label: "Rooms", href: "/rooms" },
  { label: "Menu", href: "/menu" },
  { label: "Shop", href: "/shop" },
  { label: "Events", href: "/events" },
  {label:"Academy",href:"/Academy"},
  {label:"Journal",href:"/Journal"}
];

const social = ["Instagram", "Youtube", "Facebook", "Twitter"];

const legal = [
  { label: "Imprint", href: "/imprint" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const titleStyle ="mb-4 text-sm uppercase tracking-widest text-[#a0ab9d]";

  return (
    <footer
  className="bg-[#182a22] bg-cover bg-center bg-no-repeat px-6 py-12 text-[#cbd4c8] lg:px-[72px]"
  style={{ backgroundImage: `url(${footerBg.src})` }}
>
      {/* Newsletter */}
      <div className="flex justify-end border-b border-white/15 pb-16 pt-8 lg:pt-28 ">
        <div className="w-full max-w-[400px]">
          <h2  className="mb-4 text-sm tracking-widest text-[#c1a66c]">
            NEWSLETTER
          </h2>

          <p  className="mb-6 text-xs">
            Seasonal rituals, new evenings and private openings from AOMI.
          </p>

          <form
            className="flex items-center gap-3 border-b border-[#46564a] pb-3"
            onSubmit={(event) => {
              event.preventDefault();
              setMessage("Demo only. No email has been sent.");
            }}
          >
            <input
              type="email"
              placeholder="Email address"
              aria-label="Email address"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage("");
              }}
              required
              className="min-w-0 flex-1 border border-[#46564a] bg-transparent p-2 text-lg"
            />

            <button
              type="submit"
              aria-label="Subscribe"
              className="h-10 w-10 shrink-0 rounded-full border border-[#c1a66c] text-2xl text-[#c1a66c] hover:bg-[#c1a66c] hover:text-[#182a22]"
            >
              ↗
            </button>
          </form>

          <p role="status" className="mt-3 text-sm text-[#c1a66c]">
            {message}
          </p>
        </div>
      </div>

      
      <div data-aos="fade-up"
              data-aos-duration="1500" className="grid grid-cols-1 gap-10 pt-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className={titleStyle}>Visit</h2>
          <div className="space-y-4 text-xs">
            <p>Open daily 8.00 – 23.00</p>
            <p>Greenhouse Quarter 12</p>
            <p>[Your City]</p>
          </div>
        </div>

        <div data-aos="fade-up"
              data-aos-duration="2000">
          <h2 className={titleStyle}>Pages</h2>
          <div className="flex flex-col gap-4 text-xs">
            {pages.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div data-aos="fade-up"
              data-aos-duration="2500">
          <h2 className={titleStyle}>Social</h2>
          <div className="space-y-4 text-xs">
            {social.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        <div data-aos="fade-up"
              data-aos-duration="3000">
          <h2 className={titleStyle}>Legal</h2>
          <div className="flex flex-col gap-4 text-xs">
            {legal.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
