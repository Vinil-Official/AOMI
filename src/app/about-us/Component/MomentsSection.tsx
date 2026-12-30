"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Geist, Instrument_Serif } from "next/font/google";
import Day from "@/Resourse_Base/Day.webp"
import Night from "@/Resourse_Base/Night.webp"

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const moments = [
  {
    image: Day,
    title: "BY DAY — SUNLIT SERENITY",
  },
  {
    image: Night,
    title: "BY NIGHT — GOLDEN SANCTUARY",
  },
];

const values = [
  {
    id: "01",
    title: "Timeless Elegance",
    description:
      "Natural stone, honest timber and serene proportions crafted to endure beyond passing trends.",
  },
  {
    id: "02",
    title: "Personalised Hospitality",
    description:
      "Attentive, discreet service tailored to the preferences and rhythms of each guest.",
  },
  {
    id: "03",
    title: "Thoughtful Sustainability",
    description:
      "Care for our surrounding landscape through local sourcing and low-impact craft.",
  },
  {
    id: "04",
    title: "Exceptional Experiences",
    description:
      "Curated private journeys, culinary discoveries and restorative rituals.",
  },
];

export default function MomentsSection() {
  return (
    <section>

      {/* Day and Night Images */}

      <div className="grid grid-cols-1 overflow-hidden bg-[#102018] md:grid-cols-2">

        {moments.map((item, index) => (

          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 1.02 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: 0.8,
              delay: index * 0.15,
              ease: "easeOut",
            }}
            className="relative h-[400px] w-full overflow-hidden md:h-[600px] lg:h-[750px]"
          >

            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover"
            />

            {/* Image Bottom Overlay */}

            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />


            {/* Image Label */}

            <p className={`${geist.className} absolute bottom-6 left-6 bg-[#102018]/80 px-4 py-2 text-[10px] font-medium tracking-[0.2em] text-[#C4A46A] md:bottom-8 md:left-10`}>
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>


      {/* Dark Green Content Section */}

      <div className="bg-[#102018] px-6 py-16 text-[#f5f2e8] md:px-12 lg:px-[72px] lg:py-24">

        <div className="mx-auto grid max-w-[1620px] items-center gap-8 md:grid-cols-2">

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className={`${instrumentSerif.className} text-[42px] leading-[1.1] md:text-[58px] lg:text-[72px]`}
          >
            Every moment has its
            <span className="block">
              own <span className="italic">kind of magic.</span>
            </span>
          </motion.h2>


          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{
              duration: 0.5,
              delay: 0.15,
            }}
            className={`${geist.className} max-w-[450px] text-sm leading-relaxed text-[#aeb9ac] md:justify-self-end md:text-base`}
          >
            From peaceful mornings to unforgettable evenings,
            discover a destination designed around the art
            of living well.
          </motion.p>

        </div>

      </div>


      {/* What Defines Us Section */}

      <div className="bg-[#eeecdf] px-6 py-20 text-[#26352b] md:px-12 lg:px-[72px] lg:py-28">

        <div className="mx-auto max-w-[1620px]">

          {/* Subtitle */}

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.4 }}
            className={`${geist.className} mb-5 text-xs font-medium tracking-[0.25em] text-[#62675d]`}
          >
            WHAT DEFINES US
          </motion.p>


          {/* Heading */}

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.5 }}
            className={`${instrumentSerif.className} mb-12 text-[42px] leading-tight md:text-[58px] lg:text-[72px]`}
          >
            Beyond expectations.{" "}
            <span className="italic">Always.</span>
          </motion.h2>


          {/* Four Column Grid */}

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {values.map((item, index) => (

              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className="border-t border-[#C4A46A] pt-5"
              >

                <p className={`${geist.className} mb-3 text-xs tracking-[0.2em] text-[#94764b]`}>
                  {item.id}
                </p>


                <h3 className={`${instrumentSerif.className} mb-3 text-[26px] leading-tight lg:text-[30px]`}>
                  {item.title}
                </h3>


                <p className={`${geist.className} text-sm leading-relaxed text-[#62675d]`}>
                  {item.description}
                </p>

              </motion.article>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}