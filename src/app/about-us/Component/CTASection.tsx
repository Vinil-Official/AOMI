"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import AboutEnd from "@/Resourse_Base/AboutEnd.webp";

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
      staggerChildren: 0.12,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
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

export default function CTASection() {
  return (
    <section className="relative flex min-h-[450px] w-full items-center justify-center overflow-hidden md:min-h-[500px] lg:min-h-[600px]">

      {/* Background Image */}

      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute inset-0"
      >

        <Image
          src={AboutEnd}
          alt="Luxury resort surrounded by nature"
          fill
          sizes="100vw"
          className="object-cover"
        />

      </motion.div>


      {/* Dark Overlay */}

      <div className="absolute inset-0 bg-[#102018]/65" />


      {/* Center Content */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.25 }}
        className="relative z-10 mx-auto max-w-[900px] px-6 py-16 text-center text-[#f5f2e8]"
      >

        {/* Heading */}

        <motion.h2
          variants={fadeUp}
          className={`${instrumentSerif.className} text-[42px] leading-[1.1] md:text-[60px] lg:text-[72px]`}
        >
          Your next{" "}
          <span className="italic">extraordinary</span>
          <span className="block">
            experience begins here.
          </span>
        </motion.h2>


        {/* Description */}

        <motion.p
          variants={fadeUp}
          className={`${geist.className} mx-auto mt-6 max-w-[650px] text-sm leading-relaxed md:text-lg`}
        >
          Discover a world where every stay is thoughtfully
          designed around you.
        </motion.p>


        {/* Buttons */}

        <motion.div
          variants={fadeUp}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >

          {/* Explore Rooms */}

          <Link
            href="/rooms"
            className={`${geist.className} flex min-h-[52px] w-full items-center justify-center bg-[#C4A46A] px-8 text-xs font-medium tracking-[0.15em] text-[#102018] transition-colors duration-300 hover:bg-[#a98b53] sm:w-auto`}
          >
            EXPLORE OUR ROOMS
          </Link>


          {/* Make Reservation */}

          <Link
            href="/reserve"
            className={`${geist.className} flex min-h-[52px] w-full items-center justify-center border border-[#f5f2e8] bg-transparent px-8 text-xs font-medium tracking-[0.15em] text-[#f5f2e8] transition-colors duration-300 hover:bg-[#f5f2e8] hover:text-[#102018] sm:w-auto`}
          >
            MAKE A RESERVATION
          </Link>

        </motion.div>

      </motion.div>

    </section>
  );
}