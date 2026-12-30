"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import HeaderImg from "@/Resourse_Base/AboutHeader.webp";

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
      staggerChildren: 0.15,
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
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-[600px] w-full overflow-hidden md:min-h-[750px] lg:min-h-[90svh]">

     

      <motion.div
        initial={{ opacity: 0, scale: 1.03 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0"
      >
        <Image
          src={HeaderImg}
          alt="Luxury hospitality experience"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>


     

      <div className="absolute inset-0 bg-[#102018]/40" />

      <div className="absolute inset-0 bg-gradient-to-t from-[#102018]/80 via-transparent to-transparent" />


      

      <div className="relative z-10 mx-auto flex min-h-[600px] max-w-[1750px] items-end justify-between px-6 pb-12 md:min-h-[750px] md:px-12 lg:min-h-[90svh] lg:px-[72px] lg:pb-16">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          className="max-w-[850px] text-[#f5f2e8]"
        >

          

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mb-5 text-xs font-medium tracking-[0.25em]`}
          >
            THE AOMI EXPERIENCE
          </motion.p>


        

          <motion.h1
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[48px] leading-[1.05] md:text-[65px] lg:text-[85px]`}
          >
            Where exceptional stays become{" "}
            <span className="italic">timeless</span> memories.
          </motion.h1>


         

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-6 max-w-[580px] text-sm leading-relaxed md:text-lg`}
          >
            A destination shaped by thoughtful design,
            refined comfort and the art of extraordinary
            hospitality.
          </motion.p>

        </motion.div>


        

        

      </div>

    </section>
  );
}