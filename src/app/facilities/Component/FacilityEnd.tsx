"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

type ReservationSectionProps = {
  backgroundImage: string | StaticImageData;
};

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
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function ReservationSection({
  backgroundImage,
}: ReservationSectionProps) {
  return (
    <section className="relative flex min-h-[500px] w-full items-center justify-center overflow-hidden bg-[#102018] px-6 py-20 md:min-h-[550px] lg:min-h-[650px]">

      {/* Background Image */}

      <Image
        src={backgroundImage}
        alt="The Beach Bay coastal resort"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-[#102018]/65" />

      {/* Content */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        className="relative z-10 mx-auto max-w-[900px] text-center"
      >

        {/* Subtitle */}

        <motion.p
          variants={fadeUp}
          className={`${geist.className} mb-6 text-[10px] font-medium tracking-[0.3em] text-[#C4A46A] md:text-xs`}
        >
          RESERVATIONS · KANYAKUMARI
        </motion.p>

        {/* Heading */}

        <motion.h2
          variants={fadeUp}
          className={`${instrumentSerif.className} text-[46px] leading-[1.05] text-[#f5f2e8] md:text-[65px] lg:text-[78px]`}
        >
          Your next <span className="italic">extraordinary</span>
          <span className="block">stay awaits.</span>
        </motion.h2>

        {/* Description */}

        <motion.p
          variants={fadeUp}
          className={`${geist.className} mx-auto mt-6 max-w-[500px] text-sm leading-relaxed text-[#d6ddd3] md:text-lg`}
        >
          Discover the beauty of coastal hospitality at The Beach Bay,
          Kanyakumari.
        </motion.p>

        {/* Buttons */}

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >

          <Link
            href="/rooms"
            className={`${geist.className} flex h-[52px] w-full items-center justify-center bg-[#C4A46A] px-8 text-[11px] font-medium tracking-[0.18em] text-[#16231c] transition-colors duration-300 hover:bg-[#dfc18a] sm:w-[210px]`}
          >
            EXPLORE ROOMS
          </Link>

          <Link
            href="/reserve"
            className={`${geist.className} flex h-[52px] w-full items-center justify-center border border-white/40 px-8 text-[11px] font-medium tracking-[0.18em] text-white transition-colors duration-300 hover:border-[#C4A46A] hover:bg-[#C4A46A] hover:text-[#16231c] sm:w-[210px]`}
          >
            BOOK YOUR STAY
          </Link>

        </motion.div>

      </motion.div>

    </section>
  );
}