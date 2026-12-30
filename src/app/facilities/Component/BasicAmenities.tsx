"use client";

import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";

import {
  ConciergeBell,
  Cigarette,
  Zap,
  ArrowUpDown,
  Refrigerator,
  Sparkles,
  Newspaper,
  CarFront,
  WashingMachine,
  Wifi,
  Snowflake,
  Clock3,
} from "lucide-react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const amenities = [
  {
    name: "Room Service",
    description:
      "Meals, beverages and essentials delivered to the room.",
    icon: ConciergeBell,
  },
  {
    name: "Smoking Room",
    description:
      "Designated rooms for guests who prefer smoking.",
    icon: Cigarette,
  },
  {
    name: "Power Backup",
    description: "Backup power for essential services.",
    icon: Zap,
  },
  {
    name: "Elevator / Lift",
    description: "Comfortable access between floors.",
    icon: ArrowUpDown,
  },
  {
    name: "Refrigerator",
    description: "Available in selected rooms.",
    icon: Refrigerator,
  },
  {
    name: "Housekeeping",
    description: "Clean and comfortable guest rooms.",
    icon: Sparkles,
  },
  {
    name: "Newspaper",
    description: "Access to local and international news.",
    icon: Newspaper,
  },
  {
    name: "Free Parking",
    description: "Complimentary guest parking.",
    icon: CarFront,
  },
  {
    name: "Laundry Service",
    description: "Paid laundry assistance.",
    icon: WashingMachine,
  },
  {
    name: "Wi-Fi",
    description: "Internet connectivity across the hotel.",
    icon: Wifi,
  },
  {
    name: "Air Conditioning",
    description: "Comfortable indoor temperatures.",
    icon: Snowflake,
  },
  {
    name: "Express Check-in & Check-out",
    description: "Convenient front desk procedures.",
    icon: Clock3,
  },
];

export default function BasicAmenities() {
  return (
    <section className="bg-[#eeecdf] px-6 py-20 text-[#16231c] md:px-12 lg:px-[72px] lg:py-32">
      <div className="mx-auto max-w-[1650px]">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid items-end gap-5 border-b border-[#d6d4c8] pb-10 md:grid-cols-[1.5fr_1fr] lg:pb-12"
        >
          {/* Left Heading */}

          <div>
            <p
              className={`${geist.className} mb-4 text-[10px] uppercase tracking-[0.25em] text-[#B49A65]`}
            >
              EVERYDAY ESSENTIALS
            </p>

            <h2
              className={`${instrumentSerif.className} text-[46px] leading-none md:text-[65px] lg:text-[76px]`}
            >
              Basic <span className="italic">Amenities</span>
            </h2>
          </div>

          {/* Right Description */}

          <p
            className={`${geist.className} max-w-[420px] text-sm leading-relaxed text-[#62675d] md:text-base`}
          >
            Twelve dependable conveniences seamlessly
            integrated across the property.
          </p>
        </motion.div>

        {/* Amenities Grid */}

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-14">
          {amenities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                  ease: "easeOut",
                }}
                className="group flex items-start gap-4"
              >
                {/* Icon */}

                <div className="mt-1 shrink-0 text-[#B49A65]">
                  <Icon
                    size={20}
                    strokeWidth={1.3}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Amenity Content */}

                <div>
                  <h3
                    className={`${instrumentSerif.className} text-[25px] leading-tight transition-colors duration-300 group-hover:text-[#a48754] lg:text-[30px]`}
                  >
                    {item.name}
                  </h3>

                  <p
                    className={`${geist.className} mt-2 max-w-[340px] text-sm leading-relaxed text-[#62675d]`}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}