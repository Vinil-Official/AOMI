
"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, useInView, useReducedMotion, type Variants } from "motion/react";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

type ImageSource = string | StaticImageData;

type EstateHeritageProps = {
  estateImage?: ImageSource;
  interiorImage?: ImageSource;
  estateAlt?: string;
  interiorAlt?: string;
  stats?: readonly { value: string; label: string }[];
};

type RevealImageProps = {
  src: ImageSource;
  alt: string;
  direction: "left" | "right";
  delay?: number;
  className?: string;
  caption?: {
    label: string;
    title: string;
  };
};

const textContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.11 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22, transition: { duration: 0 } },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

// Reveal the entire heritage card from its right edge.
// The observer belongs to a non-clipped wrapper.
const heritageCardReveal: Variants = {
  hidden: {
    clipPath: "inset(0% 0% 0% 100%)",
    x: 32,
    opacity: 0.65,
    transition: { duration: 0 },
  },
  visible: {
    clipPath: "inset(0% 0% 0% 0%)",
    x: 0,
    opacity: 1,
    transition: {
      duration: 1.15,
      delay: 0.14,
      ease,
      delayChildren: 0.4,
      staggerChildren: 0.1,
    },
  },
};

// Reference-image demonstration values; confirm actual hotel facilities.
const defaultStats = [
  { value: "48", label: "Suites" },
  { value: "180°", label: "Sea horizon" },
  { value: "24/7", label: "Concierge" },
] as const;

function RevealImage({
  src,
  alt,
  direction,
  delay = 0,
  className = "",
  caption,
}: RevealImageProps) {
  const ref = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);
  const inView = useInView(ref, { amount: 0.2, once: false });
  const reduceMotion = useReducedMotion();
  const show = !!reduceMotion || (loaded && inView);

  // Each complete image frame reveals horizontally from its own side.
  // Only the inner layer moves, so the outer grid never overflows.
  const mask: Variants = {
    hidden: {
      clipPath: direction === "left"
        ? "inset(0% 100% 0% 0%)"
        : "inset(0% 0% 0% 100%)",
      x: direction === "left" ? -32 : 32,
      opacity: 0.7,
      transition: { duration: 0 },
    },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      x: 0,
      opacity: 1,
      transition: { duration: reduceMotion ? 0 : 1.25, delay: reduceMotion ? 0 : delay, ease },
    },
  };

  // Separate layer for the cinematic zoom-out (does not fight the reveal mask).
  const zoom: Variants = {
    hidden: {
      scale: 1.14,
      transition: { duration: 0 },
    },
    visible: {
      scale: 1,
      transition: { duration: reduceMotion ? 0 : 1.85, delay: reduceMotion ? 0 : delay, ease },
    },
  };

  const labelReveal: Variants = {
    hidden: { opacity: 0, x: direction === "left" ? -18 : 18, transition: { duration: 0 } },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : delay + 0.65, ease },
    },
  };

  return (
    <figure
      ref={ref}
      data-reveal-image={direction}
      data-revealed={show}
      className={`group relative isolate m-0 w-full min-w-0 overflow-hidden ${className}`}
    >
      {/* The stable frame stays in place; only this inner mask reveals. */}
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        animate={show ? "visible" : "hidden"}
        variants={mask}
        data-reveal-mask={direction}
        className="absolute inset-0 h-full w-full overflow-hidden bg-[#e1ddd0]"
      >
        <motion.div
          variants={zoom}
          className="absolute inset-0 h-full w-full"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={direction === "left"
              ? "(max-width: 767px) 100vw, (max-width: 1279px) 56vw, 750px"
              : "(max-width: 767px) 100vw, (max-width: 1279px) 42vw, 560px"}
            loading="eager"
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(true)}
            className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:scale-100"
          />
        </motion.div>
      </motion.div>

      {caption && (
        <motion.figcaption
          initial={reduceMotion ? false : "hidden"}
          animate={show ? "visible" : "hidden"}
          variants={labelReveal}
          className="absolute bottom-3 left-3 z-10 w-[min(76%,280px)] bg-[#fbfaf5] px-3 py-3 text-[#17261d] sm:bottom-4 sm:left-4 sm:px-4 lg:bottom-5 lg:left-5"
        >
          <p className={`${geist.className} mb-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#79796b]`}>
            {caption.label}
          </p>
          <p className={`${instrumentSerif.className} text-[20px] leading-[1.12] sm:text-[23px] lg:text-[25px]`}>
            {caption.title}
          </p>
        </motion.figcaption>
      )}
    </figure>
  );
}

