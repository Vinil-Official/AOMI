"use client";

import Image from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, type Variants } from "motion/react";
import PoolImg from "@/Resourse_Base/01_infinity_swimming_pool.webp"
import DiningImg from "@/Resourse_Base/11_housekeeping.webp"
import WelcomeImg from "@/Resourse_Base/Welcome_Drink.webp"
import ResturentImg from "@/Resourse_Base/AboutHeader.webp"

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const inclusiveFacilities = [
  {
    id: 1,
    name: "Infinity Pool",
    description:
      "Refreshing swimming experiences with stunning sea views.",
    image: PoolImg,
    layout: "wide",
  },
  {
    id: 2,
    name: "In-Room Dining",
    description:
      "Freshly prepared meals delivered to your room.",
    image: DiningImg ,
    layout: "portrait",
  },
  {
    id: 3,
    name: "Welcome Drink",
    description:
      "A complimentary refreshment upon arrival.",
    image: WelcomeImg,
    layout: "portrait",
  },
  {
    id: 4,
    name: "Restaurant",
    description:
      "Multi-cuisine dining and fresh seafood specialties.",
    image: ResturentImg,
    layout: "wide",
  },
];

const amenities = [
  {
    id: 5,
    name: "Power Backup",
    description: "Reliable backup power for essential hotel services.",
  },
  {
    id: 6,
    name: "Elevator / Lift",
    description: "Convenient access between floors.",
  },
];

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.04,
  },

  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function InclusiveFacilities() {
  return (
    <section className="bg-[#eeecdf] px-6 py-16 text-[#16231c] md:px-12 lg:px-[72px] lg:py-24">
     <div className="mx-auto max-w-[1200px]">

        {/* Section Heading */}

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.1 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end lg:mb-20"
        >
          <div>
            <p
              className={`${geist.className} mb-3 text-[10px] uppercase tracking-[0.25em] text-[#78866a]`}
            >
              COMFORT IN EVERY DETAIL
            </p>

            <h2
              className={`${instrumentSerif.className} text-[46px] leading-none md:text-[65px] lg:text-[76px]`}
            >
              Inclusive{" "}
              <span className="italic">Facilities</span>
            </h2>
          </div>

          <p
            className={`${geist.className} text-sm text-[#62675d] md:text-base`}
          >
            Thoughtful essentials for a comfortable stay.
          </p>
        </motion.div>

        {/* Asymmetric Image Grid */}

        <div className="grid grid-cols-1 items-start gap-x-10 gap-y-12 md:grid-cols-3 lg:gap-x-14 lg:gap-y-20">
          {inclusiveFacilities.map((item, index) => (
            <motion.article
              key={item.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
              className={`group ${
                item.layout === "wide"
                  ? "md:col-span-2"
                  : "md:col-span-1"
              } ${index === 3 ? "md:mt-14" : ""}`}
            >
              {/* Facility Image */}

              <div
  className={`relative w-full overflow-hidden bg-[#d6d4c8] ${
    item.layout === "wide"
      ? "h-[220px] md:h-[300px] lg:h-[350px]"
      : "h-[280px] md:h-[350px] lg:h-[400px]"
  }`}
>
                <motion.div
                  variants={imageReveal}
                  className="absolute inset-0"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes={
                      item.layout === "wide"
                        ? "(max-width: 767px) 100vw, 65vw"
                        : "(max-width: 767px) 100vw, 33vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
              </div>

              {/* Facility Content */}

              <div
                className={`mt-5 ${
                  item.layout === "wide"
                    ? "flex flex-col justify-between gap-2 lg:flex-row lg:items-start"
                    : "space-y-2"
                }`}
              >
                <div>
                  <h3
                    className={`${instrumentSerif.className} text-[30px] leading-tight lg:text-[38px]`}
                  >
                    {item.name}
                  </h3>
                </div>

                <p
                  className={`${geist.className} ${
                    item.layout === "wide"
                      ? "max-w-[330px] lg:pt-2 lg:text-right"
                      : "max-w-[380px]"
                  } text-sm leading-relaxed text-[#62675d]`}
                >
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Power Backup and Elevator */}

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:mt-20 lg:gap-14">
          {amenities.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: false,
                amount: 0.15,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              className="group border-b border-[#d6d4c8] bg-[#f5f2e8] px-7 py-8 transition-colors duration-500 hover:bg-[#e6e3d5] lg:px-10 lg:py-10"
            >
              <h3
                className={`${instrumentSerif.className} mb-3 text-[30px] leading-tight lg:text-[38px]`}
              >
                {item.name}
              </h3>

              <p
                className={`${geist.className} text-sm leading-relaxed text-[#62675d]`}
              >
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}