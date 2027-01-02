"use client";

import Image from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";
import Section from "../../../../Components/Section";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

export default function OtherFacilities() {
  return (
    <Section className="bg-[#f5f2e8] py-12 text-[#16231c] lg:py-20">

      <div className="grid items-center gap-8 md:grid-cols-[32%_1fr] lg:gap-12">

        {/* Left Side - Image */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="group relative aspect-[4/3] w-full overflow-hidden bg-[#d6d4c8]"
        >
          <Image
            src="/images/facilities/cloakroom.webp"
            alt="Hotel cloakroom"
            fill
            sizes="(max-width: 767px) 100vw, 32vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </motion.div>

        {/* Right Side - Content */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{
            duration: 0.6,
            delay: 0.15,
            ease: "easeOut",
          }}
        >
          <p
            className={`${geist.className} mb-3 text-[11px] uppercase tracking-[0.25em] text-[#B49A65]`}
          >
            OTHER FACILITIES
          </p>

          <h2
            className={`${instrumentSerif.className} text-[38px] leading-tight md:text-[46px] lg:text-[54px]`}
          >
            Cloakroom
          </h2>

          <p
            className={`${geist.className} mt-4 max-w-[750px] text-sm leading-relaxed text-[#62675d] lg:text-lg`}
          >
            A convenient space where guests can safely store
            their belongings when needed.
          </p>
        </motion.div>

      </div>

    </Section>
  );
}