export default function EstateHeritageSection({
  estateImage = "/image/heritage/estate.png",
  interiorImage = "/image/heritage/interior.png",
  estateAlt = "Sunlit limestone colonnade and reflecting courtyard",
  interiorAlt = "Sculptural staircase in a warm timber hotel atrium",
  stats = defaultStats,
}: EstateHeritageProps) {
  const reduceMotion = useReducedMotion();
  const heritageRef = useRef<HTMLDivElement>(null);
  const heritageInView = useInView(heritageRef, { amount: 0.2, once: false });
  const heritageShown = !!reduceMotion || heritageInView;

  return (
    <section className={`${geist.className} bg-[#f2efe3] py-8 text-[#102018] sm:py-9 lg:py-8 [@media(min-width:1024px)_and_(max-height:720px)]:py-4`}>
      <div className="mx-auto mt-20 w-full max-w-[1360px] px-5 sm:px-7 lg:px-9 xl:px-[48px]">
        {/* Introduction */}
        <motion.div
          variants={textContainer}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, amount: 0.25 }}
          className="border-b border-[#dcd8cb] pb-4 lg:pb-5 [@media(min-width:1024px)_and_(max-height:720px)]:pb-3"
        >
          <motion.p
            variants={reduceMotion ? undefined : fadeUp}
            className="mb-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#777160] lg:mb-3"
          >
            Welcome to Sahana Castle
          </motion.p>

          <motion.h2
            variants={reduceMotion ? undefined : fadeUp}
            className={`${instrumentSerif.className} max-w-[940px] text-[32px] leading-[1.04] sm:text-[37px] lg:text-[46px] xl:text-[52px] [@media(min-width:1024px)_and_(max-height:720px)]:text-[38px]`}
          >
            A coastal estate shaped by light,{" "}
            <span className="sm:block">stone, and quiet hospitality.</span>
          </motion.h2>
        </motion.div>

        <div className="mt-4 grid min-w-0 gap-4 md:grid-cols-[minmax(0,1.43fr)_minmax(0,1fr)] md:items-stretch md:min-h-[clamp(330px,calc(100svh_-_320px),560px)] md:gap-5 lg:mt-5 lg:gap-6 [@media(min-width:1024px)_and_(max-height:720px)]:mt-3 [@media(min-width:1024px)_and_(max-height:720px)]:gap-4">
          {/* Left: Large estate image — horizontal curtain reveal */}
          <RevealImage
            src={estateImage}
            alt={estateAlt}
            direction="left"
            className="aspect-[4/3] md:aspect-auto md:min-h-0"
            caption={{
              label: "The Estate",
              title: "Limestone arches & sunlit sea verandas",
            }}
          />

          {/* Right: Heritage card and second image */}
          <div className="flex min-w-0 flex-col gap-3 lg:gap-4">
            <div ref={heritageRef} className="min-w-0 overflow-hidden">
            <motion.article
              data-heritage-card
              data-revealed={heritageShown}
              variants={reduceMotion ? undefined : heritageCardReveal}
              initial={reduceMotion ? false : "hidden"}
              animate={heritageShown ? "visible" : "hidden"}
              transition={reduceMotion ? { duration: 0 } : undefined}
              className="flex min-w-0 flex-col justify-between bg-[#10241c] p-4 text-[#f4f3e9] sm:p-5 lg:p-6 [@media(min-width:1024px)_and_(max-height:720px)]:p-4"
            >
              <motion.p
                variants={reduceMotion ? undefined : fadeUp}
                className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d3b77e] lg:mb-3"
              >
                The Heritage
              </motion.p>

              <motion.p
                variants={reduceMotion ? undefined : fadeUp}
                className="text-[13px] leading-[1.6] text-[#e0e5da] md:text-[12px] lg:text-[14px] lg:leading-[1.55] [@media(min-width:1024px)_and_(max-height:720px)]:text-[12px]"
              >
                Positioned along the southernmost shore of India, Hotel
                Sahana Castle pairs colonnaded courtyards and handcrafted
                timber with unobstructed views of the meeting seas.
                Every threshold is paced for unhurried mornings and
                candlelit evenings.
              </motion.p>

              {/* Stat labels / values from the supplied layout */}
              <motion.dl
                variants={reduceMotion ? undefined : fadeUp}
                className={`mt-3 grid border-t border-[#ffffff20] pt-3 lg:mt-4 lg:pt-4 [@media(min-width:1024px)_and_(max-height:720px)]:mt-3 [@media(min-width:1024px)_and_(max-height:720px)]:pt-3 ${
                  stats.length === 3 ? "grid-cols-3" : "grid-cols-[repeat(auto-fit,minmax(76px,1fr))]"
                }`}
              >
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`flex min-w-0 flex-col px-1.5 first:pl-0 sm:px-2 lg:px-4 ${
                      index === 0 ? "" : "border-l border-[#ffffff20]"
                    }`}
                  >
                    <dt className="order-2 mt-1.5 break-words text-[9px] font-medium uppercase leading-tight tracking-[0.09em] text-[#c8d2c5] lg:text-[10px]">
                      {stat.label}
                    </dt>
                    <dd className={`${instrumentSerif.className} order-1 text-[26px] leading-none text-[#d6bb82] sm:text-[29px] lg:text-[34px] [@media(min-width:1024px)_and_(max-height:720px)]:text-[28px]`}>
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </motion.article>
            </div>

            {/* Bottom right: right-to-left curtain reveal */}
            <RevealImage
              src={interiorImage}
              alt={interiorAlt}
              direction="right"
              delay={0.28}
              className="aspect-[16/10] min-h-[160px] flex-1 md:aspect-auto md:min-h-[145px] lg:min-h-[140px] [@media(min-width:1024px)_and_(max-height:720px)]:min-h-[120px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
