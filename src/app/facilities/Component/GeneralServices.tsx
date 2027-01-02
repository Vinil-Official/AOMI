"use client";

import Image from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";
import Section from "../../../../Components/Section";
import Gym from "@/Resourse_Base/gym.jpeg"
import Room_service from "@/Resourse_Base/room_service.jpeg"
import  shared_lounge from "@/Resourse_Base/shared_lounge.jpeg"
import rooftop_bar from "@/Resourse_Base/rooftop_bar.jpeg"
import Restaurent from "@/Resourse_Base/restaurant.jpeg"
import Pool from "@/Resourse_Base/01_infinity_swimming_pool.webp"
import Acom from "@/Resourse_Base/11_housekeeping.webp"


const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const services = [
  {
    id: 1,
    name: "Concierge",
    description: "Assistance with bookings and recommendations.",
    image:Gym,
    layout: "tall",
  },
  {
    id: 2,
    name: "Wheelchair Access",
    description: "Accessible movement within the property.",
    image: Room_service,
    layout: "tall",
  },
  {
    id: 3,
    name: "Multilingual Staff",
    description: "Assistance in multiple languages.",
    image: shared_lounge,
    layout: "compact",
  },
  {
    id: 4,
    name: "Luggage Assistance",
    description: "Support during arrival and departure.",
    image:  rooftop_bar,
    layout: "compact",
  },
  {
    id: 5,
    name: "Doctor on Call",
    description: "Medical assistance when needed.",
    image: Restaurent,
    layout: "tall",
  },
  {
    id: 6,
    name: "Ticket / Tour Assistance",
    description: "Help arranging sightseeing and tours.",
    image: Pool,
    layout: "tall",
  },
  {
    id: 7,
    name: "Facilities for Guests with Disability",
    description:
      "Accessibility-focused guest facilities thoughtfully integrated across the property.",
    image: Acom,
    layout: "full",
  },
];

export default function GeneralServices() {
  return (
    <Section className="bg-[#eeecdf] py-16 text-[#16231c] lg:py-24">

      {/* Section Heading */}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{
          duration: 0.6,
          ease: "easeOut",
        }}
        className="mb-12 grid items-end gap-5 md:grid-cols-[1.4fr_1fr] lg:mb-16"
      >
        <div>
          <p
            className={`${geist.className} mb-4 text-[11px] uppercase tracking-[0.25em] text-[#B49A65]`}
          >
            ATTENTIVE CARE
          </p>

          <h2
            className={`${instrumentSerif.className} text-[46px] leading-none md:text-[65px] lg:text-[76px]`}
          >
            General <span className="italic">Services</span>
          </h2>
        </div>

        <p
          className={`${geist.className} max-w-[450px] text-sm leading-relaxed text-[#62675d] lg:text-base`}
        >
          Seven dedicated guest services thoughtfully
          arranged for effortless arrivals, accessibility,
          and local discovery.
        </p>
      </motion.div>

      {/* Services Grid */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">

        {services.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{
              once: false,
              amount: 0.15,
            }}
            transition={{
              duration: 0.55,
              delay: (index % 2) * 0.12,
              ease: "easeOut",
            }}
            className={`group grid overflow-hidden border border-[#d6d4c8]/40 bg-[#f5f2e8] ${
              item.layout === "full"
                ? "min-h-[180px] grid-cols-[35%_1fr] md:col-span-2 md:grid-cols-[28%_1fr] lg:min-h-[220px]"
                : "grid-cols-[38%_1fr]"
            }`}
          >

            {/* Left Side Image */}

            <div className="relative min-h-full w-full overflow-hidden bg-[#d6d4c8]">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="(max-width: 767px) 38vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>

            {/* Right Side Content */}

            <div className="flex min-w-0 flex-col justify-center px-4 py-6 md:px-6 lg:px-8">

              <p
                className={`${geist.className} mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B49A65]`}
              >
                {String(item.id).padStart(2, "0")} —{" "}
                {item.layout === "full"
                  ? "ACCESSIBILITY"
                  : "SERVICE"}
              </p>

              <h3
                className={`${instrumentSerif.className} text-[26px] leading-tight transition-colors duration-300 group-hover:text-[#94764b] lg:text-[36px]`}
              >
                {item.name}
              </h3>

              <p
                className={`${geist.className} mt-3 max-w-[700px] text-xs leading-relaxed text-[#62675d] md:text-sm lg:text-base`}
              >
                {item.description}
              </p>

            </div>
          </motion.article>
        ))}

      </div>

    </Section>
  );
}