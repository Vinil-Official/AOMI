"use client";

import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";
import { Geist, Instrument_Serif } from "next/font/google";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type Variants,
} from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

type GalleryHeaderProps = {
  backgroundImage: string | StaticImageData;
};

// Background Cinematic Reveal

const imageReveal: Variants = {
  hidden: {
    clipPath: "inset(8% 0% 8% 0%)",
    opacity: 0,
  },

  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,

    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Content Stagger

const contentReveal: Variants = {
  hidden: {},

  visible: {
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.12,
    },
  },
};

// Heading Line Stagger

const headingReveal: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

// Masked Heading Reveal

const lineReveal: Variants = {
  hidden: {
    y: "110%",
    rotate: 2,
    opacity: 0,
  },

  visible: {
    y: "0%",
    rotate: 0,
    opacity: 1,

    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

// Description and Button Reveal

const textReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    filter: "blur(6px)",
  },

  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",

    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

export default function GalleryHeader({
  backgroundImage,
}: GalleryHeaderProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll Linked Background Parallax

  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "10%"]
  );

  // Scroll Linked Image Zoom

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.08]
  );

  // Text Scroll Movement

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -45]
  );

  return (
    <motion.section
      ref={sectionRef}
      initial={reduceMotion ? false : "hidden"}
      animate={reduceMotion ? "visible" : undefined}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: false, amount: 0.15 }}
      className="relative isolate flex min-h-[600px] w-full items-end overflow-hidden bg-[#102018] px-6 pb-14 pt-32 md:min-h-[650px] md:px-12 md:pb-20 lg:min-h-[85svh] lg:px-[80px] lg:pb-24"
    >

      {/* Background Cinematic Mask Reveal */}

      <motion.div
        variants={imageReveal}
        className="absolute inset-0 overflow-hidden"
      >

        {/* Scroll Parallax Image */}

        <motion.div
          style={{
            y: reduceMotion ? 0 : imageY,
            scale: reduceMotion ? 1 : imageScale,
          }}
          className="absolute inset-x-0 -inset-y-[15%] will-change-transform"
        >

          <Image
            src={backgroundImage}
            alt="Coastal resort overlooking the Kanyakumari sea"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

        </motion.div>

      </motion.div>

      {/* Dark Green Overlay */}

      <div className="pointer-events-none absolute inset-0 bg-[#102018]/40" />

      {/* Gradient Overlay */}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102018]/65 via-[#102018]/20 to-transparent" />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102018]/70 via-transparent to-[#102018]/10" />

      {/* Content */}

      <motion.div
        style={{
          y: reduceMotion ? 0 : contentY,
        }}
        className="relative z-10 mx-auto w-full max-w-[1600px]"
      >

        <motion.div
          variants={contentReveal}
          className="max-w-[1000px]"
        >

          {/* Subtitle */}

          <motion.div
            variants={textReveal}
            className="mb-6 flex items-center gap-4"
          >

            <span className="h-px w-8 bg-[#C4A46A]" />

            <p
              className={`${geist.className} text-[10px] font-medium tracking-[0.25em] text-[#d3b87d] md:text-xs`}
            >
              VISUAL JOURNAL · KANYAKUMARI
            </p>

          </motion.div>

          {/* Masked Heading Animation */}

          <motion.h1
            variants={headingReveal}
            className={`${instrumentSerif.className} text-[46px] font-normal leading-[1.03] tracking-[-0.025em] text-[#f5f2e8] md:text-[70px] lg:text-[90px] xl:text-[100px]`}
          >

            {/* First Line */}

            <span className="block overflow-hidden pb-[0.1em]">

              <motion.span
                variants={lineReveal}
                className="block origin-bottom-left"
              >
                Life by the sea,
              </motion.span>

            </span>

            {/* Second Line */}

            <span className="block overflow-hidden pb-[0.1em]">

              <motion.span
                variants={lineReveal}
                className="block origin-bottom-left italic"
              >
                captured in quiet light.
              </motion.span>

            </span>

          </motion.h1>

          {/* Description */}

          <motion.p
            variants={textReveal}
            className={`${geist.className} mt-5 max-w-[540px] text-sm leading-relaxed text-[#e0e3dc] md:text-[17px]`}
          >
            A photographic chronicle of coastal architecture,
            horizon pools, candlelit dining, and serene oceanfront
            suites at the southernmost tip of India.
          </motion.p>

          {/* Buttons */}

          <motion.div
            variants={textReveal}
            className="mt-8 flex flex-wrap items-center gap-7"
          >

            {/* Explore Gallery */}

            <a
              href="#gallery-grid"
              className={`${geist.className} group relative inline-flex min-h-[52px] items-center justify-center overflow-hidden bg-[#C4A46A] px-8 text-[11px] font-medium tracking-[0.2em] text-[#102018]`}
            >

              <span className="absolute inset-0 -translate-x-full bg-[#f5f2e8] transition-transform duration-500 ease-out group-hover:translate-x-0 motion-reduce:transition-none" />

              <span className="relative z-10">
                EXPLORE GALLERY
              </span>

            </a>

            {/* Browse By Chapter */}

            <a
              href="#gallery-chapters"
              className={`${geist.className} group inline-flex items-center gap-4 text-[11px] font-medium tracking-[0.2em] text-[#f5f2e8] transition-colors duration-300 hover:text-[#C4A46A]`}
            >
              BROWSE BY CHAPTER

              <span className="h-px w-8 bg-white/60 transition-all duration-500 group-hover:w-12 group-hover:bg-[#C4A46A] motion-reduce:transition-none" />

            </a>

          </motion.div>

        </motion.div>

      </motion.div>

    </motion.section>
  );
}