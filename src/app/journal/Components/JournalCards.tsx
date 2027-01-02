"use client";

import Image from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";

import Section from "../../../../Components/Section";
import { journalData } from "../[slug]/Component/JournalDB";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

export default function JournalCards() {
  return (
    <Section className="bg-[#eeecdf] py-12 text-[#16231c] lg:py-20">

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">

        {journalData.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: false,
              amount: 0.15,
            }}
            transition={{
              duration: 0.6,
              delay: (index % 3) * 0.12,
              ease: "easeOut",
            }}
            className="group"
          >

            {/* Entire Journal Card Clickable */}

            <Link
              href={`/journal/${item.slug}`}
              className="block h-full rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#94764b]"
            >

              {/* Card Image */}

              <div className="relative aspect-square w-full overflow-hidden rounded-md bg-[#d6d4c8]">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

              </div>

              {/* Card Content */}

              <div className="mt-5">

                {/* Category & Duration */}

                <div
                  className={`${geist.className} flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.2em]`}
                >
                  <span className="text-[#B49A65]">
                    {item.journalCategory}
                  </span>

                  <span className="text-[#62675d]">
                    ·
                  </span>

                  <span className="text-[#62675d]">
                    {item.journalDuration}
                  </span>

                </div>

                {/* Journal Title */}

                <h3
                  className={`${instrumentSerif.className} mt-4 text-[28px] leading-tight transition-colors duration-300 group-hover:text-[#94764b] lg:text-[34px]`}
                >
                  {item.title}
                </h3>

                {/* Journal Description */}

                <p
                  className={`${geist.className} mt-3 text-sm leading-relaxed text-[#62675d]`}
                >
                  {item.journalContent}
                </p>

                {/* Read Article */}

                <div className="mt-5 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#94764b]">

                  Read Article

                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>

                </div>

              </div>

            </Link>

          </motion.article>
        ))}

      </div>

    </Section>
  );
}