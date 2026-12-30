"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import  Philosopher  from "../../../Resourse_Base/PHILOSOPHY.webp";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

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

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function PhilosophySection() {
  return (
    <section
      id="next-section"
      className="bg-[#eeecdf] text-[#26352b]"
    >

      {/* Philosophy Section */}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.25 }}
        className="mx-auto max-w-4xl px-6 py-20 text-center md:py-28 lg:py-32"
      >

        <motion.p
          variants={fadeUp}
          className={`${geist.className} mb-6 text-xs font-medium tracking-[0.25em] text-[#62675d]`}
        >
          OUR PHILOSOPHY
        </motion.p>


        <motion.h2
          variants={fadeUp}
          className={`${instrumentSerif.className} text-[42px] leading-[1.1] md:text-[60px] lg:text-[72px]`}
        >
          Luxury is not what you see.{" "}
          <span className="italic">
            It is what you feel.
          </span>
        </motion.h2>


        <motion.div
          variants={fadeUp}
          className="mx-auto my-8 h-px w-16 bg-[#C4A46A]"
        />


        <motion.p
          variants={fadeUp}
          className={`${geist.className} mx-auto max-w-[680px] text-sm leading-relaxed text-[#62675d] md:text-base`}
        >
          At AOMI, we believe true luxury lives in the details —
          in the warmth of a welcome, the quiet beauty of a
          space and the thoughtful moments that make every
          stay unforgettable.
        </motion.p>

      </motion.div>


      {/* Section Divider */}

      <div className="h-px w-full bg-[#d6d4c8]" />


      {/* Our Story Section */}

      <div className="mx-auto grid max-w-[1620px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:px-12 lg:gap-24 lg:px-[72px] lg:py-24">

        {/* Left Image */}

        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="relative aspect-[3/4] w-full overflow-hidden"
        >

          <Image
            src={Philosopher}
            alt="Contemporary luxury hotel architecture"
            fill
            sizes="(max-width: 767px) 100vw, 50vw"
            className="object-cover"
          />

        </motion.div>


        {/* Right Content */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          className="max-w-[540px]"
        >

          {/* Subtitle */}

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mb-6 text-xs font-medium tracking-[0.25em] text-[#62675d]`}
          >
            OUR STORY
          </motion.p>


          {/* Heading */}

          <motion.h2
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[40px] leading-[1.1] md:text-[48px] lg:text-[58px]`}
          >
            An <span className="italic">extraordinary</span>{" "}
            vision of hospitality.
          </motion.h2>


          {/* Paragraph 1 */}

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-7 text-sm leading-relaxed text-[#62675d] md:text-base`}
          >
            Born from a reverence for natural architecture and
            unhurried living, AOMI was conceived as a sanctuary
            where stone, timber and water exist in harmony
            with the surrounding landscape.
          </motion.p>


          {/* Paragraph 2 */}

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-6 text-sm leading-relaxed text-[#62675d] md:text-base`}
          >
            Our approach to hospitality balances thoughtful
            design, intuitive service and genuine warmth,
            creating experiences that feel effortless and
            deeply personal.
          </motion.p>


          {/* Discover Link */}

          <motion.div variants={fadeUp} className="mt-7">

            <Link
              href="/rooms"
              className="group inline-flex items-center gap-3 border-b border-[#94764b] pb-2 text-sm transition-colors hover:text-[#7FA35A]"
            >
              Discover the experience

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </Link>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}