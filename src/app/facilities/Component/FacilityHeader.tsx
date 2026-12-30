"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, type Variants } from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const containerVariants: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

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

type FacilityHeaderProps = {
  backgroundImage?: string | StaticImageData;
};

export default function FacilityHeader({
  backgroundImage,
}: FacilityHeaderProps) {
  return (
    <>
      {/* Hero Section */}

      <section className="relative flex min-h-screen w-full items-end overflow-hidden">

        {/* Background Image */}

        {backgroundImage && (
          <>
           <Image
  src={backgroundImage}
  alt="Facility background"
  fill
  priority
  sizes="100vw"
  className="object-cover"
/>

            <div className="absolute inset-0 bg-[#102018]/50" />
          </>
        )}

        {/* Hero Content */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="relative z-10 w-full px-6 pb-16 pt-32 text-[#f5f2e8] md:px-12 md:pb-20 lg:px-[80px] lg:pb-[100px]"
        >

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mb-6 text-[10px] font-medium uppercase tracking-[0.25em] md:text-xs`}
          >
            
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[54px] leading-[0.95] md:text-[80px] lg:text-[100px]`}
          >
            Signature comforts

            <span className="block italic">
              at the land’s end.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-7 max-w-[520px] text-sm leading-relaxed text-[#e0e4dc] md:text-lg`}
          >
            Discover thoughtful comforts, exceptional amenities
            and moments of effortless relaxation by the sea.
          </motion.p>

          {/* Buttons */}

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-7"
          >

            <Link
              href="/reserve"
              className={`${geist.className} inline-flex items-center justify-center bg-[#B49A65] px-8 py-4 text-[11px] font-medium tracking-[0.18em] text-[#16231c] transition-colors duration-500 hover:bg-[#d0b580]`}
            >
              BOOK NOW
            </Link>


          </motion.div>

        </motion.div>

      </section>


      {/* Introduction Section */}

      <section className="bg-[#eeecdf] px-6 py-20 text-[#16231c] md:px-12 md:py-28 lg:px-[80px] lg:py-36">

        <div className="mx-auto grid max-w-[1600px] items-start gap-8 md:grid-cols-[55%_1fr] md:gap-12 lg:gap-20">

          {/* Left Side */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
          >

            <motion.p
              variants={fadeUp}
              className={`${geist.className} mb-5 text-xs uppercase tracking-[0.25em] text-[#94764b]`}
            >
              BEYOND HOSPITALITY
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className={`${instrumentSerif.className} text-[42px] leading-[1.05] md:text-[58px] lg:text-[72px]`}
            >
              Every comfort,

              <span className="block italic">
                thoughtfully considered.
              </span>
            </motion.h2>

          </motion.div>


          {/* Right Side */}

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className={`${geist.className} max-w-[480px] space-y-6 pt-3 text-[16px] leading-relaxed text-[#62675d] lg:pt-8 lg:text-[18px]`}
          >

            <motion.p variants={fadeUp}>
              True luxury lies in the freedom to simply be.
              At The Beach Bay, every facility is designed to
              support quiet relaxation, seamless accessibility,
              and everyday convenience where coastal
              moments meet.
            </motion.p>

            <motion.p variants={fadeUp}>
              From serene swims overlooking the horizon to
              attentive round-the-clock assistance, each
              detail has been arranged to make your coastal
              stay effortless and memorable.
            </motion.p>

          </motion.div>

        </div>

      </section>
    </>
  );
}