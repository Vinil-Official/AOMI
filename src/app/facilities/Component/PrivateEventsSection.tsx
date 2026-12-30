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

type PrivateEventsSectionProps = {
  image: string | StaticImageData;
};

const events = [
  {
    id: "01",
    title: "Weddings & Receptions",
  },
  {
    id: "02",
    title: "Birthdays & Private Parties",
  },
  {
    id: "03",
    title: "Business Meetings & Retreats",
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

export default function PrivateEventsSection({
  image,
}: PrivateEventsSectionProps) {
  return (
    <section className="bg-[#eeecdf] px-6 py-12 text-[#16231c] md:px-10 lg:px-[60px] lg:py-16">

      <div className="mx-auto grid max-w-[1250px] overflow-hidden bg-[#f5f3e8] lg:grid-cols-[42%_58%]">

        {/* Left Side Content */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="order-2 flex flex-col justify-center px-6 py-8 md:p-8 lg:order-1 xl:p-10"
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
              CELEBRATIONS & GATHERINGS
            </p>

          </motion.div>

          {/* Main Heading */}

          <motion.h2
            variants={fadeUp}
            className={`${instrumentSerif.className} text-[36px] leading-[1.05] md:text-[44px] xl:text-[50px]`}
          >
            Host your

            <span className="block italic">
              Private Events
            </span>

          </motion.h2>

          {/* Description */}

          <motion.p
            variants={fadeUp}
            className={`${geist.className} mt-4 text-[13px] leading-relaxed text-[#62675d] md:text-sm`}
          >
            From grand coastal weddings and milestone birthdays
            to vibrant private parties and executive business
            meetings, discover versatile oceanfront spaces crafted
            for every occasion.
          </motion.p>

          {/* Events List */}

          <div className="mt-6 border-t border-[#dcd9cb]">

            {events.map((event) => (

              <motion.div
                key={event.id}
                variants={fadeUp}
                className="group flex items-center justify-between gap-4 border-b border-[#dcd9cb] py-3"
              >

                <h3
                  className={`${instrumentSerif.className} text-[18px] leading-tight transition-colors duration-300 group-hover:text-[#B49A65] xl:text-[22px]`}
                >
                  {event.title}
                </h3>

                <span
                  className={`${geist.className} shrink-0 text-[10px] tracking-[0.2em] text-[#85877d]`}
                >
                  {event.id}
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
              href="/events"
              className={`${geist.className} group inline-flex items-center justify-center gap-3 bg-[#12231b] px-5 py-3 text-[10px] font-medium tracking-[0.18em] text-[#f5f3e8] transition-colors duration-300 hover:bg-[#B49A65] hover:text-[#12231b]`}
            >
              EXPLORE EVENTS

              <span className="text-base leading-none transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>

            </Link>

            <p
              className={`${geist.className} text-[9px] tracking-[0.2em] text-[#62675d]`}
            >
              BESPOKE VENUES
            </p>

          </motion.div>

        </motion.div>

        {/* Right Side Image */}

        <div className="relative order-1 min-h-[280px] overflow-hidden md:min-h-[350px] lg:order-2 lg:min-h-[480px]">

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
              alt="Private oceanfront event and wedding venue"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover object-center"
            />

          </motion.div>

        </div>

      </div>

    </section>
  );
}