"use client";

import Image from "next/image";
import { motion, type Variants } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import Hospitality1 from "@/Resourse_Base/Hospitality1.webp"
import Hospitality2 from "@/Resourse_Base/Hospitality2.webp"
import Hospitality3 from "@/Resourse_Base/Hospitality3.webp"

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
    title: "Refined Accommodation",
    description:
      "Elegant suites, premium bedding, exceptional comfort and personalized room experiences.",
    image:Hospitality1,
  },
  {
    id: "02",
    title: "Culinary Excellence",
    description:
      "Signature restaurants, exceptional chefs, carefully curated menus and memorable dining experiences.",
    image: Hospitality2,
  },
  {
    id: "03",
    title: "Exceptional Service",
    description:
      "Personalized guest attention, thoughtful service and world-class hospitality.",
    image: Hospitality3,
  },
];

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

const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.03,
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

export default function HospitalitySection() {
  return (
    <section className="bg-[#102018] px-6 py-16 text-[#f5f2e8] md:px-12 lg:px-[72px] lg:py-24">

      <div className="mx-auto max-w-[1620px]">

        {/* Section Header */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          className="grid gap-6 pb-12 md:grid-cols-[1fr_2fr] lg:pb-16"
        >

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-3 text-xs font-medium tracking-[0.25em] text-[#C4A46A]`}
          >
            THE ART OF HOSPITALITY
          </motion.p>


          <motion.h2
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[42px] leading-[1.1] md:text-[55px] lg:text-[72px]`}
          >
            Every detail.
            <span className="block italic">
              Thoughtfully considered.
            </span>
          </motion.h2>

        </motion.div>


        {/* Experience List */}

        {experiences.map((item) => (

          <motion.article
            key={item.id}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="grid items-center gap-8 border-t border-white/15 py-10 md:grid-cols-[50px_1fr_1fr] lg:grid-cols-[100px_1fr_1fr] lg:gap-12 lg:py-14"
          >

            {/* Number */}

            <motion.span
              variants={fadeUp}
              className={`${geist.className} text-xs tracking-[0.2em] text-[#C4A46A]`}
            >
              {item.id}
            </motion.span>


            {/* Text Content */}

            <motion.div
              variants={fadeUp}
              className="max-w-[450px]"
            >

              <h3
                className={`${instrumentSerif.className} text-3xl leading-tight md:text-[38px] lg:text-[48px]`}
              >
                {item.title}
              </h3>

              <p
                className={`${geist.className} mt-4 max-w-[400px] text-sm leading-relaxed text-[#aeb9ac] md:text-base`}
              >
                {item.description}
              </p>

            </motion.div>


            {/* Experience Image */}

            <motion.div
              variants={imageReveal}
              className="group relative aspect-[4/3] w-full overflow-hidden"
            >

              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 767px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />

            </motion.div>

          </motion.article>

        ))}

      </div>

    </section>
  );
}