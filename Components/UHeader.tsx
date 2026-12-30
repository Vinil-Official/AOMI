
"use client";
import { Geist, Instrument_Serif } from "next/font/google";
import { motion,type Variants } from "motion/react";

const containerVariants: Variants = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};
const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
});

const geist = Geist({
  weight: ["400", "500"],
  subsets: ["latin"],
});

type HeaderProps = {
  video: string;
  subtitle: string;
  title: string;
  description: string;
};

export default function Header({
  video,
  subtitle,
  title,
  description,
}: HeaderProps) {
  return (
    // <section className="relative h-[500px] bg-[#102018]/80 w-full overflow-hidden md:h-[550px] lg:h-[450px]">

     <section className="relative h-[500px] w-full overflow-hidden md:h-[550px] lg:h-[450px] before:absolute before:inset-0 before:z-10 before:bg-[#102018]/60 before:content-[''] before:pointer-events-none">

  {/* Background Video */}
  <motion.video
    autoPlay
    loop
    muted
    playsInline
    initial={{ opacity: 0, scale: 1.05 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.5, ease: "easeOut" }}
    className="absolute inset-0 h-full w-full object-cover"
    src={video}
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/30" />

  {/* Header Content */}
  <motion.div
    variants={containerVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: false, amount: 0.2 }}
    className="relative z-10 flex h-full flex-col items-center justify-center px-6 pt-16 text-center"
  >

    {/* Subtitle */}
    <motion.h2
      variants={fadeUp}
      className="mb-5 text-sm font-medium tracking-[0.25em] text-[#d3af70] md:text-sm"
    >
      {subtitle}
    </motion.h2>

    {/* Main Title */}
    <motion.h1
      variants={fadeUp}
      className={`${instrumentSerif.className} text-[75px] leading-none text-[#f5f2e8] md:text-[110px] lg:text-[90px]`}
    >
      {title}
    </motion.h1>

    {/* Description */}
    <motion.p
      variants={fadeUp}
      className="mt-8 max-w-[380px] text-lg leading-relaxed text-[#cbd4c8] md:text-2xl lg:text-[18px]"
    >
      {description}
    </motion.p>

  </motion.div>

</section>
  );
}