"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Geist, Instrument_Serif } from "next/font/google";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

// Gallery Types

type Category =
  | "Pool & Architecture"
  | "Dining & Bar"
  | "Suites & Events";

type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  category: Category;
  image: string | StaticImageData;
  layout: string;
  x: number;
  y: number;
  rotate: number;
};

// Gallery Data

const galleryItems: GalleryItem[] = [
  {
    id: "01",
    title: "Oceanfront Infinity Pool",
    subtitle: "POOL & HORIZON",
    category: "Pool & Architecture",
    image: "/images/gallery/infinity-pool.webp",
    layout:
      "lg:col-start-1 lg:col-span-4 lg:row-start-1 lg:row-span-2",
    x: -38,
    y: 0,
    rotate: -4,
  },
  {
    id: "02",
    title: "Coastal Tasting Table",
    subtitle: "CULINARY STORIES",
    category: "Dining & Bar",
    image: "/images/gallery/coastal-dining.webp",
    layout:
      "lg:col-start-5 lg:col-span-4 lg:row-start-1",
    x: 0,
    y: -45,
    rotate: 3,
  },
  {
    id: "03",
    title: "The Reception Pavilion",
    subtitle: "ARRIVAL SANCTUARY",
    category: "Pool & Architecture",
    image: "/images/gallery/reception.webp",
    layout:
      "lg:col-start-5 lg:col-span-4 lg:row-start-2",
    x: 0,
    y: 35,
    rotate: -3,
  },
  {
    id: "04",
    title: "Rooftop Sunset Lounge",
    subtitle: "TWILIGHT TERRACE",
    category: "Dining & Bar",
    image: "/images/gallery/rooftop.webp",
    layout:
      "lg:col-start-9 lg:col-span-4 lg:row-start-1 lg:row-span-2",
    x: 38,
    y: 0,
    rotate: 4,
  },
  {
    id: "05",
    title: "Oceanfront Event Pavilion",
    subtitle: "CELEBRATIONS & GATHERINGS",
    category: "Suites & Events",
    image: "/images/gallery/events.webp",
    layout:
      "lg:col-start-1 lg:col-span-7 lg:row-start-3",
    x: -28,
    y: 30,
    rotate: -3,
  },
  {
    id: "06",
    title: "Sea-View Suites",
    subtitle: "PRIVATE QUARTERS",
    category: "Suites & Events",
    image: "/images/gallery/suites.webp",
    layout:
      "lg:col-start-8 lg:col-span-5 lg:row-start-3",
    x: 28,
    y: 30,
    rotate: 3,
  },
];

// Filter Categories

const filters = [
  "All Moments",
  "Pool & Architecture",
  "Dining & Bar",
  "Suites & Events",
] as const;

type Filter = (typeof filters)[number];

// Individual Gallery Card

type GalleryCardProps = {
  item: GalleryItem;
  isMosaic: boolean;
  onOpen: (item: GalleryItem) => void;
};

function GalleryCard({
  item,
  isMosaic,
  onOpen,
}: GalleryCardProps) {
  const cardRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: [
      "start end",
      "start 0.75",
      "end 0.25",
      "end start",
    ],
  });

  // Animation Progress

  const range = [0, 1 / 3, 2 / 3, 1];

  // Left and Right Movement

  const x = useTransform(
    scrollYProgress,
    range,
    [`${item.x}%`, "0%", "0%", `${item.x}%`]
  );

  // Top and Bottom Movement

  const y = useTransform(
    scrollYProgress,
    range,
    [`${item.y}%`, "0%", "0%", `${item.y}%`]
  );

  // Rotation Animation

  const rotate = useTransform(
    scrollYProgress,
    range,
    [item.rotate, 0, 0, item.rotate]
  );

  // Scale Animation

  const scale = useTransform(
    scrollYProgress,
    range,
    [0.9, 1, 1, 0.9]
  );

  // Opacity Animation

  const opacity = useTransform(
    scrollYProgress,
    range,
    [0.15, 1, 1, 0.15]
  );

  return (
    <article
      ref={cardRef}
      className={`relative min-w-0 ${
        isMosaic
          ? `aspect-[4/3] sm:aspect-[4/5] lg:aspect-auto ${item.layout}`
          : "aspect-[4/3]"
      }`}
    >

      <motion.button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`View ${item.title}`}
        style={{
          x: reduceMotion ? 0 : x,
          y: reduceMotion ? 0 : y,
          rotate: reduceMotion ? 0 : rotate,
          scale: reduceMotion ? 1 : scale,
          opacity: reduceMotion ? 1 : opacity,
        }}
        className="group absolute inset-0 block h-full w-full cursor-pointer overflow-hidden bg-[#d6d4c8] text-left will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B49A65]"
      >

        {/* Image */}

        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 45vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />

        {/* Image Dark Gradient */}

        <span className="absolute inset-0 bg-gradient-to-t from-[#102018]/90 via-[#102018]/10 to-transparent" />

        {/* View Image Button */}

        <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/50 bg-black/20 text-lg text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          ↗
        </span>

        {/* Image Content */}

        <span className="absolute inset-x-0 bottom-0 block p-5 md:p-6">

          <span
            className={`${geist.className} mb-2 block text-[9px] tracking-[0.2em] text-[#d3b87d]`}
          >
            {item.id} · {item.subtitle}
          </span>

          <span
            className={`${instrumentSerif.className} block text-[24px] leading-tight text-[#f5f2e8] xl:text-[30px]`}
          >
            {item.title}
          </span>

        </span>

      </motion.button>

    </article>
  );
}

