"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { useRef, useState } from "react";
import Section from "../../../../Components/Section";

const geist = Geist({ subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

type GalleryImage = string | StaticImageData;

type HomeGallerySectionProps = {
  images: {
    arrival: GalleryImage;
    atrium: GalleryImage;
    suite: GalleryImage;
    pool: GalleryImage;
    dining: GalleryImage;
    lounge: GalleryImage;
  };
  galleryHref?: string;
};

type GalleryItem = {
  id: string;
  category: string;
  title: string;
  detail: string;
  image: GalleryImage;
};

const fadeUp: Variants = {
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.75, ease: "easeOut" },
  },
};

function ArrowUpRight() {
  return (
    <span aria-hidden="true" className="relative block size-3 shrink-0">
      <span className="absolute right-0 top-0 size-2 border-r border-t border-current" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 -rotate-45 bg-current" />
    </span>
  );
}

function GalleryCard({
  item,
  featured = false,
  wide = false,
  onOpen,
}: {
  item: GalleryItem;
  featured?: boolean;
  wide?: boolean;
  onOpen: () => void;
}) {
  const reducedMotion = useReducedMotion();

  const reveal: Variants = {
    hidden: {
      clipPath: wide
        ? "inset(0% 100% 0% 0%)"
        : "inset(0% 0% 0% 100%)",
    },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: 1.2,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.article
      data-gallery-card={item.id}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: 0.16 }}
      className="min-w-0"
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Enlarge ${item.title}`}
        aria-haspopup="dialog"
        className="group flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94764b]"
      >
        <div
          className={`relative w-full overflow-hidden ${
            featured
              ? "aspect-[4/3] sm:aspect-auto sm:h-[clamp(220px,26vw,370px)]"
              : "aspect-[4/3]"
          }`}
        >
          <motion.div
            variants={reducedMotion ? undefined : reveal}
            className="absolute inset-0"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes={
                featured
                  ? wide
                    ? "(max-width: 639px) 90vw, (max-width: 1023px) 55vw, (max-width: 1279px) 48vw, 700px"
                    : "(max-width: 639px) 90vw, (max-width: 1023px) 36vw, (max-width: 1279px) 33vw, 500px"
                  : "(max-width: 639px) 90vw, (max-width: 1023px) 45vw, (max-width: 1279px) 21vw, 300px"
              }
              className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </motion.div>

          {/* Photo number and category */}
          <motion.span
            variants={reducedMotion ? undefined : fadeUp}
            className="absolute left-2 top-2 bg-[#102018]/90 px-2.5 py-1 text-[9px] font-semibold tracking-[0.16em] text-[#dfc48c]"
          >
            {item.id} · {item.category}
          </motion.span>

          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 flex size-7 items-center justify-center bg-[#102018]/80 text-base text-[#f2efe3] transition-colors group-hover:bg-[#B49A65] group-hover:text-[#102018]"
          >
            <ArrowUpRight />
          </span>
        </div>

        {/* Photo caption */}
        <motion.div
          variants={reducedMotion ? undefined : fadeUp}
          className={`flex w-full flex-1 gap-1.5 bg-white px-3 py-2.5 ${
            featured
              ? "flex-wrap items-center justify-between"
              : "flex-col"
          }`}
        >
          <h3
            className={`${instrumentSerif.className} min-w-0 text-[19px] leading-tight text-[#102018] lg:text-[20px]`}
          >
            {item.title}
          </h3>
          <p className="text-[9px] font-medium tracking-[0.18em] text-[#62675d] uppercase">
            {item.detail}
          </p>
        </motion.div>
      </button>
    </motion.article>
  );
}

