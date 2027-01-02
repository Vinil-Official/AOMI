"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";

import Section from "../../../../../Components/Section";
import PoolImg from "@/Resourse_Base/01_infinity_swimming_pool.webp";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const faqs = [
  {
    id: "01",
    category: "LOCATION",
    question: "What is the best area to stay in Kanyakumari?",
    answer:
      "Staying along Beach Road near the confluence of the three seas offers direct access to sunrise views, coastal dining, and local landmarks without city noise.",
  },
  {
    id: "02",
    category: "AMENITIES",
    question: "What amenities are included at The Beach Bay?",
    answer:
      "Guests enjoy oceanfront suites, an infinity swimming pool, The Coastal Table restaurant, Rooftop Sunset Bar, luxury spa, fitness studio, 24/7 room service, and secure parking.",
  },
  {
    id: "03",
    category: "RESERVATIONS",
    question: "When should I book a stay in Kanyakumari?",
    answer:
      "It is best to reserve early between October and March, or for weekend and holiday stays, when oceanfront suites and sunrise-facing verandas fill quickly.",
  },
  {
    id: "04",
    category: "EXPERIENCE",
    question: "Is staying near the beach worth it?",
    answer:
      "Yes. Waking up steps from the shoreline gives you uninterrupted dawn views over the bay, cool sea breezes on private verandas, and an unhurried coastal atmosphere.",
  },
];

type FAQCardSectionProps = {
  backgroundImage?: string | StaticImageData;
};

export default function FAQCardSection({
  backgroundImage = PoolImg,
}: FAQCardSectionProps) {

  return (
    <Section className="relative isolate overflow-hidden bg-[#102018] py-16 text-[#f5f2e8] lg:py-24">

      {/* Background Image */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >

        <Image
          src={backgroundImage}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover blur-[10px]"
        />

        {/* Dark Background Overlay */}

        <div className="absolute inset-0 bg-[#102018]/65" />

        {/* Gradient Overlay */}

        <div className="absolute inset-0 bg-linear-to-b from-[#102018]/20 via-[#102018]/30 to-[#102018]/70" />

      </div>

      {/* Section Header */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: false,
          amount: 0.2,
        }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8 lg:mb-12"
      >

        {/* Left Heading */}

        <div>

          <p
            className={`${geist.className} mb-4 text-[11px] uppercase tracking-[0.25em] text-[#B49A65]`}
          >
            GUEST INFORMATION
          </p>

          <h2
            className={`${instrumentSerif.className} text-[38px] leading-tight md:text-[48px] lg:text-[56px]`}
          >
            FAQs About{" "}

            <span className="italic">
              Best Beach Resort
            </span>

          </h2>

        </div>

        {/* Ask Our Concierge */}

        {/* <Link
          href="/enquiry"
          className={`${geist.className} group inline-flex items-center gap-3 border-b border-[#B49A65]/30 pb-2 text-[11px] uppercase tracking-[0.2em] text-[#B49A65] transition-colors hover:text-white`}
        >

          ASK OUR CONCIERGE

          <span className="transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>

        </Link> */}

      </motion.div>

      {/* FAQ Cards Grid */}

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">

        {faqs.map((item, index) => (

          <motion.article
            key={item.id}
            initial={{
              opacity: 0,
              y: 20,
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
              delay: (index % 2) * 0.12,
              ease: "easeOut",
            }}
            className="group flex h-full flex-col border border-white/10 bg-[#102018]/65 p-6 backdrop-blur-sm transition-colors duration-500 hover:border-[#B49A65]/40 hover:bg-[#102018]/85 lg:p-8"
          >

            {/* Card Number & Category */}

            <p
              className={`${geist.className} mb-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B49A65]`}
            >
              {item.id} · {item.category}
            </p>

            {/* FAQ Question */}

            <h3
              className={`${instrumentSerif.className} mb-3 text-[25px] leading-tight text-[#f5f2e8] transition-colors duration-300 group-hover:text-[#d3af70] lg:text-[30px]`}
            >
              {item.question}
            </h3>

            {/* FAQ Answer */}

            <p
              className={`${geist.className} text-sm leading-[1.8] text-[#d1d8d2]`}
            >
              {item.answer}
            </p>

          </motion.article>

        ))}

      </div>

    </Section>
  );
}