// Main Gallery Section

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] =
    useState<Filter>("All Moments");

  const [selectedImage, setSelectedImage] =
    useState<GalleryItem | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const reduceMotion = useReducedMotion();

  const isMosaic = activeFilter === "All Moments";

  const filteredItems = isMosaic
    ? galleryItems
    : galleryItems.filter(
        (item) => item.category === activeFilter
      );

  // Full Screen Image Viewer

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedImage && !dialog.open) {
      dialog.showModal();
    }

    if (!selectedImage && dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  return (
    <section
      id="gallery-grid"
      className="relative isolate overflow-x-clip bg-[#eeecdf] px-6 py-16 text-[#16231c] md:px-12 lg:px-[72px] lg:py-24"
    >

      <div className="mx-auto max-w-[1450px]">

        {/* Section Heading */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]"
        >

          <div>

            <div className="mb-5 flex items-center gap-3">

              <span className="h-px w-7 bg-[#B49A65]" />

              <p
                className={`${geist.className} text-[10px] font-medium tracking-[0.25em] text-[#B49A65]`}
              >
                CURATED INDEX
              </p>

            </div>

            <h2
              className={`${instrumentSerif.className} text-[40px] leading-[1.05] md:text-[54px] lg:text-[65px]`}
            >
              Enjoy an unforgettable stay

              <span className="block italic">
                with coastal charm
              </span>

            </h2>

          </div>

          <div className="max-w-[400px] lg:ml-auto lg:text-right">

            <p
              className={`${geist.className} text-sm leading-relaxed text-[#62675d]`}
            >
              Select any photograph to open the full-screen viewer,
              or filter by space across the resort.
            </p>

            <Link
              href="/facilities"
              className={`${geist.className} mt-5 inline-flex items-center gap-3 text-[10px] font-medium tracking-[0.2em] transition-colors hover:text-[#B49A65]`}
            >
              VIEW ALL FACILITIES
              <span>↗</span>
            </Link>

          </div>

        </motion.div>

        {/* Gallery Filters */}

        <div id="gallery-chapters" className="relative z-10 mt-12 flex scroll-mt-24 flex-wrap items-center justify-between gap-5 border-y border-[#d6d4c8] py-4">

          <div className="flex flex-wrap items-center gap-2">

            {filters.map((filter) => (

              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`${geist.className} px-4 py-3 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors duration-300 ${
                  activeFilter === filter
                    ? "bg-[#12231b] text-[#f5f2e8]"
                    : "bg-[#f5f3e8] text-[#62675d] hover:bg-[#dedbcd]"
                }`}
              >
                {filter}
              </button>

            ))}

          </div>

          {/* Image Count */}

          <p
            aria-live="polite"
            className={`${geist.className} text-[10px] tracking-[0.2em] text-[#62675d]`}
          >
            {String(filteredItems.length).padStart(2, "0")}{" "}
            PHOTOGRAPHS
          </p>

        </div>

        {/* Animated Gallery Mosaic Grid */}

        <div
          className={`mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5 ${
            isMosaic
              ? "lg:grid-cols-12 lg:grid-rows-[clamp(170px,17vw,235px)_clamp(240px,25vw,360px)_clamp(210px,22vw,310px)]"
              : "lg:grid-cols-3"
          }`}
        >

          {filteredItems.map((item) => (

            <GalleryCard
              key={item.id}
              item={item}
              isMosaic={isMosaic}
              onOpen={setSelectedImage}
            />

          ))}

        </div>

      </div>

      {/* Full Screen Gallery Viewer */}

      <dialog
        ref={dialogRef}
        aria-label="Gallery photograph viewer"
        data-lenis-prevent
        onClose={() => setSelectedImage(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            event.currentTarget.close();
          }
        }}
        className="fixed inset-0 m-auto max-h-[95dvh] w-[94vw] max-w-[1400px] overflow-y-auto border-0 bg-[#102018] p-5 text-white backdrop:bg-black/90"
      >

        {selectedImage && (

          <div>

            {/* Close Button */}

            <div className="mb-4 flex justify-end">

              <button
                type="button"
                aria-label="Close image viewer"
                onClick={() => dialogRef.current?.close()}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 text-2xl transition-colors hover:bg-white hover:text-[#102018]"
              >
                ×
              </button>

            </div>

            {/* Selected Image */}

            <div className="relative h-[65dvh] w-full md:h-[72dvh]">

              <Image
                src={selectedImage.image}
                alt={selectedImage.title}
                fill
                sizes="94vw"
                className="object-contain"
              />

            </div>

            <h3
              className={`${instrumentSerif.className} mt-4 text-center text-3xl`}
            >
              {selectedImage.title}
            </h3>

          </div>

        )}

      </dialog>

    </section>
  );
}