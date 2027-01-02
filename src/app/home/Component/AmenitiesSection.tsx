"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Section from "../../../../Components/Section";
import { Geist, Instrument_Serif } from "next/font/google";
import { useState } from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

const geist = Geist({ subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

type AmenityImage = string | StaticImageData;
type Category = "Signature" | "Wellness" | "Dining" | "Guest Services";

const categories: Category[] = [
  "Signature",
  "Wellness",
  "Dining",
  "Guest Services",
];

type AmenitiesSectionProps = {
  images: {
    pool: AmenityImage;
    dining: AmenityImage;
    rooftop: AmenityImage;
    gym: AmenityImage;
    roomService: AmenityImage;
    housekeeping: AmenityImage;
  };
  backgroundImage?: AmenityImage;
  facilitiesHref?: string;
};

type Amenity = {
  id: string;
  name: string;
  description: string;
  label: string;
  hours: string;
  image: AmenityImage;
  categories: Category[];
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const imageReveal: Variants = {
  hidden: { clipPath: "inset(0% 100% 0% 0%)" },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
  },
};

function AmenityCard({ item }: { item: Amenity }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.article
      data-amenity={item.id}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: 0.18 }}
      variants={reducedMotion ? undefined : reveal}
      className="group flex min-w-0 flex-col overflow-hidden border border-white/15 bg-white/[0.035] backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.07]"
    >
      {/* Only the photograph reveals and zooms; no mustard placeholder. */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <motion.div
          variants={reducedMotion ? undefined : imageReveal}
          className="absolute inset-0"
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, (max-width: 1439px) 23vw, 320px"
            className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </motion.div>
        <span className="absolute left-2.5 top-2.5 bg-[#102018]/90 px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.15em] text-[#dfc48c]">
          {item.label}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4 sm:px-4">
        <h3
          className={`${instrumentSerif.className} text-[25px] leading-[1.12] font-normal text-[#f2efe3] lg:text-[23px]`}
        >
          {item.name}
        </h3>
        <p className="mb-4 mt-2 text-[13px] leading-relaxed text-[#d1d8d2]">
          {item.description}
        </p>
        <div className="mt-auto border-t border-white/10 pt-3">
          <p className="text-[10px] font-semibold tracking-[0.15em] text-[#dfc48c]">
            {item.hours}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function AmenitiesSection({
  images,
  backgroundImage,
  facilitiesHref = "/facilities",
}: AmenitiesSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<Category>("Signature");
  const reducedMotion = useReducedMotion();

  const amenities: Amenity[] = [
    {
      id: "pool",
      name: "Panoramic Infinity Pool",
      description:
        "Heated saltwater edge with shaded teak daybeds facing the horizon.",
      label: "WELLNESS",
      hours: "06:00 AM — 09:00 PM",
      image: images.pool,
      categories: ["Signature", "Wellness"],
    },
    {
      id: "dining",
      name: "The Coastal Kitchen",
      description:
        "Line-caught seafood and heirloom Tamil spice plates served all day.",
      label: "DINING",
      hours: "07:00 AM — 11:00 PM",
      image: images.dining,
      categories: ["Signature", "Dining"],
    },
    {
      id: "rooftop",
      name: "Moonlight Rooftop Bar",
      description:
        "Open-air terrace pours with botanical infusions and sunset ocean views.",
      label: "LOUNGE",
      hours: "05:30 PM — 11:30 PM",
      image: images.rooftop,
      categories: ["Signature", "Dining"],
    },
    {
      id: "gym",
      name: "Sea-View Fitness Studio",
      description:
        "Natural-light studio with cardio equipment, weights and stretch decks.",
      label: "FITNESS",
      hours: "OPEN 24 HOURS",
      image: images.gym,
      categories: ["Signature", "Wellness"],
    },
    {
      id: "room-service",
      name: "In-Room Dining",
      description:
        "Enjoy a thoughtfully prepared meal in the comfort of your own suite.",
      label: "GUEST SERVICES",
      hours: "CONTACT RECEPTION",
      image: images.roomService,
      categories: ["Guest Services"],
    },
    {
      id: "housekeeping",
      name: "Housekeeping",
      description:
        "Attentive room care designed to keep your stay comfortable and relaxed.",
      label: "GUEST SERVICES",
      hours: "CONTACT RECEPTION",
      image: images.housekeeping,
      categories: ["Guest Services"],
    },
  ];

  const visibleAmenities = amenities.filter((item) =>
    item.categories.includes(activeCategory)
  );

  return (
    <section
      aria-label="Hotel amenities"
      className={`${geist.className} relative isolate w-full overflow-hidden bg-[#102018] py-14 text-[#f2efe3] sm:py-20 lg:py-24`}
    >
      {/* Blurred background: this layer does not blur the content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <Image
          src={backgroundImage ?? images.pool}
          alt=""
          fill
          sizes="100vw"
          className="scale-[1.12] object-cover blur-[26px]"
        />
        <div className="absolute inset-0 bg-[#102018]/80" />
        <div className="absolute inset-0 bg-linear-to-b from-[#102018]/20 via-transparent to-[#102018]/65" />
      </div>

      <Section>
        {/* Section heading and category filter */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          variants={reducedMotion ? undefined : reveal}
          className="flex flex-col gap-5 border-b border-white/15 pb-5 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="min-w-0">
            <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-[#dfc48c]">
              #AMENITIES · SAHANA CASTLE
            </p>
            <h2
              className={`${instrumentSerif.className} text-[42px] leading-[1.02] font-normal sm:text-[50px] xl:text-[60px]`}
            >
              Curated coastal living
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter amenities"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer border px-3 py-2 text-[10px] leading-none font-semibold uppercase tracking-[0.12em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#dfc48c] xl:px-4 ${
                    isActive
                      ? "border-[#d1b27a] bg-[#d1b27a] text-[#102018]"
                      : "border-white/15 bg-white/[0.06] text-[#f2efe3] hover:bg-white/15"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Keyed grid replays reveals whenever the filter changes. */}
        <div
          key={activeCategory}
          aria-label={`${activeCategory} amenities`}
          className="mt-6 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3.5 xl:gap-4"
        >
          {visibleAmenities.map((item) => (
            <AmenityCard key={item.id} item={item} />
          ))}
        </div>

        {/* Footer bar */}
        <div className="mt-6 flex flex-col gap-5 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl text-[13px] leading-relaxed text-[#d1d8d2]">
            Every stay includes high-speed fibre Wi-Fi, valet parking, and a
            chilled welcome botanical drink.
          </p>

          <Link
            href={facilitiesHref}
            className="inline-flex min-h-10 w-fit shrink-0 items-center justify-center gap-2 bg-[#d1b27a] px-5 py-3 text-[10px] font-semibold tracking-[0.08em] text-[#102018] transition-colors duration-300 hover:bg-[#e2c68e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc48c]"
          >
            VIEW ALL FACILITIES <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </Section>
    </section>
  );
}
