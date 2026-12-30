"use client";

import { Geist, Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";
import { Cctv, FireExtinguisher, ShieldCheck } from "lucide-react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

const securityServices = [
  {
    id: 1,
    title: "CCTV Surveillance",
    description: "Monitoring of key property areas.",
    icon: Cctv,
  },
  {
    id: 2,
    title: "Fire Extinguishers",
    description:
      "Equipment placed at designated emergency points.",
    icon: FireExtinguisher,
  },
  {
    id: 3,
    title: "Security Services",
    description:
      "Staff available to support a safe environment.",
    icon: ShieldCheck,
  },
];

export default function SafetySecurity() {
  return (
    <section className="bg-[#102018] px-6 py-16 text-[#f5f2e8] md:px-12 lg:px-[72px] lg:py-24">
      <div className="mx-auto max-w-[1650px]">

        {/* Section Heading */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="mb-12 lg:mb-20"
        >
          <p
            className={`${geist.className} mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-[#B49A65]`}
          >
            PEACE OF MIND
          </p>

          <h2
            className={`${instrumentSerif.className} text-[45px] leading-none md:text-[58px] lg:text-[65px]`}
          >
            Safety & <span className="italic">Security</span>
          </h2>
        </motion.div>

        {/* Security Services */}

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-0">
          {securityServices.map((item, index) => {
            const Icon = item.icon;

            return (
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
                className={`group py-3 ${
                  index !== 0
                    ? "border-t border-white/10 pt-8 md:border-l md:border-t-0 md:pl-8 md:pt-3 lg:pl-12"
                    : ""
                } md:pr-8`}
              >
                {/* Service Icon */}

                <Icon
                  size={23}
                  strokeWidth={1.3}
                  aria-hidden="true"
                  className="mb-5 text-[#B49A65] transition-transform duration-300 group-hover:scale-110"
                />

                {/* Service Title */}

                <h3
                  className={`${instrumentSerif.className} text-[28px] leading-tight transition-colors duration-300 group-hover:text-[#B49A65] lg:text-[34px]`}
                >
                  {item.title}
                </h3>

                {/* Description */}

                <p
                  className={`${geist.className} mt-3 max-w-[350px] text-sm leading-relaxed text-[#b8c2b5] lg:text-base`}
                >
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}