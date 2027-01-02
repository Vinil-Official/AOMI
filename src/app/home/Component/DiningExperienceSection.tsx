"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import Section from "../../../../Components/Section";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion, useReducedMotion, type Variants } from "motion/react";

const geist = Geist({ subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

type DiningImage = string | StaticImageData;

type DiningExperienceSectionProps = {
  featuredImage: DiningImage;
  cellarImage: DiningImage;
  terraceImage: DiningImage;
  reserveHref?: string;
};

type RevealImageProps = {
  src: DiningImage;
  alt: string;
  className?: string;
  direction: "left" | "right";
  delay?: number;
  sizes: string;
};

function RevealImage({
  src,
  alt,
  className = "",
  direction,
  delay = 0,
  sizes,
}: RevealImageProps) {
  const reducedMotion = useReducedMotion();

  const curtain: Variants = {
    hidden: {
      clipPath:
        direction === "left"
          ? "inset(0% 100% 0% 0%)"
          : "inset(0% 0% 0% 100%)",
    },
    visible: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: 1.25,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const zoom: Variants = {
    hidden: { scale: 1.12 },
    visible: {
      scale: 1,
      transition: {
        duration: 1.8,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.figure
      data-dining-image={direction}
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: false, amount: 0.18 }}
      className={`group relative m-0 min-h-0 min-w-0 overflow-hidden ${className}`}
    >
      <motion.div
        variants={reducedMotion ? undefined : curtain}
        className="absolute inset-0"
      >
        <motion.div
          variants={reducedMotion ? undefined : zoom}
          className="absolute inset-0"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[1600ms] ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </motion.div>
      </motion.div>
    </motion.figure>
  );
}

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const diningHours = [
  { title: "Breakfast Veranda", time: "07:00 AM — 10:30 AM" },
  { title: "Signature Tasting Dinner", time: "07:00 PM — 11:00 PM" },
];

export default function DiningExperienceSection({
  featuredImage,
  cellarImage,
  terraceImage,
  reserveHref = "/reserve",
}: DiningExperienceSectionProps) {
  const reducedMotion = useReducedMotion();
  const textReveal = reducedMotion ? undefined : fadeUp;

  return (
    <section
      aria-label="The dining experience"
      className={`${geist.className} w-full bg-[#f2efe3] py-14 text-[#102018] sm:py-20 lg:py-24`}
    >
      <Section>
        <div className="grid w-full min-w-0 items-center gap-9 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">

          {/* Left — independent image reveals */}
          <div className="grid aspect-[13/10] min-w-0 grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] grid-rows-2 gap-2 sm:gap-3 lg:aspect-auto lg:h-[clamp(330px,calc(100svh_-_220px),520px)] lg:gap-4">
            <RevealImage
              src={featuredImage}
              alt="Chef's signature plated dish"
              direction="left"
              className="row-span-2"
              sizes="(max-width: 1023px) 56vw, (max-width: 1359px) 34vw, 430px"
            />
            <RevealImage
              src={cellarImage}
              alt="Warm, intimate restaurant cellar"
              direction="right"
              delay={0.1}
              sizes="(max-width: 1023px) 40vw, (max-width: 1359px) 24vw, 310px"
            />
            <RevealImage
              src={terraceImage}
              alt="Coastal evening dining setting"
              direction="right"
              delay={0.2}
              sizes="(max-width: 1023px) 40vw, (max-width: 1359px) 24vw, 310px"
            />
          </div>

          {/* Right — dining information */}
          <motion.div
            variants={reducedMotion ? undefined : container}
            initial={reducedMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            className="w-full min-w-0"
          >
            <motion.p
              variants={textReveal}
              className="mb-4 text-[10px] font-medium tracking-[0.24em] text-[#62675d]"
            >
              CULINARY &amp; CELLAR
            </motion.p>

            <motion.h2
              variants={textReveal}
              className={`${instrumentSerif.className} text-[36px] leading-[1.06] font-normal md:text-[44px] xl:text-[48px]`}
            >
              The Dining Experience
            </motion.h2>

            <motion.p
              variants={textReveal}
              className="mt-5 text-[14px] leading-[1.85] text-[#62675d] sm:text-[15px]"
            >
              Our flagship dining room pairs the coastal harvest of
              Kanyakumari with classical wood-fired technique. From morning
              filter coffee on the veranda to seven-course tasting dinners,
              every plate honors provenance.
            </motion.p>

            {/* Dining hours */}
            <motion.dl
              variants={textReveal}
              className="mt-6 space-y-3 border-t border-[#d1ccbe] pt-5 text-[12px]"
            >
              {diningHours.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1"
                >
                  <dt className="font-medium">{item.title}</dt>
                  <dd className="text-[#62675d]">{item.time}</dd>
                </div>
              ))}
            </motion.dl>

            <motion.div variants={textReveal} className="mt-6">
              <Link
                href={reserveHref}
                className="inline-flex min-h-10 items-center justify-center bg-[#102018] px-6 py-3 text-[10px] font-semibold tracking-[0.18em] text-[#f2efe3] transition-colors duration-300 hover:bg-[#B49A65] hover:text-[#102018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#94764b]"
              >
                RESERVE A TABLE
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </Section>
    </section>
  );
}