export default function HomeGallerySection({
  images,
  galleryHref = "/gallery",
}: HomeGallerySectionProps) {
  const reducedMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items: GalleryItem[] = [
    {
      id: "01",
      category: "ARCHITECTURE",
      title: "The Grand Colonnade & Arrival Court",
      detail: "Golden hour",
      image: images.arrival,
    },
    {
      id: "02",
      category: "ARCHITECTURE",
      title: "Teak & Limestone Atrium",
      detail: "East wing",
      image: images.atrium,
    },
    {
      id: "03",
      category: "SUITES",
      title: "Oceanfront Horizon Suite",
      detail: "180° sea view",
      image: images.suite,
    },
    {
      id: "04",
      category: "POOL",
      title: "Saltwater Infinity Edge",
      detail: "Sunlit deck",
      image: images.pool,
    },
    {
      id: "05",
      category: "DINING",
      title: "The Castle Kitchen Table",
      detail: "Chef's tasting",
      image: images.dining,
    },
    {
      id: "06",
      category: "LOUNGE",
      title: "Lantern-Lit Evening Terrace",
      detail: "Dusk & sea breeze",
      image: images.lounge,
    },
  ];

  const activeItem =
    activeIndex === null ? null : items[activeIndex];

  function openPhoto(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function movePhoto(step: number) {
    setActiveIndex((current) =>
      current === null
        ? 0
        : (current + step + items.length) % items.length
    );
  }

  return (
    <section
      aria-label="Hotel photo gallery"
      className={`${geist.className} w-full bg-[#f2efe3] py-14 text-[#102018] sm:py-20 lg:py-24`}
    >
      <Section>
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, amount: 0.2 }}
          variants={reducedMotion ? undefined : fadeUp}
          className="border-b border-[#d7d2c4] pb-7 text-center"
        >
          <p className="mb-4 text-[10px] font-medium tracking-[0.25em] text-[#62675d]">
            GALLERY
          </p>
          <h2
            className={`${instrumentSerif.className} text-[38px] leading-[1.06] font-normal sm:text-[48px] lg:text-[56px]`}
          >
            Spaces bathed in coastal light
          </h2>
        </motion.div>

        {/* Row 1 — two large images */}
        <div className="mt-6 grid min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-4">
          {items.slice(0, 2).map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              featured
              wide={index === 0}
              onOpen={() => openPhoto(index)}
            />
          ))}
        </div>

        {/* Row 2 — four smaller images */}
        <div className="mt-3 grid min-w-0 grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:mt-4 lg:grid-cols-4 lg:gap-4">
          {items.slice(2).map((item, index) => (
            <GalleryCard
              key={item.id}
              item={item}
              wide={index % 2 === 0}
              onOpen={() => openPhoto(index + 2)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-col gap-4 border-t border-[#d7d2c4] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] leading-relaxed text-[#62675d]">
            Kanyakumari, Tamil Nadu · Captured across golden hour,
            monsoon mist, and candlelit evenings.
          </p>
          <Link
            href={galleryHref}
            className="inline-flex min-h-10 w-fit shrink-0 items-center justify-center gap-2 bg-[#102018] px-5 py-3 text-[10px] font-semibold tracking-[0.1em] text-[#f2efe3] transition-colors hover:bg-[#B49A65] hover:text-[#102018] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#94764b]"
          >
            EXPLORE FULL GALLERY <ArrowUpRight />
          </Link>
        </div>
      </Section>

      {/* Native dialog: click a gallery card to view the photograph. */}
      <dialog
        ref={dialogRef}
        aria-label="Enlarged gallery photograph"
        onClose={() => setActiveIndex(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            movePhoto(-1);
          }
          if (event.key === "ArrowRight") {
            event.preventDefault();
            movePhoto(1);
          }
        }}
        className="fixed inset-0 m-auto max-h-[92dvh] w-[94vw] max-w-[1100px] overflow-auto border border-white/15 bg-[#102018] p-3 text-[#f2efe3] backdrop:bg-black/80 backdrop:backdrop-blur-sm sm:p-5"
      >
        <div className="flex items-center justify-between gap-3 pb-3">
          <p aria-live="polite" className="text-xs tracking-[0.12em] text-[#dfc48c]">
            {activeIndex === null ? "" : `${activeIndex + 1} / ${items.length}`}
          </p>
          <button
            type="button"
            aria-label="Close photo viewer"
            onClick={() => dialogRef.current?.close()}
            className="flex size-10 cursor-pointer items-center justify-center border border-white/20 text-2xl hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
          >
            ×
          </button>
        </div>

        {activeItem && (
          <>
            <div className="relative h-[min(65dvh,620px)] w-full">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="(max-width: 1150px) 94vw, 1100px"
                className="object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className={`${instrumentSerif.className} text-[24px] leading-tight`}>
                  {activeItem.title}
                </p>
                <p className="mt-1 text-[10px] tracking-[0.15em] text-[#dfc48c] uppercase">
                  {activeItem.detail}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={() => movePhoto(-1)}
                  className="flex size-10 cursor-pointer items-center justify-center border border-white/20 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={() => movePhoto(1)}
                  className="flex size-10 cursor-pointer items-center justify-center border border-white/20 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-[#dfc48c]"
                >
                  →
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
