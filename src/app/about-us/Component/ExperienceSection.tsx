"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import Experience1 from "@/Resourse_Base/Experience1.webp"
import Experience2 from "@/Resourse_Base/Experience2.webp"
import Experience3 from "@/Resourse_Base/Experience3.webp"
import Experience4 from "@/Resourse_Base/Experience4.webp"

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const experiences = [
  {
    id: "01",
    category: "LUXURY ROOMS & SUITES",
    title: "Private Sanctuaries Above the Canopy",
    description:
      "Panoramic views, bespoke interiors and intimate spaces designed for restorative stillness.",
    image: Experience1,
    button: "Explore Suites",
    href: "/rooms",
    layout: "md:col-span-7",
    ratio: "aspect-[5/4]",
  },
  {
    id: "02",
    category: "FINE DINING",
    title: "Seasonal Gastronomy & Cellar",
    description:
      "Tasting menus inspired by regional harvests and memorable dining experiences.",
    image: Experience2,
    button: "Discover Dining",
    href: "/menu",
    layout: "md:col-span-5 md:mt-16",
    ratio: "aspect-[4/3]",
  },
  {
    id: "03",
    category: "WELLNESS & SPA",
    title: "Thermal Stone & Botanical Rituals",
    description:
      "Restorative spaces, botanical treatments and peaceful moments of relaxation.",
    image: Experience3,
    button: "Enter the Sanctuary",
    href: "/spa",
    layout: "md:col-span-5",
    ratio: "aspect-[3/4]",
  },
  {
    id: "04",
    category: "EVENTS & CELEBRATIONS",
    title: "Gatherings of Rare Intimacy",
    description:
      "Architectural spaces and private experiences designed for meaningful celebrations.",
    image: Experience4,
    button: "Inquire Privately",
    href: "/events",
    layout: "md:col-span-7 md:mt-12",
    ratio: "aspect-[16/10]",
  },
];

export default function ExperienceSection() {
  return (
    <section className="bg-[#eeecdf] px-6 py-16 text-[#26352b] md:px-12 lg:px-[72px] lg:py-24">

      <div className="mx-auto max-w-[1620px]">

        {/* Section Header */}

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-16 grid items-end gap-6 md:grid-cols-2 lg:mb-20"
        >

          <div>

            <p className={`${geist.className} mb-5 text-xs font-medium tracking-[0.25em] text-[#62675d]`}>
              A WORLD OF EXPERIENCES
            </p>

            <h2 className={`${instrumentSerif.className} text-[42px] leading-[1.1] md:text-[60px] lg:text-[72px]`}>
              Spaces crafted for
              <span className="block">
                <span className="italic">unhurried</span> living.
              </span>
            </h2>

          </div>


          <p className={`${geist.className} max-w-[380px] text-sm leading-relaxed text-[#62675d] md:justify-self-end md:text-base`}>
            Four distinct experiences brought together by
            thoughtful architecture, natural beauty and quiet
            precision.
          </p>

        </motion.div>


        {/* Asymmetric Cards Grid */}

        <div className="grid grid-cols-1 items-start gap-x-10 gap-y-16 md:grid-cols-12 lg:gap-y-24">

          {experiences.map((item, index) => (

            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: (index % 2) * 0.15,
                ease: "easeOut",
              }}
              className={`group ${item.layout}`}
            >

              {/* Image */}

              <div
                className={`relative w-full overflow-hidden ${item.ratio}`}
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 767px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />

              </div>


              {/* Category */}

              <p className={`${geist.className} mt-6 text-[10px] font-medium tracking-[0.2em] text-[#94764b]`}>
                {item.id} — {item.category}
              </p>


              {/* Title */}

              <h3 className={`${instrumentSerif.className} mt-2 text-[28px] leading-tight md:text-[36px] lg:text-[42px]`}>
                {item.title}
              </h3>


              {/* Description */}

              <p className={`${geist.className} mt-3 max-w-[550px] text-sm leading-relaxed text-[#62675d]`}>
                {item.description}
              </p>


              {/* Explore Button */}

              <Link
                href={item.href}
                className="mt-4 inline-flex items-center gap-3 border-b border-[#94764b] pb-1 text-sm transition-colors duration-300 hover:text-[#7FA35A]"
              >
                {item.button}
                <span>↗</span>
              </Link>

            </motion.article>

          ))}

        </div>

      </div>

    </section>
  );
}