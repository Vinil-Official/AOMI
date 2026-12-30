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

type CulinarySectionProps = {
  image: string | StaticImageData;
};

const menuItems = [
  {
    id: "01",
    title: "Seasonal Tasting Menu",
  },
  {
    id: "02",
    title: "Coastal Seafood & Grill",
  },
  {
    id: "03",
    title: "Cellar & Botanical Pairings",
  },
];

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

export default function CulinarySection({
  image,
}: CulinarySectionProps) {
  return (
    <section className="bg-[#eeecdf] px-6 py-12 text-[#16231c] md:px-10 lg:px-[60px] lg:py-16">

      <div className="mx-auto grid max-w-[1250px] overflow-hidden bg-[#f5f3e8] lg:grid-cols-[58%_42%]">

        {/* Left Side Image */}

        <div className="relative min-h-[280px] overflow-hidden md:min-h-[350px] lg:min-h-[480px]">

          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
            className="absolute inset-0"
          >

            <Image
              src={image}
              alt="Luxury restaurant dining interior"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />

          </motion.div>

        </div>

        {/* Right Side Content */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="flex flex-col justify-center px-6 py-8 md:p-8 xl:p-10"
        >

          {/* Subtitle */}

          <motion.div
            variants={fadeUp}
            className="mb-4 flex items-center gap-3"
          >

            <span className="h-px w-6 bg-[#B49A65]" />

            <p
              className={`${geist.className} text-[10px] font-medium tracking-[0.25em] text-[#B49A65]`}
            >
              CURATED GASTRONOMY
            </p>

          </motion.div>

          {/* Main Heading */}

          <motion.h2
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[36px] leading-[1.05] md:text-[44px] xl:text-[50px]`}
          >
            Explore the

            <span className="block italic">
              Culinary Menu
            </span>
          </motion.h2>

          {/* Description */}

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-4 text-[13px] leading-relaxed text-[#62675d] md:text-sm`}
          >
            From seasonal coastal tasting courses to biodynamic
            cellar pairings, step inside our kitchen and discover
            dishes crafted daily.
          </motion.p>

          {/* Menu List */}

          <div className="mt-6 border-t border-[#dcd9cb]">

            {menuItems.map((item) => (

              <motion.div
                key={item.id}
                variants={fadeUp}
                className="group flex items-center justify-between gap-4 border-b border-[#dcd9cb] py-3"
              >

                <h3
                  className={`${instrumentSerif.className} text-[18px] leading-tight transition-colors duration-300 group-hover:text-[#B49A65] xl:text-[22px]`}
                >
                  {item.title}
                </h3>

                <span
                  className={`${geist.className} shrink-0 text-[10px] tracking-[0.2em] text-[#85877d]`}
                >
                  {item.id}
                </span>

              </motion.div>

            ))}

          </div>

          {/* Bottom Button */}

          <motion.div
            variants={fadeUp}
            className="mt-6 flex flex-wrap items-center justify-between gap-4"
          >

            <Link
              href="/menu"
              className={`${geist.className} group inline-flex items-center justify-center gap-3 bg-[#12231b] px-5 py-3 text-[10px] font-medium tracking-[0.18em] text-[#f5f3e8] transition-colors duration-300 hover:bg-[#B49A65] hover:text-[#12231b]`}
            >
              VIEW FULL MENU

              <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </Link>

            <p
              className={`${geist.className} text-[9px] tracking-[0.2em] text-[#62675d]`}
            >
              DINING & BAR
            </p>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}